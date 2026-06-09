import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

// Simulated project database (In a real app, this would be imported from a data file or fetched from a database)
const projectsData = {
  "express-nodejs-web-application": {
    title: "Express Node.js Web Application",
    category: "Web Application",
    image: "/images/banners/3.jpg",
    content: "We developed a high-performance Express Node.js web application designed to handle high traffic and provide a seamless user experience. The backend architecture was optimized for fast database queries and secure API endpoints.",
    features: ["RESTful API Architecture", "MongoDB Database Integration", "Real-time Data Processing", "Secure Authentication"]
  },
  "corporate-php-web-application": {
    title: "Corporate PHP Web Application",
    category: "Web Application",
    image: "/images/banners/2.jpg",
    content: "A comprehensive corporate portal built on PHP and MySQL, allowing the client to manage internal workflows, human resources data, and customer relations securely and efficiently.",
    features: ["Custom CMS Dashboard", "Automated Workflow Engine", "Role-Based Access Control", "Data Analytics Reporting"]
  },
  "php-ecommerce-website": {
    title: "PHP Ecommerce Website",
    category: "E-Commerce",
    image: "/images/banners/1.jpg",
    content: "A highly customized eCommerce solution with a secure payment gateway integration, advanced product filtering, and an intuitive shopping cart experience designed to maximize conversion rates.",
    features: ["Secure Payment Gateway", "Inventory Management", "Dynamic Product Filters", "Abandoned Cart Recovery"]
  },
  "mobile-app-real-estate": {
    title: "Mobile App Real Estate",
    category: "Mobile Application",
    image: "/images/banners/3.jpg",
    content: "A powerful cross-platform real estate mobile application featuring geolocation services, interactive maps, and 3D virtual property tours.",
    features: ["Interactive Map Search", "Virtual 3D Tours", "Push Notifications", "Agent Direct Messaging"]
  },
  "ios-ecommerce-app": {
    title: "iOS Ecommerce App",
    category: "Mobile Application",
    image: "/images/banners/1.jpg",
    content: "A sleek, native iOS eCommerce application built using Swift. It provides users with a fast, fluid shopping experience optimized specifically for Apple devices.",
    features: ["Apple Pay Integration", "Fluid Native Animations", "AR Product Preview", "Offline Mode Browsing"]
  },
  "bespoke-elearning-content": {
    title: "Bespoke Elearning Content",
    category: "Learning & Development",
    image: "/images/banners/2.jpg",
    content: "Interactive, scenario-based eLearning content designed to improve corporate training outcomes. Features rich media, gamified assessments, and SCORM compliance.",
    features: ["SCORM Compliant Modules", "Branching Scenarios", "Interactive Video Lessons", "Knowledge Checks"]
  },
  "gamified-learning": {
    title: "Gamified Learning Platform",
    category: "Learning & Development",
    image: "/images/banners/3.jpg",
    content: "An innovative gamified learning platform that utilizes points, badges, and leaderboards to increase employee engagement and knowledge retention during mandatory training.",
    features: ["Leaderboards & Badges", "Progress Tracking", "Social Learning Feeds", "Micro-learning Sprints"]
  }
};

export async function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({
    slug: slug,
  }));
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projectsData[slug];

  if (!project) {
    return (
      <>
        <Header />
        <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h1>Project Not Found</h1>
            <Link href="/#showcase" className="btn btn-primary" style={{ marginTop: "2rem" }}>
              Back to Showcase
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main style={{ backgroundColor: "var(--color-surface)", minHeight: "100vh", padding: "8rem 0" }}>
        <div className="container">
          <Link href="/#showcase" className="btn btn-outline" style={{ display: "inline-flex", marginBottom: "3rem" }}>
            <ArrowLeft size={20} /> Back to Showcase
          </Link>

          <div style={{ position: "relative", height: "50vh", minHeight: "400px", borderRadius: "16px", overflow: "hidden", marginBottom: "4rem", boxShadow: "var(--glass-shadow)" }}>
            <Image 
              src={project.image} 
              alt={project.title} 
              fill 
              style={{ objectFit: "cover" }} 
              unoptimized
            />
            <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: "4rem 2rem 2rem", background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)" }}>
              <span style={{ color: "var(--color-primary)", textTransform: "uppercase", letterSpacing: "2px", fontWeight: "600", marginBottom: "0.5rem", display: "block" }}>
                {project.category}
              </span>
              <h1 style={{ color: "white", fontSize: "3rem", fontWeight: "700", margin: 0 }}>
                {project.title}
              </h1>
            </div>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "4rem" }}>
            <div>
              <h2 style={{ fontSize: "2rem", marginBottom: "1.5rem", color: "var(--color-text)" }}>Project Overview</h2>
              <p style={{ fontSize: "1.1rem", color: "var(--color-text-muted)", lineHeight: "1.8", marginBottom: "3rem" }}>
                {project.content}
              </p>

              <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--color-text)" }}>Key Features</h2>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {project.features.map((feature, idx) => (
                  <li key={idx} style={{ 
                    padding: "1rem 1.5rem", 
                    backgroundColor: "var(--color-background)", 
                    marginBottom: "1rem", 
                    borderRadius: "8px",
                    borderLeft: "4px solid var(--color-primary)",
                    boxShadow: "var(--glass-shadow)",
                    color: "var(--color-text)"
                  }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
