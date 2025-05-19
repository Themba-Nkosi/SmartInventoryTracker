import { notion, NOTION_PAGE_ID, createDatabaseIfNotExists } from "./notion";

// Environment variables validation
if (!process.env.NOTION_INTEGRATION_SECRET) {
    throw new Error("NOTION_INTEGRATION_SECRET is not defined. Please add it to your environment variables.");
}

// Setup databases for projects and vacancies
async function setupNotionDatabases() {
    // Create Projects database
    await createDatabaseIfNotExists("Projects", {
        Name: {
            title: {}
        },
        Client: {
            rich_text: {}
        },
        Description: {
            rich_text: {}
        },
        Category: {
            select: {
                options: [
                    { name: "Construction", color: "orange" },
                    { name: "Maintenance", color: "blue" },
                    { name: "Renovation", color: "green" },
                    { name: "Design", color: "purple" },
                    { name: "General", color: "gray" }
                ]
            }
        },
        Duration: {
            rich_text: {}
        },
        Value: {
            rich_text: {}
        },
        Completion: {
            rich_text: {}
        },
        Gallery: {
            files: {}
        },
        Active: {
            checkbox: {}
        },
        Order: {
            number: {}
        }
    });

    // Create Vacancies database
    await createDatabaseIfNotExists("Vacancies", {
        Title: {
            title: {}
        },
        Department: {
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
        Location: {
            rich_text: {}
        },
        Type: {
            select: {
                options: [
                    { name: "Full-time", color: "blue" },
                    { name: "Part-time", color: "green" },
                    { name: "Contract", color: "orange" },
                    { name: "Internship", color: "purple" }
                ]
            }
        },
        Description: {
            rich_text: {}
        },
        Requirements: {
            rich_text: {}
        },
        Responsibilities: {
            rich_text: {}
        },
        Salary: {
            rich_text: {}
        },
        ApplicationEmail: {
            email: {}
        },
        ContactPerson: {
            rich_text: {}
        },
        ClosingDate: {
            date: {}
        },
        PostedDate: {
            date: {}
        },
        Active: {
            checkbox: {}
        }
    });

    console.log("Notion databases setup complete!");
}

// Add sample project data
async function createSampleProject() {
    try {
        const projectsDb = await createDatabaseIfNotExists("Projects", {});
        
        // Check if there are any existing projects
        const response = await notion.databases.query({
            database_id: projectsDb.id
        });
        
        // Only add sample project if there are no projects
        if (response.results.length === 0) {
            await notion.pages.create({
                parent: {
                    database_id: projectsDb.id
                },
                properties: {
                    Name: {
                        title: [
                            {
                                text: {
                                    content: "Office Building Renovation"
                                }
                            }
                        ]
                    },
                    Client: {
                        rich_text: [
                            {
                                text: {
                                    content: "ABC Corporation"
                                }
                            }
                        ]
                    },
                    Description: {
                        rich_text: [
                            {
                                text: {
                                    content: "Complete renovation of a 3-story office building including structural repairs, electrical updates, and modern interior design."
                                }
                            }
                        ]
                    },
                    Category: {
                        select: {
                            name: "Renovation"
                        }
                    },
                    Duration: {
                        rich_text: [
                            {
                                text: {
                                    content: "6 months"
                                }
                            }
                        ]
                    },
                    Value: {
                        rich_text: [
                            {
                                text: {
                                    content: "R1,500,000"
                                }
                            }
                        ]
                    },
                    Completion: {
                        rich_text: [
                            {
                                text: {
                                    content: "March 2023"
                                }
                            }
                        ]
                    },
                    Active: {
                        checkbox: true
                    },
                    Order: {
                        number: 1
                    }
                }
            });
            
            console.log("Added sample project");
        }
    } catch (error) {
        console.error("Error creating sample project:", error);
    }
}

// Add sample vacancy data
async function createSampleVacancy() {
    try {
        const vacanciesDb = await createDatabaseIfNotExists("Vacancies", {});
        
        // Check if there are any existing vacancies
        const response = await notion.databases.query({
            database_id: vacanciesDb.id
        });
        
        // Only add sample vacancy if there are no vacancies
        if (response.results.length === 0) {
            await notion.pages.create({
                parent: {
                    database_id: vacanciesDb.id
                },
                properties: {
                    Title: {
                        title: [
                            {
                                text: {
                                    content: "Senior Construction Manager"
                                }
                            }
                        ]
                    },
                    Department: {
                        select: {
                            name: "Construction"
                        }
                    },
                    Location: {
                        rich_text: [
                            {
                                text: {
                                    content: "Johannesburg, Gauteng"
                                }
                            }
                        ]
                    },
                    Type: {
                        select: {
                            name: "Full-time"
                        }
                    },
                    Description: {
                        rich_text: [
                            {
                                text: {
                                    content: "We are looking for an experienced Construction Manager to join our growing team. The ideal candidate will oversee multiple construction projects, manage teams, and ensure projects are completed on time and within budget."
                                }
                            }
                        ]
                    },
                    Requirements: {
                        rich_text: [
                            {
                                text: {
                                    content: "• Bachelor's degree in Construction Management, Engineering, or related field\n• 5+ years of experience in construction project management\n• Strong leadership and communication skills\n• Proficiency in project management software\n• Knowledge of building codes and safety regulations"
                                }
                            }
                        ]
                    },
                    Responsibilities: {
                        rich_text: [
                            {
                                text: {
                                    content: "• Oversee multiple construction projects from start to finish\n• Manage construction teams and subcontractors\n• Develop and maintain project schedules and budgets\n• Ensure compliance with safety regulations and building codes\n• Communicate with clients and stakeholders"
                                }
                            }
                        ]
                    },
                    Salary: {
                        rich_text: [
                            {
                                text: {
                                    content: "Competitive salary based on experience"
                                }
                            }
                        ]
                    },
                    ApplicationEmail: {
                        email: "careers@sksbusiness.com"
                    },
                    ContactPerson: {
                        rich_text: [
                            {
                                text: {
                                    content: "HR Department"
                                }
                            }
                        ]
                    },
                    ClosingDate: {
                        date: {
                            start: "2024-08-31"
                        }
                    },
                    PostedDate: {
                        date: {
                            start: "2024-05-19"
                        }
                    },
                    Active: {
                        checkbox: true
                    }
                }
            });
            
            console.log("Added sample vacancy");
        }
    } catch (error) {
        console.error("Error creating sample vacancy:", error);
    }
}

// Run the setup
setupNotionDatabases()
    .then(() => createSampleProject())
    .then(() => createSampleVacancy())
    .then(() => {
        console.log("Setup complete!");
        process.exit(0);
    })
    .catch(error => {
        console.error("Setup failed:", error);
        process.exit(1);
    });