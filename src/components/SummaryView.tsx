import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, RefreshCw, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SummaryViewProps {
  notes: string;
}

const SummaryView = ({ notes }: SummaryViewProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [summary, setSummary] = useState<{
    bullets: string[];
    keyPoints: string[];
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generateSummary = async () => {
    if (!notes.trim()) {
      toast({
        title: "No notes provided",
        description: "Please add some notes first in the Upload tab.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulated AI response - will be replaced with actual API call
    setTimeout(() => {
      setSummary({
        bullets: [
          "Binary trees are hierarchical structures with nodes having at most two children",
          "Key components include root, leaf nodes, height, and depth measurements",
          "Three main types: Full, Complete, and Perfect binary trees",
          "Balanced trees offer O(log n) time complexity for operations",
          "Three traversal methods: Inorder, Preorder, and Postorder",
        ],
        keyPoints: [
          "Root: Topmost node of the tree",
          "Leaf: Node with no children",
          "BST: Binary Search Tree maintains sorted order",
          "Inorder traversal visits nodes in ascending order for BST",
        ],
      });
      setIsGenerating(false);
    }, 1500);
  };

  const copyToClipboard = () => {
    if (!summary) return;
    
    const text = `Summary:\n${summary.bullets.map(b => `• ${b}`).join('\n')}\n\nKey Points:\n${summary.keyPoints.map(k => `• ${k}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied!",
      description: "Summary copied to clipboard",
    });
  };

  if (!notes.trim()) {
    return (
      <Card variant="glass" className="text-center py-16">
        <CardContent>
          <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-xl font-semibold mb-2">No Notes Yet</h3>
          <p className="text-muted-foreground mb-4">Upload your notes first to generate a summary</p>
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
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle>Smart Summary</CardTitle>
                <CardDescription>AI-generated summary of your notes</CardDescription>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="glass" size="icon" onClick={copyToClipboard} disabled={!summary}>
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
              <Button variant="default" onClick={generateSummary} disabled={isGenerating}>
                <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                {isGenerating ? "Generating..." : summary ? "Regenerate" : "Generate"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {summary ? (
            <div className="space-y-6">
              {/* Bullet Summary */}
              <div className="space-y-3">
                <h4 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide">Summary</h4>
                <ul className="space-y-2">
                  {summary.bullets.map((bullet, index) => (
                    <li 
                      key={index} 
                      className="flex items-start gap-3 p-3 rounded-xl bg-secondary/30 animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-semibold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Points */}
              <div className="space-y-3">
                <h4 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide">Key Definitions</h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {summary.keyPoints.map((point, index) => (
                    <div 
                      key={index} 
                      className="p-4 rounded-xl border border-glass-border bg-card/30 animate-fade-in"
                      style={{ animationDelay: `${(index + 5) * 0.1}s` }}
                    >
                      <span className="text-sm text-foreground">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Click "Generate" to create an AI-powered summary of your notes</p>
              <Button variant="hero" onClick={generateSummary}>
                Generate Summary
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SummaryView;
