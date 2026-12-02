// The FPK inserts a base element when the website is served through fnOS.
export const siteBase = document.querySelector('base')?.getAttribute('href') ?? '/';

export function siteAsset(path: string) {
  return siteBase + path.replace(/^\//, '');
}
