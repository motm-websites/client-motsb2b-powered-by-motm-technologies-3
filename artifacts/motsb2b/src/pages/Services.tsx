import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { services } from "@/data/company";
import { CheckCircle2, Target } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Services() {
  return (
    <Layout>
      <Helmet>
        <title>Services | MOTSB2B Lead Generation</title>
        <meta name="description" content="Comprehensive B2B market outreach and targeted sales services for Indian companies." />
      </Helmet>

      {/* Header */}
      <section className="pt-24 pb-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight mb-6">
            B2B Commercial Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Market understanding → ICP → account research → messaging → multichannel outreach → qualification → appointments → follow-up → opportunity development → reporting and improvement
          </p>
        </div>
      </section>

      {/* Services Detailed List */}
      <div className="bg-light-grey py-12 border-t border-border">
        {services.map((service, index) => (
          <section key={service.id} id={service.id} className={`py-16 ${index % 2 !== 0 ? 'bg-card' : 'bg-light-grey'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-card rounded-3xl shadow-[0_1px_0_rgba(255,255,255,0.05)] border border-border overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  <div className="p-8 md:p-12 lg:col-span-3 border-b lg:border-b-0 lg:border-r border-border">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-accent/30 rounded-xl flex items-center justify-center">
                        <Target className="w-6 h-6 text-primary" />
                      </div>
                      <h2 className="text-3xl font-display font-bold text-white">{service.name}</h2>
                    </div>
                    
                    <div className="mb-8">
                      <h3 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Who it's for</h3>
                      <p className="text-lg text-muted-foreground">{service.for}</p>
                    </div>

                    {service.note && (
                      <div className="mb-8 p-4 bg-accent/20 rounded-lg border border-primary/20 text-sm text-white/80">
                        <strong className="text-white font-bold">Note:</strong> {service.note}
                      </div>
                    )}
                    
                    <Link href="/contact" className="mt-4 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                      {service.cta}
                    </Link>
                  </div>
                  
                  <div className="p-8 md:p-12 lg:col-span-2 bg-dark-surface/50">
                    <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">What's Included</h3>
                    <ul className="space-y-4">
                      {service.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-white font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CTASection />
    </Layout>
  );
}
