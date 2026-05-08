export interface Position {
  lat: number;
  lng: number;
  timestamp: number;
}

export interface SpeedData {
  speed: number;
  timestamp: number;
}

export interface Astronaut {
  name: string;
  craft: string;
}

export interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: { name: string };
  author: string;
  category?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface StoreState {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  
  // ISS State
  positions: Position[];
  speedHistory: SpeedData[];
  astronauts: Astronaut[];
  issLoading: boolean;
  issError: string | null;
  nearestPlace: string;
  
  // ISS Actions
  addPosition: (pos: Position, speed: number, place: string) => void;
  setAstronauts: (astronauts: Astronaut[]) => void;
  setIssError: (error: string | null) => void;
  
  // News State
  articles: Article[];
  newsLoading: boolean;
  newsError: string | null;
  lastNewsFetch: number | null;
  
  // News Actions
  setArticles: (articles: Article[]) => void;
  setNewsLoading: (loading: boolean) => void;
  setNewsError: (error: string | null) => void;
  
  // Chat State
  messages: ChatMessage[];
  
  // Chat Actions
  addMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
}
