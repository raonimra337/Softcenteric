import { useState } from "react";
import "./core.css";

// Backend Icons
import dotnet from "../assets/tech-icons/dotnet.jpg";
import php from "../assets/tech-icons/php.jpg";
import python from "../assets/tech-icons/python.jpg";
import node from "../assets/tech-icons/node.jpg";
import laravel from "../assets/tech-icons/laravel.jpg";
import django from "../assets/tech-icons/django.jpg";

// Frontend Icons
import react from "../assets/tech-icons/Frontend/react.png";
import angular from "../assets/tech-icons/Frontend/angular.png";
import vue from "../assets/tech-icons/Frontend/vue.webp";
import next from "../assets/tech-icons/Frontend/next.webp";
import svelte from "../assets/tech-icons/Frontend/svelte.webp";


// Mobile Icons
// import flutter from "../assets/tech-icons/flutter.png";
// import reactnative from "../assets/tech-icons/react-native.png";
// import swift from "../assets/tech-icons/swift.png";
// import kotlin from "../assets/tech-icons/kotlin.png";

// Database Icons
// import mysql from "../assets/tech-icons/mysql.png";
// import mongodb from "../assets/tech-icons/mongodb.png";
// import postgresql from "../assets/tech-icons/postgresql.png";
// import firebase from "../assets/tech-icons/firebase.png";

// CMS Icons
// import wordpress from "../assets/tech-icons/wordpress.png";
// import shopify from "../assets/tech-icons/shopify.png";

// Cloud Icons
// import aws from "../assets/tech-icons/aws.png";
// import azure from "../assets/tech-icons/azure.png";
// import gcp from "../assets/tech-icons/gcp.png";

// Testing Icons
// import jest from "../assets/tech-icons/jest.png";
// import selenium from "../assets/tech-icons/selenium.png";
// import cypress from "../assets/tech-icons/cypress.png";

// Full Stack Icons
// import mern from "../assets/tech-icons/mern.png";
// import mean from "../assets/tech-icons/mean.png";
// import lamp from "../assets/tech-icons/lamp.png";

const technologyData = {
  Backend: [
    { name: ".NET", icon: dotnet },
    { name: "PHP", icon: php },
    { name: "Python", icon: python },
    { name: "Node.js", icon: node },
    { name: "Laravel", icon: laravel },
    { name: "Django", icon: django },
  ],

  Frontend: [
    { name: "React", icon: react },
    { name: "Angular", icon: angular },
    { name: "Vue.js", icon: vue },
    { name: "Next.js", icon: next },
    { name: "Svelte", icon: svelte },

  ],

  // Mobile: [
  //   { name: "Flutter", icon: flutter },
  //   { name: "React Native", icon: reactnative },
  //   { name: "Swift", icon: swift },
  //   { name: "Kotlin", icon: kotlin },
  // ],

  // Database: [
  //   { name: "MySQL", icon: mysql },
  //   { name: "MongoDB", icon: mongodb },
  //   { name: "PostgreSQL", icon: postgresql },
  //   { name: "Firebase", icon: firebase },
  // ],

  // CMS: [
  //   { name: "WordPress", icon: wordpress },
  //   { name: "Shopify", icon: shopify },
  // ],

  // Cloud: [
  //   { name: "AWS", icon: aws },
  //   { name: "Azure", icon: azure },
  //   { name: "Google Cloud", icon: gcp },
  // ],

  // "Testing Tools": [
  //   { name: "Jest", icon: jest },
  //   { name: "Selenium", icon: selenium },
  //   { name: "Cypress", icon: cypress },
  // ],

  // "Full Stacks": [
  //   { name: "MERN", icon: mern },
  //   { name: "MEAN", icon: mean },
  //   { name: "LAMP", icon: lamp },
  // ],
};

const tabs = [
  "Backend",
  "Frontend",
  "Mobile",
  "Database",
  "CMS",
  "Cloud",
  "Testing Tools",
  "Full Stacks",
];

const TechnologiesPage = () => {
  const [activeTab, setActiveTab] = useState("Backend");

  return (
    <section className="core-tech-section">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <span className="sub-heading">
            OUR CORE TECHNOLOGIES
          </span>

          <h1 className="main-heading">
            We build with the latest and most
            <br />
            <span>reliable technologies</span>
          </h1>

          <p className="heading-text">
            We build with the latest and most reliable technologies —
            combining innovation, performance, and scalability to
            deliver world-class solutions.
          </p>
        </div>

        {/* Tabs */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`tech-tab ${
                activeTab === tab ? "active-tab" : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Technology Cards */}
        <div className="row g-4 justify-content-center">
          {technologyData[activeTab].map((tech, index) => (
            <div
              className="col-lg-2 col-md-4 col-sm-6"
              key={index}
            >
              <div className="tech-card">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="tech-icon"
                />
                <h4>{tech.name}</h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechnologiesPage;