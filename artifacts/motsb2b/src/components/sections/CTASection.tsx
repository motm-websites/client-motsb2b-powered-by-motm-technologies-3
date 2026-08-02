import { ConsultationModal } from "@/components/ui/consultation-modal";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  className?: string;
}

export function CTASection({ 
  title = "Ready to Build a Predictable Pipeline?", 
  description = "Get an honest assessment of your target market and current sales process. We outline the steps to generate consistent B2B opportunities.",
  buttonText = "Get a B2B Pipeline Plan",
  className = ""
}: CTASectionProps) {
  return (
    <section className={`py-24 bg-navy text-white relative overflow-hidden ${className}`}>
      {/* Decorative grain/pattern */}
      <div className="absolute inset-0 bg-grain opacity-10 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[50%] -right-[10%] w-[70%] h-[150%] rounded-full bg-primary/100/10 blur-[100px]"></div>
        <div className="absolute -bottom-[50%] -left-[10%] w-[70%] h-[150%] rounded-full bg-blue-500/10 blur-[100px]"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 tracking-tight text-white">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
          {description}
        </p>
        <ConsultationModal>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white border-0 text-lg px-8 py-6 h-auto font-semibold">
            {buttonText}
          </Button>
        </ConsultationModal>
      </div>
    </section>
  );
}
