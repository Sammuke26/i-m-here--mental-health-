import { useState } from "react";
import { Button } from "@/components/ui/button";
import { VoiceActivationMultilingual } from "@/components/VoiceActivationMultilingual";
import { LanguageSelector } from "@/components/LanguageSelector";
import { FeatureCard } from "@/components/FeatureCard";
import { 
  Heart, 
  Shield, 
  Users, 
  Phone, 
  Brain, 
  MessageCircle,
  ArrowRight,
  Sparkles,
  Globe
} from "lucide-react";
import heroImage from "@/assets/hero-diverse-sa.jpg";

const Index = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  const features = [
    {
      icon: MessageCircle,
      title: "Voice-Activated Support",
      description: "Simply say \"Hey I'm Here\" to start a conversation with your personal mental health companion."
    },
    {
      icon: Globe,
      title: "11 South African Languages",
      description: "Communicate in your preferred language - English, Afrikaans, isiZulu, isiXhosa, and 7 other official SA languages."
    },
    {
      icon: Users,
      title: "Culturally Sensitive",
      description: "Tailored conversations that respect South Africa's diverse cultures, ages, and personal backgrounds."
    },
    {
      icon: Heart,
      title: "24/7 Emotional Support",
      description: "Always available when you need someone to listen, whether it's 3 AM or during your lunch break."
    },
    {
      icon: Shield,
      title: "Crisis Detection",
      description: "Advanced AI recognizes when you need immediate help and can connect you to emergency services."
    },
    {
      icon: Phone,
      title: "Regular Check-ins",
      description: "Scheduled wellness calls and mood tracking to help you maintain your mental health journey."
    },
    {
      icon: Brain,
      title: "Therapeutic Modules",
      description: "Access guided meditations, breathing exercises, and cognitive behavioral therapy techniques."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">I'm Here</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <Button variant="soft" size="sm">Get Started</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-primary-soft px-3 py-1 rounded-full">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Your Mental Health Companion</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Because sometimes,{" "}
                  <span className="text-primary">all you need</span>{" "}
                  is someone who listens
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  I'm Here is a voice-activated mental health companion for all South Africans, 
                  supporting you in any of our 11 official languages with culturally sensitive care.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="lg" className="flex items-center gap-2">
                  Try Voice Activation
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="soft" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
            
            <div className="flex flex-col items-center space-y-8">
              <div className="relative">
                <img 
                  src={heroImage} 
                  alt="Diverse South African people connected through mental health support"
                  className="rounded-2xl shadow-soft w-full max-w-md"
                />
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                  <VoiceActivationMultilingual selectedLanguage={selectedLanguage} />
                </div>
              </div>
              <div className="w-full max-w-sm">
                <LanguageSelector 
                  selectedLanguage={selectedLanguage}
                  onLanguageChange={setSelectedLanguage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Comprehensive Mental Health Support for All South Africans
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced AI technology meets Ubuntu philosophy - providing culturally sensitive support 
              in your language, respecting our diverse rainbow nation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple. Personal. Effective.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Getting started with your mental health companion is as easy as having a conversation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold">Activate</h3>
              <p className="text-muted-foreground">
                Say "Hey I'm Here" in any of our 11 official languages or tap to start your conversation.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold">Connect</h3>
              <p className="text-muted-foreground">
                Share your thoughts in your home language in a safe, culturally respectful environment.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold">Receive Support</h3>
              <p className="text-muted-foreground">
                Get personalized guidance, resources, and emergency assistance when needed.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="lg" className="px-8">
              Start Your Journey Today
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Heart className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-semibold">I'm Here</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your trusted mental health companion for all South Africans, available 24/7 in your language.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Crisis Resources</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Privacy</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Data Security</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Emergency</h4>
              <p className="text-sm text-muted-foreground mb-2">
                If you're in crisis, contact:
              </p>
              <ul className="space-y-1 text-sm">
                <li className="text-destructive font-medium">911 (Emergency)</li>
                <li className="text-primary">988 (Suicide & Crisis Lifeline)</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/50 mt-12 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 I'm Here. All rights reserved. Made with ❤️ for mental health support.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;