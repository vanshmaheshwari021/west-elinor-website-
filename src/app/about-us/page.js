import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: "var(--color-surface)", minHeight: "100vh", padding: "8rem 0" }}>
        <div className="container">
          <Link href="/#about" className="btn btn-outline" style={{ display: "inline-flex", marginBottom: "3rem" }}>
            <ArrowLeft size={20} /> Back to Home
          </Link>

          <h1 className="section-title" style={{ textAlign: "left", marginBottom: "1rem" }}>
            About <span className="text-gradient">West Elinor</span>
          </h1>
          
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4rem", alignItems: "center", marginBottom: "4rem" }}>
            <div style={{ flex: "1 1 500px" }}>
              <p style={{ fontSize: "1.1rem", color: "var(--color-text-muted)", marginBottom: "1.5rem", lineHeight: "1.8" }}>
                West Elinor is an organization defined by service and proficiency, collaboration and communication. We labor to accomplish good things for our associates, the organizations we serve, and the world around us. Over the years, we have attracted and maintained an exceptional team and consistently delivered effective solutions to support highly successful organizations. At the core of our culture and what motivates us every day is the knowledge that we possess and the tools and expertise to continually make a positive impact on society's challenges. We are pleased with all that we have accomplished in collaboration with our client partners. From helping employees to enhance their lives by improving their work skills, to supporting corporate sustainability initiatives, we care about our work and the lives we touch.
              </p>
              <p style={{ fontSize: "1.1rem", color: "var(--color-text-muted)", marginBottom: "1.5rem", lineHeight: "1.8" }}>
                The projects we take on are all of utter importance to us. Indeed, we have all the tools, processes, and best practices to set your project up for success. Indeed, we have an attention on risk management that enables us to envision and mitigate risks before they impact any of the project entities like QA/QC, TAT, Budget. All things being equal, there will still be instances where issues emerge. We do not sweep issues under the table. We address them with honest communication, decency, and a commitment to working through, resolving, and ultimately moving them forward.
              </p>
              <p style={{ fontSize: "1.1rem", color: "var(--color-text-muted)", marginBottom: "2.5rem", lineHeight: "1.8" }}>
                Our success is attributed to the steadfast attitude and the extent of competencies we offer, as represented on this site: an exclusive blend of Web Application Design and Development, Digital Learning Solutions, eLearning Modules Development, Learning Management System Development and Administration, Custom Software Development, Digital Marketing, Search Engine Optimization and Lead Generation. Repeated contracts from our clients is proof enough that what we deliver cannot be emulated by other vendors. It is our endeavor to keep our staff abreast with the latest tools and technology of this industry. Through consultation and analysis, design and development, project management and customer service, we collaborate with our clients to find and implement solutions that will drive their organization toward greater success.
              </p>

              <h2 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "1rem", color: "var(--color-text)" }}>Our Team</h2>
              <p style={{ fontSize: "1.1rem", color: "var(--color-text-muted)", marginBottom: "2rem", lineHeight: "1.8" }}>
                We are a team held together closely by our culture of caring and devotion to our craft. Our team is passionate about delivering excellence and committed to helping clients scale to new heights. Our values of innovation and collaboration drive us to achieve lasting success for our clients across the globe. With this team, we contribute goodness to the world around us while growing a remarkable business.
              </p>

              <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", backgroundColor: "var(--color-background)", padding: "2rem", borderRadius: "12px", border: "1px solid var(--glass-border)" }}>
                <div>
                  <strong style={{ fontSize: "1.2rem", color: "var(--color-primary)" }}>Jayant Gehlot</strong><br/>
                  <span style={{ color: "var(--color-text-muted)" }}>Founder Member<br/>West Elinor Technologies</span>
                </div>
                <div>
                  <strong style={{ fontSize: "1.2rem", color: "var(--color-primary)" }}>Akshay Kalla</strong><br/>
                  <span style={{ color: "var(--color-text-muted)" }}>Founder Member<br/>West Elinor Technologies</span>
                </div>
              </div>
            </div>
            
            <div style={{ flex: "1 1 400px", position: "relative", height: "400px", borderRadius: "12px", overflow: "hidden", boxShadow: "var(--glass-shadow)" }}>
              <Image 
                src="/images/about/about.png" 
                alt="West Elinor Team" 
                fill 
                style={{ objectFit: "cover" }} 
                unoptimized
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
