// After you sign up, put your Amazon tracking ID between the quotes, e.g. 'yourname-22'.
const AFFILIATE_TAG = '';

if (AFFILIATE_TAG) {
  document.querySelectorAll('a[data-amazon]').forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set('tag', AFFILIATE_TAG);
    link.href = url.href;
  });
  document.querySelectorAll('[data-disclosure]').forEach((node) => {
    node.textContent = 'As an Amazon Associate I earn from qualifying purchases.';
  });
}
