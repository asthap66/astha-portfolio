import { publicAsset } from './assets'

export type MusicTrack = {
  title: string
  artist: string
  audioSrc?: string
  artworkSrc?: string
  artworkAlt?: string
}

// Add a file you have permission to publish under public/audio/ and set its path.
export const music: MusicTrack = {
  title: 'Sunshine Baby',
  artist: 'The Japanese House',
  audioSrc: publicAsset('audio/The Japanese House - Sunshine Baby (Official Audio).mp3'),
  // Example: audioSrc: publicAsset('audio/my-song.mp3'),
  artworkSrc: undefined,
  // Example: artworkSrc: publicAsset('images/music/my-cover.jpg'),
  artworkAlt: '',
}

// Keep publicAsset available in the examples above without requiring an import edit.
export { publicAsset }
