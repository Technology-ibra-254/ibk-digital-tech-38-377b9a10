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
import { ArrowLeft, Send, Mail, Phone, MessageCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const SendMessage = () => {
  const navigate = useNavigate();
  useScrollReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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
    const whatsappMessage = `Hi! I'm ${formData.name}%0A%0AService Interested In: ${formData.service}%0A%0ASubject: ${formData.subject}%0A%0AMessage: ${formData.message}%0A%0AContact Details:%0AEmail: ${formData.email}%0APhone: ${formData.phone}`;
    
    window.open(`https://wa.me/254757033657?text=${whatsappMessage}`, '_blank');
    
    toast.success("WhatsApp opened! Send your message.");
    setShowSubmitDialog(false);
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      subject: "",
      message: ""
    });
  };

  const handleEmailSubmit = () => {
    const emailSubject = encodeURIComponent(formData.subject);
    const emailBody = encodeURIComponent(
      `Hi,\n\nI'm ${formData.name}\n\nService Interested In: ${formData.service}\n\nMessage:\n${formData.message}\n\nContact Details:\nEmail: ${formData.email}\nPhone: ${formData.phone}`
    );
    
    window.open(`mailto:ibrahktech@gmail.com?subject=${emailSubject}&body=${emailBody}`, '_blank');
    
    toast.success("Email client opened! Send your message.");
    setShowSubmitDialog(false);
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      
      {/* Back Button */}
      <div className="fixed top-24 left-4 z-40">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="bg-transparent backdrop-blur-none border border-border hover:bg-foreground/5 transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={3} />
          <span className="sr-only">Back</span>
        </Button>
      </div>

      {/* Hero Section */}
      <section className="pt-20 pb-16 relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/lovable-uploads/send-message-hero.jpg)' }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="inline-flex items-center space-x-2 text-white mb-6">
              <MessageCircle className="h-6 w-6 animate-glow" />
              <span className="text-sm font-medium tracking-wide uppercase">Get In Touch</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-tech-orange">Send a Message</span>
            </h1>
            
            <p className="font-playfair text-lg md:text-xl text-white/80 mb-6 leading-relaxed">
              Let's discuss your project and bring your ideas to life
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-transparent">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto scroll-reveal stagger-2">
            <div className="bg-tech-navy border-2 border-tech-navy/50 p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white font-medium">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="cursor-pointer bg-white/10 border-white/20 text-white placeholder:text-white/50"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white font-medium">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="cursor-pointer bg-white/10 border-white/20 text-white placeholder:text-white/50"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white font-medium">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="cursor-pointer bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="+254 XXX XXX XXX"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="text-white font-medium">Service Interested In *</Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, service: value }))}
                    required
                  >
                    <SelectTrigger className="cursor-pointer bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent className="bg-tech-navy border-white/20 z-50">
                      <SelectItem value="Website Development" className="text-white cursor-pointer hover:bg-white/10">Website Development</SelectItem>
                      <SelectItem value="Mobile App Development" className="text-white cursor-pointer hover:bg-white/10">Mobile App Development</SelectItem>
                      <SelectItem value="Graphics Design" className="text-white cursor-pointer hover:bg-white/10">Graphics Design (Logo, Posters, Flyers)</SelectItem>
                      <SelectItem value="SEO Optimization" className="text-white cursor-pointer hover:bg-white/10">SEO Optimization</SelectItem>
                      <SelectItem value="Company Registration" className="text-white cursor-pointer hover:bg-white/10">Company Registration</SelectItem>
                      <SelectItem value="KRA PIN Registration" className="text-white cursor-pointer hover:bg-white/10">KRA PIN Registration</SelectItem>
                      <SelectItem value="SHA Registration" className="text-white cursor-pointer hover:bg-white/10">SHA Registration</SelectItem>
                      <SelectItem value="Professional CV Creation" className="text-white cursor-pointer hover:bg-white/10">Professional CV Creation</SelectItem>
                      <SelectItem value="Formal Letter Writing" className="text-white cursor-pointer hover:bg-white/10">Formal Letter Writing</SelectItem>
                      <SelectItem value="Streaming Applications" className="text-white cursor-pointer hover:bg-white/10">Streaming Applications (Sports, TV, Movies)</SelectItem>
                      <SelectItem value="Other" className="text-white cursor-pointer hover:bg-white/10">Other Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-white font-medium">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="cursor-pointer bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Brief description of your project"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-white font-medium">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="cursor-pointer resize-none bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Tell me more about your project, requirements, timeline, and any specific details..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-foreground text-background hover:bg-foreground/90 cursor-pointer hover-scale transition-all duration-300"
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
                  <MessageCircle className="h-5 w-5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default SendMessage;