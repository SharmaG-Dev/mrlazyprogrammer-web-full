

export interface Testimonial {
  id: string;
  userName: string;
  message: string;
  profession: string;
  company: string;
  image: string;
  isVisible: boolean;
}

export interface TestimonialInput {
  message: string;
  userName: string;
  profession: string;
  company: string;
  image: string;
  clientId: string;
}




export interface TestimonialInput {
  message: string;
  userName: string;
  profession: string;
  company: string;
  image: string;
  clientId: string;
}

export interface TestimonialFormProps {
  onAdd: (t: TestimonialInput) => void;
};