export type LogoMode = "text" | "html";

export interface LogoFormValues {
  mode: LogoMode;
  logoText: string;
  logoHtml: string;
}

export interface FirebaseLogoData {
  mode: LogoMode;
  text: string | null;
  html: string | null;
}

export interface MainSectionValues {
  title: string;
  subtitle: string;
  description: string;
  cvFile?: File;
}

export interface FirebaseMainSectionData {
  title: string;
  subtitle: string;
  description: string;
  cvUrl?: string;
  cvName?: string;
}

export interface SeoSectionValues {
  title: string;
  description: string;
  keywords: string;
}

export interface FirebaseSeoData {
  title: string;
  description: string;
  keywords: string;
}

interface FooterData {
  copyright: string;
  createdAt?: Date;
  updatedAt?: Date;
}
