// Seed data loaded into SQLite the first time the server starts (when the projects table is empty).
// To change a project: edit it here, delete data/portfolio.db, and restart the server.

export default [
  {
    slug: "farmer-wellness",
    title: "Farmer Wellness Questionnaire",
    tagline: "A stress check-in tool that points farmers to the right support.",
    category: "Web",
    status: "In progress",
    context: "Senior capstone (team, real client)",
    role: "Full-stack developer on the capstone team",
    github_url: "https://github.com/memphis-iis/farmer-health",
    live_url: "",
    stack: ["Django", "JavaScript", "Docker", "GitHub Issues/PRs"],
    overview: [
      "Farmers log in securely, fill out a wellness and stress questionnaire as often as they want, and track their scores over time.",
      "Each result maps to a green, yellow, or red tier with matching resources. Red-tier results show crisis support such as the 988 Suicide & Crisis Lifeline.",
    ],
    highlights: [
      "Separate client and server architecture, with Django on the back end",
      "No third-party AI services, to keep sensitive answers private",
      "Team workflow: user stories become GitHub issues, one branch per issue, tests and docs required, peer-reviewed pull requests",
      "Will be hosted and maintained by the client's developers after handoff",
    ],
    images: [
      { src: "/images/projects/farmer-wellness-1.png", alt: "Farmer Wellness questionnaire start page" },
      { src: "/images/projects/farmer-wellness-2.png", alt: "Farmer Wellness survey question with answer choices" },
      { src: "/images/projects/farmer-wellness-3.png", alt: "Farmer Wellness progress dashboard showing wellness scores over time" },
    ],
  },
  {
    slug: "sports-rag",
    title: "Sports Rag Marketplace",
    tagline: "A marketplace for rare, authenticated sports collectibles.",
    category: "Web",
    status: "In progress",
    context: "Team project",
    role: "Owner of the Shopping Cart and Checkout / Order History features",
    github_url: "https://github.com/um-202680-comp-4081/project-SportsRag",
    live_url: "",
    stack: ["Ruby on Rails", "Devise", "JavaScript"],
    overview: [
      "Sports Rag lets one account both buy and sell collectibles. Every listing goes to an admin for review before it appears in the store.",
      "I built the shopping cart and the mock checkout flow, including the order history customers see after they buy.",
    ],
    highlights: [
      "User sign-up and login with Devise",
      "Admin review queue for submitted products",
      "Shopping cart management",
      "Mock checkout and an order history page",
    ],
    images: [
      { src: "/images/projects/sports-rag-1.png", alt: "Sports Rag products page with sport filters and collectible cards: a hockey jersey, signed puck, soccer jersey, and signed soccer ball" },
      { src: "/images/projects/sports-rag-2.png", alt: "Sports Rag checkout page with shipping fields, Stripe or mock card payment, and an order summary totaling $159.78" },
      { src: "/images/projects/sports-rag-3.png", alt: "Sports Rag home page banner reading Every Collectible Tells a Story with a Shop Now button" },
    ],
  },
  {
    slug: "wine-tasting",
    title: "Wine Tasting Voting App",
    tagline: "Live voting for wine tasting events, with admin approval.",
    category: "Web",
    status: "Complete",
    context: "Personal project",
    role: "Solo developer",
    github_url: "https://github.com/insp-dpl/wine-tasting",
    live_url: "",
    stack: ["Ruby on Rails", "Devise", "JavaScript"],
    overview: [
      "A Rails app for wine tasting events where guests vote in real time and admins approve submissions.",
      "Devise handles sign-up and login, and role-based permissions control what guests and admins can do.",
    ],
    highlights: [
      "Real-time voting with JavaScript",
      "Admin approval workflow",
      "User accounts with Devise",
      "Role-based permissions for guests and admins",
    ],
    images: [
      { src: "/images/projects/wine-tasting-1.png", alt: "Wine Tasting app wine listing page" },
      { src: "/images/projects/wine-tasting-2.png", alt: "Wine Tasting app form for requesting a wine" },
      { src: "/images/projects/wine-tasting-3.png", alt: "Wine Tasting app home page" },
    ],
  },
];