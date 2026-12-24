import { defineMiddleware } from 'astro:middleware';

// Typographie française, appliquée à la compilation : espace insécable avant : ; ? ! » et après «,
// pour qu'un signe ne se retrouve jamais seul en début de ligne. Seul le texte visible est modifié.
const NOT_TEXT = /(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/;

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = (await response.text())
    .split(NOT_TEXT)
    .map((part, i) => (i % 2 ? part : part.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')))
    .join('');
  return new Response(html, { status: response.status, headers: response.headers });
});
