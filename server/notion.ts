import { Client } from "@notionhq/client";
import { BlockObjectResponse, DatabaseObjectResponse } from "@notionhq/client/build/src/api-endpoints";

// Initialize Notion client
export const notion = new Client({
    auth: process.env.NOTION_INTEGRATION_SECRET!,
});

// Extract the page ID from the Notion page URL
export function extractPageIdFromUrl(pageUrl: string): string {
    const match = pageUrl.match(/([a-f0-9]{32})(?:[?#]|$)/i);
    if (match && match[1]) {
        return match[1];
    }

    throw Error("Failed to extract page ID from URL");
}

export const NOTION_PAGE_ID = extractPageIdFromUrl(process.env.NOTION_PAGE_URL!);

/**
 * Lists all child databases contained within NOTION_PAGE_ID
 * @returns {Promise<Array<DatabaseObjectResponse>>} - Array of database objects
 */
export async function getNotionDatabases() {
    // Array to store the child databases
    const childDatabases: DatabaseObjectResponse[] = [];

    try {
        // Query all child blocks in the specified page
        let hasMore = true;
        let startCursor: string | undefined = undefined;

        while (hasMore) {
            const response = await notion.blocks.children.list({
                block_id: NOTION_PAGE_ID,
                start_cursor: startCursor,
            });

            // Process the results
            for (const block of response.results) {
                // Check if the block is a child database
                if ('type' in block && block.type === "child_database") {
                    const databaseId = block.id;

                    // Retrieve the database title
                    try {
                        const databaseInfo = await notion.databases.retrieve({
                            database_id: databaseId,
                        });

                        // Add the database to our list
                        childDatabases.push(databaseInfo as DatabaseObjectResponse);
                    } catch (error) {
                        console.error(`Error retrieving database ${databaseId}:`, error);
                    }
                }
            }

            // Check if there are more results to fetch
            hasMore = response.has_more;
            startCursor = response.next_cursor || undefined;
        }

        return childDatabases;
    } catch (error) {
        console.error("Error listing child databases:", error);
        throw error;
    }
}

// Find a Notion database with the matching title
export async function findDatabaseByTitle(title: string) {
    const databases = await getNotionDatabases();

    for (const db of databases) {
        const dbTitle = db.title.find(t => t.type === 'text')?.plain_text?.toLowerCase() || "";
        if (dbTitle === title.toLowerCase()) {
            return db;
        }
    }

    return null;
}

// Create a new database if one with a matching title does not exist
export async function createDatabaseIfNotExists(title: string, properties: any) {
    const existingDb = await findDatabaseByTitle(title);
    if (existingDb) {
        return existingDb;
    }
    
    return await notion.databases.create({
        parent: {
            type: "page_id",
            page_id: NOTION_PAGE_ID
        },
        title: [
            {
                type: "text",
                text: {
                    content: title
                }
            }
        ],
        properties
    });
}

// Projects

// Get all projects from the Notion database
export async function getProjects(projectsDatabaseId: string) {
    try {
        const response = await notion.databases.query({
            database_id: projectsDatabaseId,
            sorts: [
                {
                    property: "Order",
                    direction: "ascending"
                }
            ]
        });

        return response.results.map((page: any) => {
            const properties = page.properties;
            
            // Process gallery images
            const gallery = properties.Gallery?.files || [];
            const images = gallery.map((file: any) => {
                return file.file?.url || file.external?.url || "";
            }).filter(Boolean);

            return {
                id: page.id,
                title: properties.Name?.title?.[0]?.plain_text || "Untitled Project",
                client: properties.Client?.rich_text?.[0]?.plain_text || "",
                description: properties.Description?.rich_text?.[0]?.plain_text || "",
                category: properties.Category?.select?.name || "General",
                duration: properties.Duration?.rich_text?.[0]?.plain_text || "",
                value: properties.Value?.rich_text?.[0]?.plain_text || "",
                completion: properties.Completion?.rich_text?.[0]?.plain_text || "",
                isActive: properties.Active?.checkbox || true,
                images: images,
                order: properties.Order?.number || 999
            };
        }).filter((project: any) => project.isActive);
    } catch (error) {
        console.error("Error fetching projects from Notion:", error);
        throw new Error("Failed to fetch projects from Notion");
    }
}

// Vacancies

// Get all vacancies from the Notion database
export async function getVacancies(vacanciesDatabaseId: string) {
    try {
        const response = await notion.databases.query({
            database_id: vacanciesDatabaseId,
            filter: {
                property: "Active",
                checkbox: {
                    equals: true
                }
            }
        });

        return response.results.map((page: any) => {
            const properties = page.properties;
            
            return {
                id: page.id,
                title: properties.Title?.title?.[0]?.plain_text || "Untitled Position",
                department: properties.Department?.select?.name || "",
                location: properties.Location?.rich_text?.[0]?.plain_text || "",
                type: properties.Type?.select?.name || "Full-time",
                description: properties.Description?.rich_text?.[0]?.plain_text || "",
                requirements: properties.Requirements?.rich_text?.[0]?.plain_text || "",
                responsibilities: properties.Responsibilities?.rich_text?.[0]?.plain_text || "",
                salary: properties.Salary?.rich_text?.[0]?.plain_text || "",
                applicationEmail: properties.ApplicationEmail?.email || "",
                contactPerson: properties.ContactPerson?.rich_text?.[0]?.plain_text || "",
                closingDate: properties.ClosingDate?.date?.start || null,
                isActive: properties.Active?.checkbox || true,
                postedDate: properties.PostedDate?.date?.start || null
            };
        });
    } catch (error) {
        console.error("Error fetching vacancies from Notion:", error);
        throw new Error("Failed to fetch vacancies from Notion");
    }
}