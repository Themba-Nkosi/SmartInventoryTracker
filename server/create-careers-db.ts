import { Client } from "@notionhq/client";

const notion = new Client({
    auth: process.env.NOTION_INTEGRATION_SECRET!,
});

// Extract page ID from URL
function extractPageId(url: string): string {
    const match = url.match(/([a-f0-9]{32})/i);
    if (match) {
        return match[1];
    }
    throw new Error("Could not extract page ID from URL");
}

async function createCareersDatabase() {
    try {
        const pageId = extractPageId(process.env.NOTION_PAGE_URL!);
        
        console.log("Creating Careers database...");
        
        const database = await notion.databases.create({
            parent: {
                type: "page_id",
                page_id: pageId
            },
            title: [
                {
                    type: "text",
                    text: {
                        content: "Careers"
                    }
                }
            ],
            properties: {
                "Job Title": {
                    title: {}
                },
                "Department": {
                    select: {
                        options: [
                            { name: "Construction", color: "orange" },
                            { name: "Maintenance", color: "blue" },
                            { name: "Administration", color: "green" },
                            { name: "Management", color: "purple" },
                            { name: "Engineering", color: "red" }
                        ]
                    }
                },
                "Location": {
                    rich_text: {}
                },
                "Employment Type": {
                    select: {
                        options: [
                            { name: "Full-time", color: "blue" },
                            { name: "Part-time", color: "green" },
                            { name: "Contract", color: "orange" },
                            { name: "Internship", color: "purple" }
                        ]
                    }
                },
                "Job Description": {
                    rich_text: {}
                },
                "Requirements": {
                    rich_text: {}
                },
                "Responsibilities": {
                    rich_text: {}
                },
                "Salary Range": {
                    rich_text: {}
                },
                "Application Email": {
                    email: {}
                },
                "Contact Person": {
                    rich_text: {}
                },
                "Closing Date": {
                    date: {}
                },
                "Posted Date": {
                    date: {}
                },
                "Status": {
                    select: {
                        options: [
                            { name: "Active", color: "green" },
                            { name: "Inactive", color: "red" },
                            { name: "Draft", color: "yellow" }
                        ]
                    }
                }
            }
        });

        console.log("Careers database created successfully!");
        console.log("Database ID:", database.id);

        // Add a sample job posting
        console.log("Adding sample job posting...");
        
        await notion.pages.create({
            parent: {
                database_id: database.id
            },
            properties: {
                "Job Title": {
                    title: [
                        {
                            text: {
                                content: "Construction Project Manager"
                            }
                        }
                    ]
                },
                "Department": {
                    select: {
                        name: "Construction"
                    }
                },
                "Location": {
                    rich_text: [
                        {
                            text: {
                                content: "Johannesburg, Gauteng"
                            }
                        }
                    ]
                },
                "Employment Type": {
                    select: {
                        name: "Full-time"
                    }
                },
                "Job Description": {
                    rich_text: [
                        {
                            text: {
                                content: "We are seeking an experienced Construction Project Manager to oversee multiple construction projects. The ideal candidate will manage teams, ensure projects are completed on time and within budget, and maintain high safety standards."
                            }
                        }
                    ]
                },
                "Requirements": {
                    rich_text: [
                        {
                            text: {
                                content: "• Bachelor's degree in Construction Management or related field\n• 5+ years project management experience\n• Strong leadership and communication skills\n• Knowledge of building codes and safety regulations\n• Project management certification preferred"
                            }
                        }
                    ]
                },
                "Responsibilities": {
                    rich_text: [
                        {
                            text: {
                                content: "• Oversee construction projects from start to finish\n• Manage project timelines and budgets\n• Coordinate with subcontractors and suppliers\n• Ensure compliance with safety regulations\n• Communicate with clients and stakeholders"
                            }
                        }
                    ]
                },
                "Salary Range": {
                    rich_text: [
                        {
                            text: {
                                content: "R450,000 - R650,000 per annum"
                            }
                        }
                    ]
                },
                "Application Email": {
                    email: "careers@sksbusiness.co.za"
                },
                "Contact Person": {
                    rich_text: [
                        {
                            text: {
                                content: "HR Department"
                            }
                        }
                    ]
                },
                "Closing Date": {
                    date: {
                        start: "2025-07-15"
                    }
                },
                "Posted Date": {
                    date: {
                        start: "2025-06-02"
                    }
                },
                "Status": {
                    select: {
                        name: "Active"
                    }
                }
            }
        });

        console.log("Sample job posting added successfully!");
        console.log("Setup complete! You can now manage careers through Notion.");

    } catch (error) {
        console.error("Error creating careers database:", error);
    }
}

createCareersDatabase();