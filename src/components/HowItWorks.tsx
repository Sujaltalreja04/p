import React from 'react';
import { Search, GitCompare, MessageSquare, HandHeart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import InfoTooltip from '@/components/InfoTooltip';
import { useAgentSearchNavigation } from '@/contexts/AgentSearchContext';

const steps = [
  {
    icon: Search,
    title: "Search",
    description: "By service & location",
    definition: "Pick your service and find agents nearby.",
    step: "01"
  },
  {
    icon: GitCompare,
    title: "Compare",
    description: "Check ratings & reviews",
    definition: "Check ratings, reviews & experience.",
    step: "02"
  },
  {
    icon: MessageSquare,
    title: "Connect & Meet",
    description: "Call or WhatsApp",
    definition: "Call or WhatsApp directly. No middlemen.",
    step: "03"
  },
  {
    icon: HandHeart,
    title: "Get Assisted",
    description: "Personal guidance",
    definition: "Personal help from selection to settlement.",
    step: "04"
  }
];

const HowItWorks = () => {
  const { navigateWithLoader } = useAgentSearchNavigation();

  const handleGetStarted = () => {
    navigateWithLoader('/agents?openFilter=true');
  };

  return (
    <section 
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary mb-3">How It Works</p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-foreground tracking-tight">Find My PadosiAgent in 4 Simple Steps</h2>
          <p className="text-sm sm:text-base text-muted-foreground">From search to service — it takes just minutes</p>
        </div>
        
        {/* Steps with connectors */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-14 relative">
          {/* Connector line - desktop only */}
          <div className="hidden lg:block absolute top-14 left-[15%] right-[15%] h-[1px] bg-border" />
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <InfoTooltip key={index} content={step.definition}>
                <div 
                  className="flex flex-col items-center text-center relative cursor-pointer group"
                >
                  {/* Step circle */}
                  <div className="relative mb-4 sm:mb-5">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-card border border-border/50 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:border-primary/30 transition-all duration-300">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-primary" strokeWidth={1.8} />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shadow-sm">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-foreground mb-1">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{step.description}</p>
                </div>
              </InfoTooltip>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button 
            onClick={handleGetStarted}
            className="bg-secondary hover:bg-secondary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 h-auto text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group"
          >
            Find My PadosiAgent
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
