import { defineMiddleware } from 'astro:middleware';
import { LANG_FOR_COUNTRY, DEFAULT_LANG, LANGUAGES, type Lang } from './i18n';

function fromAcceptLanguage(h: string | null): Lang | null {
  if (!h) return null;
  for (const part of h.split(',')) {
    const code = part.split(';')[0].trim().slice(0, 2).toLowerCase();
    if ((LANGUAGES as readonly string[]).includes(code)) return code as Lang;
  }
  return null;
}

export const onRequest = defineMiddleware(({ request, url, redirect }, next) => {
  if (url.pathname !== '/') return next();            // seulement la racine
  const country =                                     // selon l'hébergeur :
    request.headers.get('cf-ipcountry') ||            //   Cloudflare
    request.headers.get('x-vercel-ip-country');       //   Vercel
  const byCountry = country ? LANG_FOR_COUNTRY[country.toLowerCase()] : undefined;
  const lang = byCountry ?? fromAcceptLanguage(request.headers.get('accept-language')) ?? DEFAULT_LANG;
  return redirect(`/${lang}/`, 302);
});