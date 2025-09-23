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
}

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m here to help answer questions about IBK Construction. What would you like to know?',
      isBot: true,
      timestamp: new Date()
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

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('service') || message.includes('what do you do')) {
      return `We offer a wide range of construction services including:\n\n• ${websiteInfo.services.join('\n• ')}\n\nWould you like to know more about any specific service?`;
    }
    
    if (message.includes('tool') || message.includes('equipment')) {
      return `We use professional tools and equipment including:\n\n• ${websiteInfo.tools.join('\n• ')}\n\nOur team is trained on the latest construction technology.`;
    }
    
    if (message.includes('contact') || message.includes('reach') || message.includes('phone') || message.includes('email')) {
      return `You can contact us through:\n\n📧 Email: ${websiteInfo.contact.email}\n📞 Phone: ${websiteInfo.contact.phone}\n📍 We serve clients ${websiteInfo.contact.location}\n\nWe typically respond within 24 hours!`;
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('quote')) {
      return 'For accurate pricing, we provide free consultations and quotes. Each project is unique, so costs depend on factors like size, materials, and complexity. Contact us for a personalized estimate!';
    }
    
    if (message.includes('time') || message.includes('how long') || message.includes('duration')) {
      return 'Project timelines vary based on scope and complexity. Small renovations might take weeks, while larger construction projects can take months. We provide detailed timelines during our consultation process.';
    }
    
    if (message.includes('about') || message.includes('company') || message.includes('who are you')) {
      return `${websiteInfo.about}\n\nWe pride ourselves on delivering high-quality construction projects on time and within budget. Our experienced team handles everything from initial planning to final inspection.`;
    }
    
    if (message.includes('booking') || message.includes('appointment') || message.includes('consultation')) {
      return 'You can book a free consultation through our booking page or contact us directly. We offer flexible scheduling and can meet at your convenience to discuss your project needs.';
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return 'Hello! Great to see you here. I\'m IBK Construction\'s assistant. I can help you learn about our services, get contact information, or answer questions about construction projects. What would you like to know?';
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return 'You\'re very welcome! If you have any other questions about IBK Construction or our services, feel free to ask. We\'re here to help!';
    }
    
    // Default response
    return 'I\'d be happy to help you with information about IBK Construction! You can ask me about our services, tools, contact information, pricing, project timelines, or anything else related to construction. What would you like to know?';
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
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputValue),
        isBot: true,
        timestamp: new Date()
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
                  <div
                    className={`max-w-[80%] rounded-lg px-3 py-2 text-sm whitespace-pre-line ${
                      message.isBot
                        ? 'bg-muted text-muted-foreground'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    {message.text}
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