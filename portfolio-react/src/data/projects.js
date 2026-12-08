export const projects = [
  {
    id: "e-procurement",
    title: "e-Procurement Application",
    meta: "Internship · PT Inspiro",
    status: "Enterprise",
    media: { type: "image", src: "assets/quickacq.png", alt: "e-Procurement Application logo", logo: true },
    description:
      "Contributed to the backend development of an internal e-procurement application using ASP.NET Web API with microservice architecture, supporting the company's purchasing and vendor management process.",
    tags: ["ASP.NET Web API", "Microservice", "PostgreSQL", "Postman"],
  },
  {
    id: "workflow-service",
    title: "Workflow Service Application",
    meta: "Internship · PT Inspiro",
    status: "Enterprise",
    media: { type: "image", src: "assets/quickflow.png", alt: "Workflow Service Application logo", logo: true },
    description:
      "Developed backend services for an internal workflow automation system using ASP.NET Web API with Clean Architecture, plus process automation built on the K2 Nintex platform for business process management.",
    tags: ["ASP.NET Web API", "Clean Architecture", "PostgreSQL", "K2 Nintex"],
  },
  {
    id: "telegram-stock-bot",
    title: "Telegram Bot — Stock Tracker",
    meta: "Freelance · PT Portus Prima Nusantara",
    status: "Live",
    live: true,
    media: { type: "video", src: "assets/sobatporto.mp4", alt: "Telegram stock tracker bot demo" },
    description:
      "Built an end-to-end Telegram bot for stock charts, screeners, and top-performing stock tracking. Integrated with third-party stock data APIs, deployed to a VPS, and maintained ongoing.",
    tags: ["Python", "Telegram Bot API", "VPS Deployment", "GitHub"],
  },
  {
    id: "gymme",
    title: "GymMe — Supplement Store",
    meta: "Team of 4 · Binus University",
    status: "Campus",
    media: { type: "image", src: "assets/gymme.png", alt: "GymMe website preview" },
    description:
      "Built a health supplement e-commerce website with the ASP.NET framework, focused on backend and database design. Supports two roles — customer (browse & purchase) and admin (manage products & orders).",
    tags: ["ASP.NET", "Full Stack", "Database Design"],
    links: [{ label: "View on GitHub", href: "https://github.com/VronyX/GymMe" }],
  },
  {
    id: "dicoding-microservices",
    title: "Microservices — Order & Shipping Service",
    meta: "Dicoding Indonesia · Final Project",
    status: "Certification",
    media: { type: "image", src: "assets/dicoding.png", alt: "Microservices Order & Shipping Service preview" },
    description:
      'Final project for the "Belajar Membangun Arsitektur Microservices" certification. Built order-service and shipping-service, connected through RabbitMQ for async communication, containerized and deployed to Kubernetes with Istio as the service mesh.',
    tags: ["Microservice", "RabbitMQ", "Kubernetes", "Istio", "Docker"],
  },
]