
import type { Song, User, Comment, Playlist, SoundCloudTrack } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Doe',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  followers: 1250,
  following: 340,
};

export const MOCK_SONGS: Song[] = [
  {
    id: 's1',
    title: 'Cosmic Dream',
    artist: { id: 'a1', name: 'Starlight Drive' },
    albumArt: 'https://picsum.photos/seed/cosmicdream/500/500',
    duration: 210,
    lyrics: [
      { time: 5, text: "Floating in a cosmic dream" },
      { time: 10, text: "Through galaxies of green and blue" },
      { time: 15, text: "A meteor shower, a silent scream" },
      { time: 20, text: "Everything feels fresh and new" },
      { time: 25, text: "Lost in the echoes of space" },
      { time: 30, text: "Time has left without a trace" },
      { time: 35, text: "The stars above begin to race" },
      { time: 40, text: "Putting on a show for me and you" },
      { time: 45, text: "Nebulas paint the endless night" },
      { time: 50, text: "A canvas of ethereal light" },
    ],
  },
  {
    id: 's2',
    title: 'Neon Waves',
    artist: { id: 'a2', name: 'Synth Rider' },
    albumArt: 'https://picsum.photos/seed/neonwaves/500/500',
    duration: 185,
    lyrics: [
      { time: 4, text: "Riding on a neon wave" },
      { time: 8, text: "The city sleeps below" },
      { time: 12, text: "A digital ocean, I am its slave" },
      { time: 16, text: "Watching the data flow" },
      { time: 20, text: "Cables hum a silent tune" },
      { time: 24, text: "Underneath the cyber-moon" },
      { time: 28, text: "Morning will be coming soon" },
      { time: 32, text: "But the night is all I know" },
      { time: 36, text: "Glitching through the firewall" },
      { time: 40, text: "Answering the system's call" },
    ],
  },
  {
    id: 's3',
    title: 'Midnight Bloom',
    artist: { id: 'a3', name: 'Luna Spectre' },
    albumArt: 'https://picsum.photos/seed/midnightbloom/500/500',
    duration: 240,
    lyrics: [
      { time: 6, text: "The garden wakes when the city sleeps" },
      { time: 12, text: "A midnight bloom, a secret it keeps" },
      { time: 18, text: "Petals unfold in silver light" },
      { time: 24, text: "Chasing away the darkest night" },
      { time: 30, text: "Moonbeams dance on morning dew" },
      { time: 36, text: "A world reborn, for me and for you" },
      { time: 42, text: "The scent of jasmine fills the air" },
      { time: 48, text: "A silent promise, a whispered prayer" },
    ],
  },
  {
    id: 's4',
    title: 'Ocean Drive (Synthwave Mix)',
    artist: { id: 'a4', name: 'RetroFuture' },
    albumArt: 'https://picsum.photos/seed/oceandrive/500/500',
    duration: 195,
    lyrics: [
      { time: 5, text: "Palm trees in the purple haze" },
      { time: 10, text: "Driving through these endless days" },
      { time: 15, text: "The city's pulse, a steady beat" },
      { time: 20, text: "Underneath the summer heat" },
      { time: 25, text: "Chasing horizons, feeling free" },
      { time: 30, text: "Just the ocean, you and me" },
    ],
  },
  {
    id: 's5',
    title: 'Kyoto Dreams',
    artist: { id: 'a5', name: 'Lo-fi Samurai' },
    albumArt: 'https://picsum.photos/seed/kyotodreams/500/500',
    duration: 150,
    lyrics: [
      { time: 4, text: "Rainy night in Kyoto" },
      { time: 8, text: "Lanterns glow, a soft photo" },
      { time: 12, text: "Sakura petals on the ground" },
      { time: 16, text: "Not another soul around" },
      { time: 20, text: "Sipping tea, the record spins" },
      { time: 24, text: "A peaceful moment from within" },
    ],
  },
  {
    id: 's6',
    title: 'Fractured Light',
    artist: { id: 'a6', name: 'Digital Ghost' },
    albumArt: 'https://picsum.photos/seed/fractured/500/500',
    duration: 225,
    lyrics: [
      { time: 7, text: "Through the fractured light we fall" },
      { time: 14, text: "A digital echo down the hall" },
      { time: 21, text: "Pixels bleed into the black" },
      { time: 28, text: "There is no turning back" },
      { time: 35, text: "In the static, we are home" },
      { time: 42, text: "Forever destined now to roam" },
    ],
  },
  {
    id: 's7',
    title: 'Mumbai Rains',
    artist: { id: 'a7', name: 'Priya Melodies' },
    albumArt: 'https://picsum.photos/seed/mumbairains/500/500',
    duration: 230,
    lyrics: [
      { time: 8, text: "Bheegi si raaton mein" },
      { time: 14, text: "Yaadon ki baaraat hai" },
      { time: 20, text: "Dil ki har dhadkan mein" },
      { time: 26, text: "Bas teri hi baat hai" },
      { time: 32, text: "Chai ki pyaali aur tum" },
      { time: 38, text: "Yeh pal haseen hai" },
    ],
  },
  {
    id: 's8',
    title: 'Punjab Groove',
    artist: { id: 'a8', name: 'DJ Singh' },
    albumArt: 'https://picsum.photos/seed/punjabgroove/500/500',
    duration: 190,
    lyrics: [
      { time: 5, text: "O balle balle, aaja nach le" },
      { time: 10, text: "Dhol di beat te, saare mach le" },
      { time: 15, text: "Bhangra pao, khushiyan manao" },
      { time: 20, text: "Aaj di raat, jashn manao" },
      { time: 25, text: "Hey! Ho! Chak de phatte!" },
    ],
  },
  {
    id: 's9',
    title: 'Sitar Serenity',
    artist: { id: 'a9', name: 'Ravi Chandra' },
    albumArt: 'https://picsum.photos/seed/sitarserenity/500/500',
    duration: 280,
    lyrics: [
      { time: 10, text: "Mann shant ho jaaye" },
      { time: 18, text: "Sitar ki dhun mein kho jaaye" },
      { time: 26, text: "Aatma ka sangeet suno" },
      { time: 34, text: "Yeh jeevan ek geet buno" },
      { time: 42, text: "Om Shanti, Shanti, Om" },
    ],
  },
];

