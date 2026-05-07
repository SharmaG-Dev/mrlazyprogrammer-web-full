import { Skill } from "./work";

export interface BlogService {
  id: string;
  title: string;
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  images: string[];
  serviceId?: string | null;
  service?: BlogService | null;
  skills?: Skill[];
  isVisible: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}


export interface BlogCardProps {
  id: string;
  images: string[];
  title: string;
  excerpt: string;
  date: Date | string | number | { seconds: number; nanoseconds?: number; toDate?: () => Date };
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
}


export interface ImageCustom {
  height?: number;
  width?: number;
  className?: string;
  alt?: string;
}

export interface SkillCardProps {
  className?: string;
  name: string;
  image: string;
  percentage?: number;
  imageCustom?: ImageCustom;
}
