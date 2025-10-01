export interface Course {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  instructor: string;
  duration: string;
  videoUrl?: string;
}

export interface User {
  name: string;
  points: number;
  avatarUrl: string;
}