import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send, Bot, User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AskAIProps {
  notes: string;
}

const AskAI = ({ notes }: AskAIProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    "Explain binary trees in simple terms",
    "What's the difference between BFS and DFS?",
    "How do I balance a binary search tree?",
    "Give me a real-world example of tree usage",
  ];

  const sendMessage = async (messageText: string = input) => {
    if (!messageText.trim()) return;

    const userMessage: Message = { role: "user", content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulated AI response - will be replaced with actual API call
    setTimeout(() => {
      const responses: Record<string, string> = {
        "explain binary trees in simple terms": "A binary tree is like a family tree, but each person can have at most 2 children. The person at the top is called the 'root', and people with no children are called 'leaves'. It's used in computer science to organize data efficiently - like how you might organize files in folders!",
        "what's the difference between bfs and dfs?": "BFS (Breadth-First Search) explores level by level, like reading a book page by page. DFS (Depth-First Search) goes deep first, like exploring one path in a maze completely before trying another. BFS uses a queue, DFS uses a stack!",
        "how do i balance a binary search tree?": "You can balance a BST using rotation operations! When a tree becomes 'heavy' on one side, rotations shift nodes around to make it balanced. AVL trees do this automatically after every insertion, keeping the height difference between subtrees at most 1.",
        default: "Based on your notes about data structures, I can help explain concepts! Binary trees are fundamental structures used in many algorithms. Each node has at most two children, making operations like search efficient at O(log n) for balanced trees. Would you like me to explain any specific concept in more detail?",
      };

      const key = messageText.toLowerCase();
      const responseText = responses[key] || responses.default;

      setMessages(prev => [...prev, { role: "assistant", content: responseText }]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="space-y-6">
      <Card variant="glass" className="h-[600px] flex flex-col">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle>Ask AI</CardTitle>
              <CardDescription>Get instant explanations for complex topics</CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col min-h-0">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                  <Bot className="w-8 h-8 text-violet-400" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">Hi! I'm your study assistant</h3>
                <p className="text-sm text-muted-foreground mb-6 max-w-md">
                  Ask me anything about your notes or any concept you'd like to understand better.
                </p>
                
                {/* Suggested questions */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => sendMessage(question)}
                      className="px-3 py-2 text-xs rounded-lg bg-secondary/50 border border-glass-border hover:bg-secondary hover:border-primary/30 transition-all duration-300 text-muted-foreground hover:text-foreground"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex gap-3 animate-fade-in",
                      message.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {message.role === "assistant" && (
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] p-4 rounded-2xl",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-secondary/50 border border-glass-border rounded-bl-sm"
                      )}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                    {message.role === "user" && (
                      <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-accent-foreground" />
                      </div>
                    )}
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex gap-3 animate-fade-in">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div className="bg-secondary/50 border border-glass-border rounded-2xl rounded-bl-sm p-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                        <span className="text-sm text-muted-foreground">Thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input Area */}
          <div className="flex-shrink-0 flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question about your notes..."
              className="flex-1 bg-secondary/30 border-glass-border rounded-xl focus:border-primary/50"
              disabled={isLoading}
            />
            <Button 
              variant="hero" 
              size="icon" 
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className="w-12 h-12"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AskAI;
