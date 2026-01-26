import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, FileText, HelpCircle, Sparkles, MessageSquare, ArrowLeft, LogOut, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import NotesInput from "./NotesInput";
import SummaryView from "./SummaryView";
import QuizView from "./QuizView";
import FlashcardsView from "./FlashcardsView";
import AskAI from "./AskAI";

interface DashboardProps {
  onBack: () => void;
}

const Dashboard = ({ onBack }: DashboardProps) => {
  const [notes, setNotes] = useState("");
  const [activeTab, setActiveTab] = useState("upload");
  const [isProcessing, setIsProcessing] = useState(false);
  const { user, signOut } = useAuth();
  const { toast } = useToast();

  const features = [
    { id: "upload", label: "Upload Notes", icon: FileText },
    { id: "summary", label: "Summary", icon: BookOpen },
    { id: "quiz", label: "Quiz", icon: HelpCircle },
    { id: "flashcards", label: "Flashcards", icon: Sparkles },
    { id: "ask", label: "Ask AI", icon: MessageSquare },
  ];

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out",
      description: "You've been successfully signed out.",
    });
    onBack();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-glass-border bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-semibold text-lg">Study Assistant</span>
            </div>
          </div>
          
          {/* User info and sign out */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <User className="w-4 h-4" />
              <span className="max-w-[150px] truncate">{user?.email}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          {/* Tab Navigation */}
          <TabsList className="grid grid-cols-5 gap-2 bg-secondary/30 p-2 rounded-2xl h-auto">
            {features.map((feature) => (
              <TabsTrigger
                key={feature.id}
                value={feature.id}
                className="flex flex-col sm:flex-row items-center gap-2 py-3 px-4 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow transition-all"
              >
                <feature.icon className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-medium hidden sm:inline">{feature.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Upload Notes Tab */}
          <TabsContent value="upload" className="animate-fade-in">
            <Card variant="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary-foreground" />
                  </div>
                  Upload Your Notes
                </CardTitle>
                <CardDescription>
                  Paste your lecture notes or study material below. Our AI will analyze and help you learn more effectively.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <NotesInput 
                  notes={notes} 
                  setNotes={setNotes} 
                  onProcess={() => setActiveTab("summary")}
                  isProcessing={isProcessing}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Summary Tab */}
          <TabsContent value="summary" className="animate-fade-in">
            <SummaryView notes={notes} />
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz" className="animate-fade-in">
            <QuizView notes={notes} />
          </TabsContent>

          {/* Flashcards Tab */}
          <TabsContent value="flashcards" className="animate-fade-in">
            <FlashcardsView notes={notes} />
          </TabsContent>

          {/* Ask AI Tab */}
          <TabsContent value="ask" className="animate-fade-in">
            <AskAI notes={notes} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
