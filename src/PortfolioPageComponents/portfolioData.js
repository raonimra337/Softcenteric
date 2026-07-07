const portfolioData = [
{
  id: 1,
  title: "ScholarMe – AI Education Platform",
  category: "AI & Machine Learning",
  description:
    "AI-powered learning system with multilingual chat, notes, and flashcards.",
  image: "src/assets/portfolio-images/AI Education Platform.jpeg",
  tech: ["Python", "FastAPI", "React", "OpenAI", "AWS"],
},

{
  id: 2,
  title: "Liliho – Smart Hotel Booking",
  category: "AI & Machine Learning",
  description:
    "GPT-4o-powered hotel booking platform with RAG search, AI chat support, and seamless reservation management.",
  image: "src/assets/portfolio-images/AI2.png",
  tech: ["GPT-4o", "RAG", "React", "FastAPI", "AWS"],
},
 {
  id: 3,
  title: "Smart Poultry Farm",
  category: "Hardware (Arduino UNO)",
  description:
    "IoT-based poultry farm with real-time environmental monitoring and AI-powered disease detection.",
  image: "src/assets/portfolio-images/Hardware2.png",
  tech: ["Arduino UNO", "Firebase", "MobileNetV2"],
},

{
  id: 4,
  title: "Robot Car",
  category: "Hardware (Arduino UNO)",
  description:
    "Bluetooth-controlled robotic car with IR obstacle detection and ultrasonic distance sensing.",
  image: "src/assets/portfolio-images/Hardware3.png",
  tech: ["Arduino UNO", "IR Sensor", "Bluetooth Module"],
},

{
  id: 5,
  title: "Wireless Audio System",
  category: "Hardware (Arduino UNO)",
  description:
    "RF-based wireless audio transmitter and receiver built using Arduino for real-time audio communication.",
  image: "src/assets/portfolio-images/Hardware4.png",
  tech: ["RF Modules", "Microphone", "Arduino UNO"],
},

{
  id: 6,
  title: "Automatic Toll Plaza",
  category: "Hardware (Arduino UNO)",
  description:
    "Automated toll collection system using IR sensors, Bluetooth communication, and Python integration.",
  image: "src/assets/portfolio-images/hardware1.png",
  tech: ["Arduino UNO", "IR Sensor", "Python"],
},

{
  id: 7,
  title: "Facial Recognition System",
  category: "Computer Vision",
  description:
    "Real-time face detection and recognition system built using OpenCV and Python.",
  image: "src/assets/portfolio-images/Computer Vision.jpeg",
  tech: ["Python", "OpenCV"],
},

{
  id: 8,
  title: "Graph Visualization",
  category: "Computer Vision",
  description:
    "Interactive graph visualization application developed using Python and OpenCV for data representation.",
  image: "src/assets/portfolio-images/Computer Vision2.png",
  tech: ["Python", "OpenCV"],
},

{
  id: 9,
  title: "Hospital Network Design",
  category: "Networking & System Design",
  description:
    "Designed and configured a complete hospital network infrastructure with routing, VLAN segmentation, and secure communication.",
  image: "src/assets/portfolio-images/Networking & System Design.png",
  tech: ["Cisco", "Routing", "Subnetting"],
},

{
  id: 10,
  title: "LAN Configuration",
  category: "Networking & System Design",
  description:
    "Configured a static IP LAN with file sharing, remote desktop access (RDP), and reliable TCP/IP communication.",
  image: "src/assets/portfolio-images/network3.png",
  tech: ["Networking", "TCP/IP"],
},

{
  id: 11,
  title: "Network Quiz Game",
  category: "Networking & System Design",
  description:
    "LAN-based multiplayer quiz game developed using Python sockets with a Tkinter graphical interface.",
  image: "src/assets/portfolio-images/network2.png",
  tech: ["Python", "Socket Programming", "Tkinter"],
},

{
  id: 12,
  title: "Degree37",
  category: "Full Stack Web Apps",
  description:
    "Donor management portal featuring real-time dashboards, analytics, and efficient donation tracking.",
  image: "src/assets/portfolio-images/Full Stack Web Apps.png",
  tech: ["React", "Node.js", "Redux Toolkit"],
},

{
  id: 13,
  title: "Cue Health",
  category: "Full Stack Web Apps",
  description:
    "Healthcare management application with secure authentication, role-based access control, and patient management.",
  image: "src/assets/portfolio-images/web2.png",
  tech: ["React", "GraphQL", "MongoDB"],
},

{
  id: 14,
  title: "Right Farm",
  category: "Full Stack Web Apps",
  description:
    "Agricultural marketplace connecting farmers and buyers with JWT authentication and GraphQL APIs.",
  image: "src/assets/portfolio-images/web3.png",
  tech: ["React", "GraphQL", "MongoDB"],
},

{
  id: 15,
  title: "My Dog Care",
  category: "Full Stack Web Apps",
  description:
    "Pet care platform offering health tracking, appointment scheduling, and pet management features.",
  image: "src/assets/portfolio-images/web4.png",
  tech: ["React", "MongoDB"],
},

{
  id: 16,
  title: "Dubai Blocks",
  category: "Full Stack Web Apps",
  description:
    "Corporate product management system with backend integration, inventory management, and reporting.",
  image: "src/assets/portfolio-images/web5.png",
  tech: ["React", "Node.js", "MySQL"],
},

{
  id: 17,
  title: "FlavorWiki",
  category: "Full Stack Web Apps",
  description:
    "Data insights platform featuring interactive charts, analytics dashboards, and powerful data visualization.",
  image: "src/assets/portfolio-images/web6.png",
  tech: ["Next.js", "D3.js", "PostgreSQL"],
},

{
  id: 18,
  title: "MyTM Travels",
  category: "Laravel & PHP",
  description:
    "Unified platform for booking flights and bus tickets with real-time data integration and secure checkout.",
  image: "src/assets/portfolio-images/Laravel & PHP.png",
  tech: ["React", "Node.js", "MySQL"],
},

{
  id: 19,
  title: "Dillie Dr",
  category: "Laravel & PHP",
  description:
    "Cloud-based file storage and collaboration platform with secure document management similar to Google Drive.",
  image: "src/assets/portfolio-images/Laravel & PHP2.png",
  tech: ["React", "Node.js", "AWS"],
},

{
  id: 20,
  title: "PCO Car",
  category: "Laravel & PHP",
  description:
    "Vehicle rental platform that verifies drivers using MOT, insurance, and licensing before booking.",
  image: "src/assets/portfolio-images/Computer Vision.jpeg",
  tech: ["React", "Laravel", "MySQL"],
},

{
  id: 21,
  title: "365Care HRMS Portal",
  category: "Laravel & PHP",
  description:
    "HRMS platform for payroll, attendance, recruitment, employee management, and performance tracking.",
  image: "src/assets/portfolio-images/ui4.png",
  tech: ["React", "Laravel", "MySQL"],
},

{
  id: 22,
  title: "Bogathon",
  category: "Laravel & PHP",
  description:
    "Online event booking platform supporting individual, corporate, and multi-participant registrations.",
  image: "src/assets/portfolio-images/web4.png",
  tech: ["React", "Node.js", "MongoDB"],
},

{
  id: 23,
  title: "Luxury Charter",
  category: "Laravel & PHP",
  description:
    "Luxury yacht and boat booking platform with flexible packages, scheduling, and secure payments.",
  image: "src/assets/portfolio-images/ui1.png",
  tech: ["React", "Laravel", "Stripe"],
},

{
  id: 24,
  title: "Finnigo",
  category: "Laravel & PHP",
  description:
    "Modern invoicing and billing platform supporting multiple payment gateways and financial reporting.",
  image: "src/assets/portfolio-images/web6.png",
  tech: ["React", "Node.js", "PostgreSQL"],
},

{
  id: 25,
  title: "MyDogCare",
  category: "Laravel & PHP",
  description:
    "Pet care management platform for grooming, veterinary appointments, training, and scheduling.",
  image: "src/assets/portfolio-images/hardware1.png",
  tech: ["React", "Node.js", "MongoDB"],
},

{
  id: 26,
  title: "Dubai Blocks LLC",
  category: "Laravel & PHP",
  description:
    "Corporate website with product management, company profile, and inquiry management system.",
  image: "src/assets/HomePage-Images/c1.jpg",
  tech: ["React", "Node.js", "MySQL"],
},

{
  id: 27,
  title: "Restart Partners",
  category: "Laravel & PHP",
  description:
    "Digital platform supporting governments and non-profit organizations with economic development solutions.",
  image: "src/assets/HomePage-Images/c2.jpg",
  tech: ["React", "Laravel", "PostgreSQL"],
},

{
  id: 28,
  title: "Axipro",
  category: "Laravel & PHP",
  description:
    "CMS platform for course management, e-learning, student enrollment, and online payment processing.",
  image: "src/assets/HomePage-Images/saas.png",
  tech: ["React", "Laravel", "Stripe"],
},

{
  id: 29,
  title: "Plenum Tech",
  category: "Laravel & PHP",
  description:
    "Business automation platform offering ERP, CRM, AI-powered workflows, and enterprise management solutions.",
  image: "src/assets/HomePage-Images/c3.jpg",
  tech: ["React", "Node.js", "AI"],
},

{
  id: 30,
  title: "Janus",
  category: "Laravel & PHP",
  description:
    "Property maintenance planning platform with budgeting, scheduling, and asset management tools.",
  image: "src/assets/HomePage-Images/c2.jpg",
  tech: ["React", "Laravel", "PostgreSQL"],
},

{
  id: 31,
  title: "Coverlife",
  category: "Laravel & PHP",
  description:
    "Life insurance platform with premium calculators, policy management, and claim tracking.",
  image: "src/assets/HomePage-Images/retail.webp",
  tech: ["React", "Node.js", "MySQL"],
},

{
  id: 32,
  title: "Quick Lancer",
  category: "Laravel & PHP",
  description:
    "Freelancing marketplace with bidding, milestones, escrow payments, contracts, and project management.",
  image: "src/assets/HomePage-Images/c3.jpg",
  tech: ["React", "Node.js", "MongoDB"],
},

{
  id: 33,
  title: "Pond Beach Resort",
  category: "Laravel & PHP",
  description:
    "Resort reservation platform enabling guests to browse, book, and manage luxury accommodations.",
  image: "src/assets/HomePage-Images/productdev.webp",
  tech: ["React", "Laravel", "MySQL"],
},

{
  id: 34,
  title: "MCR Suite",
  category: "Corporate & SaaS Platforms",
  description:
    "Comprehensive security management suite with REST APIs for monitoring, user management, and system administration.",
  image: "src/assets/portfolio-images/saas1.png",
  tech: ["React", "Node.js", "MySQL"],
},

{
  id: 35,
  title: "HST (Healthdaq)",
  category: "Corporate & SaaS Platforms",
  description:
    "Healthcare analytics platform providing interactive dashboards, reporting, and data-driven insights.",
  image: "src/assets/portfolio-images/saas2.png",
  tech: ["React", "PostgreSQL"],
},

{
  id: 36,
  title: "KhelCourt",
  category: "Corporate & SaaS Platforms",
  description:
    "Sports court booking platform with real-time availability, scheduling, and live booking updates.",
  image: "src/assets/portfolio-images/saas3.png",
  tech: ["React", "Express.js", "API"],
},

{
  id: 37,
  title: "Pharma Partnering Summit",
  category: "Corporate & SaaS Platforms",
  description:
    "Event management and meeting coordination platform for pharmaceutical conferences with smart scheduling.",
  image: "src/assets/portfolio-images/saas4.png",
  tech: ["Next.js", "Node.js", "MySQL"],
},

{
  id: 38,
  title: "LoadKaro",
  category: "Frontend & UI",
  description:
    "Goods transport platform with live shipment tracking, order management, and logistics monitoring.",
  image: "src/assets/portfolio-images/ui1.png",
  tech: ["React", "Redux Toolkit"],
},

{
  id: 39,
  title: "RE/MAX",
  category: "Frontend & UI",
  description:
    "Responsive real estate platform for browsing, searching, and managing property listings.",
  image: "src/assets/portfolio-images/ui2.png",
  tech: ["Laravel", "Bootstrap"],
},

{
  id: 40,
  title: "YouTube Clone",
  category: "Frontend & UI",
  description:
    "Video streaming platform with Redux-powered state management, responsive UI, and media playback features.",
  image: "src/assets/portfolio-images/ui3.png",
  tech: ["React", "Redux", "CSS3"],
},

{
  id: 41,
  title: "Rawal – E-commerce Solution",
  category: "Frontend & UI",
  description:
    "Laravel-based e-commerce platform with a custom user interface, product catalog, and shopping cart functionality.",
  image: "src/assets/portfolio-images/ui4.png",
  tech: ["Laravel", "Bootstrap"],
},
];

export default portfolioData;