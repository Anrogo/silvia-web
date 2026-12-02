import identity from '../data/identidad.json';
import contact from '../data/contacto.json';
import pricing from '../data/tarifas.json';
import images from '../data/fotos.json';
import doctoralia from '../data/doctoralia.json';
import home from '../data/portada.json';
import type { ImageMetadata } from 'astro';

// One JSON per panel section so each editor screen only shows its own fields
export const site = { ...identity, ...contact, ...pricing, ...images, ...doctoralia, ...home };

export const PENDING_MARK = '[PENDIENTE';

export const isPending = (value?: string | null): boolean =>
  !value || value.includes(PENDING_MARK);

const digits = (value: string) => value.replace(/[^\d+]/g, '');

export const telHref = (phone: string) => (isPending(phone) ? undefined : `tel:${digits(phone)}`);

export const whatsappHref = (number: string, message = site.contact.whatsappMessage) => {
  if (isPending(number)) return undefined;
  const clean = digits(number).replace(/^\+/, '');
  const withPrefix = clean.length === 9 ? `34${clean}` : clean;
  return `https://wa.me/${withPrefix}?text=${encodeURIComponent(message)}`;
};

export const externalHref = (url: string) => (isPending(url) ? undefined : url);

export const fullAddress = () => {
  const { street, postalCode, city } = site.location;
  return [street, `${postalCode} ${city}`].join(', ');
};

// Images uploaded from the CMS live in src/assets/images and are referenced by absolute path
const uploads = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export const resolveImage = (path?: string): ImageMetadata | undefined =>
  path ? uploads[path]?.default : undefined;

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/especialidades', label: 'Especialidades' },
  { href: '/opiniones', label: 'Opiniones' },
  { href: '/contacto', label: 'Contacto' },
];

export const fullNav = [
  { href: '/', label: 'Inicio' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/especialidades', label: 'Especialidades' },
  { href: '/como-trabajo', label: 'Cómo trabajo' },
  { href: '/servicios-y-tarifas', label: 'Servicios y tarifas' },
  { href: '/opiniones', label: 'Opiniones' },
  { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
  { href: '/blog', label: 'Artículos' },
  { href: '/contacto', label: 'Contacto' },
];

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Plain panel text → paragraphs; only **bold** is supported to keep editing simple
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => escapeHtml(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'));
