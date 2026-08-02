import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { ImageSlot } from "@/components/ui/image-slot";
import { ConsultationModal } from "@/components/ui/consultation-modal";
import { CTASection } from "@/components/sections/CTASection";
import { PipelineAssessmentQuiz } from "@/components/sections/Quiz";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Target } from "lucide-react";
import { services, differentiators, caseStudies, painPoints } from "@/data/company";
import { posts } from "@/data/posts";

export default function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <Layout>
      <Helmet>
        <title>MOTSB2B | India's Search-First B2B Lead Generation</title>
        <meta name="description" content="Convert high-intent B2B searches into qualified sales opportunities. B2B lead generation, appointment setting, and sales outsourcing in India." />
        <link rel="canonical" href="https://motsb2b.com/" />
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden bg-card">
        <div className="absolute inset-0 z-0">
          <ImageSlot id="hero-poster" className="w-full h-full object-cover opacity-15 saturate-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-card/95 via-card/80 to-card"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden" animate="visible" variants={fadeUp}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/50 text-white font-bold text-xs uppercase tracking-widest mb-6">
              B2B Commercial Acquisition
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.1] mb-8">
              Convert High-Intent Searches Into Qualified Opportunities.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              India's search-first B2B commercial acquisition engine. Stop relying on referrals and start building a measurable pipeline.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <ConsultationModal>
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-bold">
                  Get a B2B Pipeline Plan
                </Button>
              </ConsultationModal>
              <Link href="/services" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border border-input bg-card hover:bg-dark-surface text-accent-foreground h-14 px-8 w-full sm:w-auto">
                Explore Services
              </Link>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm font-semibold text-white/60">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> 140+ Businesses Supported</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> 100+ Team Members</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="py-24 bg-light-grey border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">The Problem</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
              Growth Stalls When You Rely on Hope
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {painPoints.map((pain, i) => (
              <motion.div 
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className="bg-card p-8 rounded-2xl shadow-[0_1px_0_rgba(255,255,255,0.05)] border border-border flex items-start gap-4"
              >
                <div className="w-2 h-2 rounded-full bg-destructive mt-2 shrink-0"></div>
                <p className="font-bold text-white text-lg">{pain}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-24 bg-card relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Capabilities</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
                Structured Market Development
              </h3>
            </div>
            <Link href="/services" className="text-primary font-bold hover:text-white transition-colors flex items-center gap-2 group">
              View All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={service.id} className="group relative bg-card rounded-2xl border border-border p-8 shadow-[0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all duration-300 flex flex-col h-full hover-elevate">
                <div className="mb-6 w-12 h-12 rounded-lg bg-accent/30 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-display font-bold text-white mb-4">{service.name}</h4>
                <p className="text-muted-foreground mb-8 flex-1 leading-relaxed">
                  {service.for}
                </p>
                <Link href={service.slug} className="inline-flex items-center text-sm font-bold text-primary group-hover:text-white transition-colors mt-auto pt-4 border-t border-border">
                  {service.cta} <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-navy text-white relative overflow-hidden border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-3">Execution Model</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
              The Path to Predictable Revenue
            </h3>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-card/10 -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Market Research", desc: "Understanding ICP and target universe." },
                { step: "02", title: "Account Mapping", desc: "Identifying buying committees." },
                { step: "03", title: "Active Outreach", desc: "Multichannel qualification process." },
                { step: "04", title: "Opportunity", desc: "Delivering qualified sales meetings." }
              ].map((item, i) => (
                <div key={item.step} className="relative z-10 bg-navy border border-white/20 p-8 rounded-2xl text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold font-display shadow-[0_8px_32px_rgba(0,0,0,0.5)] shadow-primary/30">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUIZ SECTION */}
      <PipelineAssessmentQuiz />

      {/* DIFFERENTIATORS */}
      <section className="py-24 bg-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Why MOTSB2B</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                Not Just a Data Vendor. A Revenue Partner.
              </h3>
              <p className="text-lg text-muted-foreground mb-8">
                We believe no responsible B2B sales partner should guarantee revenue without understanding the product, market, competition, and sales cycle.
              </p>
              <ConsultationModal>
                <Button variant="default" size="lg">Discuss Your Target Market</Button>
              </ConsultationModal>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {differentiators.map((diff, i) => (
                <div key={i} className="bg-card p-6 rounded-xl shadow-[0_1px_0_rgba(255,255,255,0.05)] border border-border">
                  <h4 className="font-bold text-white mb-2 flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    {diff.title}
                  </h4>
                  <p className="text-sm text-muted-foreground pl-7">{diff.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Proof of Execution</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
                Delivering Measurable Impact
              </h3>
            </div>
            <Link href="/projects" className="text-primary font-bold hover:text-white transition-colors flex items-center gap-2 group">
              View Case Studies <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <div key={study.id} className="bg-card rounded-2xl border border-border overflow-hidden shadow-[0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-shadow flex flex-col">
                <div className="h-48 relative">
                  <ImageSlot id={study.id} className="w-full h-full" />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="text-xs font-bold text-primary mb-3 uppercase tracking-wider">{study.companyType}</div>
                  <h4 className="font-display font-bold text-xl text-white mb-4 leading-tight">{study.title}</h4>
                  <p className="text-muted-foreground text-sm mb-6 flex-1">{study.challenge}</p>
                  <Link href="/projects" className="inline-flex items-center text-sm font-bold text-white hover:text-primary transition-colors">
                    Read Approach <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS PREVIEW */}
      <section className="py-24 bg-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Insights</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
                B2B Sales Methodology
              </h3>
            </div>
            <Link href="/insights" className="text-primary font-bold hover:text-white transition-colors flex items-center gap-2 group">
              View All Articles <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link key={post.slug} href={`/insights/${post.slug}`} className="group bg-card rounded-2xl border border-border overflow-hidden shadow-[0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all flex flex-col h-full">
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent/30 text-primary">
                      <post.icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{post.category}</span>
                  </div>
                  <h4 className="font-display font-bold text-xl text-white mb-4 leading-tight group-hover:text-primary transition-colors">{post.title}</h4>
                  <p className="text-muted-foreground text-sm mb-6 flex-1 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border text-xs font-semibold text-muted-foreground">
                    <span>{post.readTime}</span>
                    <span className="text-white group-hover:text-primary flex items-center">Read <ArrowRight className="ml-1 w-3 h-3" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
