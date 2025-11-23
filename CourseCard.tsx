import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Course } from '@/lib/mockData';
import { Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
  progress?: number;
}

export const CourseCard = ({ course, progress }: CourseCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-medium transition-all duration-300 bg-gradient-card group">
      <div className="relative overflow-hidden h-48">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur">
          {course.category}
        </Badge>
      </div>
      
      <CardHeader>
        <CardTitle className="line-clamp-2">{course.title}</CardTitle>
        <CardDescription className="line-clamp-2">{course.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            {course.instructor}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {course.duration}
          </div>
        </div>
        
        {progress !== undefined && (
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium text-primary">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
      
      <CardFooter>
        <Link to={`/course/${course.id}`} className="w-full">
          <Button className="w-full">
            {progress ? 'Continue Learning' : 'Start Course'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