export const MOCK_COMMENTS: Comment[] = [
    { id: 'c1', user: { id: 'u2', name: 'Jane', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e', followers: 0, following: 0 }, text: 'This song is a whole vibe!', timestamp: '2h ago' },
    { id: 'c2', user: { id: 'u3', name: 'Mike', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f', followers: 0, following: 0 }, text: 'On repeat all day 🔥', timestamp: '5h ago' },
    { id: 'c3', user: MOCK_USER, text: 'My favorite track right now.', timestamp: '1d ago' },
];

export const MOCK_PLAYLISTS: Playlist[] = [
    { id: 'p1', name: 'Late Night Drives', coverArt: 'https://picsum.photos/seed/latenight/200/200', songCount: 42 },
    { id: 'p2', name: 'Coffee Shop Chill', coverArt: 'https://picsum.photos/seed/coffeeshop/200/200', songCount: 88 },
    { id: 'p3', name: 'Workout Beats', coverArt: 'https://picsum.photos/seed/workout/200/200', songCount: 120 },
    { id: 'p4', name: 'Indie Discovery', coverArt: 'https://picsum.photos/seed/indie/200/200', songCount: 65 },
];

export const MOCK_SOUNDCLOUD_TRACKS: SoundCloudTrack[] = [
  {
    id: 'sc1',
    title: 'Cloud Echoes',
    artist: { id: 'sca1', name: 'DJ Uptrack' },
    artworkUrl: 'https://picsum.photos/seed/cloudecho/200/200',
    streamUrl: 'https://soundcloud.com/promo'
  },
  {
    id: 'sc2',
    title: 'GarageBand Gems',
    artist: { id: 'sca2', name: 'Indie Garage' },
    artworkUrl: 'https://picsum.photos/seed/garageband/200/200',
    streamUrl: 'https://soundcloud.com/promo'
  },
  {
    id: 'sc3',
    title: 'Future Bass Drop',
    artist: { id: 'sca3', name: 'Vapor Glitch' },
    artworkUrl: 'https://picsum.photos/seed/futurebass/200/200',
    streamUrl: 'https://soundcloud.com/promo'
  },
];