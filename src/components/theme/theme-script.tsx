export function ThemeScript() {
  // Dark-only — keep class/storage in sync without fighting React hydration
  const code = `(function(){try{var r=document.documentElement;r.classList.add('dark');localStorage.setItem('portfolio-theme','dark');}catch(e){}})();`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
