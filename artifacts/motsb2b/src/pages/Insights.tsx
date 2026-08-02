import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { posts } from "@/data/posts";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/image-slot";

export default function Insights() {
  return (
    <Layout>
      <Helmet>
        <title>Insights & B2B Sales Methodology | MOTSB2B</title>
        <meta name="description" content="Practical guides, methodologies, and thought leadership for Indian B2B manufacturing, industrial, and technology sectors." />
      </Helmet>

      <section className="pt-24 pb-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight mb-6">
              B2B Sales Methodology
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Practical guides on B2B lead generation, appointment setting, and account-based marketing specifically for the Indian industrial and enterprise landscape.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-light-grey min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post) => (
              <Link key={post.slug} href={`/insights/${post.slug}`} className="group flex flex-col bg-card rounded-3xl shadow-[0_1px_0_rgba(255,255,255,0.05)] border border-border overflow-hidden hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300">
                <div className="h-56 relative overflow-hidden bg-muted">
                  <ImageSlot id={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent/50 text-primary">
                      <post.icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{post.category}</span>
                  </div>
                  
                  <h2 className="font-display font-bold text-2xl text-white mb-4 leading-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-muted-foreground text-base mb-8 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-5 border-t border-border text-sm font-semibold text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span>{post.date}</span>
                      <span className="w-1 h-1 rounded-full bg-border"></span>
                      <span>{post.readTime}</span>
                    </div>
                    <span className="text-white group-hover:text-primary transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </span>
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
