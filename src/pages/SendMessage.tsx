import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { Send, Mail, Phone, MessageSquare } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const SendMessage = () => {
  const _navigate = useNavigate();
  useScrollReveal();
  const [formData, setFormData] = useState({
    name: "",
    service: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form validation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setIsSubmitting(false);
    setShowSubmitDialog(true);
  };

  const handleWhatsAppSubmit = () => {
    const whatsappMessage = `Hi! I'm ${formData.name}%0A%0AService Interested In: ${formData.service}%0A%0ASubject: ${formData.subject}%0A%0AMessage: ${formData.message}`;
    
    window.open(`https://wa.me/254757033657?text=${whatsappMessage}`, '_blank');
    
    toast.success("WhatsApp opened! Send your message.");
    setShowSubmitDialog(false);
    
    // Reset form
    setFormData({
      name: "",
      service: "",
      subject: "",
      message: ""
    });
  };

  const handleEmailSubmit = () => {
    const emailSubject = encodeURIComponent(formData.subject);
    const emailBody = encodeURIComponent(
      `Hi,\n\nI'm ${formData.name}\n\nService Interested In: ${formData.service}\n\nMessage:\n${formData.message}`
    );
    
    window.open(`mailto:ibrahktech@gmail.com?subject=${emailSubject}&body=${emailBody}`, '_blank');
    
    toast.success("Email client opened! Send your message.");
    setShowSubmitDialog(false);
    
    // Reset form
    setFormData({
      name: "",
      service: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section with Background Image */}
      <section className="pt-20 relative overflow-hidden scroll-zoom-in">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/book-service-hero.jpg" 
            alt="Book a Service"
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle dark bottom overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <span className="inline-block px-4 py-1.5 bg-tech-yellow text-tech-navy text-sm font-bold uppercase tracking-wider mb-6">
              Get In Touch
            </span>
            
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-poppins leading-tight mb-6">
              Book a Service
            </h1>
            
            {/* Description */}
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-8">
              Ready to start your next project? Fill out the form below and let's bring your ideas to life together.
            </p>
            
            {/* Quick Contact Stats */}
            <div className="flex flex-wrap justify-center gap-8 text-white/70">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-tech-yellow rounded-full"></div>
                <span className="text-sm font-medium">Fast Response</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-tech-yellow rounded-full"></div>
                <span className="text-sm font-medium">24/7 Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-tech-yellow rounded-full"></div>
                <span className="text-sm font-medium">Free Consultation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-muted/30 scroll-zoom-in">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto scroll-reveal stagger-2">
            <div className="bg-white border-2 border-tech-navy/50 p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#1E3A8A] font-bold">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="cursor-pointer bg-white border-gray-300 text-black placeholder:text-gray-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="text-[#1E3A8A] font-bold">Service Interested In *</Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, service: value }))}
                    required
                  >
                    <SelectTrigger className="cursor-pointer bg-white border-gray-300 text-black">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300 z-50">
                      <SelectItem value="Website Development" className="text-black cursor-pointer hover:bg-gray-100">Website Development</SelectItem>
                      <SelectItem value="Mobile App Development" className="text-black cursor-pointer hover:bg-gray-100">Mobile App Development</SelectItem>
                      <SelectItem value="Graphics Design" className="text-black cursor-pointer hover:bg-gray-100">Graphics Design (Logo, Posters, Flyers)</SelectItem>
                      <SelectItem value="SEO Optimization" className="text-black cursor-pointer hover:bg-gray-100">SEO Optimization</SelectItem>
                      <SelectItem value="Company Registration" className="text-black cursor-pointer hover:bg-gray-100">Company Registration</SelectItem>
                      <SelectItem value="KRA PIN Registration" className="text-black cursor-pointer hover:bg-gray-100">KRA PIN Registration</SelectItem>
                      <SelectItem value="SHA Registration" className="text-black cursor-pointer hover:bg-gray-100">SHA Registration</SelectItem>
                      <SelectItem value="Professional CV Creation" className="text-black cursor-pointer hover:bg-gray-100">Professional CV Creation</SelectItem>
                      <SelectItem value="Formal Letter Writing" className="text-black cursor-pointer hover:bg-gray-100">Formal Letter Writing</SelectItem>
                      <SelectItem value="Streaming Applications" className="text-black cursor-pointer hover:bg-gray-100">Streaming Applications (Sports, TV, Movies)</SelectItem>
                      <SelectItem value="Other" className="text-black cursor-pointer hover:bg-gray-100">Other Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-[#1E3A8A] font-bold">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="cursor-pointer bg-white border-gray-300 text-black placeholder:text-gray-500"
                    placeholder="Brief description of your project"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#1E3A8A] font-bold">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="cursor-pointer resize-none bg-white border-gray-300 text-black placeholder:text-gray-500"
                    placeholder="Tell me more about your project, requirements, timeline, and any specific details..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-tech-navy text-white hover:bg-tech-navy/90 cursor-pointer hover-scale transition-all duration-300"
                  size="lg"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-background mr-2"></div>
                      Validating...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Submit Message
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Submission Method Dialog */}
            <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
              <DialogContent className="sm:max-w-md bg-tech-navy border-tech-navy">
                <DialogHeader>
                  <DialogTitle className="text-white text-xl">Choose Submission Method</DialogTitle>
                  <DialogDescription className="text-white/70">
                    How would you like to send your message?
                  </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-3 py-4">
                  <Button
                    onClick={handleWhatsAppSubmit}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-6 text-lg"
                  >
                    <SiWhatsapp className="h-6 w-6 mr-2" />
                    Send via WhatsApp
                  </Button>
                  <Button
                    onClick={handleEmailSubmit}
                    className="w-full bg-tech-orange hover:bg-tech-orange/90 text-white font-semibold py-6 text-lg"
                  >
                    <Mail className="h-6 w-6 mr-2" />
                    Send via Email
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Contact Info */}
            <div className="mt-12 text-center scroll-reveal-fade stagger-3">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Or reach out directly</h3>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a
                  href="mailto:ibrahktech@gmail.com"
                  className="flex items-center space-x-2 text-foreground/80 hover:text-foreground transition-colors cursor-pointer hover-scale"
                >
                  <Mail className="h-5 w-5" />
                  <span>ibrahktech@gmail.com</span>
                </a>
                <a
                  href="tel:+254757033657"
                  className="flex items-center space-x-2 text-foreground/80 hover:text-foreground transition-colors cursor-pointer hover-scale"
                >
                  <Phone className="h-5 w-5" />
                  <span>+254 757 033 657</span>
                </a>
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-foreground/80 hover:text-foreground transition-colors cursor-pointer hover-scale"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-zoom-in">
        <SubpageFooter />
      </section>
    </div>
  );
};

export default SendMessage;