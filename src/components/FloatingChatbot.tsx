import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from '@/components/AuthModal';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  options?: string[];
}

const FloatingChatbot = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi 👋 welcome to IBK Digital Tech, here\'s Ibrahim\'s assistant. I\'m here to help you learn about our comprehensive digital solutions and answer any questions you might have.\n\nTo get started, please select one of our services below:',
      isBot: true,
      timestamp: new Date(),
      options: [
        'Personal Brand Website',
        'Mobile App Development', 
        'E-Commerce Solutions',
        'Professional Resume Design',
        'Business Logo & Branding',
        'Marketing Materials',
        'Online IT Services',
        'Online Stream Service',
        'Get Contact Information',
        'Request a Quote'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const websiteInfo = {
    services: [
      'Personal Brand Website',
      'Mobile App Development', 
      'E-Commerce Solutions',
      'Professional Resume Design',
      'Business Logo & Branding',
      'Marketing Materials',
      'Online IT Services',
      'Online Stream Service'
    ],
    tools: [
      'Modern web technologies',
      'Mobile development frameworks',
      'E-commerce platforms',
      'Design software',
      'Government digital services',
      'Streaming technology'
    ],
    contact: {
      email: 'ibrahktech@gmail.com',
      phone: '+254757033657',
      location: 'Kenya & Worldwide'
    },
    about: 'IBK Digital Tech is a comprehensive digital solutions provider offering web development, mobile apps, branding, and government digital services with a focus on quality and innovation.'
  };

  const generateBotResponse = (userMessage: string): { text: string; options?: string[] } => {
    const message = userMessage.toLowerCase();
    
    // Handle close chat
    if (message === 'close chat') {
      return {
        text: '👋 Thank you for visiting IBK Digital Tech! It was great chatting with you today.\n\nFeel free to reach out anytime at:\n📧 ibrahktech@gmail.com\n📱 +254757033657\n\nWe look forward to helping you with your digital needs soon!\n\nHave a wonderful day! 🌟',
        options: ['Contact Us', 'Back to Services']
      };
    }
    
    // Service-specific responses
    if (message === 'personal brand website') {
      return {
        text: '🌐 Personal Brand Website\n\nCustom websites that showcase your personal brand including:\n• Modern responsive design\n• Professional layouts\n• Mobile-optimized experience\n• SEO optimization\n• Content management\n• Domain & hosting setup\n\nPrice: KES 20,000 – 35,000\n\nWould you like to know more about this service?',
        options: ['Request Quote', 'Contact Information', 'Back to Services', 'View Portfolio']
      };
    }
    
    if (message === 'mobile app development') {
      return {
        text: '📱 Mobile App Development\n\nCustom mobile applications including:\n• iOS and Android apps\n• Cross-platform development\n• Modern UI/UX design\n• Backend integration\n• App store deployment\n• Ongoing support\n\nPrice: KES 35,000 – 50,000\n\nWhat type of app are you looking to build?',
        options: ['Request Quote', 'App Examples', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'e-commerce solutions') {
      return {
        text: '🛒 E-Commerce Solutions\n\nComplete online store development:\n• Product catalog management\n• Payment gateway integration\n• Inventory management\n• Order processing system\n• Customer management\n• Mobile-responsive design\n\nPrice: KES 25,000 – 45,000\n\nReady to start selling online?',
        options: ['Request Quote', 'Store Examples', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'professional resume design') {
      return {
        text: '📄 Professional Resume Design\n\nStand out with professionally designed resumes:\n• Modern templates\n• ATS-friendly formats\n• Professional layouts\n• Industry-specific designs\n• Quick turnaround\n• Unlimited revisions\n\nPrice: KES 500\n\nLet me help you create an impressive resume!',
        options: ['Order Now', 'Resume Samples', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'business logo & branding') {
      return {
        text: '🎨 Business Logo & Branding\n\nCreate a memorable brand identity:\n• Custom logo design\n• Brand color schemes\n• Typography selection\n• Brand guidelines\n• Business card design\n• Social media branding\n\nPrice: KES 1,000 – 1,500\n\nReady to build your brand?',
        options: ['Request Quote', 'View Portfolio', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'marketing materials') {
      return {
        text: '📊 Marketing Materials\n\nProfessional marketing collateral:\n• Business cards\n• Posters and flyers\n• Brochures and catalogues\n• Social media graphics\n• Banner designs\n• Print-ready formats\n\nPrice: KES 1,000\n\nLet\'s create materials that promote your business!',
        options: ['Request Quote', 'View Samples', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'online it services') {
      return {
        text: '💻 Online IT Services\n\nGovernment digital services including:\n• KRA PIN certificates\n• eCitizen services\n• Company registration (24 hours)\n• AGPO registration\n• NCA contractor licenses\n• Tax compliance services\n• Cyber services documentation\n\nPrice: KES 500 – 1,000\n\nWhich service do you need help with?',
        options: ['KRA Services', 'Company Registration', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'online stream service') {
      return {
        text: '📺 Online Stream Service\n\nAccess premium entertainment:\n• Sports channels\n• Live streaming\n• High-quality video\n• Multiple device support\n• 24/7 availability\n• Comprehensive entertainment platform\n\nExplore our streaming hub for more details!',
        options: ['Visit Streaming Hub', 'Contact Information', 'Back to Services', 'Learn More']
      };
    }
    
    if (message === 'get contact information' || message === 'contact information') {
      return {
        text: '📞 Contact IBK Digital Tech\n\n📧 Email: ibrahktech@gmail.com\n📞 WhatsApp: +254757033657\n📍 Service Area: Kenya & Worldwide\n🕒 Hours: Mon-Fri 8AM-8PM\n\nWe typically respond within 2 hours!\n\nWould you like to take any other action?',
        options: ['Request Quote', 'WhatsApp Now', 'Back to Services', 'Close Chat']
      };
    }
    
    if (message === 'request a quote' || message === 'request quote') {
      return {
        text: '💰 Request a Quote\n\nTo provide you with an accurate quote, I need to understand your project better. Our quotes include:\n• Detailed cost breakdown\n• Timeline estimates\n• Project specifications\n• Deliverables outline\n\nPlease contact us directly via WhatsApp or email to discuss your specific needs and get a personalized quote.',
        options: ['WhatsApp Quote', 'Email Quote', 'Back to Services', 'View Pricing']
      };
    }
    
    // Additional service details
    if (message === 'view portfolio' || message === 'app examples' || message === 'store examples' || message === 'resume samples' || message === 'view samples') {
      return {
        text: '📁 Portfolio & Examples\n\nWe have successfully completed numerous projects across various industries. Our portfolio showcases:\n\n• Professional websites for individuals and businesses\n• Mobile applications with modern UI/UX\n• E-commerce platforms with payment integration\n• Stunning brand identities and logos\n• Professional resume designs that get results\n\nContact us directly to view specific examples relevant to your project needs!',
        options: ['Contact Information', 'Request Quote', 'Back to Services']
      };
    }
    
    if (message === 'kra services' || message === 'company registration') {
      return {
        text: '🏢 Government Digital Services\n\nWe handle all your government documentation needs:\n\n• KRA PIN Registration & Certificates\n• Company Registration (24-hour turnaround)\n• Business Name Registration\n• Tax Compliance Certificates\n• AGPO Registration\n• NCA Contractor Licenses\n• eCitizen Services\n\nAll services are processed quickly and professionally!',
        options: ['Contact Information', 'Request Quote', 'Back to Services']
      };
    }
    
    if (message === 'visit streaming hub' || message === 'learn more') {
      return {
        text: '🎬 Streaming Entertainment Hub\n\nExplore our comprehensive streaming platform featuring:\n\n• Live Sports Channels (Football, Basketball, etc.)\n• International TV Networks\n• Movies & Series\n• HD Quality Streaming\n• Multi-device Support\n• 24/7 Availability\n\nVisit our Streaming Hub page to discover all available channels and packages!',
        options: ['Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'email quote' || message === 'view pricing') {
      return {
        text: '💰 Pricing & Quotes\n\nOur transparent pricing includes:\n\n📱 Personal Website: KES 20,000-35,000\n📱 Mobile Apps: KES 35,000-50,000\n🛒 E-Commerce: KES 25,000-45,000\n📄 Resume Design: KES 500\n🎨 Logo & Branding: KES 1,000-1,500\n📊 Marketing Materials: KES 1,000\n💻 IT Services: KES 500-1,000\n\nPrices vary based on project scope and requirements. Contact us for a detailed quote!',
        options: ['Email Quote', 'WhatsApp Quote', 'Contact Information', 'Back to Services']
      };
    }
    
    // Navigation options
    if (message === 'back to services') {
      return {
        text: 'Please select one of our digital services:',
        options: [
          'Personal Brand Website',
          'Mobile App Development', 
          'E-Commerce Solutions',
          'Professional Resume Design',
          'Business Logo & Branding',
          'Marketing Materials',
          'Online IT Services',
          'Online Stream Service',
          'Get Contact Information',
          'Request a Quote'
        ]
      };
    }
    
    // Default responses for common queries
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        text: 'Hello! 👋 Great to see you here. How can I help you with your digital needs today?',
        options: [
          'View Our Services',
          'Get Contact Information',
          'Request a Quote'
        ]
      };
    }
    
    if (message === 'view our services') {
      return {
        text: 'Here are our main digital services:',
        options: [
          'Personal Brand Website',
          'Mobile App Development', 
          'E-Commerce Solutions',
          'Professional Resume Design',
          'Business Logo & Branding',
          'Marketing Materials',
          'Online IT Services',
          'Online Stream Service'
        ]
      };
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return {
        text: 'You\'re very welcome! 😊 Is there anything else I can help you with today?',
        options: ['Back to Services', 'Contact Information', 'Request Quote', 'Close Chat']
      };
    }
    
    // Default response
    return {
      text: 'I\'m here to help you with IBK Digital Tech services! You can ask me about our digital solutions, get contact information, or request a quote. What would you like to know?',
      options: [
        'View Our Services',
        'Get Contact Information', 
        'Request a Quote'
      ]
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    // Check if user is authenticated
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate thinking time
    setTimeout(() => {
      const response = generateBotResponse(inputValue);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        isBot: true,
        timestamp: new Date(),
        options: response.options
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleOptionClick = (option: string) => {
    // Check if user is authenticated
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    // Handle WhatsApp redirection for specific options
    const whatsappOptions = [
      'Order Now',
      'Request Quote', 
      'WhatsApp Quote',
      'WhatsApp Now',
      'Get Quote'
    ];

    if (whatsappOptions.includes(option)) {
      const phoneNumber = '254757033657';
      const message = `Hi Ibrahim! I'm interested in ${option === 'Order Now' ? 'ordering a service' : 'getting a quote'} from IBK Digital Tech. Could you help me with more information?`;
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: option,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const response = generateBotResponse(option);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        isBot: true,
        timestamp: new Date(),
        options: response.options
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 800);
  };


  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed md:bottom-24 md:right-4 md:w-80 md:h-96 ${isExpanded ? 'md:w-96 md:h-[500px]' : ''} inset-0 md:inset-auto w-full h-full md:rounded-lg bg-white dark:bg-white border border-border shadow-elevated z-50 flex flex-col transition-all duration-300 animate-scale-in backdrop-blur-sm`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-white dark:bg-white rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/lovable-uploads/ibrahim-profile.jpg" alt="Ibrahim's profile" />
                  <AvatarFallback>IB</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
              </div>
              <div>
                <span className="font-medium text-black">Ibrahim's Assistant</span>
                <div className="text-xs text-gray-600">Online</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="h-6 w-6 p-0 text-gray-600 hover:text-black"
                title={isExpanded ? "Minimize" : "Expand"}
              >
                {isExpanded ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 p-0 text-gray-600 hover:text-black"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4 relative">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-15" 
              style={{ backgroundImage: 'url(/lovable-uploads/chat-wallpaper.jpg)' }}
            />
            <div className="space-y-4 relative z-10">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className="space-y-2">
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-3 text-sm font-semibold whitespace-pre-line transition-all duration-200 animate-fade-in shadow-md ${
                        message.isBot
                          ? 'bg-gray-100 text-gray-900'
                          : 'bg-primary text-primary-foreground'
                      }`}
                    >
                      {message.text}
                    </div>
                    <div className="text-xs text-gray-500">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {message.options && message.isBot && (
                      <div className="flex flex-wrap gap-2 max-w-[80%]">
                        {message.options.map((option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleOptionClick(option)}
                            className="text-xs py-1 px-2 h-auto"
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 rounded-lg px-3 py-2 text-sm">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-border bg-white">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="sm">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-32 right-4 h-14 w-14 rounded-full shadow-glow hover:shadow-card-hover z-40 bg-black dark:bg-white border-2 border-border hover:opacity-80 transition-all duration-300 hover:scale-105 animate-pulse"
        size="sm"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white dark:text-black" />
        ) : (
          <MessageCircle className="h-6 w-6 text-white dark:text-black" />
        )}
      </Button>
      
      <AuthModal 
        isVisible={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  );
};

export default FloatingChatbot;