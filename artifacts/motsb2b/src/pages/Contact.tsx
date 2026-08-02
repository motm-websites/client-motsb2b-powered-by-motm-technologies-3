import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSubmitLead } from "@/hooks/use-submit-lead";
import { industries } from "@/data/company";
import { CheckCircle2, MapPin, Building2 } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { submitLead, isSubmitting, isSuccess, error } = useSubmitLead();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    industry: "",
    revenue: "",
    product: "",
    market: "",
    challenge: "",
    preferredContact: ""
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct comprehensive message payload
    const fullMessage = `
Product/Service: ${formData.product}
Target Market: ${formData.market}
Current Challenge: ${formData.challenge}
Revenue Range: ${formData.revenue}
Website: ${formData.website}
Preferred Contact: ${formData.preferredContact}
    `.trim();

    await submitLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      industry: formData.industry,
      message: fullMessage
    });
  };

  return (
    <Layout>
      <Helmet>
        <title>Contact Us | Request an Assessment | MOTSB2B</title>
        <meta name="description" content="Request a Lead Generation Assessment. Tell us your target market and sales objective." />
      </Helmet>

      <section className="pt-24 pb-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight mb-6">
              Start Building Your Pipeline
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Tell us your product, target industry and sales objective. We will outline a practical market-development approach. No pushy sales calls, just a structured discussion about your market.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-24">
            
            {/* Form Column */}
            <div className="lg:col-span-3">
              <div className="bg-card p-8 md:p-10 rounded-2xl shadow-[0_1px_0_rgba(255,255,255,0.05)] border border-border">
                {isSuccess ? (
                  <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white">Request Received</h2>
                    <p className="text-lg text-muted-foreground max-w-md">
                      Thank you. Our team will review your details and contact you shortly to schedule your assessment.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {error && (
                      <div className="bg-destructive/10 text-destructive font-medium p-4 rounded-lg">
                        {error}
                      </div>
                    )}
                    
                    <div className="space-y-6">
                      <h3 className="text-xl font-display font-bold text-white border-b border-border pb-2">1. Contact Details</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input id="name" required value={formData.name} onChange={e => handleChange('name', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Work Email *</Label>
                          <Input id="email" type="email" required value={formData.email} onChange={e => handleChange('email', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input id="phone" type="tel" required value={formData.phone} onChange={e => handleChange('phone', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                          <Select value={formData.preferredContact} onValueChange={val => handleChange('preferredContact', val)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Phone">Phone</SelectItem>
                              <SelectItem value="Email">Email</SelectItem>
                              <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-xl font-display font-bold text-white border-b border-border pb-2">2. Company Information</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="company">Company Name *</Label>
                          <Input id="company" required value={formData.company} onChange={e => handleChange('company', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="website">Website</Label>
                          <Input id="website" value={formData.website} onChange={e => handleChange('website', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="industry">Industry</Label>
                          <Select value={formData.industry} onValueChange={val => handleChange('industry', val)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select..." />
                            </SelectTrigger>
                            <SelectContent>
                              {industries.map(ind => (
                                <SelectItem key={ind.name} value={ind.name}>{ind.name}</SelectItem>
                              ))}
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="revenue">Annual Revenue Range</Label>
                          <Select value={formData.revenue} onValueChange={val => handleChange('revenue', val)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="< ₹5 Cr">&lt; ₹5 Cr</SelectItem>
                              <SelectItem value="₹5–25 Cr">₹5–25 Cr</SelectItem>
                              <SelectItem value="₹25–100 Cr">₹25–100 Cr</SelectItem>
                              <SelectItem value="₹100 Cr+">₹100 Cr+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-xl font-display font-bold text-white border-b border-border pb-2">3. Requirements</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="product">Product or Service Overview</Label>
                          <Textarea id="product" className="min-h-[80px]" value={formData.product} onChange={e => handleChange('product', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="market">Target Market / Ideal Customer</Label>
                          <Input id="market" value={formData.market} onChange={e => handleChange('market', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="challenge">Current Sales Challenge</Label>
                          <Textarea id="challenge" className="min-h-[100px]" value={formData.challenge} onChange={e => handleChange('challenge', e.target.value)} />
                        </div>
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full text-lg h-14" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting..." : "Request a Lead Generation Assessment"}
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-navy text-white p-8 rounded-2xl">
                <Building2 className="w-10 h-10 text-primary mb-6" />
                <h3 className="font-display font-bold text-xl mb-2">Corporate Office</h3>
                <p className="text-white/70 font-medium uppercase tracking-wider text-xs mb-6">MOTM Technologies</p>
                <div className="flex items-start gap-3 text-white/80">
                  <MapPin className="w-5 h-5 shrink-0 mt-1" />
                  <p className="leading-relaxed">
                    Beside Mahindra Showroom, First Floor,<br/>
                    Reality Warehousing Pvt Ltd, Gat No.-1337/1,<br/>
                    Pune-Nagar Road, Wagholi, Pune-412207
                  </p>
                </div>
              </div>

              <div className="bg-card p-8 rounded-2xl border border-border shadow-[0_1px_0_rgba(255,255,255,0.05)]">
                <h3 className="font-display font-bold text-xl text-white mb-4">What happens next?</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent text-primary font-bold text-sm shrink-0">1</span>
                    <p className="text-sm text-muted-foreground pt-0.5">We review your current market and capabilities.</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent text-primary font-bold text-sm shrink-0">2</span>
                    <p className="text-sm text-muted-foreground pt-0.5">Schedule a 30-minute discovery call.</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent text-primary font-bold text-sm shrink-0">3</span>
                    <p className="text-sm text-muted-foreground pt-0.5">Present a structured approach and commercial proposal.</p>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
