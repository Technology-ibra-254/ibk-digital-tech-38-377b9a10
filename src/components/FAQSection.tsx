import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What types of websites do you create?",
      answer: "We create a wide range of websites including personal brand websites, corporate websites, e-commerce stores, and custom web applications. All our websites are responsive, SEO-optimized, and built with modern technologies."
    },
    {
      question: "How long does it take to complete a website project?",
      answer: "The timeline depends on the complexity of the project. A simple personal website typically takes 1-2 weeks, while complex e-commerce solutions may take 4-6 weeks. We provide detailed timelines during our initial consultation."
    },
    {
      question: "Do you provide hosting and domain services?",
      answer: "Yes, We offer comprehensive hosting solutions with 24/7 support, SSL certificates, regular backups, and optimal performance. We can also help you secure and manage your domain name."
    },
    {
      question: "What's included in your branding packages?",
      answer: "Our branding packages include logo design, color palette, typography selection, brand guidelines, business cards, letterheads, and other marketing materials. We create cohesive brand identities that reflect your business values."
    },
    {
      question: "Can you help with digital marketing and SEO?",
      answer: "Absolutely! We provide comprehensive digital marketing services including SEO optimization, social media management, content creation, and online advertising strategies to help grow your online presence."
    },
    {
      question: "Do you offer ongoing support and maintenance?",
      answer: "Yes, We provide ongoing support and maintenance packages to keep your website secure, updated, and performing optimally. This includes regular updates, security monitoring, and technical support."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-transparent relative overflow-hidden">

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-left md:text-center mb-16 animate-slide-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 font-anton uppercase tracking-wide">
            <span className="text-foreground dark:bg-gradient-to-r dark:from-primary dark:via-tech-accent dark:to-tech-violet dark:bg-clip-text dark:text-transparent">
              Frequently Asked Questions
            </span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto font-sora">
            Get answers to common questions about our services and processes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const scrollClass = 'scroll-reveal-up';
            return (
              <Card
                key={index}
                className={`group bg-transparent border-2 border-border/30 hover:border-border/60 transition-all duration-300 ${scrollClass} rounded-none shadow-none`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-foreground/5 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-foreground transition-colors">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-foreground/60 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-foreground/60 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6 animate-accordion-down">
                    <p className="text-foreground/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;