const cdn = (slug) => `https://cdn.simpleicons.org/${slug}/e7e9ee`

export const skills = [
  { name: "Python",     icon: cdn("python") },
  { name: ".NET Core",  icon: cdn("dotnet") },
  { name: "C#",         icon: "assets/csharp.svg" },
  { name: "JavaScript", icon: cdn("javascript") },
  { name: "React",      icon: cdn("react") },        // ← baru
  { name: "HTML",       icon: cdn("html5") },
  { name: "CSS",        icon: cdn("css") },
  { name: "PostgreSQL", icon: cdn("postgresql") },
  { name: "MySQL",      icon: cdn("mysql") },
  { name: "RabbitMQ",   icon: cdn("rabbitmq") },     // ← baru
  { name: "Docker",     icon: cdn("docker") },
  { name: "Postman",    icon: cdn("postman") },
  { name: "GitHub",     icon: cdn("github") },
  // Tanpa ikon: tampil sebagai teks
  { name: "Microservice",   subtitle: "Architecture" },
  { name: "Power Automate", subtitle: "Microsoft" },
  { name: "K2 Nintex",      subtitle: "Workflow" },  // ← baru
]