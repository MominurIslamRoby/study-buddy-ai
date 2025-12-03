import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, RefreshCw, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { generateFlashcards, Flashcard } from "@/lib/studyApi";

interface FlashcardsViewProps {
  notes: string;
}

const FlashcardsView = ({ notes }: FlashcardsViewProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!notes.trim()) {
      toast({
        title: "No notes provided",
        description: "Please add some notes first in the Upload tab.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setCurrentCard(0);
    setIsFlipped(false);
    
    try {
      const result = await generateFlashcards(notes);
      setFlashcards(result.flashcards || []);
    } catch (error) {
      toast({
        title: "Error generating flashcards",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCard((prev) => (prev + 1) % flashcards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCard((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  if (!notes.trim()) {
    return (
      <Card variant="glass" className="text-center py-16">
        <CardContent>
          <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-xl font-semibold mb-2">No Notes Yet</h3>
          <p className="text-muted-foreground mb-4">Upload your notes first to generate flashcards</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card variant="glass">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle>Flashcards</CardTitle>
                <CardDescription>Click cards to flip and reveal definitions</CardDescription>
              </div>
            </div>
            <Button variant="default" onClick={handleGenerate} disabled={isGenerating}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
              {isGenerating ? "Generating..." : flashcards.length ? "Regenerate" : "Generate"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {flashcards.length > 0 ? (
            <div className="space-y-6">
              <div className="flex justify-center gap-2">
                {flashcards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsFlipped(false);
                      setCurrentCard(index);
                    }}
                    className={cn(
                      "w-3 h-3 rounded-full transition-all duration-300",
                      currentCard === index ? "bg-primary scale-125" : "bg-secondary hover:bg-primary/50"
                    )}
                  />
                ))}
              </div>

              <div className="flex justify-center" style={{ perspective: '1000px' }}>
                <div
                  onClick={flipCard}
                  className="relative w-full max-w-lg h-64 cursor-pointer transition-transform duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                  }}
                >
                  <div
                    className="absolute inset-0 p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="text-center">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide mb-2 block">Term</span>
                      <h3 className="font-display text-2xl font-bold gradient-text">
                        {flashcards[currentCard].term}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-4">Click to reveal definition</p>
                    </div>
                  </div>

                  <div
                    className="absolute inset-0 p-8 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 flex items-center justify-center"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div className="text-center">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide mb-2 block">Definition</span>
                      <p className="text-foreground leading-relaxed">
                        {flashcards[currentCard].definition}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <Button variant="glass" size="icon" onClick={prevCard}>
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <span className="text-sm text-muted-foreground font-medium min-w-[60px] text-center">
                  {currentCard + 1} / {flashcards.length}
                </span>
                <Button variant="glass" size="icon" onClick={nextCard}>
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <RotateCcw className="w-3 h-3" /> Click card to flip
                </span>
              </p>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Click "Generate" to create flashcards from your notes</p>
              <Button variant="hero" onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? "Generating..." : "Generate Flashcards"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FlashcardsView;
