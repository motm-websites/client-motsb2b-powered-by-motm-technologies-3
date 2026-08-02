import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { posts } from "@/data/posts";
import { useRoute } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { ImageSlot } from "@/components/ui/image-slot";
import NotFound from "./not-found";

export default function InsightPost() {
  const [match, params] = useRoute("/insights/:slug");
  
  if (!match) return <NotFound />;
  
  const post = posts.find(p => p.slug === params.slug);
  
  if (!post) return <NotFound />;

  // Generative content blocks based on slug just for demonstration
  const renderContent = () => {
    if (post.slug === "b2b-lead-generation-india-manufacturers") {
      return (
        <>
          <p className="lead text-xl text-white/80 font-medium mb-10 leading-relaxed">
            {post.excerpt}
          </p>
          <h2 className="text-3xl font-display font-bold text-white mt-12 mb-6">The Reliance on Referrals</h2>
          <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
            Most mid-sized manufacturers in India have grown through a tight network of referrals and repeat business. While this indicates excellent product quality and relationship management, it fails to provide predictable pipeline control. When revenue growth is mandated, hoping for the phone to ring is not a strategy.
          </p>
          <h3 className="text-2xl font-bold text-white mt-10 mb-4">Structuring the Approach</h3>
          <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
            Generating B2B leads in the manufacturing sector requires understanding technical specifications, procurement cycles, and plant-level pain points. Generic cold calling fails because it lacks context. A structured approach involves:
          </p>
          <ul className="list-disc pl-6 space-y-3 mb-10 text-lg text-muted-foreground">
            <li><strong>Mapping the Universe:</strong> Defining exact TAM (Total Addressable Market) within specific clusters or zones.</li>
            <li><strong>Identifying the Committee:</strong> Knowing that the Plant Head cares about uptime, while Procurement cares about vendor consolidation.</li>
            <li><strong>Technical Outreach:</strong> Communicating value based on capacity, tolerance, and delivery reliability, not just price.</li>
          </ul>

          <div className="my-12 p-8 bg-light-grey rounded-2xl border border-border" itemScope itemType="https://schema.org/FAQPage">
            <h3 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h3>
            
            <div className="space-y-6" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h4 className="font-bold text-lg text-white" itemProp="name">How is B2B lead generation different from B2C?</h4>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p className="text-muted-foreground" itemProp="text">B2B lead generation involves multiple decision-makers, longer sales cycles, and focuses on ROI and business value rather than emotion-driven consumer purchases.</p>
              </div>
            </div>
            
            <div className="space-y-6 mt-6 pt-6 border-t border-border" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h4 className="font-bold text-lg text-white" itemProp="name">Why do generic lead generation agencies fail in manufacturing?</h4>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p className="text-muted-foreground" itemProp="text">They fail because they lack domain understanding. Selling industrial machinery requires speaking the language of engineering and operations, which cannot be scripted effectively by generalists.</p>
              </div>
            </div>
          </div>
        </>
      );
    }

    if (post.slug === "abm-industrial-b2b-india") {
      return (
        <>
          <p className="lead text-xl text-white/80 font-medium mb-10 leading-relaxed">
            {post.excerpt}
          </p>
          <h2 className="text-3xl font-display font-bold text-white mt-12 mb-6">Moving Beyond Spray and Pray</h2>
          <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
            Account-Based Marketing (ABM) flips the traditional funnel. Instead of marketing broadly to attract leads and then qualifying them, you qualify the accounts first, and then market specifically to them. For industrial companies targeting enterprise OEMs, this is the only viable approach.
          </p>
          <h3 className="text-2xl font-bold text-white mt-10 mb-4">Mapping the Buying Committee</h3>
          <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
            A typical enterprise industrial purchase involves 6 to 10 decision-makers. The success of ABM relies on mapping these roles and understanding their distinct agendas:
          </p>
          <ul className="list-disc pl-6 space-y-3 mb-10 text-lg text-muted-foreground">
            <li>The End User (focuses on usability and speed)</li>
            <li>The Technical Buyer (focuses on specs and integration)</li>
            <li>The Economic Buyer (focuses on ROI and budget)</li>
          </ul>
        </>
      );
    }

    return (
      <>
        <p className="lead text-xl text-white/80 font-medium mb-10 leading-relaxed">
          {post.excerpt}
        </p>
        <h2 className="text-3xl font-display font-bold text-white mt-12 mb-6">The Goal of the First Meeting</h2>
        <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
          A common mistake in B2B appointment setting is trying to sell the product on the first call. The goal of the initial outreach is purely to sell the meeting. The goal of the meeting is to qualify the opportunity.
        </p>
      </>
    );
  };

  return (
    <Layout>
      <Helmet>
        <title>{post.title} | MOTSB2B Insights</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      {/* Article Header */}
      <section className="pt-24 pb-12 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/insights" className="inline-flex items-center text-sm font-bold text-primary hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Insights
          </Link>
          
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm font-semibold">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent text-primary uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-muted-foreground">{post.date}</span>
            <span className="text-muted-foreground w-1 h-1 rounded-full bg-border"></span>
            <span className="text-muted-foreground">{post.readTime}</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-tight mb-8">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Article Hero Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="w-full aspect-[21/9] rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.4)] bg-muted">
          <ImageSlot id={post.image} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 prose prose-lg prose-slate max-w-none">
        {renderContent()}
      </article>

      <CTASection />
    </Layout>
  );
}
