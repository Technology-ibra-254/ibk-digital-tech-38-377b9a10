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
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="scroll-reveal-up max-w-3xl mb-10">
          <p className="text-sm font-semibold text-primary mb-2">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">Frequently asked questions</h2>
          <p className="text-lg text-muted-foreground">Answers to common questions about our services and process.</p>
        </div>
        <div className="scroll-reveal-up max-w-4xl border-t border-border">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border">
              <button
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                className="w-full py-5 text-left flex items-center justify-between gap-4 hover:text-primary transition-colors"
              >
                <span className="text-base md:text-lg font-semibold">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="h-5 w-5 shrink-0" /> : <ChevronDown className="h-5 w-5 shrink-0" />}
              </button>
              {openIndex === index && (
                <p className="pb-5 pr-8 text-muted-foreground leading-relaxed animate-accordion-down">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;