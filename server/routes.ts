import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { 
  insertPostSchema, 
  insertQuestionSchema, 
  insertTaskSchema,
  insertExamSchema,
  users
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
// Only initialize OpenAI if API key is present
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup authentication
  await setupAuth(app);
  registerAuthRoutes(app);

  // Helper to get user info
  async function getUserInfo(userId: string) {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    return user;
  }

  // Posts endpoints
  app.get("/api/posts", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const allPosts = await storage.getPosts();
      
      const postsWithDetails = await Promise.all(allPosts.map(async (post) => {
        const user = await getUserInfo(post.userId);
        const isLiked = await storage.isPostLiked(post.id, userId);
        const isSaved = await storage.isPostSaved(post.id, userId);
        return { ...post, user, isLiked, isSaved };
      }));
      
      res.json(postsWithDetails);
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  app.post("/api/posts", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertPostSchema.parse({ ...req.body, userId });
      const post = await storage.createPost(validated);
      res.status(201).json(post);
    } catch (error) {
      console.error("Error creating post:", error);
      res.status(400).json({ message: "Failed to create post" });
    }
  });

  app.post("/api/posts/:id/like", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const postId = req.params.id;
      
      const isLiked = await storage.isPostLiked(postId, userId);
      if (isLiked) {
        await storage.unlikePost(postId, userId);
      } else {
        await storage.likePost(postId, userId);
      }
      
      res.json({ success: true, isLiked: !isLiked });
    } catch (error) {
      console.error("Error toggling like:", error);
      res.status(500).json({ message: "Failed to toggle like" });
    }
  });

  app.post("/api/posts/:id/save", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const postId = req.params.id;
      
      const isSaved = await storage.isPostSaved(postId, userId);
      if (isSaved) {
        await storage.unsavePost(postId, userId);
      } else {
        await storage.savePost(postId, userId);
      }
      
      res.json({ success: true, isSaved: !isSaved });
    } catch (error) {
      console.error("Error toggling save:", error);
      res.status(500).json({ message: "Failed to toggle save" });
    }
  });

  // Questions endpoints
  app.get("/api/questions", isAuthenticated, async (req: any, res) => {
    try {
      const allQuestions = await storage.getQuestions();
      
      const questionsWithUsers = await Promise.all(allQuestions.map(async (question) => {
        const user = await getUserInfo(question.userId);
        return { ...question, user };
      }));
      
      res.json(questionsWithUsers);
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  app.post("/api/questions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertQuestionSchema.parse({ ...req.body, userId });
      const question = await storage.createQuestion(validated);
      res.status(201).json(question);
    } catch (error) {
      console.error("Error creating question:", error);
      res.status(400).json({ message: "Failed to create question" });
    }
  });

  // Tasks endpoints
  app.get("/api/tasks", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const allTasks = await storage.getTasks(userId);
      res.json(allTasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertTaskSchema.parse({ ...req.body, userId });
      const task = await storage.createTask(validated);
      res.status(201).json(task);
    } catch (error) {
      console.error("Error creating task:", error);
      res.status(400).json({ message: "Failed to create task" });
    }
  });

  app.patch("/api/tasks/:id", isAuthenticated, async (req: any, res) => {
    try {
      const taskId = req.params.id;
      const task = await storage.updateTask(taskId, req.body);
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      console.error("Error updating task:", error);
      res.status(500).json({ message: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", isAuthenticated, async (req: any, res) => {
    try {
      const taskId = req.params.id;
      await storage.deleteTask(taskId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting task:", error);
      res.status(500).json({ message: "Failed to delete task" });
    }
  });

  // Exams endpoints
  app.get("/api/exams", isAuthenticated, async (req: any, res) => {
    try {
      const allExams = await storage.getExams();
      res.json(allExams);
    } catch (error) {
      console.error("Error fetching exams:", error);
      res.status(500).json({ message: "Failed to fetch exams" });
    }
  });

  app.post("/api/exams", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertExamSchema.parse({ ...req.body, uploadedBy: userId });
      const exam = await storage.createExam(validated);
      res.status(201).json(exam);
    } catch (error) {
      console.error("Error creating exam:", error);
      res.status(400).json({ message: "Failed to create exam" });
    }
  });

  // Chat endpoint with OpenAI
  app.post("/api/chat", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { content } = req.body;
      
      if (!content || typeof content !== "string") {
        return res.status(400).json({ message: "Content is required" });
      }

      // Save user message
      await storage.createChatMessage({
        userId,
        role: "user",
        content,
      });

      // Get chat history for context
      const history = await storage.getChatMessages(userId);
      const recentHistory = history.slice(-10); // Last 10 messages for context

      const messages = recentHistory.map((msg) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      }));

      // Add system prompt
      const systemPrompt = `You are an AI study assistant for InspirX, an educational platform for university students. 
You help students with:
- Generating quizzes on any topic
- Explaining course concepts clearly
- Building learning roadmaps
- Summarizing study materials
- Deep searching for academic information

Be helpful, encouraging, and provide detailed academic assistance. Use clear explanations and examples when appropriate.`;

      let response;
      try {
        if (!openai) {
          throw new Error("OpenAI API key not configured");
        }
        response = await openai.chat.completions.create({
          model: "gpt-5",
          messages: [
            { role: "system", content: systemPrompt },
            ...messages,
          ],
          max_completion_tokens: 2048,
        });
      } catch (aiError: any) {
        // Handle missing API key or other OpenAI errors gracefully
        console.error("OpenAI API error:", aiError.message);
        const fallbackContent = `I apologize, but I'm currently unable to process your request. The AI assistant is temporarily unavailable. Please try again later or contact support if the issue persists.

In the meantime, here are some study tips:
- Break down complex topics into smaller parts
- Use active recall techniques for better retention
- Take regular breaks to maintain focus
- Create summaries in your own words`;

        await storage.createChatMessage({
          userId,
          role: "assistant",
          content: fallbackContent,
        });

        return res.json({ content: fallbackContent });
      }

      const assistantContent = response.choices[0].message.content || "I apologize, but I couldn't generate a response. Please try again.";

      // Save assistant response
      await storage.createChatMessage({
        userId,
        role: "assistant",
        content: assistantContent,
      });

      res.json({ content: assistantContent });
    } catch (error) {
      console.error("Error in chat:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  // User stats endpoint
  app.get("/api/stats", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getUserStats(userId);
      res.json(stats || {
        daysStreak: 0,
        totalStudyHours: 0,
        completedTasks: 0,
        upcomingTasks: 0,
        upcomingEvents: 5,
        upcomingExams: 12,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  return httpServer;
}
