// Apply the saved or system colour theme before the page paints.
try { var t = localStorage.getItem('benchbook-site-theme'); } catch (e) {}
document.documentElement.dataset.theme = t === 'light' || t === 'dark' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
