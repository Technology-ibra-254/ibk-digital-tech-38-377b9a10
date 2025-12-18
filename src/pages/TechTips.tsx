import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import SubpageFooter from '@/components/SubpageFooter';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Wifi, Wrench, Activity, Keyboard, FolderLock, Shield, Ban, CheckCircle, Save, X } from 'lucide-react';

const techTips = [
  {
    id: 1,
    title: "Faster Internet Trick",
    category: "Network",
    icon: Wifi,
    steps: [
      "Go to Settings → Network → Adapter Options",
      "Right-click your internet → Properties",
      "Select Internet Protocol Version 4 (TCP/IPv4)",
      "Use these DNS: 8.8.8.8 – 8.8.4.4"
    ],
    benefit: "Google DNS is faster and more stable.",
    color: "tech-blue"
  },
  {
    id: 2,
    title: "Repair Tool Trick",
    category: "System Repair",
    icon: Wrench,
    steps: [
      "Type: CMD (Run as Administrator)",
      "Type: sfc /scannow",
      "Press Enter",
      "Wait for the scan to complete"
    ],
    benefit: "Windows automatically repairs corrupted system files.",
    color: "tech-red"
  },
  {
    id: 3,
    title: "Performance Monitor Trick",
    category: "Optimization",
    icon: Activity,
    steps: [
      "Type: Resource Monitor",
      "Open it",
      "CPU tab – shows heavy apps",
      "Memory tab – apps using RAM",
      "Network – apps using internet"
    ],
    benefit: "Helps you remove the worst offenders.",
    color: "tech-yellow"
  },
  {
    id: 4,
    title: "Keyboard Test Trick",
    category: "Hardware",
    icon: Keyboard,
    steps: [
      "Open browser",
      'Search: "keyboard tester"',
      "Click any online tester",
      "Press keys to see if any is not working"
    ],
    benefit: "Very useful for old or faulty keyboards.",
    color: "tech-navy"
  },
  {
    id: 5,
    title: "Protected Folder Trick",
    category: "Security",
    icon: FolderLock,
    steps: [
      "Create a new folder",
      'Rename it to: con.',
      "(Include the dot)",
      "Windows will show an error"
    ],
    benefit: "Windows prevents users from deleting or renaming it.",
    color: "tech-blue"
  },
  {
    id: 6,
    title: "Security Log Trick",
    category: "Security",
    icon: Shield,
    steps: [
      "Type: Event Viewer",
      "Open: Windows Logs",
      'Look for "Logon" events',
      "Check the timestamps"
    ],
    benefit: "Shows every login attempt on your computer.",
    color: "tech-red"
  },
  {
    id: 7,
    title: "Website Blocking Trick",
    category: "Security",
    icon: Ban,
    steps: [
      "Open Notepad as Administrator",
      "Open file: C:\\Windows\\System32\\drivers\\etc\\hosts",
      "Add this line: 127.0.0.1 website.com",
      "Save the file"
    ],
    benefit: "That website will no longer open.",
    color: "tech-yellow"
  },
  {
    id: 8,
    title: "Security URL Checker",
    category: "Security",
    icon: CheckCircle,
    steps: [
      "Go to your browser",
      'Search: "Google Transparency Report"',
      "Enter the website address",
      "Check the safety status"
    ],
    benefit: "It tells you if the site is safe or dangerous.",
    color: "tech-navy"
  },
  {
    id: 9,
    title: "AutoSave Trick",
    category: "Productivity",
    icon: Save,
    steps: [
      "Use apps like Word, Excel, or Google Docs",
      "Turn ON AutoSave",
      "Save files to OnDrive or Google Drive",
      "Enable automatic backup"
    ],
    benefit: "Prevents data loss in case of power failure.",
    color: "tech-blue"
  },
  {
    id: 10,
    title: "Turn Off Windows Ads",
    category: "Optimization",
    icon: X,
    steps: [
      "Open Settings",
      "Go to Privacy & Security",
      "Click: General",
      "Turn OFF: Let apps show personalized ads",
      "Turn OFF: Show me suggested content"
    ],
    benefit: "Cleaner Windows experience.",
    color: "tech-red"
  }
];

const TechTips = () => {
  const navigate = useNavigate();

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'tech-blue':
        return 'bg-tech-blue/20 border-tech-blue/40 text-tech-blue';
      case 'tech-red':
        return 'bg-tech-red/20 border-tech-red/40 text-tech-red';
      case 'tech-yellow':
        return 'bg-tech-yellow/20 border-tech-yellow/40 text-tech-yellow';
      case 'tech-navy':
        return 'bg-tech-navy/20 border-tech-navy/40 text-white';
      default:
        return 'bg-tech-blue/20 border-tech-blue/40 text-tech-blue';
    }
  };

  const getIconBgColor = (color: string) => {
    switch (color) {
      case 'tech-blue':
        return 'bg-tech-blue';
      case 'tech-red':
        return 'bg-tech-red';
      case 'tech-yellow':
        return 'bg-tech-yellow';
      case 'tech-navy':
        return 'bg-tech-navy';
      default:
        return 'bg-tech-blue';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-16 pb-8 relative overflow-hidden min-h-[380px] md:min-h-[420px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/lovable-uploads/workspace-hero.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-tech-navy/80 via-tech-navy/60 to-tech-navy/95"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col h-full justify-between">
          {/* Back Button */}
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-tech-yellow transition-colors mb-6 font-poppins group w-fit"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm">Back to Home</span>
          </button>
          
          {/* Hero Content */}
          <div className="text-center max-w-3xl mx-auto py-8">
            <span className="inline-block px-4 py-1.5 bg-tech-yellow/20 border border-tech-yellow/40 text-tech-yellow text-sm font-medium mb-4 backdrop-blur-sm rounded-full">
              Free Knowledge
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white font-poppins leading-tight">
              Tech <span className="text-tech-yellow">Tips</span>
            </h1>
            <p className="text-base md:text-lg text-white/70 leading-relaxed font-nunito max-w-xl mx-auto">
              Helpful Windows tricks and tips to improve your computer experience
            </p>
          </div>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techTips.map((tip, index) => {
              const IconComponent = tip.icon;
              return (
                <Card 
                  key={tip.id}
                  className="group bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg scroll-reveal"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-xl ${getIconBgColor(tip.color)} text-white shrink-0`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full border mb-2 ${getColorClasses(tip.color)}`}>
                          {tip.category}
                        </span>
                        <h3 className="text-lg font-bold text-foreground font-poppins">
                          {tip.title}
                        </h3>
                      </div>
                    </div>

                    {/* Steps */}
                    <div className="space-y-2 mb-4">
                      {tip.steps.map((step, stepIndex) => (
                        <div key={stepIndex} className="flex items-start gap-2">
                          <span className="text-tech-yellow font-bold text-sm mt-0.5">{stepIndex + 1}.</span>
                          <p className="text-sm text-muted-foreground">{step}</p>
                        </div>
                      ))}
                    </div>

                    {/* Benefit */}
                    <div className={`p-3 rounded-lg ${getColorClasses(tip.color)} border`}>
                      <p className="text-sm font-medium">
                        💡 {tip.benefit}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default TechTips;
