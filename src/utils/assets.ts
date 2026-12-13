/**
 * Resolve a public asset path for both local development at `/` and GitHub Pages
 * project deployment at `/repo-name/`. Data files keep stable root-relative paths.
 */
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export const assetUrl = (path: string | undefined): string => {
  if (!path) return '';
  if (/^(?:https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  if (path.startsWith('/')) return `${BASE_PATH}${path}` || path;
  return path;
};
