import { thumbnailUrl, VIDEOS, youTubeEmbedUrl } from '../videoConfig';

describe('video presentation', () => {
  it('includes six video entries with an autoplaying, muted featured player', () => {
    expect(VIDEOS).toHaveLength(6);
    expect(youTubeEmbedUrl(VIDEOS[0].id, true)).toContain('autoplay=1&mute=1');
  });

  it('keeps secondary players free of autoplay', () => {
    expect(youTubeEmbedUrl(VIDEOS[1].id)).not.toContain('autoplay=1');
  });

  it('builds a thumbnail URL for compact video previews', () => {
    expect(thumbnailUrl(VIDEOS[1].id)).toBe(`https://i.ytimg.com/vi/${VIDEOS[1].id}/hqdefault.jpg`);
  });

  it('provides a distinct thumbnail for every selectable video', () => {
    expect(new Set(VIDEOS.map((video) => thumbnailUrl(video.id))).size).toBe(VIDEOS.length);
  });
});