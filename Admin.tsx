import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getCurrentUser, isAdmin } from '@/lib/auth';
import { addCourse, addQuiz, getCourses } from '@/lib/mockData';
import { toast } from 'sonner';
import { PlusCircle, BookOpen, ClipboardList } from 'lucide-react';

const Admin = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [courses, setCourses] = useState<any[]>([]);

  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    category: '',
    videoUrl: '',
    pdfUrl: '',
    thumbnail: '',
    instructor: '',
    duration: ''
  });

  const [quizForm, setQuizForm] = useState({
    courseId: '',
    question: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correctAnswer: '0'
  });

  useEffect(() => {
    if (!user || !isAdmin()) {
      navigate('/dashboard');
      toast.error('Access denied. Admin only.');
      return;
    }

    setCourses(getCourses());
  }, [user, navigate]);

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newCourse = addCourse({
      ...courseForm,
      thumbnail: courseForm.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3'
    });

    toast.success('Course added successfully!');
    setCourses([...courses, newCourse]);
    setCourseForm({
      title: '',
      description: '',
      category: '',
      videoUrl: '',
      pdfUrl: '',
      thumbnail: '',
      instructor: '',
      duration: ''
    });
  };

  const handleAddQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!quizForm.courseId) {
      toast.error('Please select a course');
      return;
    }

    addQuiz({
      courseId: quizForm.courseId,
      question: quizForm.question,
      options: [quizForm.option1, quizForm.option2, quizForm.option3, quizForm.option4],
      correctAnswer: parseInt(quizForm.correctAnswer)
    });

    toast.success('Quiz question added successfully!');
    setQuizForm({
      courseId: quizForm.courseId,
      question: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      correctAnswer: '0'
    });
  };

  if (!user || !isAdmin()) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Manage courses and quizzes</p>
        </div>

        <Tabs defaultValue="courses" className="space-y-6">
          <TabsList>
            <TabsTrigger value="courses" className="gap-2">
              <BookOpen className="h-4 w-4" />
              Add Course
            </TabsTrigger>
            <TabsTrigger value="quizzes" className="gap-2">
              <ClipboardList className="h-4 w-4" />
              Add Quiz
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-primary" />
                  <CardTitle>Add New Course</CardTitle>
                </div>
                <CardDescription>Fill in the course details below</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddCourse} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Course Title *</Label>
                      <Input
                        id="title"
                        value={courseForm.title}
                        onChange={(e) => setCourseForm({...courseForm, title: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Input
                        id="category"
                        value={courseForm.category}
                        onChange={(e) => setCourseForm({...courseForm, category: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      value={courseForm.description}
                      onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                      required
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="instructor">Instructor *</Label>
                      <Input
                        id="instructor"
                        value={courseForm.instructor}
                        onChange={(e) => setCourseForm({...courseForm, instructor: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration *</Label>
                      <Input
                        id="duration"
                        placeholder="e.g., 5 hours"
                        value={courseForm.duration}
                        onChange={(e) => setCourseForm({...courseForm, duration: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="videoUrl">YouTube Embed URL *</Label>
                    <Input
                      id="videoUrl"
                      placeholder="https://www.youtube.com/embed/VIDEO_ID"
                      value={courseForm.videoUrl}
                      onChange={(e) => setCourseForm({...courseForm, videoUrl: e.target.value})}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="thumbnail">Thumbnail URL</Label>
                    <Input
                      id="thumbnail"
                      placeholder="Optional - defaults to placeholder"
                      value={courseForm.thumbnail}
                      onChange={(e) => setCourseForm({...courseForm, thumbnail: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pdfUrl">PDF URL</Label>
                    <Input
                      id="pdfUrl"
                      placeholder="/path/to/notes.pdf"
                      value={courseForm.pdfUrl}
                      onChange={(e) => setCourseForm({...courseForm, pdfUrl: e.target.value})}
                    />
                  </div>

                  <Button type="submit" className="w-full">Add Course</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quizzes">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-secondary" />
                  <CardTitle>Add Quiz Question</CardTitle>
                </div>
                <CardDescription>Add questions to test student knowledge</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddQuiz} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="courseId">Select Course *</Label>
                    <select
                      id="courseId"
                      className="w-full p-2 border border-input rounded-md bg-background"
                      value={quizForm.courseId}
                      onChange={(e) => setQuizForm({...quizForm, courseId: e.target.value})}
                      required
                    >
                      <option value="">-- Select a course --</option>
                      {courses.map(course => (
                        <option key={course.id} value={course.id}>{course.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="question">Question *</Label>
                    <Textarea
                      id="question"
                      value={quizForm.question}
                      onChange={(e) => setQuizForm({...quizForm, question: e.target.value})}
                      required
                      rows={2}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="option1">Option 1 *</Label>
                      <Input
                        id="option1"
                        value={quizForm.option1}
                        onChange={(e) => setQuizForm({...quizForm, option1: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="option2">Option 2 *</Label>
                      <Input
                        id="option2"
                        value={quizForm.option2}
                        onChange={(e) => setQuizForm({...quizForm, option2: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="option3">Option 3 *</Label>
                      <Input
                        id="option3"
                        value={quizForm.option3}
                        onChange={(e) => setQuizForm({...quizForm, option3: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="option4">Option 4 *</Label>
                      <Input
                        id="option4"
                        value={quizForm.option4}
                        onChange={(e) => setQuizForm({...quizForm, option4: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="correctAnswer">Correct Answer *</Label>
                    <select
                      id="correctAnswer"
                      className="w-full p-2 border border-input rounded-md bg-background"
                      value={quizForm.correctAnswer}
                      onChange={(e) => setQuizForm({...quizForm, correctAnswer: e.target.value})}
                      required
                    >
                      <option value="0">Option 1</option>
                      <option value="1">Option 2</option>
                      <option value="2">Option 3</option>
                      <option value="3">Option 4</option>
                    </select>
                  </div>

                  <Button type="submit" className="w-full">Add Quiz Question</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;
