import ai1 from "../assets/portfolio-images/AI Education Platform.jpeg";
import ai2 from "../assets/portfolio-images/AI2.png";
import hardware2 from "../assets/portfolio-images/Hardware2.png";
import hardware3 from "../assets/portfolio-images/Hardware3.png";
import hardware4 from "../assets/portfolio-images/Hardware4.png";
import hardware1 from "../assets/portfolio-images/hardware1.png";

import cv1 from "../assets/portfolio-images/Computer Vision.jpeg";
import cv2 from "../assets/portfolio-images/Computer Vision2.png";

import network1 from "../assets/portfolio-images/Networking & System Design.png";
import network3 from "../assets/portfolio-images/network3.png";
import network2 from "../assets/portfolio-images/network2.png";

import web1 from "../assets/portfolio-images/Full Stack Web Apps.png";
import web2 from "../assets/portfolio-images/web2.png";
import web3 from "../assets/portfolio-images/web3.png";
import web4 from "../assets/portfolio-images/web4.png";
import web5 from "../assets/portfolio-images/web5.png";
import web6 from "../assets/portfolio-images/web6.png";

import laravelPhp1 from "../assets/portfolio-images/Laravel & PHP.png";
import laravelPhp2 from "../assets/portfolio-images/Laravel & PHP2.png";
import computerVision from "../assets/portfolio-images/Computer Vision.jpeg";
import ui4 from "../assets/portfolio-images/ui4.png";
// import web1 from "../assets/portfolio-images/web1.png";
import ui1 from "../assets/portfolio-images/ui1.png";
// import web6 from "../assets/portfolio-images/web6.png";
// import hardware1 from "../assets/portfolio-images/hardware1.png";

import c1 from "../assets/HomePage-Images/c1.jpg";
import c2 from "../assets/HomePage-Images/c2.jpg";
import c3 from "../assets/HomePage-Images/c3.jpg";
import saas from "../assets/HomePage-Images/saas.png";
import retail from "../assets/HomePage-Images/retail.webp";
import productdev from "../assets/HomePage-Images/productdev.webp";

import saas1 from "../assets/portfolio-images/saas1.png";
import saas2 from "../assets/portfolio-images/saas2.png";
import saas3 from "../assets/portfolio-images/saas3.png";
import saas4 from "../assets/portfolio-images/saas4.png";

// import ui1 from "../assets/portfolio-images/ui1.png";
import ui2 from "../assets/portfolio-images/ui2.png";
import ui3 from "../assets/portfolio-images/ui3.png";
// import ui4 from "../assets/portfolio-images/ui4.png";

