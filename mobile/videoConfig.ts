export const VIDEOS = [
  { id: '99nN7WWNF1Q', title: 'Featured address' },
  { id: 'T9-SJ6ikuj0', title: 'Video two' },
  { id: 'vZ1TiHEgTYI', title: 'Video three' },
  { id: 'zDBbtqOB-WY', title: 'Video four' },
  { id: '5nLPzLjkejk', title: 'Video five' },
  { id: 'fv5lJjR6DmQ', title: 'Video six' },
] as const;

export function youTubeEmbedUrl(videoId: string, autoplay = false) {
  const autoplayParams = autoplay ? '&autoplay=1&mute=1&playsinline=1' : '&playsinline=1';
  return `https://www.youtube.com/embed/${videoId}?rel=0${autoplayParams}`;
}

export function thumbnailUrl(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}