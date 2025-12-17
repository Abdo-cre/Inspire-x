import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Search, 
  SlidersHorizontal, 
  Upload, 
  Eye, 
  Download,
  ChevronDown
} from "lucide-react";
import type { Exam } from "@shared/schema";

const tagColors: Record<string, string> = {
  university: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  subject: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  level: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
  course: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  year: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
};

export default function ExamBankPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: exams, isLoading } = useQuery<Exam[]>({
    queryKey: ["/api/exams"],
  });

  const filteredExams = exams?.filter((exam) =>
    exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exam.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exam.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search . Exam Analyse 3"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-exams"
          />
        </div>
        
        <Button variant="outline" className="gap-2" data-testid="button-filter-exams">
          <SlidersHorizontal className="h-4 w-4" />
          Filter
        </Button>
        
        <Button className="gap-2 bg-primary" data-testid="button-upload-exam">
          <Upload className="h-4 w-4" />
          Upload
        </Button>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <Skeleton className="h-6 w-3/4 mb-4" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <Skeleton className="h-6 w-32 rounded-full" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
              </CardContent>
            </Card>
          ))
        ) : filteredExams && filteredExams.length > 0 ? (
          <AnimatePresence>
            {filteredExams.map((exam) => (
              <motion.div
                key={exam.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card data-testid={`card-exam-${exam.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-3" data-testid={`text-exam-title-${exam.id}`}>
                          {exam.title}
                        </h3>
                        
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary" className={tagColors.university}>
                            <span className="w-2 h-2 rounded-full bg-red-500 mr-2" />
                            {exam.university}
                          </Badge>
                          <Badge variant="secondary" className={tagColors.subject}>
                            <span className="w-2 h-2 rounded-full bg-purple-500 mr-2" />
                            {exam.subject}
                          </Badge>
                          {exam.level && (
                            <Badge variant="secondary" className={tagColors.level}>
                              <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2" />
                              {exam.level}
                            </Badge>
                          )}
                          {exam.courseCode && (
                            <Badge variant="secondary" className={tagColors.course}>
                              <span className="w-2 h-2 rounded-full bg-green-500 mr-2" />
                              {exam.courseCode}
                            </Badge>
                          )}
                          {exam.year && (
                            <Badge variant="secondary" className={tagColors.year}>
                              <span className="w-2 h-2 rounded-full bg-pink-500 mr-2" />
                              {exam.year}
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" className="gap-2" data-testid={`button-preview-${exam.id}`}>
                          <Eye className="h-4 w-4" />
                          Preview
                        </Button>
                        <Button className="gap-2" data-testid={`button-download-${exam.id}`}>
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground" data-testid="text-no-exams">
                No exams found. Try adjusting your search or filters.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {filteredExams && filteredExams.length > 0 && (
        <div className="flex justify-center">
          <Button variant="outline" className="gap-2" data-testid="button-load-more">
            Load More Exams
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
