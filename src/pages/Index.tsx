import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

const Index = () => {
  const [showDashboard, setShowDashboard] = useState(false);
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // If user clicks "Start Learning" but isn't logged in, redirect to auth
  const handleGetStarted = () => {
    if (user) {
      setShowDashboard(true);
    } else {
      navigate("/auth");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {showDashboard && user ? (
        <Dashboard onBack={() => setShowDashboard(false)} />
      ) : (
        <Hero onGetStarted={handleGetStarted} />
      )}
    </main>
  );
};

export default Index;
