export interface Skill {
  id: string;
  name: string;
  imageUrl?: string | null;
  image?: string | null;
  fileName?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
  percentage?: number;
}

export interface ClientInfo {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  website?: string | null;
  image?: string | null;
}

export interface Project {
  id: string;
  title: string;
  images: string[];
  description: string;
  skills: Skill[];
  serviceId?: string | null;
  service?: {
    id: string;
    title: string;
  } | null;
  url?: string | null;
  githubRepo?: string | null;
  clientId?: string | null;
  client?: ClientInfo | null;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ImageFile {
  preview: string;
  id: string;
}

export interface Params {
  params: {
    id: string;
  };
}
