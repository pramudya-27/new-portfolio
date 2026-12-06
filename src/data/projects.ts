import type { ProjectItem } from '../types';

export const projectsList: ProjectItem[] = [
  // FEATURED PROJECTS
  {
    id: "sipedi-app",
    title: "SIPEDI",
    subtitle: "AI-Powered Digital Micro-Permit & Public Complaint Platform",
    category: "Artificial Intelligence",
    secondaryCategories: ["Backend", "DevOps"],
    projectType: "Full-Stack Smart Governance Platform",
    description: "An AI-powered Smart Governance platform built for Bali DigiFest 2026 featuring instant MSME business permitting (IUMK/NIB) with QR-verified PDFs, Midtrans Snap payments, a 24/7 anti-extortion complaint portal, and a bilingual AI public assistant.",
    detailedDescription: "SIPEDI (Sistem Informasi Perizinan & Pengaduan Digital) transforms micro-business licensing and public-order reporting into a unified, transparent, multi-domain digital ecosystem. Built with a decoupled React 19 + TypeScript frontend (serving isolated Citizen and Admin portals via Cloudflare DNS & Vercel Edge) and an asynchronous FastAPI backend hosted on Hugging Face Spaces Docker containers connected to Aiven Cloud MySQL 8.0 over SSL.",
    mainFeatures: [
      "Instant MSME permit submission (IUMK/NIB) with 16-digit NIK validation & One-Citizen-One-Active-Permit rule",
      "Transparent retribution tiers (1-month free trial or 3/6/12-month paid plans) & versioned permit renewal keeping the same registration ID",
      "Automated legal PDF permit generation (ReportLab) with embedded QR code verification & Brevo transactional emails",
      "Midtrans Snap payment gateway (QRIS, GoPay, ShopeePay, Virtual Accounts) with SHA-512 webhook signature validation & idempotency",
      "24/7 Public Order & Anti-Extortion (Saber Pungli) complaint reporting with Cloudinary media upload, officer dispatch, and public ticket tracking",
      "Bilingual (ID/EN) AI Smart Public Assistant via OpenRouter LLM with quick actions for regulatory guidance",
      "Hyper-speed async architecture (<2–4s) using FastAPI BackgroundTasks, 1x atomic DB commits, and isolated Citizen/Admin multi-domain routing"
    ],
    engineeringFocus: [
      "FastAPI Async & BackgroundTasks",
      "Multi-Domain Cloud Architecture",
      "Payment Gateway Webhook Security",
      "AI Public Assistant Integration",
      "Automated QR-Verified PDF Generation",
      "Docker & Cloud Deployment"
    ],
    techStack: [
      "Python", "FastAPI", "React 19", "TypeScript", "Tailwind CSS", "SQLAlchemy 2.0", "Alembic", "MySQL 8.0", "Midtrans Snap", "ReportLab", "Cloudinary", "Brevo", "Zustand", "TanStack Query", "Docker", "Vercel", "Cloudflare"
    ],
    githubUrl: "https://github.com/pramudya-27/sipedi-app.git",
    liveDemoUrl: "https://sipedi.daimyo-lab.me",
    additionalLinks: [
      { label: "Admin Portal", url: "https://admin.daimyo-lab.me", type: "admin" },
      { label: "FastAPI Swagger Docs", url: "https://daimyo27-sipedi-backend.hf.space/docs", type: "docs" }
    ],
    isFeatured: true
  },
  {
    id: "retail-dw-etl",
    title: "End-to-End Retail Data Warehouse & ETL",
    subtitle: "Kimball Star Schema DW & High-Throughput Python–MySQL ETL (526K+ Rows)",
    category: "Data Engineering",
    secondaryCategories: ["Backend"],
    projectType: "Data Engineering & BI Pipeline",
    description: "An enterprise-grade modular Python and MySQL 8.0 ETL pipeline transforming 526,052+ multi-country e-commerce transactions into a Kimball Star Schema Data Warehouse with 100% automated reconciliation.",
    detailedDescription: "Built following Ralph Kimball's Dimensional Modeling methodology, this production-ready ETL pipeline extracts, validates, transforms, and loads over 526,000 retail invoice lines into a normalized Star Schema (`fact_sales` linked to `dim_date`, `dim_product`, `dim_customer`, and `dim_country`). It solves real-world data engineering challenges including missing customer identifiers, case-sensitive SKU collisions, and high-throughput batch loading for OLAP/BI analytics.",
    mainFeatures: [
      "Kimball Star Schema architecture (`fact_sales` + 4 dimension tables) with strict Primary/Foreign Key referential integrity",
      "Zero Data Loss via Kimball Unknown Dimension Member (`CustomerKey = 1`), preserving 133,320 guest/anonymous transactions (25.3% of revenue)",
      "Case-sensitive `StockCode` collision resolution using `utf8mb4_bin` binary collation across all 3,941 distinct catalog products",
      "High-throughput chunked bulk loading (`BATCH_SIZE = 20,000` via PyMySQL tuple generators) ingesting 526,052 rows in ~60 seconds (~8,500 rows/sec)",
      "Automated end-to-end data reconciliation audit verifying row counts, total quantity (5.64M), GrossSales (10.64M), unique entities, and 0 orphan FKs",
      "Modular Extract, Transform, Load orchestration (`main.py`, `extract.py`, `transform.py`, `load.py`) plus ready-to-run BI SQL queries (`validation_queries.sql`)"
    ],
    engineeringFocus: [
      "Kimball Dimensional Modeling",
      "High-Throughput Batch ETL",
      "Data Quality & Reconciliation Audits",
      "Relational Schema & Collation Tuning",
      "OLAP & BI Analytics Readiness"
    ],
    techStack: [
      "Python", "MySQL 8.0", "Pandas", "NumPy", "SQLAlchemy 2.0", "PyMySQL", "Kimball Star Schema", "ETL", "SQL Analytics"
    ],
    githubUrl: "https://github.com/pramudya-27/End-to-End_Retail_DW_ETL.git",
    isFeatured: true
  },
  {
    id: "marketplace-review-intelligence",
    title: "Marketplace Review Intelligence",
    subtitle: "SaaS AI-Powered E-Commerce Aspect Sentiment & Health Platform",
    category: "Artificial Intelligence",
    secondaryCategories: ["Backend"],
    projectType: "Full-Stack SaaS AI Platform",
    description: "A SaaS BI platform that ingests customer reviews from Shopee, Tokopedia, and Lazada, running aspect-based sentiment analysis and AI recommendations via Google Gemini 3.5 Flash.",
    detailedDescription: "Marketplace Review Intelligence is an end-to-end full-stack SaaS platform designed for sellers and brand managers. It ingests live customer reviews across Southeast Asian marketplaces using multi-connector scrapers (`curl_cffi`, Syphoon API), calculates an objective Product Health Score & Priority Engine across 15 operational severity aspects, and generates executive action summaries using Google Gemini 3.5 Flash with multi-model cascade LLM fallbacks (Gemini Flash -> Gemini Flash-Lite -> Qwen 3.7).",
    mainFeatures: [
      "Multi-Marketplace ingestion connectors for Shopee, Tokopedia, & Lazada",
      "Product Health Score (0–100) & objective rating breakdown formulas",
      "Deterministic Priority Engine for 15 operational severity aspects",
      "Google Gemini 3.5 Flash AI Executive Summary & tactical action plans (100% Bahasa Indonesia)",
      "Cascade LLM fallback router (Gemini 3.5 Flash -> Flash-Lite -> Qwen 3.7 -> Deterministic)",
      "Interactive Review Explorer with keyword, rating, & sentiment filtering"
    ],
    engineeringFocus: [
      "Aspect-Based Sentiment Analysis (ABSA)",
      "Multi-Marketplace Ingestion Architecture",
      "LLM Cascade Fallback Routing",
      "FastAPI Async API Design",
      "Interactive React 19 BI Dashboard"
    ],
    techStack: [
      "Python", "FastAPI", "React 19", "TypeScript", "Tailwind CSS v4", "MySQL", "Google Gemini AI", "Qwen 3.7", "curl_cffi", "SQLAlchemy"
    ],
    githubUrl: "https://github.com/pramudya-27/marketplace-intelligence-review.git",
    isFeatured: true
  },
  {
    id: "car-reviews-llm-pipeline",
    title: "CarReview-LLM-Pipeline",
    subtitle: "Multi-Task Hugging Face NLP & LLM Customer Review Prototype",
    category: "Artificial Intelligence",
    projectType: "NLP & LLM Pipeline Project",
    description: "A multi-task NLP pipeline prototype for an automotive dealership ('Car-ing is sharing') built with Hugging Face Transformers and PyTorch for sentiment analysis, EN-to-ES translation, extractive QA, and summarization.",
    detailedDescription: "Designed to automate automotive customer feedback analysis and assist support agents, this pipeline chains four specialized pre-trained Hugging Face Transformer models with PyTorch inference and quantitative `evaluate` benchmarks covering sentiment classification (80% Accuracy, 0.857 F1), English-to-Spanish neural translation (0.602 BLEU), extractive question answering from raw start/end token logits, and concise ~50-token review summarization.",
    mainFeatures: [
      "Sentiment Classification with `distilbert-base-uncased-finetuned-sst-2-english`, benchmarked using Accuracy (0.80) and F1 Score (0.857)",
      "English-to-Spanish Neural Machine Translation using `Helsinki-NLP/opus-mt-en-es`, evaluated against reference translations via BLEU (0.602)",
      "Extractive Question Answering via `deepset/minilm-uncased-squad2` using low-level PyTorch `AutoTokenizer` & logit span decoding",
      "Abstractive Review Summarization using `cnicu/t5-small-booksum` producing concise ~50-token summaries",
      "Reproducible end-to-end evaluation workflow powered by Hugging Face `evaluate` and Pandas"
    ],
    engineeringFocus: [
      "Multi-Task NLP Pipelines",
      "Hugging Face Transformers",
      "PyTorch Model Inference",
      "NLP Evaluation Metrics (F1, BLEU)",
      "Extractive QA & Summarization"
    ],
    techStack: [
      "Python", "PyTorch", "Hugging Face Transformers", "Evaluate", "DistilBERT", "MarianMT", "MiniLM", "T5", "Pandas", "NLP"
    ],
    githubUrl: "https://github.com/pramudya-27/car-reviews-llm-pipeline.git",
    isFeatured: true
  },
  {
    id: "n8n-ai-poster-generator",
    title: "AI Product Poster Edit Generator",
    subtitle: "n8n Multimodal Vision, pgvector RAG & Wan 2.7 Poster Pipeline",
    category: "Artificial Intelligence",
    secondaryCategories: ["Backend"],
    projectType: "AI Automation Workflow",
    description: "Automated e-commerce motorcycle spare-part poster generation workflow built on n8n using Telegram Bot, Gemini Vision, Gemini Embedding, PostgreSQL pgvector RAG, and Wan 2.7 Image Editing.",
    detailedDescription: "An end-to-end multimodal AI automation pipeline orchestrated in n8n with custom JavaScript Code nodes. When a user sends a motorcycle spare-part photo via Telegram, the workflow converts it to Base64, extracts structured product metadata JSON via Gemini Vision (`gemini-3.6-flash`), generates embeddings with `gemini-embedding-2` to match catalog entries in PostgreSQL `pgvector` using weighted RAG ranking (prioritizing part numbers, brands, and models), and invokes Alibaba Cloud DashScope's `wan2.7-image` model to generate 2K 1:1 branded marketplace posters delivered straight back to Telegram.",
    mainFeatures: [
      "Telegram Bot trigger with automatic binary photo download, Base64 encoding, and error notification fallback",
      "Gemini Vision (`gemini-3.6-flash`) structured JSON extraction of product name, brand, category, model, part number, and visible text",
      "Gemini Embedding (`gemini-embedding-2`) + PostgreSQL `pgvector` storage and catalog candidate retrieval",
      "Custom weighted RAG Ranking engine scoring exact part number, brand, product name, category, and type matches",
      "Dynamic Wan 2.7 (`wan2.7-image` via DashScope) prompt builder generating 2K 1:1 posters with brand logo badge, '100% ORIGINAL' stamp, typography, and product preservation",
      "Automated image download and instant delivery back to the user's Telegram chat"
    ],
    engineeringFocus: [
      "n8n Workflow Orchestration",
      "Multimodal Vision & Image Editing",
      "pgvector Embeddings & Weighted RAG",
      "Structured JSON Prompt Engineering",
      "Fault-Tolerant Bot Automation"
    ],
    techStack: [
      "n8n", "JavaScript", "Gemini Vision", "Gemini Embedding", "PostgreSQL", "pgvector", "RAG", "Wan 2.7 (DashScope)", "Telegram Bot API"
    ],
    githubUrl: "https://github.com/pramudya-27/n8n-ai-poster-editing-generate.git",
    isFeatured: true
  },
  {
    id: "pans-company-profile",
    title: "PANS Company Profile & Headless CMS",
    subtitle: "Next.js 16 Corporate Portal & Strapi v5 Headless CMS for PT Patra Niaga Sinuraya",
    category: "Backend",
    projectType: "Full-Stack Web & Headless CMS",
    description: "A decoupled corporate web portal and Strapi v5 Headless CMS for PT Patra Niaga Sinuraya (construction & general contracting), built with Next.js 16, React 19, TypeScript, GSAP, and MySQL.",
    detailedDescription: "Engineered with a strict architectural separation across dedicated repository branches (`fe` and `cms`), the PANS platform pairs a high-craft Next.js 16 App Router public website (enhanced with GSAP motion, Lenis smooth scrolling, SEO metadata, and JSON-LD structured schema) with a Strapi v5 TypeScript Headless CMS backed by MySQL to manage services, construction project portfolios, blog articles, authors, categories, tags, and client inquiries.",
    mainFeatures: [
      "Next.js 16 (App Router) & React 19 corporate showcase with GSAP animations, Lenis smooth scroll, and interactive Lightbox project gallery",
      "Strapi v5 Headless CMS backed by MySQL (`mysql2`) with custom content types: `service`, `project`, `blog-post`, `author`, `category`, `tag`, and `inquiry`",
      "Dynamic `[slug]` detail pages for construction portfolio projects and blog articles fetched via centralized Strapi REST API helpers",
      "Client contact & project inquiry submission pipeline posting directly to Strapi CMS collections",
      "Technical SEO implementation including structured JSON-LD schema, `sitemap.xml`, and `robots.txt`",
      "Clean multi-branch repository architecture separating `main` docs, `fe` Next.js storefront, and `cms` Strapi backend"
    ],
    engineeringFocus: [
      "Headless CMS Architecture (Strapi v5)",
      "Next.js 16 App Router & SSR/SEO",
      "RESTful Content API Integration",
      "MySQL Relational Content Modeling",
      "Decoupled Git Branching Strategy"
    ],
    techStack: [
      "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "GSAP", "Lenis", "Strapi v5", "MySQL", "REST API", "Git"
    ],
    githubUrl: "https://github.com/pramudya-27/pans-company-profile.git",
    isFeatured: true
  },
  {
    id: "pintartani-ai",
    title: "PintarTani AI",
    subtitle: "AI Digital Assistant for Agriculture & Harvest Optimization",
    category: "Artificial Intelligence",
    secondaryCategories: ["Backend"],
    projectType: "AI & Agritech Project",
    description: "An AI-powered agricultural digital assistant designed for Indonesian farmers, featuring real-time market price checking, weather forecasting, land and fertilizer analysis, and crop yield prediction.",
    detailedDescription: "PintarTani AI leverages Large Language Models (LLM), FastAPI backend services, React frontend, MySQL database, and Docker containerization to deliver actionable agricultural decision-making tools. Farmers can analyze land conditions, receive fertilizer recommendations, track real-time crop market prices, and predict harvest outcomes to strengthen national food security.",
    mainFeatures: [
      "AI digital assistant powered by Large Language Models (LLM)",
      "Real-time agricultural market price checking & weather forecasting",
      "Land condition analysis and fertilizer requirement recommendations",
      "Crop yield & harvest prediction decision-making algorithms",
      "FastAPI backend microservice architecture with Docker containerization",
      "Interactive React.js web interface & structured MySQL database"
    ],
    engineeringFocus: [
      "Large Language Models (LLM)",
      "AI Inference API Architecture",
      "FastAPI Backend",
      "Agricultural Data Analytics",
      "Docker Containerization"
    ],
    techStack: [
      "Python", "FastAPI", "React.js", "MySQL", "Large Language Models (LLM)", "Docker"
    ],
    githubUrl: "https://github.com/pramudya-27/pintartani-fix.git",
    isFeatured: true
  },
  {
    id: "nyawitai",
    title: "NyawitAI",
    category: "Artificial Intelligence",
    secondaryCategories: ["Backend"],
    projectType: "Capstone and Team Project",
    description: "An AI-powered palm tree health monitoring platform designed to help manage tree health conditions through image-based detection, reporting, and organization-level monitoring.",
    detailedDescription: "The platform combines a React TypeScript frontend, FastAPI backend, MySQL database, WebSocket communication, and a RetinaNet-based computer vision model. It provides organization management, image inference, tree health analytics, variable-rate recommendations, activity logs, and report generation.",
    mainFeatures: [
      "Image-based palm tree health detection",
      "Health classes: Healthy, Small, Yellowing, and Dead",
      "Authentication and role-based access (Admin & User roles)",
      "Organization creation, joining, invitation code, and member approval",
      "Tree health dashboard with pie and bar charts",
      "Block-based monitoring and variable-rate application recommendations",
      "Activity logs, reporting, and PDF/Excel export",
      "WebSocket real-time communication & Docker-ready application structure"
    ],
    engineeringFocus: [
      "AI model integration",
      "Backend API architecture",
      "Database design",
      "Authentication & Role-based Access",
      "Real-time communication",
      "Reporting and analytics"
    ],
    techStack: [
      "Python", "FastAPI", "React", "TypeScript", "MySQL", "SQLAlchemy", "Alembic", "TensorFlow", "KerasCV", "RetinaNet", "Docker", "WebSocket"
    ],
    githubUrl: "https://github.com/capstone-nyawit/capstone-pijak-analisis-sawit.git",
    isFeatured: true
  },
  {
    id: "iot-air-quality",
    title: "IoT Air Quality Monitoring",
    category: "IoT",
    secondaryCategories: ["Networking", "Backend"],
    projectType: "Academic IoT Project",
    description: "A real-time air-quality monitoring system that collects environmental data from sensors and sends it to a web dashboard through secure MQTT communication.",
    detailedDescription: "The system uses an ESP8266 microcontroller, DHT22 sensor, MQ135 air-quality sensor, and buzzer. Sensor readings are published through HiveMQ Cloud using MQTT over TLS. A Flask backend subscribes to the MQTT topic and provides real-time data to a web monitoring dashboard.",
    mainFeatures: [
      "Temperature & Humidity monitoring",
      "Air-quality and smoke detection",
      "Automatic buzzer warning on high threshold",
      "MQTT real-time communication via HiveMQ Cloud",
      "TLS encrypted connection on port 8883",
      "Flask backend subscriber & real-time web dashboard",
      "Device connection status & sensor/buzzer status display"
    ],
    engineeringFocus: [
      "IoT communication protocols",
      "MQTT networking & HiveMQ Cloud integration",
      "Sensor integration (DHT22, MQ135)",
      "Backend data subscriber & processing",
      "Real-time dashboard monitoring"
    ],
    techStack: [
      "ESP8266", "Wemos D1", "DHT22", "MQ135", "MQTT", "HiveMQ Cloud", "Flask", "Python", "HTML", "CSS", "JavaScript", "IoT Sensors"
    ],
    githubUrl: "https://github.com/pramudya-27/airguard-iot.git",
    isFeatured: true
  },
  {
    id: "arduino-parking-system",
    title: "Arduino-Based Residential Parking System",
    subtitle: "Smart Automated Gate & Vehicle Detection System",
    category: "IoT",
    projectType: "IoT & Hardware Simulation Project",
    description: "An automated residential parking management system built with Arduino and C++ that manages gate access, vehicle detection, and real-time parking slot availability.",
    detailedDescription: "The system uses ultrasonic/infrared sensors for vehicle detection, servo motors for automated barrier gate operation, LCD displays for available parking slot tracking, and audio-visual buzzer indicators. Designed with C++ and tested interactively via the Wokwi online hardware simulator.",
    mainFeatures: [
      "Real-time vehicle detection & automated barrier gate control",
      "Available parking slot count display on LCD screen",
      "Sensor-triggered entry and exit authorization workflow",
      "Audio-visual status feedback using LEDs and buzzer",
      "Interactive online hardware simulation on Wokwi"
    ],
    engineeringFocus: [
      "Embedded Hardware Logic",
      "Microcontroller Programming",
      "Sensor & Servo Integration",
      "Interactive Hardware Simulation"
    ],
    techStack: [
      "Arduino", "C++", "Internet of Things (IoT)", "Wokwi Simulator", "Embedded Systems", "Sensors & Servos"
    ],
    liveDemoUrl: "https://wokwi.com/projects/448929743972933633",
    isFeatured: true
  },
  {
    id: "karsa-jobs",
    title: "Karsa Jobs",
    subtitle: "Microservices Architecture Implementation",
    category: "Backend",
    projectType: "Personal Project",
    description: "A job platform backend implementation designed around a microservices architecture to separate application responsibilities and improve service maintainability.",
    detailedDescription: "Built with a microservices-first mindset to decouple core services such as authentication, job postings, and application processing into scalable independent modules.",
    mainFeatures: [
      "Microservices architecture separation",
      "Decoupled backend service modules",
      "Containerized deployment configuration",
      "RESTful service interfaces"
    ],
    engineeringFocus: [
      "Microservices Architecture",
      "Backend Service Separation",
      "Docker Containerization",
      "API Design"
    ],
    techStack: [
      "Microservices", "Backend Development", "API", "Docker", "Service Architecture"
    ],
    githubUrl: "https://github.com/pramudya-27/karsa-jobs-microservices-implementation.git",
    isFeatured: true
  },
  {
    id: "wine-quality",
    title: "WineQuality",
    subtitle: "MLOps Pipeline Project",
    category: "Artificial Intelligence",
    projectType: "Machine Learning Project",
    description: "A machine learning and MLOps project that demonstrates a structured workflow for developing, tracking, and managing a wine-quality prediction model.",
    detailedDescription: "Includes reproducible data processing, model training routines, metric tracking, and lifecycle management for machine learning experiments.",
    mainFeatures: [
      "Structured MLOps workflow",
      "Data preprocessing and feature engineering",
      "Machine learning model training and evaluation",
      "Automated pipeline steps"
    ],
    engineeringFocus: [
      "MLOps Workflow",
      "Machine Learning Lifecycle",
      "Data Processing",
      "Model Evaluation"
    ],
    techStack: [
      "Python", "Machine Learning", "MLOps", "Data Processing", "Model Pipeline"
    ],
    githubUrl: "https://github.com/pramudya-27/WineQuality-MLOps.git",
    isFeatured: true
  },
  {
    id: "devops-capstone",
    title: "DevOps Capstone Project",
    subtitle: "IBM DevOps and Software Engineering",
    category: "DevOps",
    projectType: "Course Capstone Project",
    description: "A DevOps capstone project completed as part of an IBM learning program, demonstrating software delivery workflows, application operations, and modern development practices.",
    detailedDescription: "Demonstrates continuous integration, automated testing, containerization, and cloud-ready application delivery workflows following modern software engineering practices.",
    mainFeatures: [
      "Continuous Integration & Continuous Delivery (CI/CD)",
      "Application containerization",
      "Automated testing integration",
      "Software delivery workflow configuration"
    ],
    engineeringFocus: [
      "DevOps Automation",
      "CI/CD Pipelines",
      "Containerization",
      "Cloud & Software Engineering"
    ],
    techStack: [
      "DevOps", "CI/CD", "Cloud", "Containerization", "Software Engineering"
    ],
    githubUrl: "https://github.com/pramudya-27/devops-capstone-project",
    isFeatured: true
  },
  {
    id: "ecommerce-golang",
    title: "Web E-Commerce API with Golang",
    category: "Backend",
    projectType: "Project-Based Internship",
    description: "A backend system for an e-commerce application developed using Golang with a clean architecture approach.",
    detailedDescription: "Focuses on building a maintainable, high-performance RESTful API using Golang layered architecture (models, repositories, services, middleware) and clean database integration.",
    mainFeatures: [
      "RESTful API design in Golang",
      "Layered Clean Architecture (Models, Repositories, Services, Middleware)",
      "Database integration & queries",
      "Authentication and backend business logic"
    ],
    engineeringFocus: [
      "Golang API Architecture",
      "Clean Architecture",
      "Database Integration",
      "Authentication & Middleware"
    ],
    techStack: [
      "Golang", "REST API", "Clean Architecture", "Database", "Git"
    ],
    githubUrl: "https://github.com/pramudya-27/mini-project-evermos.git",
    isFeatured: true
  },

  // MORE PROJECTS
  {
    id: "customer-purchase-prediction",
    title: "Customer Purchase Prediction",
    subtitle: "PyTorch Binary Classification Neural Network for E-Commerce",
    category: "Artificial Intelligence",
    projectType: "Deep Learning & Predictive Modeling",
    description: "An end-to-end e-commerce conversion prediction pipeline for RetailTech Solutions featuring structured missing-value cleaning, MinMax/One-Hot feature engineering, and a custom PyTorch neural network.",
    detailedDescription: "Built to help e-commerce marketing teams identify high-intent shoppers from session browsing behavior, this project spans three structured stages: domain-specific data cleaning (`raw_customer_data.csv` -> `clean_data`), neural-network-ready preprocessing with `MinMaxScaler` and `pd.get_dummies` One-Hot Encoding (`model_feature_set`), and a custom PyTorch `PurchasePredictor` binary classifier trained with `BCELoss` and `Adam` to predict purchase probabilities on validation sessions.",
    mainFeatures: [
      "Domain-specific missing-value imputation (median `time_spent`, mean `pages_viewed`, 0 `basket_value`, `'Unknown'` device, `'New'` customer) with strict schema typing",
      "Feature engineering pipeline applying `MinMaxScaler` (0–1) to numerical session features and `pd.get_dummies` One-Hot Encoding to categorical attributes",
      "Custom PyTorch `nn.Module` (`PurchasePredictor`) with an 8-unit ReLU hidden layer and Sigmoid binary classification output",
      "Supervised training loop using Binary Cross Entropy Loss (`BCELoss`) and `Adam` optimizer (`lr=0.01`, 100 epochs)",
      "Thresholded (`>= 0.5`) validation inference pipeline exporting structured `validation_predictions` (`customer_id`, `purchase`)"
    ],
    engineeringFocus: [
      "PyTorch Neural Networks",
      "Tabular Data Cleaning & Imputation",
      "Feature Scaling & Encoding",
      "Binary Classification Modeling",
      "E-Commerce Behavioral Analytics"
    ],
    techStack: [
      "Python", "PyTorch", "Scikit-learn", "Pandas", "Neural Networks", "Feature Engineering", "Binary Classification"
    ],
    githubUrl: "https://github.com/pramudya-27/customer-purchase-prediction.git",
    isFeatured: false
  },
  {
    id: "d-course",
    title: "D-Course",
    subtitle: "Online Learning Platform with Laravel",
    category: "Backend",
    projectType: "Web Application Project",
    description: "A web-based e-learning platform where users can browse courses, contact administrators, and submit purchase requests. Administrators can manage courses, users, messages, and purchase requests.",
    detailedDescription: "Full-featured CRUD application built with Laravel MVC, featuring admin dashboard controls, user request workflows, and custom styling.",
    mainFeatures: [
      "Course browsing and details",
      "User messages and inquiry handling",
      "Course purchase requests workflow",
      "Admin dashboard for managing courses, users, and transactions",
      "Complete CRUD functionality"
    ],
    engineeringFocus: [
      "Laravel MVC Architecture",
      "Database Schema Design",
      "Admin Dashboard Control",
      "CRUD Workflows"
    ],
    techStack: [
      "Laravel", "PHP", "MySQL", "Blade", "Bootstrap", "Vite", "GitHub"
    ],
    githubUrl: "https://github.com/pramudya-27/e-course_web.git",
    isFeatured: false
  },
  {
    id: "virtualbox-server",
    title: "Web Server & Database on VirtualBox",
    category: "Networking",
    projectType: "Simulated Infrastructure Project",
    description: "A simulated infrastructure project that configures an Ubuntu Server virtual machine as an internal web and database server for a fictional company.",
    detailedDescription: "Configured network interfaces, IP addressing, LAMP stack (Linux, Apache2, MySQL, PHP), and secure administrative client access within a virtualized network environment.",
    mainFeatures: [
      "Virtual Machine setup and network topology configuration",
      "Ubuntu Server administration and hardening",
      "Apache2 web server installation and host configuration",
      "MySQL database installation and security configuration",
      "PHP integration & Client access validation via IP addressing"
    ],
    engineeringFocus: [
      "Network Infrastructure Simulation",
      "Linux Server Administration",
      "LAMP Stack Configuration",
      "IP Addressing & Access Control"
    ],
    techStack: [
      "VirtualBox", "Ubuntu Server", "Apache2", "MySQL", "PHP", "Networking", "Linux"
    ],
    caseStudyUrl: "https://daimyo-blog.notion.site/Setting-Up-a-Web-Server-Database-in-VirtualBox-with-Ubuntu-Server-77c571388e9e822283de81d018383355",
    isFeatured: false
  },
  {
    id: "jenkins-cicd-react",
    title: "Automated CI/CD Pipeline for React",
    category: "DevOps",
    projectType: "DevOps Automation Project",
    description: "A CI/CD automation project that uses Jenkins to automate the build, test, and deployment stages of a React application.",
    detailedDescription: "Implemented a Jenkins pipeline connected to Git webhooks, enabling automated execution of linting, testing, building, and deployment scripts upon code pushes.",
    mainFeatures: [
      "Jenkins automation pipeline creation",
      "Git repository integration",
      "Automated build execution with Node.js scripts",
      "Automated test steps",
      "Deployment workflow and pipeline status monitoring"
    ],
    engineeringFocus: [
      "CI/CD Pipeline Automation",
      "Jenkins Server Management",
      "Automated Build & Testing",
      "Shell Scripting & Deployment"
    ],
    techStack: [
      "Jenkins", "React", "Git", "Node.js", "Shell Script", "CI/CD"
    ],
    caseStudyUrl: "https://daimyo-blog.notion.site/Building-an-Automated-CI-CD-Pipeline-for-a-React-App-in-Jenkins-242571388e9e82afb140814c1d711e80",
    isFeatured: false
  },
  {
    id: "jendelabuku",
    title: "JendelaBuku",
    subtitle: "Ebook Education Android Application",
    category: "Mobile",
    projectType: "Mobile Application Project",
    description: "A mobile digital-library and adaptive-learning application developed using an offline-first Android architecture.",
    detailedDescription: "Developed natively in Kotlin using MVVM design pattern, Room database for offline persistence, Firebase for authentication/sync, and Retrofit for REST API requests.",
    mainFeatures: [
      "Offline-first reading experience with local SQLite/Room caching",
      "Local and cloud data synchronization",
      "Firebase Authentication & Firestore integration",
      "Reading progress tracking, XP gamification, and badges",
      "Google Books API integration & built-in PDF reader",
      "Missions, quizzes, and reading statistics"
    ],
    engineeringFocus: [
      "Offline-First Architecture",
      "MVVM Design Pattern",
      "Room Local Persistence",
      "Firebase Cloud Integration"
    ],
    techStack: [
      "Kotlin", "Android Native", "MVVM", "Room", "SQLite", "Firebase Firestore", "Firebase Authentication", "Retrofit", "Material Design"
    ],
    liveDemoUrl: "https://www.mediafire.com/file/x0k1xcpulx7cx2u/JendelaBuku.apk/file",
    isFeatured: false
  },
  {
    id: "roblox-sentiment",
    title: "Sentiment Analysis of Roblox App Reviews",
    category: "Artificial Intelligence",
    projectType: "Data Science & NLP Project",
    description: "A sentiment-analysis project that processes and classifies user reviews from the Roblox application.",
    detailedDescription: "Applies Natural Language Processing (NLP) techniques to clean user review text, extract features, and train classification models for sentiment categorization.",
    mainFeatures: [
      "Text preprocessing and cleaning pipeline",
      "Tokenization and stopword removal",
      "Feature extraction and vectorization",
      "Sentiment classification model training and evaluation"
    ],
    engineeringFocus: [
      "Natural Language Processing (NLP)",
      "Text Data Cleaning",
      "Machine Learning Classification",
      "Data Evaluation"
    ],
    techStack: [
      "Python", "Natural Language Processing", "Sentiment Analysis", "Data Processing", "Machine Learning"
    ],
    githubUrl: "https://github.com/pramudya-27/Sentiment-Analysis-of-Roblox-App-Reviews.git",
    isFeatured: false
  },
  {
    id: "footwear-vision",
    title: "FootWear Vision",
    subtitle: "Image Processing Project",
    category: "Artificial Intelligence",
    projectType: "Computer Vision Project",
    description: "An image-processing and computer-vision project focused on analyzing footwear images.",
    detailedDescription: "Uses OpenCV and Python for image preprocessing, feature detection, and visual analysis of footwear photos.",
    mainFeatures: [
      "Image normalization and filtering",
      "Feature extraction and edge detection",
      "Image analysis and object processing"
    ],
    engineeringFocus: [
      "Computer Vision Algorithms",
      "Image Processing Pipeline",
      "OpenCV Feature Extraction"
    ],
    techStack: [
      "Python", "Computer Vision", "Image Processing", "OpenCV"
    ],
    githubUrl: "https://github.com/pramudya-27/FootwearVision.git",
    isFeatured: false
  },
  {
    id: "fashion-etl",
    title: "Fashion Competitor Price Monitoring",
    subtitle: "ETL Pipeline Project",
    category: "Data Engineering",
    projectType: "Data Engineering Project",
    description: "An ETL pipeline project designed to collect, transform, and prepare fashion competitor pricing data for further monitoring and analysis.",
    detailedDescription: "Automates the extraction of price data from target sources, performs data validation and transformation, and loads structured data into analytical storage.",
    mainFeatures: [
      "Automated data extraction pipeline",
      "Data cleaning, normalization, and currency transformation",
      "Structured output loading for analytical query processing"
    ],
    engineeringFocus: [
      "ETL Pipeline Architecture",
      "Data Transformation & Cleaning",
      "Automated Processing"
    ],
    techStack: [
      "Python", "ETL", "Data Engineering", "Data Transformation", "Data Analysis"
    ],
    githubUrl: "https://github.com/pramudya-27/fashion-competitor-price-etl.git",
    isFeatured: false
  }
];
