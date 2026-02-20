export interface Quote {
  id: string;
  text: string;
  author: string;
  category?: string;
}

export interface Experiment {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  materials?: string[];
  steps?: string[];
  imageUrl?: string;
}

export interface Formula {
  id: string;
  name: string;
  formula: string;
  description: string;
  category: string;
  variables?: { name: string; unit: string }[];
  examples?: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessons: string[];
}
