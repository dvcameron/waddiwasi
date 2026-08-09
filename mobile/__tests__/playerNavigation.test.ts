import { isAllowedPlayerNavigation } from '../playerNavigation';

describe('embedded player navigation', () => {
  it('allows secure web navigation needed by the YouTube player', () => {
    expect(isAllowedPlayerNavigation('https://www.youtube.com/embed/99nN7WWNF1Q')).toBe(true);
    expect(isAllowedPlayerNavigation('https://youtubei.googleapis.com')).toBe(true);
  });

  it('blocks external app deep links', () => {
    expect(isAllowedPlayerNavigation('vnd.youtube://watch?v=99nN7WWNF1Q')).toBe(false);
    expect(isAllowedPlayerNavigation('intent://watch?v=99nN7WWNF1Q')).toBe(false);
  });
});