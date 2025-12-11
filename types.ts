export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export enum ImageSize {
  OneK = '1K',
  TwoK = '2K',
  FourK = '4K'
}

export enum MediaType {
  CHAT = 'chat',
  SEARCH = 'search',
  THINKING = 'thinking',
  IMAGE = 'image',
  VIDEO = 'video',
  SPEECH = 'speech'
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}
