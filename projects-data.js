export const projects = [

    {
        id: "spmms",
        category: "Academic · Agile project management",
        number: "01",
        name: "SPMMS",
        status: "Completed",
        statusClass: "",

        description: "Smart Project Milestone Management System (SPMMS) is a web-based Agile/Scrum project management platform developed to centralize project planning, milestone tracking, sprint coordination, task assignments, and project progress monitoring.",

        features: [
            "Role-based access for Project Manager, Product Owner, Scrum Master, and Developer",
            "Project and milestone management",
            "Product backlog refinement and sprint scheduling",
            "Task management, assignment, and dependency tracking",
            "Dynamic Scrum board and project analytics",
            "Project document management",
            "Gantt chart and supporting API integrations"
        ],

        contribution: "Full-stack development involving requirements analysis, system design, Java web application development, relational database design, core module implementation, and API integrations.",

        tags: [
            "Java",
            "JSP / Servlets",
            "MySQL",
            "MVC",
            "DAO",
            "Agile / Scrum"
        ],

        link: "https://github.com/SelanJaya/SPMMS",
        linkText: "View repository ↗",

        details: {
            type: "Academic · Final Year Project",
            duration: "October 2025 – June 2026",
            role: "Full-stack developer",

            overview: "SPMMS is a Smart Project Milestone Management System developed to support structured Agile/Scrum project management. The platform provides role-based workflows for project planning, product backlog refinement, sprint scheduling, task management, team assignments, document management, and project analytics. The system was designed to improve project coordination and progress monitoring through a centralized web-based environment.",

            problem: "The Digital Ecosystem Center (PED) relied on manual project management documentation and processes, including project initiation documents, SRS, SDD, development initiation and completion forms, deployment forms, and user acceptance forms. Managing these documents and project activities manually created challenges in coordinating milestones, assignments, and progress tracking.",

            objective: "Develop a centralized web-based project management system that digitizes project management workflows, supports Agile/Scrum practices, provides role-based access, and improves project planning, task coordination, and progress monitoring.",

            users: "Project Managers, Product Owners, Scrum Masters, and Developers.",

            responsibilities: [
                "Conducted stakeholder requirement elicitation and system analysis",
                "Designed system architecture, UML diagrams, and database ERD",
                "Developed Java JSP and Servlet-based application workflows",
                "Implemented role-based project management functionality",
                "Developed project, milestone, backlog, sprint, and task workflows",
                "Designed and implemented relational database structures with normalization to 3NF",
                "Implemented Service and DAO layers for business logic and database operations",
                "Integrated supporting APIs for project management functionality",
                "Developed project analytics and dynamic Scrum board functionality"
            ],

            frontend: "JSP, HTML, CSS, and JavaScript were used to develop server-rendered interfaces, project dashboards, forms, project folders, Scrum boards, and interactive project management workflows.",

            backend: "Java Servlets handled HTTP requests and responses, while Service classes enforced business rules and coordinated application operations. DAO classes encapsulated database CRUD operations, and JavaBeans represented and transferred application data between layers.",

            integrations: "Google API for Gantt chart functionality, Gmail API, and GitHub API. AI/ML-based bottleneck detection was explored during the project, but the machine-learning implementation was not carried forward into the final deployment.",

            stack: {
                languages: "Java, SQL, JavaScript, HTML, CSS",
                frameworks: "JSP / Servlets, MVC architecture",
                database: "MySQL · Relational database normalized to 3NF",
                apis: "Google API, Gmail API, GitHub API",
                tools: "NetBeans IDE, VS Code, Apache Tomcat, JDK 17, Git"
            },

            featureDetails: [
                {
                    name: "Profile and Authentication Management",
                    description: "Provides user registration, login, and profile management. Users are directed to role-specific dashboards after successful authentication."
                },
                {
                    name: "Project Management",
                    description: "Allows Project Managers to create, view, update, and delete project information while organizing project details and related documents."
                },
                {
                    name: "Project Assignment",
                    description: "Enables Project Managers to assign team members to projects and manage project-level team participation."
                },
                {
                    name: "Product Backlog Refinement",
                    description: "Allows Product Owners to create, update, prioritize, view, and delete backlog items. Developers can create and update their own backlog items according to role permissions."
                },
                {
                    name: "Document Management",
                    description: "Supports uploading, viewing, updating, and deleting project-related and product backlog documents."
                },
                {
                    name: "Sprint Scheduling",
                    description: "Enables Scrum Masters to create, update, and delete sprint information while organizing sprint goals, schedules, and retrospective records."
                },
                {
                    name: "Task Management and Assignment",
                    description: "Allows Scrum Masters to create, update, delete, assign, and manage tasks, including defining task dependencies. Developers can update the status of their assigned tasks."
                },
                {
                    name: "Dynamic Scrum Board",
                    description: "Displays sprint tasks through a dynamically rendered Scrum board using JSON data exchange between the servlet layer and the interface."
                },
                {
                    name: "Project Analytics",
                    description: "Provides project insights and progress monitoring through analytics generated from the latest project data when the analytics interface is loaded."
                }
            ],

            screenshots: [
                "SPMMS login screen",
                "Project management dashboard",
                "Backlog refinement interface",
                "Sprint management interface"
            ],

            screenshotImages: [
                "assets/SPMMS/Login.png",
                "assets/SPMMS/ProjectManagementDahsboard.png",
                "assets/SPMMS/Backlog.png",
                "assets/SPMMS/SprintUI.png"
            ],

            architecture: {
                description: "SPMMS follows a layered MVC-based Java web application architecture. The presentation layer provides JSP-based interfaces, the Servlet layer handles HTTP requests and application flow, the Service layer manages business rules and transaction coordination, and the DAO layer performs database operations. JavaBeans represent application entities and transfer data across layers. MySQL provides persistent storage, while external APIs support additional system functionality.",

                frontend: "Presentation layer consisting of JSP, HTML, CSS, and JavaScript for user interfaces and project workflows.",

                backend: "Servlet, Service, DAO, and JavaBeans layers. Servlets manage requests, Services enforce business logic, DAOs handle database access, and JavaBeans represent system entities.",

                dataApi: "MySQL relational database stores users, projects, milestones, backlogs, sprints, tasks, assignments, and document-related records. Supporting external APIs provide additional integration capabilities.",

                diagramCaption: "JSP / HTML → Java Servlets → Service Layer → DAO Layer → MySQL",
                diagrams: [
                    {
                        type: "Use case diagram",
                        image: "assets/SPMMS/Use Case Updated SPMMS.png",
                        caption: "UML use-case diagram showing the Project Manager, Product Owner, Scrum Master, and Developer workflows."
                    },
                    {
                        type: "Architecture diagram",
                        image: "assets/SPMMS/SPMMSArchitectralDiagram.drawio .png",
                        caption: "Layered SPMMS architecture connecting JSP/HTML, Servlets, JavaBeans, application logic, DAO, MySQL, and an external API."
                    },
                    {
                        type: "Entity relationship diagram (ERD)",
                        image: "assets/SPMMS/SPMMSERD.png",
                        caption: "SPMMS relational data model for users, projects, backlogs, sprints, tasks, assignments, and documents."
                    }
                ],

                useCase: {
                    description: "The UML use case diagram presents eight primary use cases derived from stakeholder requirements. The diagram illustrates interactions between the Project Manager, Product Owner, Scrum Master, and Developer, including profile management, backlog refinement, document management, project management, project assignments, task assignments, sprint scheduling, and task management.",

                    diagramCaption: "Project Manager · Product Owner · Scrum Master · Developer → SPMMS Use Cases",

                    actors: [
                        "Project Manager",
                        "Product Owner",
                        "Scrum Master",
                        "Developer"
                    ],

                    useCases: [
                        "Manage Profile",
                        "Refine Product Backlog",
                        "Maintain Document",
                        "Manage Project",
                        "Maintain Project Assignment",
                        "Maintain Task Assignment",
                        "Schedule Sprint",
                        "Manage Task"
                    ]
                }
            },

            challenge: "Designing and coordinating interconnected Agile/Scrum project management modules while enforcing role-based access control and maintaining consistency across project, backlog, sprint, task, assignment, and document records.",

            approach: "Applied requirements elicitation through stakeholder interviews and document analysis. Translated functional requirements into UML models and database designs, then implemented the application using a layered MVC architecture with dedicated Service and DAO components.",

            solution: "Developed a centralized Java-based project management system with role-specific workflows, structured relational data management, dynamic Scrum board functionality, project analytics, document management, and supporting external API integrations.",

            learned: "Gained practical experience in software requirements engineering, stakeholder analysis, UML modeling, Java web development, layered architecture, relational database normalization, role-based access control, API integration, and Agile/Scrum project management.",

            outcome: "Completed a Final Year Project delivering a web-based Agile/Scrum project management platform with core project planning, backlog refinement, sprint scheduling, task management, project assignment, document management, and analytics functionality.",

            skills: "Java, JSP, Servlets, MVC architecture, Service and DAO patterns, MySQL, database normalization to 3NF, UML, requirements analysis, Agile/Scrum, API integration, and full-stack software development.",

            next: "Potential enhancements include production deployment, automated integration testing, advanced project analytics, and further development of AI-assisted milestone risk prediction."
        }
    },
    {
        id: "kca",
        category: "Industry · Food-commerce platform",
        number: "02",
        name: "KCA",
        status: "Industry",
        statusClass: "",

        description: "Food-commerce business platform developed and enhanced during internship at Alfatech, involving web administration modules, mobile REST APIs, delivery fee processing, inventory workflows, and POS integration.",

        features: [
            "Fuzzy rule-based delivery fee calculation pipeline",
            "Complex inventory management workflows",
            "Product image cropping functionality",
            "Loyverse POS receipt retrieval, pagination, and reporting",
            "Web administration modules and mobile REST API enhancements"
        ],

        contribution: "Implemented and refined business workflows across web administration and mobile APIs, including delivery fee calculation, inventory operations, image handling, and POS reporting.",

        tags: ["Laravel", "Livewire", "PHP", "REST APIs", "MySQL", "Loyverse POS"],

        link: "",
        linkText: "View Project ↗",

        details: {
            type: "Internship · Industry",
            duration: "3 August 2026 – 18 January 2027",
            role: "Software engineering intern",

            overview: "KCA is a food-commerce platform supporting business operations through web administration and mobile API workflows. My contributions focused on enhancing operational modules, implementing delivery fee processing, handling inventory-related workflows, and integrating Loyverse POS receipt data for reporting.",

            problem: "Commerce operations involve interconnected workflows such as delivery fee determination, inventory management, product image handling, order processing, and POS reporting. These workflows require consistent business logic and reliable data retrieval across web and mobile interfaces.",

            objective: "Enhance the KCA platform by implementing business-specific functionality, improving existing workflows, and supporting reliable data processing across administrative interfaces and mobile APIs.",

            users: "Business administrators, operational staff, and customers interacting with commerce workflows.",

            responsibilities: [
                "Implemented area- and block-based delivery fee calculation using fuzzy rule-based logic.",
                "Worked on complex inventory management workflows and related business logic.",
                "Implemented product image cropping functionality.",
                "Enhanced Loyverse receipt retrieval, pagination, and report presentation.",
                "Explored queue-based receipt synchronization as a prototype, which was not adopted.",
                "Developed and enhanced web administration modules.",
                "Updated mobile REST API endpoints and response structures."
            ],

            frontend: "Laravel Livewire and Blade-based web administration interfaces, with interactive components for business operations and reporting.",

            backend: "Laravel application logic and REST APIs handle commerce operations, delivery fee processing, inventory workflows, and integration-related data processing.",

            integrations: "Loyverse POS receipt integration, mobile REST APIs, and payment-related business workflows.",

            stack: {
                languages: "PHP, JavaScript, SQL",
                frameworks: "Laravel, Livewire, Blade",
                database: "MySQL",
                apis: "REST APIs, Loyverse POS API",
                tools: "Git, Postman, VS Code, ApexCharts"
            },

            featureDetails: [
                {
                    name: "Fuzzy Rule-Based Delivery Fee Pipeline",
                    description: "Implemented a delivery fee calculation pipeline using area- and block-based pricing rules. Address normalization was applied to support variations in English and Malay address inputs, while checkout-preview API logic was updated to determine delivery fees based on delivery locations."
                },
                {
                    name: "Inventory Management Workflows",
                    description: "Worked on complex inventory-related business flows within TANICART/KCA commerce operations, involving interconnected product and inventory processing logic."
                },
                {
                    name: "Product Image Cropping",
                    description: "Implemented image cropping functionality to support product image handling within the commerce platform."
                },
                {
                    name: "Loyverse POS Receipt Retrieval and Reporting",
                    description: "Enhanced Loyverse receipt retrieval and display workflows, including pagination with Livewire WithPagination, handling 100 records per page, and maintaining summary counts independently from the displayed page."
                },
                {
                    name: "Queue-Based Receipt Synchronization Prototype",
                    description: "Explored queued receipt synchronization and failure handling to improve the processing of POS receipt data. The queue-based approach was prototyped but ultimately not adopted."
                },
                {
                    name: "Web Administration and Mobile APIs",
                    description: "Enhanced existing business modules through Laravel web interfaces and mobile REST API endpoints, including changes to order-related data, station information, and company profile functionality."
                }
            ],

            screenshots: [
                "KCA business administration dashboard",
                "Delivery fee configuration and checkout workflow"
            ],

            architecture: {
                description: "KCA supports web administration and mobile clients through Laravel application services and REST APIs. Business logic processes commerce and delivery workflows, while MySQL persists operational records and external services support POS-related functionality.",

                frontend: "Laravel, Blade, Livewire, and JavaScript-based administration interfaces.",

                backend: "Laravel application services, business logic, and mobile REST APIs.",

                dataApi: "MySQL database, mobile REST APIs, and Loyverse POS API integration.",

                diagramCaption: "Web Administration / Mobile Clients → Laravel Application & REST APIs → MySQL / Loyverse POS"
            },

            challenge: "Implementing business-specific delivery fee rules, handling complex inventory workflows, and retrieving and displaying large volumes of POS receipt data while maintaining accurate reporting.",

            approach: "Investigated existing business logic and data flows, implemented the required functionality incrementally, and optimized receipt retrieval and presentation using pagination. Queue-based synchronization was explored separately as a prototype.",

            solution: "Enhanced delivery fee processing, inventory workflows, product image handling, POS receipt reporting, and web/mobile API functionality. The queue-based synchronization prototype was not adopted.",

            learned: "Gained practical experience with fuzzy rule-based business logic, complex commerce workflows, REST API development, POS integration, pagination, data processing, and production-oriented Laravel development.",

            outcome: "Contributed to the enhancement of KCA's web administration and mobile API workflows across delivery processing, inventory operations, product handling, and POS reporting.",

            skills: "Laravel, Livewire, REST APIs, fuzzy rule-based logic, inventory workflows, POS integration, pagination, MySQL, debugging, and collaborative development.",

            next: "Further improve integration reliability, inventory workflow consistency, and reporting performance."
        }
    },

    {
        id: "tanicart",
        category: "Industry · E-commerce platform",
        number: "03",
        name: "TANICART",
        status: "Industry",
        statusClass: "",

        description: "E-commerce platform supporting product, cart, checkout, and payment workflows through web functionality and mobile REST APIs.",

        features: [
            "ToyyibPay payment integration",
            "Web-based checkout and payment workflows",
            "Mobile REST API payment processing",
            "Cart, product, and order-related functionality"
        ],

        contribution: "Implemented and enhanced payment-related functionality across web and mobile API workflows, while contributing to existing e-commerce features.",

        tags: ["Laravel", "PHP", "REST APIs", "MySQL", "ToyyibPay"],

        link: "",
        linkText: "View internship experience ↗",

        details: {
            type: "Internship · Industry",
            duration: "3 August 2026 – 18 January 2027",
            role: "Software engineering intern",

            overview: "TANICART is an e-commerce platform supporting product browsing, cart management, checkout, and payment operations. My contributions focused on ToyyibPay integration across the web application and mobile REST API workflows.",

            problem: "E-commerce platforms require reliable payment processing across different client interfaces. Payment workflows must coordinate checkout requests, payment records, and transaction responses between the application and external payment services.",

            objective: "Enhance e-commerce payment functionality by integrating ToyyibPay into web and mobile API workflows while supporting existing commerce operations.",

            users: "Customers interacting with the e-commerce platform and administrators managing commerce operations.",

            responsibilities: [
                "Implemented ToyyibPay-related payment functionality for web workflows.",
                "Enhanced mobile REST API payment processing.",
                "Worked with checkout and order-related application logic.",
                "Investigated payment integration issues and application responses.",
                "Contributed to existing product, cart, and commerce functionality."
            ],

            frontend: "Web-based e-commerce interfaces supporting product, cart, checkout, and payment-related workflows.",

            backend: "Laravel application logic and REST APIs manage checkout processing, payment-related operations, and transaction data.",

            integrations: "ToyyibPay payment gateway integration across web and mobile API workflows.",

            stack: {
                languages: "PHP, JavaScript, SQL",
                frameworks: "Laravel",
                database: "MySQL",
                apis: "REST APIs, ToyyibPay payment gateway",
                tools: "Git, Postman, VS Code"
            },

            featureDetails: [
                {
                    name: "ToyyibPay Web Payment Integration",
                    description: "Implemented payment-related functionality within the web application to support checkout and external payment gateway workflows."
                },
                {
                    name: "ToyyibPay Mobile API Integration",
                    description: "Enhanced mobile REST API payment workflows to support payment-related operations through mobile clients."
                },
                {
                    name: "Checkout and Order Processing",
                    description: "Worked with checkout and order-related application logic to support e-commerce transactions and payment processing."
                }
            ],

            screenshots: [
                "TANICART web checkout and payment interface",
                "Mobile API payment workflow"
            ],

            architecture: {
                description: "Web and mobile clients interact with Laravel application logic through web workflows and REST APIs. Payment operations communicate with ToyyibPay, while MySQL stores application and transaction-related records.",

                frontend: "Web-based e-commerce interface supporting checkout and payment interactions.",

                backend: "Laravel application services and REST APIs handle checkout and payment-related processing.",

                dataApi: "MySQL database and ToyyibPay payment gateway integration.",

                diagramCaption: "Web / Mobile Clients → Laravel Application & REST APIs → MySQL / ToyyibPay"
            },

            challenge: "Coordinating payment-related workflows across web and mobile API interfaces while handling external payment gateway interactions and application responses.",

            approach: "Investigated existing checkout and payment flows, implemented the required gateway-related functionality, and tested API behavior and payment responses.",

            solution: "Enhanced ToyyibPay integration across web and mobile REST API workflows to support e-commerce payment operations.",

            learned: "Gained practical experience with payment gateway integration, REST API development, transaction-related workflows, debugging, and e-commerce application logic.",

            outcome: "Contributed to payment-related functionality across TANICART's web application and mobile API workflows.",

            skills: "Laravel, ToyyibPay, REST APIs, MySQL, payment integration, checkout workflows, debugging, and collaborative development.",

            next: "Further strengthen payment error handling, transaction verification, and automated integration testing."
        }
    },
    {
        id: "careeriq", category: "Full-stack application", number: "04", name: "CareerIQ", status: "In Progress", statusClass: "progress",
        description: "A career-oriented web application built with a Spring Boot backend and React frontend, with a focus on authentication and structured application design.",
        features: ["Authentication and registration workflows", "REST API and frontend integration", "Backend security configuration and session/JWT concepts"],
        contribution: "Full-stack implementation and hands-on exploration of backend security.", tags: ["Spring Boot", "Java", "React", "JWT"], link: "#contact", linkText: "View repository ↗",
        details: {
            type: "Personal / Academic", duration: "Sample dates — replace with actual dates", role: "Full-stack developer", overview: "CareerIQ is a career-oriented web application that brings user accounts and career-related workflows together through a React interface and Spring Boot services.",
            problem: "Career-related tools can be fragmented, making it difficult for users to manage their information and activities consistently.", objective: "Build a structured application foundation with secure account workflows and a modern frontend.", users: "Users exploring and organizing career opportunities.",
            responsibilities: ["Built backend and frontend foundations", "Implemented registration and authentication flows", "Integrated React screens with REST endpoints"], frontend: "React components provide the interactive client experience.", backend: "Spring Boot services implement REST endpoints and authentication logic.", integrations: "REST API communication and JWT/security concepts.",
            stack: { languages: "Java, JavaScript", frameworks: "Spring Boot, React", database: "[Add database]", apis: "REST API, JWT", tools: "Git, Postman, VS Code" },
            featureDetails: [{ name: "Account registration", description: "Provide a structured user registration and sign-in experience." }, { name: "Frontend and API integration", description: "Connect React workflows to backend REST endpoints." }, { name: "Security foundation", description: "Explore authentication configuration and token-based security patterns." }],
            screenshots: ["Career dashboard and user workspace", "Registration and authentication workflow"],
            architecture: { description: "The React client communicates with Spring Boot REST endpoints, which apply application and security logic before accessing persistent data.", frontend: "React renders the client workflows.", backend: "Spring Boot exposes REST endpoints and security configuration.", dataApi: "REST API connects client and server; database details can be filled in when finalized.", diagramCaption: "React client → Spring Boot REST API → Application data" },
            challenge: "Keeping client-side authentication state and backend security behavior aligned.", approach: "Separated client workflows from server responsibilities and tested API behavior incrementally.", solution: "Implemented registration and authentication workflows around the REST integration.", learned: "Gained hands-on experience with Spring Boot, React integration, and web security concepts.", outcome: "An in-progress full-stack application foundation with working authentication and API workflows.", skills: "Java, Spring Boot, React, REST API design, and security fundamentals.", next: "Complete remaining career features and add comprehensive integration tests."
        },

        link: "",
        linkText: "View Project ↗",
    },
    {
        id: "hrms", category: "Internship · HR system", number: "04", name: "HRMS", status: "In Progress", statusClass: "progress",
        description: "Human Resource Management System supporting employee administration and leave-related processes, currently under active development.",
        features: ["Leave application and approval workflows", "Leave eligibility and balance handling", "Interactive interfaces using Livewire and Alpine.js"], contribution: "Implementing features and refining employee/leave workflows during internship.", tags: ["Laravel", "Livewire", "Alpine.js", "MySQL"], link: "#contact", linkText: "View repository ↗",
        details: {
            type: "Internship", duration: "Sample dates — replace with actual dates", role: "Software engineering intern", overview: "The HRMS supports employee administration and leave-related processes through interactive workflows for staff and administrators.",
            problem: "Manual or fragmented leave processes can make eligibility checks, submissions, and approvals difficult to track.", objective: "Improve employee and leave workflows with consistent system-backed processes.", users: "Employees, HR administrators, and leave approvers.",
            responsibilities: ["Implemented and refined leave-related features", "Worked with Laravel and Livewire interfaces", "Improved validation and employee workflow behavior"], frontend: "Livewire and Alpine.js provide interactive HR workflows.", backend: "Laravel handles application rules, validation, and leave processing.", integrations: "Internal HR system modules and database-backed workflows.",
            stack: { languages: "PHP, JavaScript, SQL", frameworks: "Laravel, Livewire, Alpine.js", database: "MySQL", apis: "Internal application services", tools: "Git, VS Code" },
            featureDetails: [{ name: "Leave applications", description: "Employees can submit requests through a guided application workflow." }, { name: "Approval process", description: "Approvers can review requests and record decisions." }, { name: "Eligibility and balance", description: "Apply leave eligibility and balance rules to requests." }],
            screenshots: ["Employee leave request form", "Leave review and approval interface"],
            architecture: { description: "Livewire interactions communicate with Laravel application logic, which validates leave rules and persists records in MySQL.", frontend: "Livewire and Alpine.js power responsive employee and administrator screens.", backend: "Laravel processes requests, validation, and leave business rules.", dataApi: "MySQL stores employee and leave records.", diagramCaption: "HR user → Livewire / Laravel → MySQL" },
            challenge: "Implementing leave rules consistently across the application and user workflows.", approach: "Traced the existing leave process, verified relevant data and validation paths, and refined the implementation in small increments.", solution: "Updated leave application and approval workflows with eligibility and balance handling.", learned: "Built practical experience working in an existing codebase, debugging, and collaborating during an internship.", outcome: "Ongoing improvements to employee administration and leave workflows.", skills: "Laravel, Livewire, Alpine.js, debugging, and collaborative development.", next: "Expand automated coverage and refine employee self-service features."
        },

        link: "",
        linkText: "View Project ↗",
    },
    {
        id: "dailydose",
        category: "Full-stack application",
        number: "05",
        name: "DailyDoseAPP",
        status: "Completed",
        statusClass: "completed",

        description: "A web-based daily information platform that integrates multiple RESTful APIs to deliver real-time weather updates, motivational advice, news headlines, random jokes, and task management in one centralized application.",

        features: [
            "Real-time weather information",
            "Daily motivational advice and news headlines",
            "Random joke generator",
            "To-Do List management",
            "Multiple RESTful API integrations",
            "Responsive user interface",
            "API error handling"
        ],

        contribution: "Full-stack development involving Java Servlets, JSP, API integration, MVC architecture, and responsive interface implementation.",

        tags: ["Java", "JSP", "Servlets", "JavaBeans", "Bootstrap", "REST API"],

        link: "https://github.com/itsRaviiTech/DailyDose",
        linkText: "View repository ↗",

        details: {
            type: "Academic / Group Project",
            duration: "Sample dates — replace with actual dates",
            role: "Full-stack developer",

            overview: "DailyDoseAPP is a web-based application designed to help users start their day with useful and positive information. It combines weather updates, motivational advice, news headlines, random jokes, and task management through a centralized and interactive platform.",

            problem: "Users often need to access multiple platforms to obtain daily information such as weather updates, news, motivational advice, and personal task management.",

            objective: "Develop a centralized web application that integrates multiple RESTful APIs and provides users with convenient access to daily information and task management features.",

            users: "Users seeking a centralized platform for daily information, motivation, and personal task organization.",

            responsibilities: [
                "Developed web application components using Java Servlets and JSP",
                "Integrated external RESTful APIs for weather, news, advice, and jokes",
                "Implemented dynamic content rendering using JSP and Servlets",
                "Applied MVC architecture using JavaBeans, JSP, and Servlets",
                "Developed the To-Do List management functionality",
                "Implemented error handling for failed API requests",
                "Designed responsive user interfaces using HTML, CSS, JavaScript, and Bootstrap"
            ],

            frontend: "JSP, HTML5, CSS3, JavaScript, and Bootstrap were used to build responsive and interactive user interfaces.",

            backend: "Java Servlets handled client requests, API communication, and application logic. JavaBeans were used to manage data retrieved from external APIs.",

            integrations: "Integrated OpenWeatherMap API, Advice Slip API, GNews API, Joke API, and To-Do List API for dynamic information retrieval and task management.",

            stack: {
                languages: "Java, JavaScript, HTML5, CSS3",
                frameworks: "Java Servlet, JSP, Bootstrap",
                database: "Not specified",
                apis: "OpenWeatherMap API, Advice Slip API, GNews API, Joke API, To-Do List API",
                tools: "NetBeans IDE, Apache Tomcat, GitHub"
            },

            featureDetails: [
                {
                    name: "Weather Information",
                    description: "Retrieves real-time weather information using the OpenWeatherMap API."
                },
                {
                    name: "Daily Motivational Advice",
                    description: "Displays motivational advice using the Advice Slip API to provide users with positive daily inspiration."
                },
                {
                    name: "News Headlines",
                    description: "Fetches the latest news headlines using the GNews API."
                },
                {
                    name: "Random Joke Generator",
                    description: "Integrates the Joke API to provide random jokes for entertainment."
                },
                {
                    name: "To-Do List Management",
                    description: "Provides task management functionality to help users organize their daily activities."
                },
                {
                    name: "RESTful API Integration",
                    description: "Communicates with multiple external APIs to retrieve and display dynamic content."
                }
            ],

            screenshots: [
                "DailyDoseAPP home page",
                "Weather information interface",
                "News headlines interface",
                "To-Do List management interface"
            ],

            screenshotImages: ["assets/DailyDose/DailyDose1.png", "assets/DailyDose/DailyDose2.png"],

            architecture: {
                sectionTitle: "System architecture",
                description: "DailyDoseAPP follows the Model-View-Controller (MVC) architecture. The client interacts with Java Servlets, which handle requests, communicate with external APIs, and prepare data for JSP-based presentation.",

                frontend: "JSP and HTML pages provide the interactive user interface.",

                backend: "Java Servlets handle client requests, API communication, and application logic.",

                dataApi: "JavaBeans manage API response data, while RESTful APIs provide external information.",

                diagramType: "Use case diagram",
                diagramImage: "assets/DailyDose/DD_UseCase.png",
                diagramCaption: "DailyDoseAPP use case diagram showing the user workflows and external API interactions."
            },

            challenge: "Integrating multiple external APIs into a single web application while maintaining consistent data presentation and handling unsuccessful API requests.",

            approach: "Applied MVC architecture to separate request handling, data management, and presentation. Integrated external APIs through Java Servlets and used JavaBeans to organize retrieved data.",

            solution: "Developed a centralized daily information platform that combines weather, motivational advice, news, jokes, and task management with dynamic JSP rendering and API error handling.",

            learned: "Gained practical experience in Java web development, Servlet implementation, JSP rendering, RESTful API integration, MVC architecture, backend and frontend communication, and responsive web design.",

            outcome: "Successfully developed an academic web application that integrates multiple RESTful APIs and provides several daily information and task management features within a single platform.",

            skills: "Java, Java Servlets, JSP, JavaBeans, RESTful API integration, MVC architecture, Java web development, Bootstrap, and frontend-backend integration.",

            next: "Potential improvements include user authentication, persistent task storage, enhanced API caching, and additional personalized daily information features."
        }
    },

    {
        id: "Risk Prediction ML",
        category: "Academic · Machine Learning",
        number: "06",
        name: "SPMMS ML Risk Prediction",
        status: "Experimental - ML",
        statusClass: "",
        description: "Experimental machine learning component exploring project risk prediction for the Smart Project Milestone Management System (SPMMS).",

        features: [
            "Project risk prediction experimentation",
            "Data preprocessing using Pandas",
            "Predictive modelling with XGBoost"
        ],

        contribution: "Explored machine learning techniques and predictive analytics for identifying potential project risks.",

        tags: ["Python", "Pandas", "Scikit-learn", "XGBoost"],

        link: "https://github.com/SelanJaya/RiskPredictionML_SPPMS",
        linkText: "View project↗",

        details: {
            type: "Academic · Machine Learning Experiment",
            duration: "October 2025 – June 2026",
            role: "Machine Learning Experimentation",

            overview: "An experimental machine learning component associated with SPMMS, exploring the use of predictive analytics to identify potential project risks and support project management decisions.",

            problem: "Project management risks can affect milestone completion and project progress. Predictive analytics was explored as a potential approach to identify risk patterns from project-related data.",

            objective: "Investigate the feasibility of applying machine learning techniques to project-related data for risk prediction.",

            users: "Intended to support project managers in identifying potential project risks.",

            responsibilities: [
                "Explored project-related datasets for machine learning experimentation",
                "Performed data processing and preparation using Pandas",
                "Experimented with Scikit-learn and XGBoost",
                "Investigated the feasibility of predictive modelling for project risk analysis"
            ],

            frontend: "The machine learning component was explored independently from the main SPMMS user interface.",

            backend: "Python-based data processing and machine learning experimentation.",

            integrations: "Experimental machine learning component associated with the Smart Project Milestone Management System.",

            stack: {
                languages: "Python",
                frameworks: "Scikit-learn, XGBoost",
                database: "Project-related dataset",
                apis: "Experimental predictive modelling",
                tools: "Pandas, Jupyter Notebook"
            },

            featureDetails: [
                {
                    name: "Data Preparation",
                    description: "Explored and processed project-related data using Pandas for machine learning experimentation."
                },
                {
                    name: "Predictive Modelling",
                    description: "Experimented with XGBoost and Scikit-learn to investigate potential project risk prediction."
                },
                {
                    name: "Risk Prediction Exploration",
                    description: "Investigated the potential use of machine learning to support project risk identification."
                }
            ],

            screenshots: [
                "Machine learning data preprocessing and experimentation",
                "XGBoost model experimentation"
            ],

            architecture: {
                description: "The experimental workflow involved dataset processing, feature preparation, and machine learning model experimentation using Python-based tools.",

                frontend: "No dedicated frontend was completed for the experimental ML component.",

                backend: "Python data processing and machine learning experimentation.",

                dataApi: "Project-related dataset used for model exploration.",

                diagramCaption: "Project Dataset → Pandas Processing → Model Experimentation → Risk Prediction Exploration"
            },

            challenge: "Processing a large dataset of approximately 985 MB resulted in memory-related issues during experimentation, affecting the feasibility of further model development.",

            approach: "Explored data processing and machine learning approaches using Pandas, Scikit-learn, and XGBoost while investigating the technical limitations encountered.",

            solution: "The ML component remained experimental. Development efforts were redirected toward completing the core SPMMS project management functionality.",

            learned: "Gained practical exposure to data preprocessing, machine learning experimentation, predictive analytics, and memory limitations when handling large datasets.",

            outcome: "Explored the feasibility of machine learning-based project risk prediction as an extension of SPMMS. The component was not completed as a fully deployed prediction feature.",

            skills: "Python, Pandas, Scikit-learn, XGBoost, data processing, machine learning experimentation, and problem-solving.",

            next: "Further optimize dataset processing, continue model experimentation, and evaluate the feasibility of integrating a prediction model into SPMMS."
        }
    },
];
