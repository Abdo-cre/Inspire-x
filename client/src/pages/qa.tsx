import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  ThumbsUp, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  Send,
  SlidersHorizontal,
  PenSquare
} from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Question } from "@shared/schema";

const tagColors: Record<string, string> = {
  "Ai": "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  "Computer science": "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  "Machine learning": "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
  "University": "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
};

interface QuestionWithUser extends Question {
  user?: {
    firstName?: string | null;
    lastName?: string | null;
    profileImageUrl?: string | null;
    email?: string | null;
  };
}

export default function QAPage() {
  const [newQuestion, setNewQuestion] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const availableTags = ["Ai", "Computer science", "Machine learning", "University", "Mathematics", "Physics"];

  const { data: questions, isLoading } = useQuery<QuestionWithUser[]>({
    queryKey: ["/api/questions"],
  });

  const createQuestionMutation = useMutation({
    mutationFn: async (data: { content: string; tags: string[] }) => {
      return apiRequest("POST", "/api/questions", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/questions"] });
      setNewQuestion("");
      setSelectedTags([]);
      setDialogOpen(false);
      toast({ title: "Question posted successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to post question", variant: "destructive" });
    },
  });

  const handleSubmitQuestion = () => {
    if (!newQuestion.trim()) return;
    createQuestionMutation.mutate({ content: newQuestion, tags: selectedTags });
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <PenSquare className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Add a new question"
            className="pl-10 pr-12"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && newQuestion.trim() && setDialogOpen(true)}
            data-testid="input-new-question"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 -translate-y-1/2"
            onClick={() => newQuestion.trim() && setDialogOpen(true)}
            data-testid="button-send-question"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        
        <Button className="gap-2" onClick={() => setDialogOpen(true)} data-testid="button-send-main">
          <Send className="h-4 w-4" />
          Send
        </Button>
        
        <Button variant="outline" className="gap-2" data-testid="button-filter">
          <SlidersHorizontal className="h-4 w-4" />
          Filter
        </Button>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ask a Question</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="What's your question?"
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              className="min-h-[120px]"
              data-testid="textarea-question"
            />
            <div>
              <p className="text-sm font-medium mb-2">Select tags:</p>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant={selectedTags.includes(tag) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleTag(tag)}
                    data-testid={`badge-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              className="w-full"
              onClick={handleSubmitQuestion}
              disabled={createQuestionMutation.isPending || !newQuestion.trim()}
              data-testid="button-submit-question"
            >
              {createQuestionMutation.isPending ? "Posting..." : "Post Question"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="space-y-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))
        ) : questions && questions.length > 0 ? (
          <AnimatePresence>
            {questions.map((question) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card data-testid={`card-question-${question.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3 mb-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={question.user?.profileImageUrl || undefined} />
                        <AvatarFallback>
                          {question.user?.firstName?.charAt(0) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold" data-testid={`text-question-author-${question.id}`}>
                          {question.user?.firstName || "Anonymous"} {question.user?.lastName || ""}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          University Usthb | Student in computer science
                        </p>
                      </div>
                    </div>

                    {question.tags && question.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {question.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className={tagColors[tag] || ""}
                            data-testid={`badge-question-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            <span className="w-2 h-2 rounded-full bg-current mr-2" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <p className="text-lg font-medium mb-4" data-testid={`text-question-content-${question.id}`}>
                      {question.content}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-6">
                        <Button variant="ghost" size="sm" className="gap-2" data-testid={`button-like-q-${question.id}`}>
                          <ThumbsUp className="h-4 w-4" />
                          <span>Like</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2" data-testid={`button-comment-q-${question.id}`}>
                          <MessageCircle className="h-4 w-4" />
                          <span>Comment</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2" data-testid={`button-share-q-${question.id}`}>
                          <Share2 className="h-4 w-4" />
                          <span>Share</span>
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-2" data-testid={`button-save-q-${question.id}`}>
                        <Bookmark className="h-4 w-4" />
                        <span>Save</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground" data-testid="text-no-questions">
                No questions yet. Be the first to ask something!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
