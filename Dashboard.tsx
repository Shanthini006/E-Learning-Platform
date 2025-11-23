import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { CourseCard } from '@/components/CourseCard';
import { getCurrentUser } from '@/lib/auth';
import { getCourses, getProgress, getRecommendedCourses, Course } from '@/lib/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, BookOpen, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [courses, setCourses] = useState<Course[]>([]);
  const [recommended, setRecommended] = useState<Course[]>([]);
  const [userProgress, setUserProgress] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const allCourses = getCourses();
    const progress = getProgress(user.id);
    const recommendedCourses = getRecommendedCourses(user.id);

    setCourses(allCourses);
    setRecommended(recommendedCourses);

    const progressMap = new Map();
    progress.forEach(p => {
      progressMap.set(p.courseId, p.progressPercent);
    });
    setUserProgress(progressMap);
  }, [user, navigate]);

  if (!user) return null;

  const inProgressCourses = courses.filter(c => {
    const progress = userProgress.get(c.id);
    return progress && progress > 0 && progress < 100;
  });

  const completedCourses = courses.filter(c => userProgress.get(c.id) === 100);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 p-6 rounded-lg bg-gradient-hero text-white shadow-medium">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.username}! 👋</h1>
          <p className="text-white/90">Continue your learning journey and achieve your goals</p>
        </div>

        {/* Recommended Courses */}
        {recommended.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-secondary" />
              <h2 className="text-2xl font-bold">Recommended For You</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommended.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </section>
        )}

        {/* Courses Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all" className="gap-2">
              <BookOpen className="h-4 w-4" />
              All Courses
            </TabsTrigger>
            <TabsTrigger value="progress" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              In Progress ({inProgressCourses.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-2">
              Completed ({completedCourses.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  progress={userProgress.get(course.id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="progress">
            {inProgressCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {inProgressCourses.map(course => (
                  <CourseCard 
                    key={course.id} 
                    course={course} 
                    progress={userProgress.get(course.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>No courses in progress. Start learning today!</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed">
            {completedCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedCourses.map(course => (
                  <CourseCard 
                    key={course.id} 
                    course={course} 
                    progress={100}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>No completed courses yet. Keep learning!</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
