import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { getCurrentUser } from '@/lib/auth';
import { getCourse, getQuizzes, updateProgress, getCourseProgress } from '@/lib/mockData';
import { CheckCircle, XCircle, Award } from 'lucide-react';
import { toast } from 'sonner';

const Quiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [course, setCourse] = useState<any>(null);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!courseId) return;

    const courseData = getCourse(courseId);
    if (!courseData) {
      navigate('/dashboard');
      return;
    }

    setCourse(courseData);
    const quizData = getQuizzes(courseId);
    setQuizzes(quizData);
  }, [courseId, user, navigate]);

  const handleNext = () => {
    if (selectedAnswer === null) {
      toast.error('Please select an answer');
      return;
    }

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (currentQuestion < quizzes.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      // Calculate score
      const correct = newAnswers.filter((ans, idx) => ans === quizzes[idx].correctAnswer).length;
      const percentage = Math.round((correct / quizzes.length) * 100);
      setScore(percentage);
      setShowResults(true);

      // Update progress
      if (user && courseId) {
        const currentProgress = getCourseProgress(user.id, courseId);
        const newProgress = Math.max(currentProgress?.progressPercent || 0, percentage);
        updateProgress(user.id, courseId, newProgress, percentage);
      }
    }
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowResults(false);
    setScore(0);
  };

  if (!course || quizzes.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground">No quiz available for this course yet.</p>
          <Button onClick={() => navigate(`/course/${courseId}`)} className="mt-4">
            Back to Course
          </Button>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-gradient-hero rounded-full">
                  <Award className="h-12 w-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-3xl">Quiz Completed!</CardTitle>
              <CardDescription>Here are your results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-6xl font-bold text-primary mb-2">{score}%</p>
                <p className="text-muted-foreground">
                  You got {answers.filter((ans, idx) => ans === quizzes[idx].correctAnswer).length} out of {quizzes.length} questions correct
                </p>
              </div>

              <div className="space-y-4">
                {quizzes.map((quiz, idx) => {
                  const userAnswer = answers[idx];
                  const isCorrect = userAnswer === quiz.correctAnswer;
                  
                  return (
                    <div key={quiz.id} className={`p-4 rounded-lg border ${isCorrect ? 'border-success bg-success/5' : 'border-destructive bg-destructive/5'}`}>
                      <div className="flex items-start gap-2 mb-2">
                        {isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium mb-1">{quiz.question}</p>
                          <p className="text-sm text-muted-foreground">
                            Your answer: {quiz.options[userAnswer]}
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-success">
                              Correct answer: {quiz.options[quiz.correctAnswer]}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-4">
                <Button onClick={handleRetake} variant="outline" className="flex-1">
                  Retake Quiz
                </Button>
                <Button onClick={() => navigate(`/course/${courseId}`)} className="flex-1">
                  Back to Course
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const quiz = quizzes[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / quizzes.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Question {currentQuestion + 1} of {quizzes.length}</span>
                <span>{Math.round(progressPercent)}%</span>
              </div>
              <Progress value={progressPercent} />
            </div>
            <CardTitle className="text-2xl">{quiz.question}</CardTitle>
            <CardDescription>{course.title}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup value={selectedAnswer?.toString()} onValueChange={(val) => setSelectedAnswer(parseInt(val))}>
              {quiz.options.map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <Button onClick={handleNext} className="w-full" size="lg">
              {currentQuestion < quizzes.length - 1 ? 'Next Question' : 'Submit Quiz'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Quiz;
