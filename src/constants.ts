export interface User {
  id: string;
  name: string;
  image: string;
}

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Elena', image: 'https://picsum.photos/seed/elena/200' },
  { id: '2', name: 'Marco', image: 'https://picsum.photos/seed/marco/200' },
  { id: '3', name: 'Sofía', image: 'https://picsum.photos/seed/sofia/200' },
  { id: '4', name: 'Javier', image: 'https://picsum.photos/seed/javier/200' },
];

export const STREAMING_APPS = [
  { name: 'Netflix', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg', color: '#E50914' },
  { name: 'Disney+', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg', color: '#113CCF' },
  { name: 'HBO Max', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/de/HBO_Max_Logo.svg', color: '#991BFA' },
];

export const MUSIC_APPS = [
  { name: 'Spotify', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg', color: '#1DB954' },
  { name: 'Apple Music', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Apple_Music_logo.svg', color: '#FA243C' },
];

export const GAMES = [
  { name: 'Cyber Racer', icon: '🏎️' },
  { name: 'Star Fighter', icon: '🚀' },
  { name: 'Neon Puzzle', icon: '🧩' },
];
