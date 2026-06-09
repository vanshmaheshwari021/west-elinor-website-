import { notFound } from "next/navigation";
import { servicesData } from "@/data/services";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function ServicePage({ params }) {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.slug];

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <main style={{ backgroundColor: "var(--color-surface)", minHeight: "100vh", padding: "8rem 0" }}>
        <div className="container">
          <Link href="/#services" className="btn btn-outline" style={{ display: "inline-flex", marginBottom: "3rem" }}>
            <ArrowLeft size={20} /> Back to Services
          </Link>

          <h1 className="section-title" style={{ textAlign: "left", marginBottom: "1rem" }}>
            <span className="text-gradient">{service.title}</span>
          </h1>
          <p style={{ fontSize: "1.25rem", color: "var(--color-text-muted)", marginBottom: "4rem", maxWidth: "800px" }}>
            {service.content}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {service.sections.map((section, idx) => (
              <div 
                key={idx} 
                className="glass-panel" 
                style={{ padding: "3rem", backgroundColor: "var(--color-background)" }}
              >
                <h3 style={{ fontSize: "1.75rem", marginBottom: "1.5rem", color: "var(--color-text)" }}>
                  {section.title}
                </h3>
                <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--color-text-muted)" }}>
                  {section.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
