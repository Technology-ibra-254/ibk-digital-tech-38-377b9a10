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
import { Send, Mail, Phone, MapPin, Clock } from "lucide-react";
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
      <section className="pt-20 relative overflow-hidden min-h-[50vh] md:min-h-[60vh] flex items-end">
        {/* Background Image - Full visibility */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/book-service-hero.jpg" 
            alt="Book a Service"
            className="w-full h-full object-cover object-center"
          />
          {/* Dark bottom overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 py-10 md:py-16">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav className="text-white/70 text-sm mb-6">
              <span className="hover:text-white cursor-pointer">Home</span>
              <span className="mx-2">/</span>
              <span className="text-tech-yellow">Book a Service</span>
            </nav>
            
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-poppins leading-tight mb-4">
              Book a Service
            </h1>
            
            {/* Description */}
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-xl mb-6">
              Ready to start your next project? Fill out the form below and let's bring your ideas to life.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Contact Form - Takes 2 columns */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-none shadow-sm">
                {/* Form Header */}
                <div className="bg-tech-navy px-6 py-4">
                  <h2 className="text-xl font-bold text-white">Send Us a Message</h2>
                  <p className="text-white/70 text-sm mt-1">Fill in the details below and we'll get back to you</p>
                </div>
                
                {/* Form Body */}
                <div className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-foreground font-semibold text-sm">
                          Full Name <span className="text-tech-red">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="bg-background border-border text-foreground placeholder:text-muted-foreground rounded-none h-11"
                          placeholder="Your full name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service" className="text-foreground font-semibold text-sm">
                          Service <span className="text-tech-red">*</span>
                        </Label>
                        <Select
                          value={formData.service}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, service: value }))}
                          required
                        >
                          <SelectTrigger className="bg-background border-border text-foreground rounded-none h-11">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-border z-50 rounded-none">
                            <SelectItem value="Website Development" className="cursor-pointer">Website Development</SelectItem>
                            <SelectItem value="Mobile App Development" className="cursor-pointer">Mobile App Development</SelectItem>
                            <SelectItem value="Graphics Design" className="cursor-pointer">Graphics Design (Logo, Posters, Flyers)</SelectItem>
                            <SelectItem value="SEO Optimization" className="cursor-pointer">SEO Optimization</SelectItem>
                            <SelectItem value="Company Registration" className="cursor-pointer">Company Registration</SelectItem>
                            <SelectItem value="KRA PIN Registration" className="cursor-pointer">KRA PIN Registration</SelectItem>
                            <SelectItem value="SHA Registration" className="cursor-pointer">SHA Registration</SelectItem>
                            <SelectItem value="Professional CV Creation" className="cursor-pointer">Professional CV Creation</SelectItem>
                            <SelectItem value="Formal Letter Writing" className="cursor-pointer">Formal Letter Writing</SelectItem>
                            <SelectItem value="Streaming Applications" className="cursor-pointer">Streaming Applications</SelectItem>
                            <SelectItem value="Other" className="cursor-pointer">Other Service</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-foreground font-semibold text-sm">
                        Subject <span className="text-tech-red">*</span>
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground rounded-none h-11"
                        placeholder="Brief description of your project"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-foreground font-semibold text-sm">
                        Message <span className="text-tech-red">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="resize-none bg-background border-border text-foreground placeholder:text-muted-foreground rounded-none"
                        placeholder="Tell us about your project requirements, timeline, and any specific details..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-tech-navy text-white hover:bg-tech-navy/90 rounded-none h-12 text-base font-semibold transition-colors"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Processing...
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
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Contact Details Card */}
              <div className="bg-card border border-border rounded-none shadow-sm">
                <div className="bg-tech-navy px-6 py-4">
                  <h3 className="text-lg font-bold text-white">Contact Details</h3>
                </div>
                <div className="p-6 space-y-5">
                  <a
                    href="mailto:ibrahktech@gmail.com"
                    className="flex items-start gap-4 text-foreground hover:text-tech-navy transition-colors group"
                  >
                    <div className="w-10 h-10 bg-tech-navy/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-tech-navy" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Email</p>
                      <p className="text-muted-foreground text-sm group-hover:text-tech-navy">ibrahktech@gmail.com</p>
                    </div>
                  </a>
                  
                  <a
                    href="tel:+254757033657"
                    className="flex items-start gap-4 text-foreground hover:text-tech-navy transition-colors group"
                  >
                    <div className="w-10 h-10 bg-tech-navy/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-tech-navy" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Phone</p>
                      <p className="text-muted-foreground text-sm group-hover:text-tech-navy">+254 757 033 657</p>
                    </div>
                  </a>
                  
                  <a
                    href="https://wa.me/254757033657"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 text-foreground hover:text-green-600 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-green-500/10 flex items-center justify-center flex-shrink-0">
                      <SiWhatsapp className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">WhatsApp</p>
                      <p className="text-muted-foreground text-sm group-hover:text-green-600">Chat with us</p>
                    </div>
                  </a>
                  
                  <div className="flex items-start gap-4 text-foreground">
                    <div className="w-10 h-10 bg-tech-navy/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-tech-navy" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Location</p>
                      <p className="text-muted-foreground text-sm">Nairobi, Kenya</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours Card */}
              <div className="bg-card border border-border rounded-none shadow-sm">
                <div className="bg-tech-navy px-6 py-4">
                  <h3 className="text-lg font-bold text-white">Business Hours</h3>
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-tech-yellow/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-tech-yellow" />
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Mon - Fri:</span>
                        <span className="font-medium text-foreground">8:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Saturday:</span>
                        <span className="font-medium text-foreground">9:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sunday:</span>
                        <span className="font-medium text-foreground">Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Response Note */}
              <div className="bg-tech-navy/5 border-l-4 border-tech-navy p-4">
                <p className="text-sm text-foreground font-medium">Fast Response Guaranteed</p>
                <p className="text-xs text-muted-foreground mt-1">We typically respond within 2-4 hours during business hours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Submission Method Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="sm:max-w-md bg-card border-border rounded-none">
          <DialogHeader>
            <DialogTitle className="text-foreground text-xl font-bold">Choose How to Send</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Select your preferred method to submit your message
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 py-4">
            <Button
              onClick={handleWhatsAppSubmit}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-6 text-base rounded-none"
            >
              <SiWhatsapp className="h-5 w-5 mr-2" />
              Send via WhatsApp
            </Button>
            <Button
              onClick={handleEmailSubmit}
              className="w-full bg-tech-navy hover:bg-tech-navy/90 text-white font-semibold py-6 text-base rounded-none"
            >
              <Mail className="h-5 w-5 mr-2" />
              Send via Email
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <SubpageFooter />
    </div>
  );
};

export default SendMessage;
