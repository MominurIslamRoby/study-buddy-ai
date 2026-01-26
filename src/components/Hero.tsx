import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles, Brain, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface HeroProps {
  onGetStarted: () => void;
}

const Hero = ({ onGetStarted }: HeroProps) => {
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl float-animation-delayed" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-glow-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-2s' }} />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Auth button in top right */}
      {!user && (
        <div className="absolute top-6 right-6 z-20">
          <Link to="/auth">
            <Button variant="glass" size="sm">
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </Link>
        </div>
      )}

      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Floating badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-secondary/50 border border-glass-border backdrop-blur-sm animate-fade-in">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">AI-Powered Learning</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Your{' '}
            <span className="gradient-text">Study</span>
            <br />
            <span className="gradient-text-accent">Assistant</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Transform your lecture notes into summaries, flashcards, and quizzes. 
            Learn smarter, not harder with AI-powered study tools.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {user ? (
              <Button variant="hero" size="xl" onClick={onGetStarted}>
                <BookOpen className="w-5 h-5 mr-2" />
                Start Learning
              </Button>
            ) : (
              <Link to="/auth">
                <Button variant="hero" size="xl">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Get Started
                </Button>
              </Link>
            )}
            <Button variant="glass" size="lg">
              <Brain className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Floating 3D Cards */}
          <div className="relative mt-20 perspective-container">
            <div className="flex justify-center gap-6 flex-wrap">
              {/* Card 1 - Summary */}
              <div className="glass-card p-6 w-64 float-animation transform rotate-[-6deg] hover:rotate-0 transition-transform duration-500">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold mb-2">Smart Summaries</h3>
                <p className="text-sm text-muted-foreground">Get concise bullet points from pages of notes</p>
              </div>

              {/* Card 2 - Quiz */}
              <div className="glass-card p-6 w-64 float-animation-delayed transform rotate-[3deg] hover:rotate-0 transition-transform duration-500">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-orange-400 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold mb-2">Quiz Generator</h3>
                <p className="text-sm text-muted-foreground">Auto-generate MCQs to test your knowledge</p>
              </div>

              {/* Card 3 - AI Chat */}
              <div className="glass-card p-6 w-64 float-animation transform rotate-[6deg] hover:rotate-0 transition-transform duration-500" style={{ animationDelay: '-1.5s' }}>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold mb-2">Ask AI</h3>
                <p className="text-sm text-muted-foreground">Get instant explanations for complex topics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
