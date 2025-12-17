import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Sparkles, 
  FileText, 
  Map, 
  BookOpen, 
  Search,
  Image as ImageIcon,
  Code,
  Mic,
  ArrowUp,
  User,
  Bot
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const capabilities = [
  { label: "Generate Quiz", icon: Sparkles },
  { label: "Explain course", icon: FileText },
  { label: "Build road map", icon: Map },
  { label: "Summarize", icon: BookOpen },
  { label: "Deep search", icon: Search },
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const chatMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", "/api/chat", { content });
      return response.json();
    },
    onSuccess: (data) => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: "assistant", content: data.content },
      ]);
    },
    onError: () => {
      toast({ title: "Failed to get response", variant: "destructive" });
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || chatMutation.isPending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    chatMutation.mutate(input);
    setInput("");
  };

  const handleCapabilityClick = (capability: string) => {
    let prompt = "";
    switch (capability) {
      case "Generate Quiz":
        prompt = "Generate a quiz for me on the topic of ";
        break;
      case "Explain course":
        prompt = "Explain the concept of ";
        break;
      case "Build road map":
        prompt = "Create a learning roadmap for ";
        break;
      case "Summarize":
        prompt = "Summarize the following: ";
        break;
      case "Deep search":
        prompt = "Do a deep search on ";
        break;
    }
    setInput(prompt);
  };

  const hasMessages = messages.length > 0;

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] p-6">
      {!hasMessages ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full"
        >
          <h1 className="text-5xl font-bold text-center mb-8" data-testid="text-ai-title">
            How i can help you ?
          </h1>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {capabilities.map((cap) => (
              <Badge
                key={cap.label}
                variant="outline"
                className="px-4 py-2 text-sm cursor-pointer hover-elevate"
                onClick={() => handleCapabilityClick(cap.label)}
                data-testid={`badge-capability-${cap.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <cap.icon className="h-4 w-4 mr-2" />
                {cap.label}
              </Badge>
            ))}
          </div>

          <Card className="w-full max-w-2xl">
            <CardContent className="p-4">
              <Textarea
                placeholder="What would you like to know?"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                className="min-h-[80px] resize-none border-0 focus-visible:ring-0"
                data-testid="textarea-ai-input"
              />
              <div className="flex items-center justify-between mt-2">
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" data-testid="button-ai-image">
                    <ImageIcon className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" data-testid="button-ai-code">
                    <Code className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" data-testid="button-ai-mic">
                    <Mic className="h-5 w-5" />
                  </Button>
                </div>
                <Button
                  size="icon"
                  onClick={handleSend}
                  disabled={chatMutation.isPending || !input.trim()}
                  data-testid="button-ai-send"
                >
                  <ArrowUp className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <>
          <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
            <div className="max-w-3xl mx-auto space-y-6 py-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex gap-4 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Bot className="h-5 w-5 text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                      data-testid={`message-${message.role}-${message.id}`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                    {message.role === "user" && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-5 w-5" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {chatMutation.isPending && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </ScrollArea>

          <div className="pt-4 max-w-3xl mx-auto w-full">
            <Card>
              <CardContent className="p-4">
                <Textarea
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  className="min-h-[60px] resize-none border-0 focus-visible:ring-0"
                  data-testid="textarea-ai-input-chat"
                />
                <div className="flex items-center justify-between mt-2">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon">
                      <ImageIcon className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Code className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Mic className="h-5 w-5" />
                    </Button>
                  </div>
                  <Button
                    size="icon"
                    onClick={handleSend}
                    disabled={chatMutation.isPending || !input.trim()}
                    data-testid="button-ai-send-chat"
                  >
                    <ArrowUp className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
