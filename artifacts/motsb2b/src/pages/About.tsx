import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { differentiators, qualificationFramework } from "@/data/company";
import { ShieldAlert, Target } from "lucide-react";
import { ImageSlot } from "@/components/ui/image-slot";

export default function About() {
  return (
    <Layout>
      <Helmet>
        <title>About Us | MOTSB2B</title>
        <meta name="description" content="Build a qualified, measurable and continuously improving B2B sales pipeline without building a large internal team." />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 pb-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
            The Problem Is Usually Not a Lack of Leads. It Is a Lack of Qualified Market Development.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Build a qualified, measurable and continuously improving B2B sales pipeline without building a large internal team.
          </p>
        </div>
      </section>

      {/* Stats Band */}
      <section className="py-12 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 text-center divide-x-0 md:divide-x divide-white/20">
            <div className="px-6">
              <div className="text-3xl font-display font-bold mb-1">140+</div>
              <div className="text-white/60 text-sm font-semibold tracking-wider uppercase">Businesses Supported</div>
            </div>
            <div className="px-6">
              <div className="text-3xl font-display font-bold mb-1">100+</div>
              <div className="text-white/60 text-sm font-semibold tracking-wider uppercase">Team Members</div>
            </div>
            <div className="px-6 flex items-center justify-center">
              <div className="text-lg font-bold">Strategy + Execution Partner</div>
            </div>
            <div className="px-6 flex items-center justify-center">
              <div className="text-lg font-bold">Omnichannel Growth Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-border">
              {/* Optional editorial fallback for about section since no specific prompt was given, using a generic slot that falls back to panel */}
              <ImageSlot id="about-mission" className="w-full aspect-square md:aspect-video" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Our Approach & Values</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                No responsible B2B sales partner should guarantee revenue without understanding the product, market, competition and sales cycle. MOTSB2B defines activity, qualification and opportunity metrics before execution.
              </p>
              <div className="bg-light-grey p-6 rounded-xl border border-border">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-destructive" />
                  What Makes Us Different vs a Database Vendor
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Data vendors sell lists. We sell execution. We take responsibility for identifying the right accounts, mapping the buying committee, executing the outreach, qualifying the interest, and delivering a sales-ready meeting. We align with your sales process, not just your inbox.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Differentiators */}
      <section className="py-24 bg-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Core Differentiators</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((diff, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl shadow-[0_1px_0_rgba(255,255,255,0.05)] border border-border">
                <div className="w-12 h-12 rounded-lg bg-accent/30 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{diff.title}</h3>
                <p className="text-muted-foreground">{diff.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualification Framework */}
      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Qualification Framework</h2>
            <p className="text-lg text-muted-foreground">Clear definitions for every stage of the pipeline.</p>
          </div>
          
          <div className="space-y-4">
            {qualificationFramework.map((stage, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-6 bg-card p-6 rounded-xl border border-border shadow-[0_1px_0_rgba(255,255,255,0.05)] items-start sm:items-center">
                <div className="bg-navy text-white px-4 py-2 rounded-lg font-bold min-w-[200px] text-center shrink-0 shadow-inner">
                  {stage.stage}
                </div>
                <p className="text-muted-foreground">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection buttonText="Get a B2B Pipeline Plan" />
    </Layout>
  );
}
