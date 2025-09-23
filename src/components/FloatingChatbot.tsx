import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  options?: string[];
}

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! 👋 I\'m IBK Construction\'s virtual assistant. I\'m here to help you learn about our construction services and answer any questions you might have.\n\nTo get started, please select one of our services below:',
      isBot: true,
      timestamp: new Date(),
      options: [
        'Construction Management',
        'Residential Construction', 
        'Commercial Construction',
        'Renovations & Remodeling',
        'Project Planning',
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
      'Construction management',
      'Residential construction', 
      'Commercial construction',
      'Renovations and remodeling',
      'Project planning',
      'Building permits',
      'Quality assurance'
    ],
    tools: [
      'AutoCAD',
      'SketchUp',
      'Revit',
      'Project management software',
      'Safety equipment',
      'Heavy machinery'
    ],
    contact: {
      email: 'info@ibkconstruction.com',
      phone: '+1 (555) 123-4567',
      location: 'Available nationwide'
    },
    about: 'IBK Construction is a professional construction company offering comprehensive building and renovation services with a focus on quality, safety, and customer satisfaction.'
  };

  const generateBotResponse = (userMessage: string): { text: string; options?: string[] } => {
    const message = userMessage.toLowerCase();
    
    // Service-specific responses
    if (message === 'construction management') {
      return {
        text: '🏗️ Construction Management\n\nWe provide comprehensive project oversight including:\n• Project planning and scheduling\n• Budget management\n• Quality control and safety oversight\n• Coordination with subcontractors\n• Progress monitoring and reporting\n\nWould you like to know more about this service or explore other options?',
        options: ['Request Quote', 'Contact Information', 'Back to Services', 'Project Timeline']
      };
    }
    
    if (message === 'residential construction') {
      return {
        text: '🏠 Residential Construction\n\nWe specialize in building beautiful homes including:\n• Custom home construction\n• Multi-family housing\n• Townhomes and condos\n• Additions and extensions\n• Garage and outdoor structures\n\nWhat would you like to know about residential construction?',
        options: ['Request Quote', 'View Portfolio', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'commercial construction') {
      return {
        text: '🏢 Commercial Construction\n\nWe handle various commercial projects:\n• Office buildings\n• Retail spaces\n• Warehouses and industrial facilities\n• Restaurants and hospitality\n• Healthcare facilities\n\nHow can we help with your commercial project?',
        options: ['Request Quote', 'Project Examples', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'renovations & remodeling') {
      return {
        text: '🔨 Renovations & Remodeling\n\nTransform your space with our renovation services:\n• Kitchen and bathroom remodeling\n• Basement finishing\n• Room additions\n• Interior and exterior updates\n• Accessibility modifications\n\nWhat type of renovation are you considering?',
        options: ['Kitchen Remodel', 'Bathroom Remodel', 'Full House Renovation', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'project planning') {
      return {
        text: '📋 Project Planning\n\nWe offer comprehensive planning services:\n• Architectural design consultation\n• Permit acquisition\n• Material sourcing and procurement\n• Timeline development\n• Budget estimation\n• 3D visualization\n\nWhat planning services do you need?',
        options: ['Design Services', 'Permit Help', 'Budget Planning', 'Contact Information', 'Back to Services']
      };
    }
    
    if (message === 'get contact information' || message === 'contact information') {
      return {
        text: '📞 Contact IBK Construction\n\n📧 Email: info@ibkconstruction.com\n📞 Phone: +1 (555) 123-4567\n📍 Service Area: Nationwide\n🕒 Hours: Mon-Fri 8AM-6PM\n\nWe typically respond within 24 hours!\n\nWould you like to take any other action?',
        options: ['Request Quote', 'Schedule Consultation', 'Back to Services', 'Close Chat']
      };
    }
    
    if (message === 'request a quote' || message === 'request quote') {
      return {
        text: '💰 Request a Quote\n\nTo provide you with an accurate quote, we need to understand your project better. Our quotes include:\n• Detailed cost breakdown\n• Timeline estimates\n• Material specifications\n• Labor costs\n\nPlease contact us directly or visit our booking page to schedule a free consultation where we can discuss your specific needs.',
        options: ['Contact Now', 'Book Consultation', 'Back to Services', 'More Information']
      };
    }
    
    // Navigation options
    if (message === 'back to services') {
      return {
        text: 'Please select one of our main services:',
        options: [
          'Construction Management',
          'Residential Construction', 
          'Commercial Construction',
          'Renovations & Remodeling',
          'Project Planning',
          'Get Contact Information',
          'Request a Quote'
        ]
      };
    }
    
    // Default responses for common queries
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        text: 'Hello! 👋 Great to see you here. How can I help you with your construction needs today?',
        options: [
          'View Our Services',
          'Get Contact Information',
          'Request a Quote'
        ]
      };
    }
    
    if (message === 'view our services') {
      return {
        text: 'Here are our main construction services:',
        options: [
          'Construction Management',
          'Residential Construction', 
          'Commercial Construction',
          'Renovations & Remodeling',
          'Project Planning'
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
      text: 'I\'m here to help you with IBK Construction services! You can ask me about our services, get contact information, or request a quote. What would you like to know?',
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
        <div className="fixed bottom-20 right-4 w-80 h-96 bg-card border border-border rounded-lg shadow-elevated z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-primary rounded-t-lg">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5 text-primary-foreground" />
              <span className="font-medium text-primary-foreground">IBK Assistant</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-6 w-6 p-0 text-primary-foreground hover:bg-primary/80"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className="space-y-2">
                    <div
                      className={`max-w-[80%] rounded-lg px-3 py-2 text-sm whitespace-pre-line ${
                        message.isBot
                          ? 'bg-muted text-muted-foreground'
                          : 'bg-primary text-primary-foreground'
                      }`}
                    >
                      {message.text}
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
                  <div className="bg-muted text-muted-foreground rounded-lg px-3 py-2 text-sm">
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
          <div className="p-4 border-t border-border">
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
        className="fixed bottom-4 right-4 h-12 w-12 rounded-full shadow-glow hover:shadow-card-hover z-40 bg-primary hover:bg-primary/90"
        size="sm"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="h-6 w-6 text-primary-foreground" />
        )}
      </Button>
    </>
  );
};

export default FloatingChatbot;