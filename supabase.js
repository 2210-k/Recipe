const SUPABASE_URL = 'https://xbliuygbfmypciqpjsxr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_YWO5sHSR87wfztltZTIIIA_aA6jxi5d';
const { createClient } = window.supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
// Shared print styles are loaded on both admin and public book pages.
if (!document.querySelector('link[data-book-print]')) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'book-print.css';
  link.dataset.bookPrint = '1';
  document.head.appendChild(link);
}
