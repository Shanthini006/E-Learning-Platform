// Mock data for courses, quizzes, and ML recommendations

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  videoUrl: string;
  pdfUrl: string;
  thumbnail: string;
  instructor: string;
  duration: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Progress {
  userId: string;
  courseId: string;
  progressPercent: number;
  lastAccessed: string;
  quizScore?: number;
}

const COURSES_KEY = 'elearning_courses';
const PROGRESS_KEY = 'elearning_progress';
const QUIZZES_KEY = 'elearning_quizzes';

// Initialize default courses
const defaultCourses: Course[] = [
  {
    id: 'course-1',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.',
    category: 'Web Development',
    videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
    pdfUrl: '/sample-notes.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    instructor: 'Dr. Sarah Johnson',
    duration: '8 hours'
  },
  {
    id: 'course-2',
    title: 'Python for Data Science',
    description: 'Master Python programming and data analysis libraries like Pandas and NumPy.',
    category: 'Data Science',
    videoUrl: 'https://www.youtube.com/embed/LHBE6Q9XlzI',
    pdfUrl: '/sample-notes.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5',
    instructor: 'Prof. Michael Chen',
    duration: '12 hours'
  },
  {
    id: 'course-3',
    title: 'Machine Learning Basics',
    description: 'Introduction to ML algorithms, model training, and practical applications.',
    category: 'Machine Learning',
    videoUrl: 'https://www.youtube.com/embed/ukzFI9rgwfU',
    pdfUrl: '/sample-notes.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c',
    instructor: 'Dr. Emily Rodriguez',
    duration: '10 hours'
  },
  {
    id: 'course-4',
    title: 'Digital Marketing Fundamentals',
    description: 'Learn SEO, social media marketing, and content strategy for online success.',
    category: 'Marketing',
    videoUrl: 'https://www.youtube.com/embed/nU-IIXBWlS4',
    pdfUrl: '/sample-notes.pdf',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
    instructor: 'Lisa Anderson',
    duration: '6 hours'
  }
];

const defaultQuizzes: Quiz[] = [
  {
    id: 'quiz-1-1',
    courseId: 'course-1',
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyperlinks and Text Markup Language'
    ],
    correctAnswer: 0
  },
  {
    id: 'quiz-1-2',
    courseId: 'course-1',
    question: 'Which CSS property is used to change text color?',
    options: ['font-color', 'text-color', 'color', 'foreground-color'],
    correctAnswer: 2
  },
  {
    id: 'quiz-2-1',
    courseId: 'course-2',
    question: 'What library is commonly used for data manipulation in Python?',
    options: ['NumPy', 'Pandas', 'Matplotlib', 'SciPy'],
    correctAnswer: 1
  },
  {
    id: 'quiz-3-1',
    courseId: 'course-3',
    question: 'What type of learning uses labeled training data?',
    options: ['Unsupervised Learning', 'Supervised Learning', 'Reinforcement Learning', 'Deep Learning'],
    correctAnswer: 1
  }
];

export const initializeMockData = () => {
  if (!localStorage.getItem(COURSES_KEY)) {
    localStorage.setItem(COURSES_KEY, JSON.stringify(defaultCourses));
  }
  if (!localStorage.getItem(QUIZZES_KEY)) {
    localStorage.setItem(QUIZZES_KEY, JSON.stringify(defaultQuizzes));
  }
  if (!localStorage.getItem(PROGRESS_KEY)) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([]));
  }
};

export const getCourses = (): Course[] => {
  initializeMockData();
  return JSON.parse(localStorage.getItem(COURSES_KEY) || '[]');
};

export const getCourse = (id: string): Course | undefined => {
  const courses = getCourses();
  return courses.find(c => c.id === id);
};

export const addCourse = (course: Omit<Course, 'id'>): Course => {
  const courses = getCourses();
  const newCourse = { ...course, id: `course-${Date.now()}` };
  courses.push(newCourse);
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
  return newCourse;
};

export const getQuizzes = (courseId: string): Quiz[] => {
  initializeMockData();
  const quizzes = JSON.parse(localStorage.getItem(QUIZZES_KEY) || '[]');
  return quizzes.filter((q: Quiz) => q.courseId === courseId);
};

export const addQuiz = (quiz: Omit<Quiz, 'id'>): Quiz => {
  const quizzes = JSON.parse(localStorage.getItem(QUIZZES_KEY) || '[]');
  const newQuiz = { ...quiz, id: `quiz-${Date.now()}` };
  quizzes.push(newQuiz);
  localStorage.setItem(QUIZZES_KEY, JSON.stringify(quizzes));
  return newQuiz;
};

export const getProgress = (userId: string): Progress[] => {
  initializeMockData();
  const progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
  return progress.filter((p: Progress) => p.userId === userId);
};

export const getCourseProgress = (userId: string, courseId: string): Progress | undefined => {
  const progress = getProgress(userId);
  return progress.find((p: Progress) => p.courseId === courseId);
};

export const updateProgress = (userId: string, courseId: string, progressPercent: number, quizScore?: number) => {
  const allProgress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
  const existingIndex = allProgress.findIndex(
    (p: Progress) => p.userId === userId && p.courseId === courseId
  );
  
  const updatedProgress: Progress = {
    userId,
    courseId,
    progressPercent,
    lastAccessed: new Date().toISOString(),
    quizScore
  };
  
  if (existingIndex >= 0) {
    allProgress[existingIndex] = updatedProgress;
  } else {
    allProgress.push(updatedProgress);
  }
  
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
};

// Simple ML recommendation engine
export const getRecommendedCourses = (userId: string): Course[] => {
  const courses = getCourses();
  const userProgress = getProgress(userId);
  
  // Get categories the user has engaged with
  const engagedCategories = userProgress
    .map(p => {
      const course = courses.find(c => c.id === p.courseId);
      return course?.category;
    })
    .filter(Boolean) as string[];
  
  // Recommend courses from same categories that user hasn't started
  const recommended = courses.filter(course => {
    const hasProgress = userProgress.some(p => p.courseId === course.id);
    const isRelated = engagedCategories.includes(course.category);
    return !hasProgress && (isRelated || engagedCategories.length === 0);
  });
  
  return recommended.slice(0, 3);
};
