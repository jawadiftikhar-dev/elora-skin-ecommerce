import { useEffect } from 'react';
import { SITE_URL } from '../config/site';
import { brand } from '../config/brand';

interface MetaOptions {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'product' | 'article';
  noIndex?: boolean;
  path?: string;
  keywords?: string;
}

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

const setMeta = (name: string, content: string, property = false) => {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(property ? 'property' : 'name', name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const setLink = (rel: string, href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
};

export const usePageMeta = ({ title, description, image, type = 'website', noIndex, path, keywords }: MetaOptions) => {
  useEffect(() => {
    const fullTitle = title.includes('Glowvia') ? title : `${title} | Glowvia Skin`;
    document.title = fullTitle;

    // Turn the browser path into a site-root-relative path before combining with SITE_URL.
    const currentPath = window.location.pathname;
    const relativePath = BASE_PATH && currentPath.startsWith(BASE_PATH)
      ? currentPath.slice(BASE_PATH.length) || '/'
      : currentPath;
    const url = `${SITE_URL}${path ?? relativePath}`;
    const ogImage = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : `${SITE_URL}/og-glowvia-skincare-template.jpg`;

    setMeta('description', description);
    setMeta('keywords', keywords ?? 'Glowvia Skin, premium skincare, free ecommerce website, free ecommerce template, React ecommerce template, TypeScript ecommerce, skincare website, GitHub Pages demo');
    setMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('og:title', fullTitle, true);
    setMeta('og:description', description, true);
    setMeta('og:type', type, true);
    setMeta('og:url', url, true);
    setMeta('og:image', ogImage, true);
    setMeta('og:image:width', '1200', true);
    setMeta('og:image:height', '630', true);
    setMeta('og:locale', 'en_PK', true);
    setMeta('og:site_name', brand.name, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage);
    setMeta('theme-color', document.documentElement.dataset.theme === 'dark' ? '#171a18' : '#f8f6f1');
    setLink('canonical', url);
  }, [title, description, image, type, noIndex, path, keywords]);
};

export const useStructuredData = (data: Record<string, unknown> | null) => {
  useEffect(() => {
    const id = 'glowvia-structured-data';
    document.getElementById(id)?.remove();
    if (!data) return;
    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [data]);
};
