import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { industries } from "@/data/company";
import { Settings2, Users } from "lucide-react";
import { ConsultationModal } from "@/components/ui/consultation-modal";
import { Button } from "@/components/ui/button";

export default function Industries() {
  return (
    <Layout>
      <Helmet>
        <title>Industries Served | MOTSB2B</title>
        <meta name="description" content="Specialised B2B lead generation for Manufacturing, Industrial Machinery, Engineering, Automation, and Enterprise Tech." />
      </Helmet>

      <section className="pt-24 pb-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight mb-6">
            Industries We Serve
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We focus on complex, high-value B2B sales cycles where deep market understanding and structured outreach outperform generic cold calling.
          </p>
        </div>
      </section>

      <section className="py-16 bg-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {industries.map((ind, i) => (
              <div key={ind.name} className="bg-card rounded-2xl border border-border shadow-[0_1px_0_rgba(255,255,255,0.05)] p-8 flex flex-col h-full hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-shadow">
                <h2 className="text-2xl font-display font-bold text-white mb-6 pb-4 border-b border-border">{ind.name}</h2>
                
                <div className="space-y-5 flex-1">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1 flex items-center gap-1"><Settings2 className="w-3 h-3"/> Applications</h3>
                    <p className="text-sm text-muted-foreground">{ind.applications}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1 flex items-center gap-1"><Users className="w-3 h-3"/> Buyer Roles</h3>
                    <p className="text-sm text-muted-foreground">{ind.buyerRoles}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Sales Triggers</h3>
                    <p className="text-sm text-muted-foreground">{ind.triggers}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Our Approach</h3>
                    <p className="text-sm font-medium text-white bg-accent/20 p-3 rounded-lg border border-primary/10">{ind.approach}</p>
                  </div>
                </div>
                
                <div className="mt-8 pt-4 border-t border-border flex justify-between items-center text-xs text-muted-foreground">
                  <span className="font-semibold">Channels:</span>
                  <span>{ind.channels}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <ConsultationModal>
              <Button size="lg" className="px-8">Discuss Your Target Market</Button>
            </ConsultationModal>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
