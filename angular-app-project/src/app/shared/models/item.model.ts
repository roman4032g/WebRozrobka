export interface WebItem {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  image: string;
  details: string;  
}
