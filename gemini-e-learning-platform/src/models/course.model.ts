
export interface Lesson {
  title: string;
  duration: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: Lesson[];
  imageUrl: string;
}
