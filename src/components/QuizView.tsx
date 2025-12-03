import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, RefreshCw, CheckCircle, XCircle, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface Question {
  question: string;
  options: string[];
  correct: number;
}

interface QuizViewProps {
  notes: string;
}

const QuizView = ({ notes }: QuizViewProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(new Set());
  const { toast } = useToast();

  const generateQuiz = async () => {
    if (!notes.trim()) {
      toast({
        title: "No notes provided",
        description: "Please add some notes first in the Upload tab.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions(new Set());
    
    setTimeout(() => {
      setQuestions([
        {
          question: "What is the maximum number of children a node can have in a binary tree?",
          options: ["1", "2", "3", "Unlimited"],
          correct: 1,
        },
        {
          question: "What is the time complexity of search in a balanced binary tree?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          correct: 1,
        },
        {
          question: "Which traversal method visits nodes in ascending order for a BST?",
          options: ["Preorder", "Postorder", "Inorder", "Level order"],
          correct: 2,
        },
        {
          question: "What is a leaf node in a binary tree?",
          options: ["The topmost node", "A node with no children", "A node with one child", "A node with two children"],
          correct: 1,
        },
        {
          question: "In a Full Binary Tree, every node has:",
          options: ["Exactly 1 child", "0 or 2 children", "At least 2 children", "At most 1 child"],
          correct: 1,
        },
      ]);
      setIsGenerating(false);
    }, 1500);
  };

  const handleAnswer = (index: number) => {
    if (answeredQuestions.has(currentQuestion)) return;
    
    setSelectedAnswer(index);
    setAnsweredQuestions(prev => new Set(prev).add(currentQuestion));
    
    if (index === questions[currentQuestion].correct) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions(new Set());
  };

  if (!notes.trim()) {
    return (
      <Card variant="glass" className="text-center py-16">
        <CardContent>
          <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-xl font-semibold mb-2">No Notes Yet</h3>
          <p className="text-muted-foreground mb-4">Upload your notes first to generate a quiz</p>
          <Button variant="outline">Go to Upload</Button>
        </CardContent>
      </Card>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <Card variant="glass">
        <CardContent className="py-16 text-center">
          <div className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6",
            percentage >= 80 ? "bg-green-500/20" : percentage >= 50 ? "bg-accent/20" : "bg-destructive/20"
          )}>
            <span className={cn(
              "text-3xl font-display font-bold",
              percentage >= 80 ? "text-green-500" : percentage >= 50 ? "text-accent" : "text-destructive"
            )}>
              {percentage}%
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold mb-2">Quiz Complete!</h3>
          <p className="text-muted-foreground mb-6">
            You scored {score} out of {questions.length} questions
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="glass" onClick={restartQuiz}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
            <Button variant="hero" onClick={generateQuiz}>
              <RefreshCw className="w-4 h-4 mr-2" />
              New Quiz
            </Button>
          </div>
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
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-orange-400 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <CardTitle>Practice Quiz</CardTitle>
                <CardDescription>Test your knowledge with AI-generated questions</CardDescription>
              </div>
            </div>
            <Button variant="default" onClick={generateQuiz} disabled={isGenerating}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
              {isGenerating ? "Generating..." : questions.length ? "New Quiz" : "Generate"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {questions.length > 0 ? (
            <div className="space-y-6">
              {/* Progress */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-2 bg-secondary/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground font-medium">
                  {currentQuestion + 1}/{questions.length}
                </span>
              </div>

              {/* Question */}
              <div className="p-6 rounded-2xl bg-secondary/30 border border-glass-border">
                <h3 className="font-display text-xl font-semibold mb-6">
                  {questions[currentQuestion].question}
                </h3>

                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === questions[currentQuestion].correct;
                    const isAnswered = answeredQuestions.has(currentQuestion);
                    
                    return (
                      <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        disabled={isAnswered}
                        className={cn(
                          "w-full p-4 rounded-xl text-left transition-all duration-300 flex items-center gap-3",
                          !isAnswered && "hover:bg-primary/10 hover:border-primary/30 cursor-pointer",
                          isAnswered && isCorrect && "bg-green-500/20 border-green-500/50",
                          isAnswered && isSelected && !isCorrect && "bg-destructive/20 border-destructive/50",
                          !isAnswered && "bg-card/30 border border-glass-border",
                          isAnswered && !isSelected && !isCorrect && "opacity-50"
                        )}
                      >
                        <span className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold flex-shrink-0",
                          isAnswered && isCorrect && "bg-green-500 text-primary-foreground",
                          isAnswered && isSelected && !isCorrect && "bg-destructive text-destructive-foreground",
                          !isAnswered && "bg-secondary"
                        )}>
                          {isAnswered && isCorrect ? <CheckCircle className="w-4 h-4" /> : 
                           isAnswered && isSelected && !isCorrect ? <XCircle className="w-4 h-4" /> :
                           String.fromCharCode(65 + index)}
                        </span>
                        <span className="flex-1">{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Next Button */}
              {answeredQuestions.has(currentQuestion) && (
                <div className="flex justify-end animate-fade-in">
                  <Button variant="hero" onClick={nextQuestion}>
                    {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Click "Generate" to create a quiz from your notes</p>
              <Button variant="hero" onClick={generateQuiz}>
                Generate Quiz
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizView;
