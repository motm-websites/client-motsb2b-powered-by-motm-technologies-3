import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { caseStudies, qualificationFramework } from "@/data/company";
import { ImageSlot } from "@/components/ui/image-slot";
import { FileText, Target, CheckCircle2 } from "lucide-react";
import { ConsultationModal } from "@/components/ui/consultation-modal";
import { Button } from "@/components/ui/button";

export default function Projects() {
  return (
    <Layout>
      <Helmet>
        <title>Projects & Case Studies | MOTSB2B</title>
        <meta name="description" content="Discover how we enable measurable growth, pipeline visibility, and targeted expansion for B2B companies." />
      </Helmet>

      <section className="pt-24 pb-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight mb-6">
            Proof of Execution
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We don't share fabricated metrics. We share the strategic approaches that unlocked genuine commercial opportunities for our clients.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-light-grey border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {caseStudies.map((study) => (
            <div key={study.id} className="bg-card rounded-3xl shadow-[0_1px_0_rgba(255,255,255,0.05)] border border-border overflow-hidden">
              <div className="h-64 sm:h-80 w-full relative border-b border-border">
                <ImageSlot id={study.id} className="w-full h-full" />
                <div className="absolute top-6 left-6 bg-card/95 backdrop-blur-sm px-4 py-2 rounded-lg font-bold text-primary text-sm shadow-[0_1px_0_rgba(255,255,255,0.05)]">
                  {study.theme}
                </div>
              </div>
              <div className="p-8 md:p-12">
                <div className="text-sm font-bold uppercase tracking-widest text-white mb-3">{study.companyType}</div>
                <h2 className="text-3xl font-display font-bold text-white mb-8 leading-tight">{study.title}</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-destructive/5 border border-destructive/10 rounded-2xl p-6 relative">
                    <Target className="w-8 h-8 text-destructive/40 absolute top-6 right-6" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-destructive mb-3">The Challenge</h3>
                    <p className="text-white/80 font-medium leading-relaxed">{study.challenge}</p>
                  </div>
                  
                  <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 relative">
                    <FileText className="w-8 h-8 text-primary/30 absolute top-6 right-6" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">The Approach</h3>
                    <p className="text-white/80 font-medium leading-relaxed">{study.approach}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MIS / Reporting capabilities */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-3">Transparency</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                Weekly Reporting MIS
              </h3>
              <p className="text-lg text-white/70 mb-8">
                Execution without measurement is just noise. We provide total visibility into the top of your funnel through strict qualification frameworks and weekly reviews.
              </p>
              
              <ul className="space-y-4 mb-8">
                {['Account mapping progress', 'Decision maker coverage', 'Outreach volumes across channels', 'Positive engagement tracking', 'Qualified meeting schedules'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <ConsultationModal>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  View Sample Report
                </Button>
              </ConsultationModal>
            </div>
            
            <div className="bg-card/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h4 className="font-display font-bold text-xl mb-6">How we classify pipeline stages:</h4>
              <div className="space-y-3">
                {qualificationFramework.slice(2, 6).map((stage) => (
                  <div key={stage.stage} className="bg-navy border border-white/20 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center gap-4">
                    <span className="w-32 shrink-0 text-accent font-bold uppercase text-sm tracking-wider">{stage.stage}</span>
                    <span className="text-white/80 text-sm leading-tight">{stage.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
