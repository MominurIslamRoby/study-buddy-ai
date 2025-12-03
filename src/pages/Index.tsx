import { useState } from "react";
import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";

const Index = () => {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <main className="min-h-screen bg-background">
      {showDashboard ? (
        <Dashboard onBack={() => setShowDashboard(false)} />
      ) : (
        <Hero onGetStarted={() => setShowDashboard(true)} />
      )}
    </main>
  );
};

export default Index;
