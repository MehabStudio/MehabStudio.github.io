export async function onRequest(context) {
  const response = await context.next();
  const type = response.headers.get('content-type') || '';
  if (!type.includes('text/html')) return response;
  return new HTMLRewriter()
    .on('body', {
      element(element) {
        element.append('<script src="/assets/legal-links.js?v=3" defer></script>', { html: true });
      }
    })
    .transform(response);
}
