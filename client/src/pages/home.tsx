import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ThumbsUp, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  Search,
  Image as ImageIcon,
  X
} from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Post } from "@shared/schema";

const categories = ["Mathematics", "Statistics", "Physics", "Data Science", "Biology"];

interface PostWithUser extends Post {
  user?: {
    firstName?: string | null;
    lastName?: string | null;
    profileImageUrl?: string | null;
    email?: string | null;
  };
  isLiked?: boolean;
  isSaved?: boolean;
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [newPostContent, setNewPostContent] = useState("");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const { toast } = useToast();

  const { data: posts, isLoading } = useQuery<PostWithUser[]>({
    queryKey: ["/api/posts"],
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: { content: string; category?: string }) => {
      return apiRequest("POST", "/api/posts", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      setNewPostContent("");
      setShowCreatePost(false);
      toast({ title: "Post created successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to create post", variant: "destructive" });
    },
  });

  const likePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      return apiRequest("POST", `/api/posts/${postId}/like`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const savePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      return apiRequest("POST", `/api/posts/${postId}/save`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    createPostMutation.mutate({ content: newPostContent, category: selectedCategory || undefined });
  };

  const filteredPosts = posts?.filter((post) => {
    const matchesSearch = post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
              data-testid={`badge-category-${category.toLowerCase()}`}
            >
              <span className="mr-1">@</span>
              {category}
            </Badge>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showCreatePost && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card>
              <CardContent className="p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold">Create Post</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowCreatePost(false)}
                    data-testid="button-close-create-post"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <Textarea
                  placeholder="What's on your mind?"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="min-h-[100px] resize-none"
                  data-testid="textarea-new-post"
                />
                <div className="flex justify-between items-center">
                  <Button variant="ghost" size="icon" data-testid="button-add-image">
                    <ImageIcon className="h-5 w-5" />
                  </Button>
                  <Button
                    onClick={handleCreatePost}
                    disabled={createPostMutation.isPending || !newPostContent.trim()}
                    data-testid="button-submit-post"
                  >
                    {createPostMutation.isPending ? "Posting..." : "Post"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {!showCreatePost && (
        <Button
          onClick={() => setShowCreatePost(true)}
          className="w-full"
          variant="outline"
          data-testid="button-create-post"
        >
          Create a new post...
        </Button>
      )}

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
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-48 w-full rounded-lg" />
              </CardContent>
            </Card>
          ))
        ) : filteredPosts && filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="overflow-hidden" data-testid={`card-post-${post.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={post.user?.profileImageUrl || undefined} />
                      <AvatarFallback>
                        {post.user?.firstName?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold" data-testid={`text-post-author-${post.id}`}>
                        {post.user?.firstName || "Anonymous"} {post.user?.lastName || ""}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        University Usthb | Student in computer science
                      </p>
                    </div>
                  </div>

                  <p className="mb-4 text-foreground" data-testid={`text-post-content-${post.id}`}>
                    {post.content}
                    {post.content.length > 200 && (
                      <span className="text-muted-foreground ml-1 cursor-pointer hover:underline">
                        ...... more
                      </span>
                    )}
                  </p>

                  {post.imageUrl && (
                    <div className="mb-4 rounded-lg overflow-hidden">
                      <img
                        src={post.imageUrl}
                        alt="Post image"
                        className="w-full h-auto object-cover"
                        data-testid={`img-post-${post.id}`}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-6">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-2"
                        onClick={() => likePostMutation.mutate(post.id)}
                        data-testid={`button-like-${post.id}`}
                      >
                        <ThumbsUp className={`h-4 w-4 ${post.isLiked ? "fill-primary text-primary" : ""}`} />
                        <span>Like</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2" data-testid={`button-comment-${post.id}`}>
                        <MessageCircle className="h-4 w-4" />
                        <span>Comment</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2" data-testid={`button-share-${post.id}`}>
                        <Share2 className="h-4 w-4" />
                        <span>Share</span>
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-2"
                      onClick={() => savePostMutation.mutate(post.id)}
                      data-testid={`button-save-${post.id}`}
                    >
                      <Bookmark className={`h-4 w-4 ${post.isSaved ? "fill-primary text-primary" : ""}`} />
                      <span>Save</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground" data-testid="text-no-posts">
                No posts yet. Be the first to share something!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
