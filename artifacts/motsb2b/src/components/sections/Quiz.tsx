import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/ui/consultation-modal";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { painPoints, industries, services } from "@/data/company";

type QuizState = "idle" | "step1" | "step2" | "step3" | "step4" | "result";

export function PipelineAssessmentQuiz() {
  const [state, setState] = useState<QuizState>("idle");
  const [answers, setAnswers] = useState({
    generation: "",
    challenge: "",
    industry: "",
    outcome: ""
  });

  const handleStart = () => setState("step1");

  const handleAnswer = (step: QuizState, nextStep: QuizState, field: keyof typeof answers, value: string) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
    setState(nextStep);
  };

  const getResult = () => {
    let recs: typeof services = [];
    const text = [];

    // Map challenges to services
    if (answers.challenge.includes("pipeline")) {
      recs.push(services.find(s => s.id === "b2b-lead-generation")!);
      recs.push(services.find(s => s.id === "sales-outsourcing")!);
    } else if (answers.challenge.includes("quality")) {
      recs.push(services.find(s => s.id === "market-research")!);
      recs.push(services.find(s => s.id === "b2b-lead-generation")!);
    } else if (answers.challenge.includes("segments") || answers.outcome.includes("ABM")) {
      recs.push(services.find(s => s.id === "abm")!);
      recs.push(services.find(s => s.id === "market-research")!);
    } else if (answers.challenge.includes("follow-up") || answers.outcome.includes("meetings")) {
      recs.push(services.find(s => s.id === "appointment-setting")!);
    } else {
      recs.push(services.find(s => s.id === "b2b-lead-generation")!);
    }
    
    // Deduplicate
    recs = Array.from(new Set(recs.filter(Boolean))).slice(0, 2);

    return {
      title: "Your Pipeline Assessment Result",
      description: `Based on your challenges in ${answers.industry || 'your industry'}, the most direct path to consistent B2B opportunities is a structured approach combining:`,
      services: recs
    };
  };

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <section className="py-24 bg-card relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Self-Assessment</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Identify Your Sales Bottleneck
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Answer 4 quick questions to see which market-development approach fits your current sales challenge.
          </p>
        </div>

        <div className="bg-light-grey rounded-2xl p-6 md:p-12 min-h-[400px] flex flex-col relative border border-border shadow-[0_1px_0_rgba(255,255,255,0.05)]">
          <AnimatePresence mode="wait">
            {state === "idle" && (
              <motion.div 
                key="idle"
                variants={stepVariants} initial="initial" animate="animate" exit="exit"
                className="flex-1 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center text-primary shadow-[0_1px_0_rgba(255,255,255,0.05)] mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-display font-bold text-white">Ready to diagnose your pipeline?</h4>
                <p className="text-muted-foreground max-w-md">No email required to see results. Just an honest look at how you generate leads today.</p>
                <Button size="lg" onClick={handleStart} className="px-8 mt-4">
                  Start Assessment <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            )}

            {state === "step1" && (
              <motion.div key="step1" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
                <span className="text-sm font-bold text-primary mb-2">Step 1 of 4</span>
                <h4 className="text-2xl font-display font-bold text-white mb-6">How does your company currently generate B2B leads?</h4>
                <div className="space-y-3">
                  {[
                    "Referrals & repeat customers",
                    "Cold outreach (calls/email/LinkedIn)",
                    "Digital / inbound",
                    "Industry events",
                    "Combination of these"
                  ].map(opt => (
                    <button key={opt} onClick={() => handleAnswer("step1", "step2", "generation", opt)} className="w-full text-left px-6 py-4 rounded-xl border border-border bg-card hover:border-primary hover:bg-accent/10 transition-colors font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.05)]">
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {state === "step2" && (
              <motion.div key="step2" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
                <span className="text-sm font-bold text-primary mb-2">Step 2 of 4</span>
                <h4 className="text-2xl font-display font-bold text-white mb-6">What is your biggest sales challenge right now?</h4>
                <div className="space-y-3">
                  {painPoints.map(opt => (
                    <button key={opt} onClick={() => handleAnswer("step2", "step3", "challenge", opt)} className="w-full text-left px-6 py-4 rounded-xl border border-border bg-card hover:border-primary hover:bg-accent/10 transition-colors font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.05)]">
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {state === "step3" && (
              <motion.div key="step3" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
                <span className="text-sm font-bold text-primary mb-2">Step 3 of 4</span>
                <h4 className="text-2xl font-display font-bold text-white mb-6">Which best describes your business?</h4>
                <div className="space-y-3">
                  {[
                    "Manufacturing / Industrial",
                    "Engineering / Automation",
                    "B2B Technology / SaaS",
                    "Professional Services",
                    "Other B2B company"
                  ].map(opt => (
                    <button key={opt} onClick={() => handleAnswer("step3", "step4", "industry", opt)} className="w-full text-left px-6 py-4 rounded-xl border border-border bg-card hover:border-primary hover:bg-accent/10 transition-colors font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.05)]">
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {state === "step4" && (
              <motion.div key="step4" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
                <span className="text-sm font-bold text-primary mb-2">Step 4 of 4</span>
                <h4 className="text-2xl font-display font-bold text-white mb-6">What outcome are you looking for?</h4>
                <div className="space-y-3">
                  {[
                    "More qualified meetings",
                    "Better lead qualification",
                    "Outsourced sales execution",
                    "ABM for key accounts",
                    "Market research and account mapping"
                  ].map(opt => (
                    <button key={opt} onClick={() => handleAnswer("step4", "result", "outcome", opt)} className="w-full text-left px-6 py-4 rounded-xl border border-border bg-card hover:border-primary hover:bg-accent/10 transition-colors font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.05)]">
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {state === "result" && (() => {
              const result = getResult();
              const prefillMsg = `Challenge: ${answers.challenge}\nOutcome desired: ${answers.outcome}`;
              
              return (
                <motion.div key="result" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col justify-center w-full">
                  <h4 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">{result.title}</h4>
                  <p className="text-muted-foreground text-lg mb-8 max-w-2xl">{result.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {result.services.map((service, i) => (
                      <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-[0_1px_0_rgba(255,255,255,0.05)] text-left">
                        <div className="w-10 h-10 rounded-full bg-accent/30 flex items-center justify-center mb-4">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        </div>
                        <h5 className="font-bold text-white mb-2">{service.name}</h5>
                        <p className="text-sm text-muted-foreground">{service.for}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <ConsultationModal prefillIndustry={answers.industry.split(' /')[0]} prefillMessage={prefillMsg}>
                      <Button size="lg" className="px-8 w-full sm:w-auto">Discuss This Approach</Button>
                    </ConsultationModal>
                    <button onClick={() => setState("idle")} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
                      Start Over
                    </button>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
