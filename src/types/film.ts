export type FilmCategory = 'all' | 'highlights' | 'documentary' | 'destination' | 'super8' | 'elopement';

export interface FilmItem {
  id: string;
  title: string;
  couples: string;
  location: string;
  date: string;
  category: FilmCategory;
  duration: string;
  coverImage: string;
  videoUrl: string; // HTML5 MP4 or embed link
  embedType: 'html5' | 'vimeo' | 'youtube';
  vibe: string[];
  featuredScore: string; // Music track name
  synopsis: string;
  fullStory: string;
  shotWith: string[];
  featured: boolean;
}

export interface PackageOption {
  id: string;
  name: string;
  tagline: string;
  price: number;
  coverageHours: string;
  featured: boolean;
  features: string[];
  idealFor: string;
}

export interface PackageAddon {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'coverage' | 'format' | 'delivery' | 'event';
}

export interface Testimonial {
  id: string;
  couple: string;
  weddingDate: string;
  location: string;
  quote: string;
  avatar: string;
  filmTitle: string;
  filmId: string;
  rating: number;
}

export interface FilmBlueprintResult {
  filmTitle: string;
  tagline: string;
  recommendedCoverageStyle: string;
  colorGradingPalette: {
    name: string;
    description: string;
  };
  soundscapeStrategy: {
    musicGenre: string;
    audioHighlights: string[];
  };
  storyboardHighlights: {
    phase: string;
    shotIdea: string;
    vibe: string;
  }[];
  recommendedPackage: string;
  ashtonPersonalNote: string;
}