const portfolioData = [
{
  id: 1,
  title: "ScholarMe – AI Education Platform",
  category: "AI & Machine Learning",
  description:
    "AI-powered learning system with multilingual chat, notes, and flashcards.",
  image: ai1,
  tech: ["Python", "FastAPI", "React", "OpenAI", "AWS"],
  link: "https://scholarme.com"
},

{
  id: 2,
  title: "Liliho – Smart Hotel Booking",
  category: "AI & Machine Learning",
  description:
    "GPT-4o-powered hotel booking platform with RAG search, AI chat support, and seamless reservation management.",
  image: ai2,
  tech: ["GPT-4o", "RAG", "React", "FastAPI", "AWS"],
  link: "https://liliho.com"
},
 {
  id: 3,
  title: "Smart Poultry Farm",
  category: "Hardware (Arduino UNO)",
  description:
    "IoT-based poultry farm with real-time environmental monitoring and AI-powered disease detection.",
  image: hardware2,
  tech: ["Arduino UNO", "Firebase", "MobileNetV2"],
  link: null
},

{
  id: 4,
  title: "Robot Car",
  category: "Hardware (Arduino UNO)",
  description:
    "Bluetooth-controlled robotic car with IR obstacle detection and ultrasonic distance sensing.",
  image: hardware3,
  tech: ["Arduino UNO", "IR Sensor", "Bluetooth Module"],
  link: null
},

{
  id: 5,
  title: "Wireless Audio System",
  category: "Hardware (Arduino UNO)",
  description:
    "RF-based wireless audio transmitter and receiver built using Arduino for real-time audio communication.",
  image: hardware4,
  tech: ["RF Modules", "Microphone", "Arduino UNO"],
  link: null
},

{
  id: 6,
  title: "Automatic Toll Plaza",
  category: "Hardware (Arduino UNO)",
  description:
    "Automated toll collection system using IR sensors, Bluetooth communication, and Python integration.",
  image: hardware1,
  tech: ["Arduino UNO", "IR Sensor", "Python"],
  link: null
},

{
  id: 7,
  title: "Facial Recognition System",
  category: "Computer Vision",
  description:
    "Real-time face detection and recognition system built using OpenCV and Python.",
  image: cv1,
  tech: ["Python", "OpenCV"],
  link: null
},

{
  id: 8,
  title: "Graph Visualization",
  category: "Computer Vision",
  description:
    "Interactive graph visualization application developed using Python and OpenCV for data representation.",
  image: cv2,
  tech: ["Python", "OpenCV"],
  link: null
},

{
  id: 9,
  title: "Hospital Network Design",
  category: "Networking & System Design",
  description:
    "Designed and configured a complete hospital network infrastructure with routing, VLAN segmentation, and secure communication.",
  image: network1,
  tech: ["Cisco", "Routing", "Subnetting"],
  link: null
},

{
  id: 10,
  title: "LAN Configuration",
  category: "Networking & System Design",
  description:
    "Configured a static IP LAN with file sharing, remote desktop access (RDP), and reliable TCP/IP communication.",
  image:  network2,
  tech: ["Networking", "TCP/IP"],
  link: null
},

{
  id: 11,
  title: "Network Quiz Game",
  category: "Networking & System Design",
  description:
    "LAN-based multiplayer quiz game developed using Python sockets with a Tkinter graphical interface.",
  image:  network3,
  tech: ["Python", "Socket Programming", "Tkinter"],
  link: null
},

{
  id: 12,
  title: "Degree37",
  category: "Full Stack Web Apps",
  description:
    "Donor management portal featuring real-time dashboards, analytics, and efficient donation tracking.",
  image: web1,
  tech: ["React", "Node.js", "Redux Toolkit"],
  link: "https://degree37.io/"
},

{
  id: 13,
  title: "Cue Health",
  category: "Full Stack Web Apps",
  description:
    "Healthcare management application with secure authentication, role-based access control, and patient management.",
  image: web2,
  tech: ["React", "GraphQL", "MongoDB"],
  link: null
},

{
  id: 14,
  title: "Right Farm",
  category: "Full Stack Web Apps",
  description:
    "Agricultural marketplace connecting farmers and buyers with JWT authentication and GraphQL APIs.",
  image:web3,
  tech: ["React", "GraphQL", "MongoDB"],
  link: null
},

{
  id: 15,
  title: "My Dog Care",
  category: "Full Stack Web Apps",
  description:
    "Pet care platform offering health tracking, appointment scheduling, and pet management features.",
  image: web4,
  tech: ["React", "MongoDB"],
  link: null
},

{
  id: 16,
  title: "Dubai Blocks",
  category: "Full Stack Web Apps",
  description:
    "Corporate product management system with backend integration, inventory management, and reporting.",
  image: web4,
  tech: ["React", "Node.js", "MySQL"],
  link: null
},

{
  id: 17,
  title: "FlavorWiki",
  category: "Full Stack Web Apps",
  description:
    "Data insights platform featuring interactive charts, analytics dashboards, and powerful data visualization.",
  image: web5,
  tech: ["Next.js", "D3.js", "PostgreSQL"],
  link: null
},

{
  id: 18,
  title: "MyTM Travels",
  category: "Laravel & PHP",
  description:
    "Unified platform for booking flights and bus tickets with real-time data integration and secure checkout.",
  image: laravelPhp1,
  tech: ["React", "Node.js", "MySQL"],
  link: "https://mytmtravels.com/"
},

{
  id: 19,
  title: "Dillie Dr",
  category: "Laravel & PHP",
  description:
    "Cloud-based file storage and collaboration platform with secure document management similar to Google Drive.",
  image: laravelPhp2,
  tech: ["React", "Node.js", "AWS"],
  link: "https://dilliedr.com/"
},

{
  id: 20,
  title: "PCO Car",
  category: "Laravel & PHP",
  description:
    "Vehicle rental platform that verifies drivers using MOT, insurance, and licensing before booking.",
  image: computerVision,
  tech: ["React", "Laravel", "MySQL"],
  link: "https://pcocar.com/"
},

{
  id: 21,
  title: "365Care HRMS Portal",
  category: "Laravel & PHP",
  description:
    "HRMS platform for payroll, attendance, recruitment, employee management, and performance tracking.",
  image: ui4,
  tech: ["React", "Laravel", "MySQL"],
  link: "https://hrms.365caregroup.com/login"
},

{
  id: 22,
  title: "Bogathon",
  category: "Laravel & PHP",
  description:
    "Online event booking platform supporting individual, corporate, and multi-participant registrations.",
  image: web4,
  tech: ["React", "Node.js", "MongoDB"],
  link: "https://bookings.bogathon.ie/"
},

{
  id: 23,
  title: "Luxury Charter",
  category: "Laravel & PHP",
  description:
    "Luxury yacht and boat booking platform with flexible packages, scheduling, and secure payments.",
  image: ui1,
  tech: ["React", "Laravel", "Stripe"],
  link: "https://luxurycharter.websitesupport.ie/"
},

{
  id: 24,
  title: "Finnigo",
  category: "Laravel & PHP",
  description:
    "Modern invoicing and billing platform supporting multiple payment gateways and financial reporting.",
  image: web6,
  tech: ["React", "Node.js", "PostgreSQL"],
  link: "http://finnigo.com/"
},

{
  id: 25,
  title: "MyDogCare",
  category: "Laravel & PHP",
  description:
    "Pet care management platform for grooming, veterinary appointments, training, and scheduling.",
  image: hardware1,
  tech: ["React", "Node.js", "MongoDB"],
  link: "https://mydogcare.com/"
},

{
  id: 26,
  title: "Dubai Blocks LLC",
  category: "Laravel & PHP",
  description:
    "Corporate website with product management, company profile, and inquiry management system.",
  image: c1,
  tech: ["React", "Node.js", "MySQL"],
  link: "https://dubaiblocks.com/"
},

{
  id: 27,
  title: "Restart Partners",
  category: "Laravel & PHP",
  description:
    "Digital platform supporting governments and non-profit organizations with economic development solutions.",
  image: c2,
  tech: ["React", "Laravel", "PostgreSQL"],
  link: "https://restart.us/"
},

{
  id: 28,
  title: "Axipro",
  category: "Laravel & PHP",
  description:
    "CMS platform for course management, e-learning, student enrollment, and online payment processing.",
  image: saas,
  tech: ["React", "Laravel", "Stripe"],
  link: "https://axipro.co/"
},

{
  id: 29,
  title: "Plenum Tech",
  category: "Laravel & PHP",
  description:
    "Business automation platform offering ERP, CRM, AI-powered workflows, and enterprise management solutions.",
  image: c3,
  tech: ["React", "Node.js", "AI"],
  link: "https://plenum-tech.com/"
},

{
  id: 30,
  title: "Janus",
  category: "Laravel & PHP",
  description:
    "Property maintenance planning platform with budgeting, scheduling, and asset management tools.",
  image: c2,
  tech: ["React", "Laravel", "PostgreSQL"],
  link: "https://dinunderhallsplan.se/"
},

{
  id: 31,
  title: "Coverlife",
  category: "Laravel & PHP",
  description:
    "Life insurance platform with premium calculators, policy management, and claim tracking.",
  image: retail,
  tech: ["React", "Node.js", "MySQL"],
  link: "https://coveralife.com/"
},

{
  id: 32,
  title: "Quick Lancer",
  category: "Laravel & PHP",
  description:
    "Freelancing marketplace with bidding, milestones, escrow payments, contracts, and project management.",
  image: c3,
  tech: ["React", "Node.js", "MongoDB"],
  link: "https://www.hugedomains.com/"
},

{
  id: 33,
  title: "Pond Beach Resort",
  category: "Laravel & PHP",
  description:
    "Resort reservation platform enabling guests to browse, book, and manage luxury accommodations.",
  image: productdev,
  tech: ["React", "Laravel", "MySQL"],
  link: "https://bookings.pondbeachresort.ie/"
},
{
  id: 34,
  title: "MCR Suite",
  category: "Corporate & SaaS Platforms",
  description:
    "Comprehensive security management suite with REST APIs for monitoring, user management, and system administration.",
  image: saas1,
  tech: ["React", "Node.js", "MySQL"],
  link: "https://mcrsuite.com/"
},

{
  id: 35,
  title: "HST (Healthdaq)",
  category: "Corporate & SaaS Platforms",
  description:
    "Healthcare analytics platform providing interactive dashboards, reporting, and data-driven insights.",
  image: saas2,
  tech: ["React", "PostgreSQL"],
  link: "https://app.healthdaq.com/"
},

{
  id: 36,
  title: "KhelCourt",
  category: "Corporate & SaaS Platforms",
  description:
    "Sports court booking platform with real-time availability, scheduling, and live booking updates.",
  image: saas3,
  tech: ["React", "Express.js", "API"],
  link: "http://khelcourt.pk/"
},

{
  id: 37,
  title: "Pharma Partnering Summit",
  category: "Corporate & SaaS Platforms",
  description:
    "Event management and meeting coordination platform for pharmaceutical conferences with smart scheduling.",
  image: saas4,
  tech: ["Next.js", "Node.js", "MySQL"],
  link: "https://www.pps-partnering.com/"
},

{
  id: 38,
  title: "LoadKaro",
  category: "Frontend & UI",
  description:
    "Goods transport platform with live shipment tracking, order management, and logistics monitoring.",
  image: ui1,
  tech: ["React", "Redux Toolkit"],
  link: null
},

{
  id: 39,
  title: "RE/MAX",
  category: "Frontend & UI",
  description:
    "Responsive real estate platform for browsing, searching, and managing property listings.",
  image: ui2,
  tech: ["Laravel", "Bootstrap"],
  link: null
},

{
  id: 40,
  title: "YouTube Clone",
  category: "Frontend & UI",
  description:
    "Video streaming platform with Redux-powered state management, responsive UI, and media playback features.",
  image: ui3,
  tech: ["React", "Redux", "CSS3"],
  link: null
},

{
  id: 41,
  title: "Rawal – E-commerce Solution",
  category: "Frontend & UI",
  description:
    "Laravel-based e-commerce platform with a custom user interface, product catalog, and shopping cart functionality.",
  image: ui4,
  tech: ["Laravel", "Bootstrap"],
  link: null
},
];

export default portfolioData;