import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { getCurrentUser } from '@/lib/auth';
import { getCourse, getCourseProgress, updateProgress } from '@/lib/mockData';
import { FileText, PlayCircle, ClipboardList, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const CourseView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [course, setCourse] = useState<any>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!id) return;

    const courseData = getCourse(id);
    if (!courseData) {
      navigate('/dashboard');
      return;
    }

    setCourse(courseData);
    
    const userProgress = getCourseProgress(user.id, id);
    setProgress(userProgress?.progressPercent || 0);
  }, [id, user, navigate]);

  const handleMarkVideoComplete = () => {
    if (!user || !id) return;
    const newProgress = Math.min(progress + 50, 100);
    updateProgress(user.id, id, newProgress);
    setProgress(newProgress);
    toast.success('Video marked as watched!');
  };

  if (!course) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Course Header */}
        <div className="mb-8">
          <Badge className="mb-4">{course.category}</Badge>
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">{course.description}</p>
          
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Your Progress</span>
              <span className="font-medium text-primary">{progress}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {progress === 100 && (
            <div className="flex items-center gap-2 p-4 bg-success/10 border border-success/20 rounded-lg text-success">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Course Completed! 🎉</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <PlayCircle className="h-5 w-5 text-primary" />
                  <CardTitle>Course Video</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="aspect-video rounded-lg overflow-hidden bg-muted mb-4">
                  <iframe
                    width="100%"
                    height="100%"
                    src={course.videoUrl}
                    title={course.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <Button onClick={handleMarkVideoComplete} className="w-full">
                  Mark Video as Watched
                </Button>
              </CardContent>
            </Card>

            {/* Quiz Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-secondary" />
                  <CardTitle>Test Your Knowledge</CardTitle>
                </div>
                <CardDescription>
                  Complete the quiz to reinforce your learning
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to={`/quiz/${id}`}>
                  <Button variant="outline" className="w-full">
                    Take Quiz
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Info */}
            <Card>
              <CardHeader>
                <CardTitle>Course Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Instructor</p>
                  <p className="font-medium">{course.instructor}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-medium">{course.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium">{course.category}</p>
                </div>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-accent" />
                  <CardTitle>Course Materials</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <a href={course.pdfUrl} download>
                    Download PDF Notes
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CourseView;
