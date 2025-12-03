import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Upload, Wand2 } from "lucide-react";

interface NotesInputProps {
  notes: string;
  setNotes: (notes: string) => void;
  onProcess: () => void;
  isProcessing: boolean;
}

const NotesInput = ({ notes, setNotes, onProcess, isProcessing }: NotesInputProps) => {
  const sampleNotes = `Data Structures and Algorithms - Binary Trees

A binary tree is a hierarchical data structure where each node has at most two children, referred to as the left child and the right child.

Key Concepts:
1. Root: The topmost node of the tree
2. Leaf: A node with no children
3. Height: The longest path from root to leaf
4. Depth: The path length from root to a specific node

Types of Binary Trees:
- Full Binary Tree: Every node has 0 or 2 children
- Complete Binary Tree: All levels are filled except possibly the last
- Perfect Binary Tree: All internal nodes have two children and all leaves are at the same level

Time Complexities:
- Search: O(log n) for balanced trees, O(n) for skewed trees
- Insertion: O(log n) for balanced trees
- Deletion: O(log n) for balanced trees

Traversal Methods:
1. Inorder (Left, Root, Right): Visits nodes in ascending order for BST
2. Preorder (Root, Left, Right): Used for creating a copy of the tree
3. Postorder (Left, Right, Root): Used for deleting the tree`;

  const loadSample = () => {
    setNotes(sampleNotes);
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        <Textarea
          placeholder="Paste your lecture notes here..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-[300px] bg-secondary/30 border-glass-border rounded-xl resize-none focus:border-primary/50 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
        />
        <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">
          {notes.length} characters
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          variant="glass"
          onClick={loadSample}
          className="flex-1"
        >
          <FileText className="w-4 h-4 mr-2" />
          Load Sample Notes
        </Button>
        
        <Button
          variant="outline"
          className="flex-1"
          disabled
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload PDF (Coming Soon)
        </Button>

        <Button
          variant="hero"
          onClick={onProcess}
          disabled={!notes.trim() || isProcessing}
          className="flex-1"
        >
          <Wand2 className="w-4 h-4 mr-2" />
          {isProcessing ? "Processing..." : "Generate Study Materials"}
        </Button>
      </div>

      {/* Tips */}
      <div className="glass-card p-4 space-y-2">
        <h4 className="font-display font-semibold text-sm flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs">💡</span>
          Pro Tips
        </h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Include key definitions and concepts for better summaries</li>
          <li>• More detailed notes = more accurate quiz questions</li>
          <li>• Structure your notes with headings for organized flashcards</li>
        </ul>
      </div>
    </div>
  );
};

export default NotesInput;
