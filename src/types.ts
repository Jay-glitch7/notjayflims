export interface ClientCreator {
  id: string;
  name: string;
  subscribers: string;
  avatar: string;
  tag: string;
}

export interface VideoProject {
  id: string;
  title: string;
  clientName: string;
  clientTag: string;
  views: string;
  viewsNumeric: number;
  duration: string;
  thumbnail: string;
  youtubeId: string;
  isCustomInteractive?: boolean;
  category: 'Top Videos' | 'Long Form' | 'Short Form' | 'IRL' | 'Gaming' | 'Reaction';
  releaseYear: string;
  description: string;
  editorNotes?: string;
}

export interface StatItem {
  number: string;
  label: string;
}
