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
    location: "",
    service: "",
    subject: "",
    message: "",
    preferredContact: "whatsapp"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Hi IBK Digital Tech!

Name: ${formData.name}
Location: ${formData.location}
Service: ${formData.service}
Subject: ${formData.subject}
Message: ${formData.message}

Please contact me to discuss my project.`;

    if (formData.preferredContact === "whatsapp") {
      window.open(`https://wa.me/254757033657?text=${encodeURIComponent(message)}`, '_blank');
    } else {
      const emailSubject = `${formData.subject} - Service Booking`;
      const emailBody = `Hello IBK Digital Tech,

${message}

Best regards,
${formData.name}`;
      window.open(`mailto:ibrahktech@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`, '_blank');
    }
  };

  return (
    <section id="booking" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            <span className="text-foreground dark:bg-gradient-to-r dark:from-primary dark:via-tech-accent dark:to-tech-violet dark:bg-clip-text dark:text-transparent">Send a Message</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Ready to start your project? Fill out the form below and choose how you'd like to receive my response.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-white dark:bg-white border border-border/30 hover:border-border/60 shadow-3d-card hover:shadow-3d-card-hover transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Project Inquiry</CardTitle>
              <CardDescription className="text-gray-600">Tell me about your project and I'll get back to you</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your full name"
                      className="bg-white border-gray-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Location *
                    </label>
                    <Input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="Your location"
                      className="bg-white border-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Service Needed *
                  </label>
                  <Select 
                    value={formData.service} 
                    onValueChange={(value) => setFormData({...formData, service: value})}
                    required
                  >
                    <SelectTrigger className="bg-white border-gray-300">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="website-development">Website Development</SelectItem>
                      <SelectItem value="graphic-design">Graphic Design</SelectItem>
                      <SelectItem value="streaming-services">Streaming Services</SelectItem>
                      <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                      <SelectItem value="business-registration">Business Name Registration</SelectItem>
                      <SelectItem value="company-registration">Company Registration</SelectItem>
                      <SelectItem value="kra-pin">KRA PIN Registration</SelectItem>
                      <SelectItem value="tax-compliance">Tax Compliance Certificates</SelectItem>
                      <SelectItem value="nca-license">NCA Contractor Licenses</SelectItem>
                      <SelectItem value="agpo-registration">AGPO Registration</SelectItem>
                      <SelectItem value="cv-resume">Professional CV/Resume</SelectItem>
                      <SelectItem value="birth-certificate">Birth Certificate Application</SelectItem>
                      <SelectItem value="good-conduct">Good Conduct Certificate</SelectItem>
                      <SelectItem value="passport-support">Passport Application Support</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Subject *
                  </label>
                  <Input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    placeholder="Subject of your inquiry"
                    className="bg-white border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Message *
                  </label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Describe your project requirements..."
                    className="bg-white border-gray-300 min-h-24"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Preferred Contact Method
                  </label>
                  <Select 
                    value={formData.preferredContact} 
                    onValueChange={(value) => setFormData({...formData, preferredContact: value})}
                  >
                    <SelectTrigger className="bg-white border-gray-300">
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
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-full py-3"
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
          <p className="text-gray-600 text-sm">
            Available 24/7 | 
            <span className="text-gray-900 font-medium"> +254757033657</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;