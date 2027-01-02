import * as React from 'react';
import { X, Send, ArrowLeft } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
const chatbotAvatar = '/lovable-uploads/chatbot-avatar.jpg';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useChatbot } from '@/contexts/ChatbotContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  options?: string[];
}

const FloatingChatbot = () => {
  const { setIsChatbotOpen } = useChatbot();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isAiChatMode, setIsAiChatMode] = React.useState(false);
  const [isPastHero, setIsPastHero] = React.useState(false);

  // Track scroll position to show/hide floating buttons
  React.useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('home');
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        setIsPastHero(window.scrollY > heroBottom - 100);
      } else {
        // If no hero section, always show
        setIsPastHero(true);
      }
    };

    // Check initial position
    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      text: 'Hi 👋 welcome to IBK Digital Tech, here\'s Ibrahim\'s assistant. We\'re here to help you learn about our comprehensive digital solutions and answer any questions you might have.\n\nTo get started, please select one of our services below:',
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
        'Request a Quote',
        'Chat with Assistant'
      ]
    }
  ]);
  const [inputValue, setInputValue] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Sync chatbot open state with context
  React.useEffect(() => {
    setIsChatbotOpen(isOpen);
  }, [isOpen, setIsChatbotOpen]);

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
        text: '🌐 Personal Brand Website\n\nCreate a stunning online presence with our custom website development services:\n\n✨ Features:\n• Fully responsive design (mobile, tablet, desktop)\n• Modern UI/UX with smooth animations\n• SEO-optimized for Google rankings\n• Fast loading speeds (optimized performance)\n• Custom domain & professional hosting\n• Contact forms & social media integration\n• Content Management System (CMS)\n• SSL certificate for security\n• Email setup (yourname@yourdomain.com)\n• Ongoing maintenance & updates\n\n💼 Perfect for:\n• Freelancers & Entrepreneurs\n• Portfolio showcases\n• Personal branding\n• Service providers\n\n💰 Investment: KES 20,000 to 35,000\n⏱️ Delivery: 5-10 business days\n\nReady to establish your digital presence?',
        options: ['Request Quote', 'Contact Information', 'Back to Services', 'View Portfolio', 'Chat with Assistant']
      };
    }
    
    if (message === 'mobile app development') {
      return {
        text: '📱 Mobile App Development\n\nBuild powerful mobile applications that engage your users:\n\n✨ What We Deliver:\n• Native iOS & Android apps\n• Cross-platform development (React Native)\n• Beautiful, intuitive UI/UX design\n• Smooth animations & transitions\n• Secure backend integration (APIs, databases)\n• Push notifications\n• In-app payments integration\n• User authentication & profiles\n• Real-time features (chat, updates)\n• App Store & Google Play deployment\n• Post-launch support & updates\n\n📊 App Types:\n• Business & productivity apps\n• E-commerce & shopping\n• Social networking\n• Educational platforms\n• Booking & service apps\n• Entertainment & media\n\n💰 Investment: KES 35,000 to 50,000+\n⏱️ Delivery: 15-30 business days\n\nLet\'s bring your app idea to life!',
        options: ['Request Quote', 'App Examples', 'Contact Information', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'e-commerce solutions') {
      return {
        text: '🛒 E-Commerce Solutions\n\nLaunch your online store and start selling worldwide:\n\n✨ Complete E-Commerce Platform:\n• Professional storefront design\n• Product catalog with categories\n• Shopping cart & checkout system\n• Multiple payment gateways (M-Pesa, Card, PayPal)\n• Inventory & stock management\n• Order tracking & management\n• Customer accounts & profiles\n• Discount codes & promotions\n• Email notifications (order confirmations)\n• Admin dashboard for easy management\n• Mobile-responsive design\n• SEO optimized for product pages\n• SSL security for safe transactions\n• Shipping calculator integration\n\n💼 Ideal For:\n• Retail businesses\n• Fashion & accessories\n• Electronics & gadgets\n• Food & beverages\n• Handmade products\n\n💰 Investment: KES 25,000 to 45,000\n⏱️ Delivery: 7-14 business days\n\nStart your online business today!',
        options: ['Request Quote', 'Store Examples', 'Contact Information', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'professional resume design') {
      return {
        text: '📄 Professional Resume Design\n\nStand out with professionally designed resumes:\n• Modern templates\n• ATS-friendly formats\n• Professional layouts\n• Industry-specific designs\n• Quick turnaround\n• Unlimited revisions\n\nPrice: KES 500\n\nLet us help you create an impressive resume!',
        options: ['Order Now', 'Resume Samples', 'Contact Information', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'business logo & branding') {
      return {
        text: '🎨 Business Logo & Branding\n\nCreate a powerful brand identity that stands out:\n\n✨ Logo Design Includes:\n• Multiple unique logo concepts\n• Unlimited revisions until perfect\n• Professional design files (PNG, JPG, SVG, PDF)\n• High-resolution versions (print & web)\n• Transparent backgrounds\n• Black & white versions\n• Color variations\n• Source files included\n\n🎨 Brand Identity Package:\n• Brand color palette selection\n• Typography & font recommendations\n• Brand style guide\n• Business card design\n• Letterhead design\n• Email signature design\n• Social media profile images\n• Social media post templates\n• Favicon design\n\n💼 Perfect For:\n• Startups & new businesses\n• Rebranding projects\n• Professional services\n• E-commerce stores\n• Personal brands\n\n💰 Investment:\n• Logo Only: KES 1,000\n• Full Brand Package: KES 1,500 to 2,500\n⏱️ Delivery: 2-5 business days\n\nLet\'s create a memorable brand!',
        options: ['Request Quote', 'View Portfolio', 'Contact Information', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'marketing materials') {
      return {
        text: '📊 Marketing Materials\n\nProfessional marketing collateral:\n• Business cards\n• Posters and flyers\n• Brochures and catalogues\n• Social media graphics\n• Banner designs\n• Print-ready formats\n\nPrice: KES 1,000\n\nLet\'s create materials that promote your business!',
        options: ['Request Quote', 'View Samples', 'Contact Information', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'online it services') {
      return {
        text: '💻 Online IT Services\n\nProfessional government digital services & documentation:\n\n🏢 Company Services:\n• Business Name Registration (24 hrs)\n• Company Registration (24 hrs)\n• Business Permits\n• Company Seal Design\n• Memorandum & Articles preparation\n\n📋 KRA & Tax Services:\n• KRA PIN Registration\n• KRA PIN Certificate Download\n• Tax Compliance Certificates (TCC)\n• iTax Account Activation\n• VAT Registration\n• PAYE & NHIF Registration\n\n🏗️ Professional Licenses:\n• NCA Contractor Licenses\n• AGPO Registration & Certification\n• Professional Body Registration\n• Trade Licenses\n\n📄 Personal Documents:\n• Professional CV/Resume Creation\n• Birth Certificate Application\n• Certificate Authentication\n• Document Notarization Support\n\n🔐 eCitizen Services:\n• Good Conduct Certificate\n• Passport Application Support\n• Huduma Namba Support\n• NTSA Services\n\n💰 Pricing: KES 500 to 1,500 per service\n⚡ Fast Processing: Most services completed within 24-48 hours\n\nWhich service do you need?',
        options: [
          'Business Name Registration',
          'Company Registration',
          'KRA PIN Registration',
          'Tax Compliance Certificates',
          'NCA Contractor Licenses',
          'AGPO Registration',
          'Professional CV/Resume',
          'Birth Certificate Application',
          'Good Conduct Certificate',
          'Passport Application Support',
          'Contact Information',
          'Back to Services',
          'Chat with Assistant'
        ]
      };
    }
    
    if (message === 'online stream service') {
      return {
        text: '📺 Online Stream Service\n\nAccess premium entertainment:\n• Sports channels\n• Live streaming\n• High-quality video\n• Multiple device support\n• 24/7 availability\n• Comprehensive entertainment platform\n\nExplore our streaming hub for more details!',
        options: ['Visit Streaming Hub', 'Contact Information', 'Back to Services', 'Learn More', 'Chat with Assistant']
      };
    }
    
    if (message === 'get contact information' || message === 'contact information') {
      return {
        text: '📞 Contact IBK Digital Tech\n\n📧 Email: ibrahktech@gmail.com\n📞 WhatsApp: +254757033657\n📍 Service Area: Kenya & Worldwide\n🕒 Hours: Mon-Fri 8AM-8PM\n\nWe typically respond within 2 hours!\n\nWould you like to take any other action?',
        options: ['Request Quote', 'WhatsApp Now', 'Back to Services', 'Close Chat', 'Chat with Assistant']
      };
    }
    
    if (message === 'request a quote' || message === 'request quote') {
      return {
        text: '💰 Request a Quote\n\nTo provide you with an accurate quote, We need to understand your project better. Our quotes include:\n• Detailed cost breakdown\n• Timeline estimates\n• Project specifications\n• Deliverables outline\n\nPlease contact us directly via WhatsApp or email to discuss your specific needs and get a personalized quote.',
        options: ['WhatsApp Quote', 'Email Quote', 'Back to Services', 'View Pricing', 'Chat with Assistant']
      };
    }
    
    // Resume samples specific handler
    if (message === 'resume samples') {
      return {
        text: '📄 Resume Sample Examples\n\nHere are some professional resume samples from our portfolio:\n\n1️⃣ Executive Resume Sample\n   Modern design for senior professionals\n\n2️⃣ Creative Resume Sample\n   Perfect for designers and artists\n\n3️⃣ Technical Resume Sample\n   Ideal for IT and engineering roles\n\n4️⃣ Entry-Level Resume Sample\n   Great for fresh graduates\n\n5️⃣ ATS-Friendly Resume Sample\n   Optimized for applicant tracking systems\n\nTap a sample below to view it in detail:',
        options: ['Executive Sample', 'Creative Sample', 'Technical Sample', 'Entry-Level Sample', 'ATS Sample', 'Order Now', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    // Individual resume sample responses
    if (message === 'executive sample') {
      return {
        text: '👔 Executive Resume Sample\n\nThis professional executive resume features:\n• Clean, sophisticated layout\n• Executive summary section\n• Achievement-focused content\n• Professional color scheme\n• Perfect for C-level and management positions\n\n💼 This template is ideal for:\n• CEOs, Directors, VPs\n• Senior Managers\n• Business Leaders\n\nWant this design for your resume? Order now for just KES 500!',
        options: ['Order Now', 'View More Samples', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'creative sample') {
      return {
        text: '🎨 Creative Resume Sample\n\nThis eye-catching creative resume includes:\n• Modern, colorful design\n• Portfolio highlights section\n• Visual elements and icons\n• Skills visualization\n• Perfect for creative professionals\n\n🎯 This template is ideal for:\n• Graphic Designers\n• UI/UX Designers\n• Marketing Professionals\n• Content Creators\n\nWant this design for your resume? Order now for just KES 500!',
        options: ['Order Now', 'View More Samples', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'technical sample') {
      return {
        text: '💻 Technical Resume Sample\n\nThis technical resume showcases:\n• Clean, organized layout\n• Technical skills matrix\n• Project highlights section\n• Certifications display\n• Perfect for tech professionals\n\n⚙️ This template is ideal for:\n• Software Developers\n• IT Professionals\n• Engineers\n• Data Scientists\n\nWant this design for your resume? Order now for just KES 500!',
        options: ['Order Now', 'View More Samples', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'entry-level sample') {
      return {
        text: '🎓 Entry-Level Resume Sample\n\nThis beginner-friendly resume features:\n• Clear, professional layout\n• Education focus\n• Skills and achievements section\n• Internship experience highlight\n• Perfect for fresh graduates\n\n📚 This template is ideal for:\n• Recent Graduates\n• Career Changers\n• First-time Job Seekers\n• Interns\n\nWant this design for your resume? Order now for just KES 500!',
        options: ['Order Now', 'View More Samples', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'ats sample') {
      return {
        text: '🤖 ATS-Friendly Resume Sample\n\nThis applicant tracking system optimized resume includes:\n• Simple, clean formatting\n• Keyword-optimized content\n• Standard section headings\n• Easy-to-scan layout\n• Perfect for online applications\n\n✅ This template is ideal for:\n• Online job applications\n• Corporate positions\n• Large companies\n• Government jobs\n\nWant this design for your resume? Order now for just KES 500!',
        options: ['Order Now', 'View More Samples', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'view more samples') {
      return {
        text: '📄 More Resume Samples\n\nExplore our complete collection of professional resume templates:\n\nTap a sample below to view it:',
        options: ['Executive Sample', 'Creative Sample', 'Technical Sample', 'Entry-Level Sample', 'ATS Sample', 'Order Now', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    // Additional service details
    if (message === 'view portfolio' || message === 'app examples' || message === 'store examples' || message === 'view samples') {
      return {
        text: '📁 Portfolio & Examples\n\nWe have successfully completed numerous projects across various industries. Our portfolio showcases:\n\n• Professional websites for individuals and businesses\n• Mobile applications with modern UI/UX\n• E-commerce platforms with payment integration\n• Stunning brand identities and logos\n• Professional resume designs that get results\n\nContact us directly to view specific examples relevant to your project needs!',
        options: ['Contact Information', 'Request Quote', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'kra services' || message === 'company registration') {
      return {
        text: '🏢 Government Digital Services\n\nWe handle all your government documentation needs:\n\n• KRA PIN Registration & Certificates\n• Company Registration (24-hour turnaround)\n• Business Name Registration\n• Tax Compliance Certificates\n• AGPO Registration\n• NCA Contractor Licenses\n• eCitizen Services\n\nAll services are processed quickly and professionally!',
        options: ['Contact Information', 'Request Quote', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'visit streaming hub' || message === 'learn more') {
      return {
        text: '🎬 Streaming Entertainment Hub\n\nExplore our comprehensive streaming platform featuring:\n\n• Live Sports Channels (Football, Basketball, etc.)\n• International TV Networks\n• Movies & Series\n• HD Quality Streaming\n• Multi-device Support\n• 24/7 Availability\n\nVisit our Streaming Hub page to discover all available channels and packages!',
        options: ['Contact Information', 'Back to Services', 'Chat with Assistant']
      };
    }
    
    if (message === 'email quote' || message === 'view pricing') {
      return {
        text: '💰 Pricing & Quotes\n\nOur transparent pricing includes:\n\n📱 Personal Website: KES 20,000 to 35,000\n📱 Mobile Apps: KES 35,000 to 50,000\n🛒 E-Commerce: KES 25,000 to 45,000\n📄 Resume Design: KES 500\n🎨 Logo & Branding: KES 1,000 to 1,500\n📊 Marketing Materials: KES 1,000\n💻 IT Services: KES 500 to 1,000\n\nPrices vary based on project scope and requirements. Contact us for a detailed quote!',
        options: ['Email Quote', 'WhatsApp Quote', 'Contact Information', 'Back to Services', 'Chat with Assistant']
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
          'Request a Quote',
          'Chat with Assistant'
        ]
      };
    }
    
    // Default responses for common queries
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        text: 'Hello! 👋 Great to see you here. How can We help you with your digital needs today?',
        options: [
          'View Our Services',
          'Get Contact Information',
          'Request a Quote',
          'Chat with Assistant'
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
          'Online Stream Service',
          'Chat with Assistant'
        ]
      };
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return {
        text: 'You\'re very welcome! 😊 Is there anything else We can help you with today?',
        options: ['Back to Services', 'Contact Information', 'Request Quote', 'Close Chat', 'Chat with Assistant']
      };
    }
    
    // Default response
    return {
      text: 'We\'re here to help you with IBK Digital Tech services! You can ask us about our digital solutions, get contact information, or request a quote. What would you like to know?',
      options: [
        'View Our Services',
        'Get Contact Information', 
        'Request a Quote'
      ]
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageText = inputValue;
    setInputValue('');
    setIsTyping(true);

    // If in AI chat mode, call the AI
    if (isAiChatMode) {
      try {
        const { data, error } = await supabase.functions.invoke('chatbot-ai', {
          body: { message: messageText }
        });

        if (error) throw error;

        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: data.message || 'Sorry, We could not process your request.',
          isBot: true,
          timestamp: new Date()
        };

        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
    } catch (error: any) {
      console.error('AI chat error:', error);
      
      // Check if error has a specific message from the API
      const errorMessage = error?.message || 
                          error?.error || 
                          "Failed to get AI response. Please try again.";
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive"
      });
      setIsTyping(false);
    }
    } else {
      // Original menu-based logic
      setTimeout(() => {
        const response = generateBotResponse(messageText);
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
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleOptionClick = (option: string) => {
    // Handle AI chat mode activation
    if (option === 'Chat with Assistant') {
      setIsAiChatMode(true);
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: 'Great! You can now ask us anything about IBK Digital Tech services. We\'ll provide personalized answers to your questions.\n\nType your question below to get started!',
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, welcomeMessage]);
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
      const message = `Hi Ibrahim! We're interested in ${option === 'Order Now' ? 'ordering a service' : 'getting a quote'} from IBK Digital Tech. Could you help me with more information?`;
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
      {/* Chat Window - WhatsApp Style */}
      {isOpen && (
        <div 
          className={`fixed md:bottom-24 md:right-4 md:w-80 md:h-96 ${isExpanded ? 'md:w-96 md:h-[500px]' : ''} inset-0 md:inset-auto w-full h-full md:rounded-lg bg-white/95 dark:bg-white/95 border-0 md:border border-border shadow-elevated z-50 flex flex-col transition-all duration-300 animate-scale-in overscroll-contain`}
          onWheel={(e) => { e.stopPropagation(); e.preventDefault(); }}
          onTouchMove={(e) => { e.stopPropagation(); e.preventDefault(); }}
        >
          {/* Header - WhatsApp Style */}
          <div className="flex items-center justify-between p-3 md:p-4 border-b border-border bg-[#008069] md:rounded-t-lg">
            <div className="flex items-center space-x-2 md:space-x-3">
              {isAiChatMode && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsAiChatMode(false);
                    const backMessage: Message = {
                      id: Date.now().toString(),
                      text: 'Back to menu mode. Please select one of our services below:',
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
                        'Request a Quote',
                        'Chat with Assistant'
                      ]
                    };
                    setMessages(prev => [...prev, backMessage]);
                  }}
                  className="h-7 w-7 p-0 text-white hover:text-white hover:bg-white/10"
                  title="Back to menu"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              )}
              <div className="relative">
                <Avatar className="h-9 w-9 md:h-10 md:w-10">
                  <AvatarImage src="/lovable-uploads/ibrahim-profile.jpg" alt="Ibrahim's profile" />
                  <AvatarFallback>IB</AvatarFallback>
                </Avatar>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <span className="font-medium text-white text-sm md:text-base">
                  Ibrahim's Assistant
                </span>
                <div className="text-xs text-white/90">Online</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-7 w-7 p-0 text-white hover:text-white hover:bg-white/10"
                title="Close chat"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-40 pointer-events-none"
              style={{
                backgroundImage: 'url(/lovable-uploads/chat-wallpaper.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
            <ScrollArea className="flex-1 p-4 relative h-full overscroll-contain">
              <div className="space-y-4 relative z-10">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                   <div className="space-y-2">
                    <div
                      className={`max-w-[85%] md:max-w-[80%] rounded-lg px-3 py-2 md:px-4 md:py-3 text-xs md:text-sm font-semibold whitespace-pre-line animate-fade-in shadow-sm ${
                        message.isBot
                          ? 'bg-white text-black rounded-tl-none'
                          : 'bg-[#D9FDD3] text-black rounded-tr-none'
                      }`}
                    >
                      {message.isBot && (
                        <div className="flex items-start gap-2 mb-2">
                          <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarImage src="/lovable-uploads/ibrahim-profile.jpg" alt="Ibrahim's profile" />
                            <AvatarFallback className="bg-[#008069] text-white text-xs">IB</AvatarFallback>
                          </Avatar>
                          <span className="text-xs font-bold text-[#008069]">Ibrahim's Assistant</span>
                        </div>
                      )}
                      {message.text}
                    </div>
                    <div className="text-xs text-gray-500">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {message.options && message.isBot && (
                      <div className="flex flex-wrap gap-1.5 md:gap-2 max-w-[85%] md:max-w-[80%]">
                        {message.options.map((option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleOptionClick(option)}
                            className={`text-xs py-1 px-2 h-auto rounded-full border-gray-300 hover:border-black font-bold ${
                              option === 'Chat with Assistant' 
                                ? 'bg-sky-700 hover:bg-sky-800 text-white' 
                                : 'bg-[#D9FDD3] hover:bg-[#C3F2BD] text-black'
                            }`}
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
                  <div className="bg-white text-gray-800 rounded-lg rounded-tl-none px-3 py-2 text-sm shadow-sm">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-[#008069] rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-[#008069] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-[#008069] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          </div>

          {/* Input */}
          <div className="p-3 md:p-4 border-t border-gray-200 bg-[#F0F2F5]">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isAiChatMode ? "Ask me anything about our services..." : "Type a message..."}
                className="flex-1 text-sm md:text-base rounded-full bg-white border-0"
                disabled={!isAiChatMode && messages.length > 0 && messages[messages.length - 1].options !== undefined}
              />
              <Button 
                onClick={handleSendMessage} 
                size="sm"
                variant="ghost"
                className="h-10 w-10 p-0 text-[#128C4A] hover:bg-transparent"
                disabled={!isAiChatMode && messages.length > 0 && messages[messages.length - 1].options !== undefined}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Buttons - WhatsApp + Chatbot - Stacked vertically on mobile */}
      <div 
        className={`floating-chat fixed bottom-32 right-4 z-40 flex flex-col-reverse md:flex-row items-end md:items-center gap-3 transition-all duration-500 ${
          isPastHero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {!isOpen && (
          <div className="hidden md:block bg-[#1E3A8A] px-4 py-2 rounded-2xl shadow-lg animate-fade-in relative before:content-[''] before:absolute before:right-[-12px] before:top-1/2 before:-translate-y-1/2 before:border-[10px] before:border-transparent before:border-l-[#1E3A8A]">
            <p className="text-sm font-semibold text-white whitespace-nowrap">Let's Chat</p>
          </div>
        )}
        
        {/* Real WhatsApp Button */}
        <a
          href="https://wa.me/254757033657"
          target="_blank"
          rel="noopener noreferrer"
          className="h-14 w-14 md:h-16 md:w-16 flex [filter:drop-shadow(0_0_2px_#fff)_drop-shadow(0_2px_4px_rgba(0,0,0,.35))] items-center justify-center transition-all duration-300 hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp className="h-12 w-12 md:h-14 md:w-14 text-[#25D366]" />
        </a>

        {/* Chatbot Button with Avatar Image */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="h-12 w-12 md:h-14 md:w-14 rounded-full shadow-glow hover:shadow-card-hover overflow-hidden border-2 border-white transition-all duration-300 hover:scale-105"
        >
          {isOpen ? (
            <div className="h-full w-full bg-[#2E7D32] flex items-center justify-center">
              <X className="h-5 w-5 md:h-6 md:w-6 text-white" />
            </div>
          ) : (
            <img 
              src={chatbotAvatar} 
              alt="Chat Assistant" 
              className="h-full w-full object-cover"
            />
          )}
        </button>
      </div>
    </>
  );
};

export default FloatingChatbot;