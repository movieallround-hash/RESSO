
export interface Artist {
  id: string;
  name: string;
}

export interface Song {
  id: string;
  title: string;
  artist: Artist;
  albumArt: string;
  duration: number; // in seconds
  lyrics: { time: number; text: string }[];
}

export interface SoundCloudTrack {
  id: string;
  title: string;
  artist: Artist;
  artworkUrl: string;
  streamUrl: string; // For linking back to SoundCloud
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  followers: number;
  following: number;
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  timestamp: string;
}

export interface Playlist {
  id: string;
  name: string;
  coverArt: string;
  songCount: number;
}