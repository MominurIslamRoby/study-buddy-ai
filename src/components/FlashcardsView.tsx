import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, RefreshCw, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface Flashcard {
  term: string;
  definition: string;
}

interface FlashcardsViewProps {
  notes: string;
}

const FlashcardsView = ({ notes }: FlashcardsViewProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const { toast } = useToast();

  const generateFlashcards = async () => {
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
    
    setTimeout(() => {
      setFlashcards([
        {
          term: "Binary Tree",
          definition: "A hierarchical data structure where each node has at most two children, referred to as the left child and the right child.",
        },
        {
          term: "Root Node",
          definition: "The topmost node in a tree structure, which has no parent node.",
        },
        {
          term: "Leaf Node",
          definition: "A node in a tree that has no children, also known as a terminal node.",
        },
        {
          term: "Height of a Tree",
          definition: "The length of the longest path from the root to a leaf node.",
        },
        {
          term: "Inorder Traversal",
          definition: "A tree traversal method that visits nodes in the order: Left subtree → Root → Right subtree. Results in ascending order for BST.",
        },
        {
          term: "Time Complexity",
          definition: "O(log n) for balanced binary trees for search, insertion, and deletion operations.",
        },
      ]);
      setIsGenerating(false);
    }, 1500);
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
          <Button variant="outline">Go to Upload</Button>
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
            <Button variant="default" onClick={generateFlashcards} disabled={isGenerating}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
              {isGenerating ? "Generating..." : flashcards.length ? "Regenerate" : "Generate"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {flashcards.length > 0 ? (
            <div className="space-y-6">
              {/* Progress dots */}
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

              {/* Flashcard */}
              <div className="perspective-container flex justify-center">
                <div
                  onClick={flipCard}
                  className={cn(
                    "relative w-full max-w-lg h-64 cursor-pointer transition-transform duration-500",
                    "transform-style-preserve-3d"
                  )}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                  }}
                >
                  {/* Front */}
                  <div
                    className="absolute inset-0 p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center backface-hidden"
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

                  {/* Back */}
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

              {/* Navigation */}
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

              {/* Keyboard hint */}
              <p className="text-center text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <RotateCcw className="w-3 h-3" /> Click card to flip
                </span>
              </p>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Click "Generate" to create flashcards from your notes</p>
              <Button variant="hero" onClick={generateFlashcards}>
                Generate Flashcards
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FlashcardsView;
