import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSubmitLead } from "@/hooks/use-submit-lead";
import { industries } from "@/data/company";
import { CheckCircle2 } from "lucide-react";

interface ConsultationModalProps {
  children?: React.ReactNode;
  prefillMessage?: string;
  prefillIndustry?: string;
}

export function ConsultationModal({ children, prefillMessage, prefillIndustry }: ConsultationModalProps) {
  const [open, setOpen] = useState(false);
  const { submitLead, isSubmitting, isSuccess, error, setIsSuccess } = useSubmitLead();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: prefillIndustry || "",
    message: prefillMessage || ""
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitLead(formData);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      setOpen(val);
      if (!val) {
        // Reset success state when closing
        setTimeout(() => setIsSuccess(false), 300);
      }
    }}>
      <DialogTrigger asChild>
        {children || <Button>Get a B2B Pipeline Plan</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden bg-card">
        {isSuccess ? (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <DialogTitle className="text-2xl font-bold">Assessment Requested</DialogTitle>
            <DialogDescription className="text-base">
              Thank you. We have received your request and will contact you shortly to outline a practical market-development approach.
            </DialogDescription>
            <Button onClick={() => setOpen(false)} className="mt-4 w-full max-w-xs" variant="outline">
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col h-full max-h-[85vh]">
            <div className="p-6 pb-4 border-b">
              <DialogHeader>
                <DialogTitle className="text-2xl font-display text-white">Get a B2B Pipeline Plan</DialogTitle>
                <DialogDescription>
                  Tell us your product, target industry and sales objective. We will outline a practical market-development approach.
                </DialogDescription>
              </DialogHeader>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                  {error}
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name <span className="text-destructive">*</span></Label>
                  <Input id="name" required value={formData.name} onChange={e => handleChange('name', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company <span className="text-destructive">*</span></Label>
                  <Input id="company" required value={formData.company} onChange={e => handleChange('company', e.target.value)} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email <span className="text-destructive">*</span></Label>
                  <Input id="email" type="email" required value={formData.email} onChange={e => handleChange('email', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone <span className="text-destructive">*</span></Label>
                  <Input id="phone" type="tel" required value={formData.phone} onChange={e => handleChange('phone', e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Select value={formData.industry} onValueChange={val => handleChange('industry', val)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map(ind => (
                      <SelectItem key={ind.name} value={ind.name}>{ind.name}</SelectItem>
                    ))}
                    <SelectItem value="Other">Other B2B Company</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Target Market & Objective</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your product or service and your current sales challenge..."
                  className="min-h-[100px] resize-none"
                  value={formData.message} 
                  onChange={e => handleChange('message', e.target.value)}
                />
              </div>
            </div>
            
            <div className="p-6 pt-4 border-t bg-dark-surface/50 mt-auto">
              <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Request a Lead Generation Assessment"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
