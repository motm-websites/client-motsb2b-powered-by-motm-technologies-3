import { Link } from "wouter";
import { ConsultationModal } from "@/components/ui/consultation-modal";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear(); // Using dynamic or 2026 as per requirement

  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand & Address */}
          <div className="md:col-span-1 space-y-6">
            <div className="h-10 flex items-center">
              <img
                src="/logo.png"
                alt="MOTSB2B"
                className="h-full w-auto object-contain"
                style={{ maxHeight: "40px" }}
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              India's search-first commercial B2B lead generation website focused on converting high-intent searches into qualified sales opportunities.
            </p>
            <div className="text-white/60 text-xs space-y-1">
              <p>Beside Mahindra Showroom, First Floor,</p>
              <p>Reality Warehousing Pvt Ltd, Gat No.-1337/1,</p>
              <p>Pune-Nagar Road, Wagholi, Pune-412207</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-white/70 hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="text-white/70 hover:text-primary transition-colors text-sm">Services</Link></li>
              <li><Link href="/industries" className="text-white/70 hover:text-primary transition-colors text-sm">Industries</Link></li>
              <li><Link href="/projects" className="text-white/70 hover:text-primary transition-colors text-sm">Projects & Case Studies</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><Link href="/insights" className="text-white/70 hover:text-primary transition-colors text-sm">Insights</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* CTA */}
          <div className="md:col-span-1 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Ready to Grow?</h3>
            <p className="text-white/70 text-sm">
              Build a measurable B2B pipeline without building a large internal team.
            </p>
            <div className="pt-2">
              <ConsultationModal>
                <Button variant="default" className="w-full">
                  Request an Assessment
                </Button>
              </ConsultationModal>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs">
            &copy; 2026 MOTM Technologies. All rights reserved.
          </p>
          <p className="text-white/50 text-xs">
            MOTS B2B is powered by MOTM Technologies.
          </p>
        </div>
      </div>
    </footer>
  );
}
