import React from 'react';
import { Shield, Heart, Car, TrendingUp, Search, Building2, LucideIcon, ShieldCheck, PieChart, ClipboardCheck, Lightbulb, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/contexts/AuthContext';
import HeroCarousel from '@/components/HeroCarousel';
import AnimatedSection from '@/components/AnimatedSection';
import AnimatedCTAButton from '@/components/AnimatedCTAButton';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks';
import CustomerReviews from '@/components/CustomerReviews';
import PolicyIconGrid from '@/components/PolicyIconGrid';
import AgentLink from '@/components/AgentLink';

interface ServiceItem {
  title: string;
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
}

// Claim Services Section
const ClaimServicesSection: React.FC<{ claimServices: ServiceItem[] }> = ({ claimServices }) => {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-background border-t border-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-claim mb-3">Claim Assistance</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 tracking-tight">
              Stuck with your Claim? Get Expert Assistance
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto">Select your insurance type to find a claim assistance PadosiAgent</p>
          </div>
        </AnimatedSection>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto mb-6 sm:mb-8">
          {claimServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <AgentLink key={index} to={`/agents?service=claim&type=${service.title.toLowerCase().replace(' insurance', '')}&openFilter=true`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 p-5 sm:p-6 md:p-8 rounded-2xl transition-all duration-300 group cursor-pointer border aspect-square bg-card border-border/40 hover:bg-claim/5 hover:border-claim/20 hover:shadow-md">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 bg-claim/8 group-hover:bg-claim/12">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 transition-colors duration-300 text-claim/70 group-hover:text-claim" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-center leading-tight transition-colors duration-300 text-foreground/70 group-hover:text-claim-dark">{service.title}</span>
                </div>
              </AgentLink>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Policy Review Section
const PolicyReviewSection: React.FC<{ policyReviewItems: ServiceItem[] }> = ({ policyReviewItems }) => {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-muted/30 border-t border-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-review mb-3">Portfolio Audit</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 tracking-tight">
              Get Your Insurance Portfolio Audited
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto">Expert PadosiAgents will analyse and identify gaps in your coverage</p>
          </div>
        </AnimatedSection>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto mb-8 sm:mb-10">
          {policyReviewItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <AgentLink key={index} to="/agents?service=policy-review&openFilter=true">
                <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 p-5 sm:p-6 md:p-8 rounded-2xl transition-all duration-300 group cursor-pointer border bg-card border-border/40 hover:bg-review/5 hover:border-review/20 hover:shadow-md aspect-square">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-review/8 flex items-center justify-center transition-all duration-300 group-hover:bg-review/12">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-review/70 group-hover:text-review transition-colors duration-300" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-center leading-tight text-foreground/70 group-hover:text-review-dark transition-colors duration-300">{item.title}</span>
                </div>
              </AgentLink>
            );
          })}
        </div>
        
        <AnimatedSection animation="fade-up" delay={300}>
          <div className="text-center">
            <AnimatedCTAButton variant="review" icon={ArrowRight} href="/agents?service=policy-review&openFilter=true">
              Find Insurance Expert
            </AnimatedCTAButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

const Index = () => {
  const { user } = useAuth();

  const claimServices: ServiceItem[] = [
    { title: 'Health Insurance', icon: Heart, iconColor: 'text-claim', bgColor: 'bg-claim/8' },
    { title: 'Life Insurance', icon: Shield, iconColor: 'text-claim', bgColor: 'bg-claim/8' },
    { title: 'Motor Insurance', icon: Car, iconColor: 'text-claim', bgColor: 'bg-claim/8' },
    { title: 'SME Insurance', icon: Building2, iconColor: 'text-claim', bgColor: 'bg-claim/8' },
  ];

  const policyReviewItems: ServiceItem[] = [
    { title: 'Risk Analysis', icon: ShieldCheck, iconColor: 'text-review', bgColor: 'bg-review/8' },
    { title: 'Portfolio Analysis', icon: PieChart, iconColor: 'text-review', bgColor: 'bg-review/8' },
    { title: 'Premium Audit', icon: ClipboardCheck, iconColor: 'text-review', bgColor: 'bg-review/8' },
    { title: 'Expert Advise', icon: Lightbulb, iconColor: 'text-review', bgColor: 'bg-review/8' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <HeroCarousel />
      
      {/* Insurance Types - New Policies */}
      <section className="py-16 sm:py-20 md:py-24 bg-background border-t border-border/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-10 sm:mb-14">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-secondary mb-3">Insurance Services</p>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 tracking-tight">
                Buy/Port/Renew Insurance with PadosiAgent
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">Click on the icon to search for your PadosiAgent</p>
            </div>
          </AnimatedSection>
          
          <PolicyIconGrid />
        </div>
      </section>
      
      <ClaimServicesSection claimServices={claimServices} />
      <PolicyReviewSection policyReviewItems={policyReviewItems} />
      <WhyChooseUs />
      <HowItWorks />
      <CustomerReviews />
      
      <Footer />
    </div>
  );
};

export default Index;