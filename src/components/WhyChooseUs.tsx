import React from 'react';
import { ShieldCheck, IndianRupee, LockKeyhole, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import InfoTooltip from '@/components/InfoTooltip';
import { useAgentSearchNavigation } from '@/contexts/AgentSearchContext';

const features = [{
  title: "No Spam",
  icon: ShieldCheck,
  description: "Your privacy protected",
  definition: "Only you can contact agents. They can't call you first.",
}, {
  title: "100% Free",
  icon: IndianRupee,
  description: "No charges for you",
  definition: "Completely free. No hidden fees or charges.",
}, {
  title: "Data Safe",
  icon: LockKeyhole,
  description: "Encrypted & secure",
  definition: "Your data is encrypted and never sold.",
}, {
  title: "Nearby Verified Agents",
  icon: MapPin,
  description: "In your neighbourhood",
  definition: "Verified agents nearby who know your area.",
}];

const WhyChooseUs = () => {
  const { navigateWithLoader } = useAgentSearchNavigation();

  const handleFindAgent = () => {
    navigateWithLoader('/agents?openFilter=true');
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary mb-3">Why PadosiAgent</p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-foreground tracking-tight">Why Users Trust their PadosiAgent</h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">The safest way to find your insurance expert — No Spam, No Fees, just trusted service</p>
        </div>
        
        {/* Feature Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-14">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <InfoTooltip key={index} content={feature.definition}>
                <div className="group relative bg-card rounded-2xl border border-border/50 p-5 sm:p-6 md:p-8 text-center hover:shadow-lg hover:border-primary/20 transition-all duration-500 cursor-pointer">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 sm:mb-5 rounded-2xl bg-primary/8 flex items-center justify-center group-hover:bg-primary/12 transition-all duration-300">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-primary" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-foreground mb-1.5">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </InfoTooltip>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button onClick={handleFindAgent} className="bg-secondary hover:bg-secondary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 h-auto text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group">
            Find My PadosiAgent Now
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
