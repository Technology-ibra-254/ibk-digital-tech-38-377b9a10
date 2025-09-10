import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle, Mail, Send } from "lucide-react";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    preferredContact: "whatsapp"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Hi IBK Digital Tech!

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}

Please contact me to discuss my project.`;

    if (formData.preferredContact === "whatsapp") {
      window.open(`https://wa.me/254757033657?text=${encodeURIComponent(message)}`, '_blank');
    } else {
      const subject = `Service Booking - ${formData.service}`;
      const emailBody = `Hello IBK Digital Tech,

${message}

Best regards,
${formData.name}`;
      window.open(`mailto:ibrahktech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`, '_blank');
    }
  };

  return (
    <section id="booking" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground dark:bg-gradient-to-r dark:from-primary dark:via-tech-accent dark:to-tech-violet dark:bg-clip-text dark:text-transparent">Send a Message</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Ready to start your project? Fill out the form below and choose how you'd like to receive my response.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-transparent border border-border/30 hover:border-border/60 shadow-3d-card hover:shadow-3d-card-hover transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Project Inquiry</CardTitle>
              <CardDescription>Tell me about your project and I'll get back to you</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Name *
                    </label>
                    <Input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your full name"
                      className="bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone *
                    </label>
                    <Input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+254..."
                      className="bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="your.email@example.com"
                    className="bg-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Service Needed *
                  </label>
                  <Select 
                    value={formData.service} 
                    onValueChange={(value) => setFormData({...formData, service: value})}
                    required
                  >
                    <SelectTrigger className="bg-transparent">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="website-development">Website Development</SelectItem>
                      <SelectItem value="graphic-design">Graphic Design</SelectItem>
                      <SelectItem value="streaming-services">Streaming Services</SelectItem>
                      <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Describe your project requirements..."
                    className="bg-transparent min-h-24"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Preferred Contact Method
                  </label>
                  <Select 
                    value={formData.preferredContact} 
                    onValueChange={(value) => setFormData({...formData, preferredContact: value})}
                  >
                    <SelectTrigger className="bg-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">
                        <div className="flex items-center space-x-2">
                          <MessageCircle className="h-4 w-4 text-green-500" />
                          <span>WhatsApp</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="email">
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-tech-accent" />
                          <span>Email</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-transparent border border-border hover:bg-foreground/5 text-foreground font-medium rounded-full py-3"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Message via {formData.preferredContact === 'whatsapp' ? 'WhatsApp' : 'Email'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        <div className="text-center mt-12">
          <p className="text-foreground/60 text-sm">
            Available 24/7 | 
            <span className="text-foreground font-medium"> +254757033657</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;