import { useEffect } from 'react';

export function useDesktopKeymap(bindings: Record<string, (e: KeyboardEvent) => void>) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const inInput = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
      const mod = e.metaKey || e.ctrlKey;
      const key = `${mod ? 'Mod+' : ''}${e.shiftKey ? 'Shift+' : ''}${e.key.toLowerCase()}`;
      if (inInput && !mod && e.key !== 'Escape') return;
      if (bindings[key]) {
        e.preventDefault();
        bindings[key](e);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bindings]);
}

export function useWindowFocusClass() {
  useEffect(() => {
    const onFocus = () => document.body.classList.remove('window-blurred');
    const onBlur = () => document.body.classList.add('window-blurred');
    window.addEventListener('focus', onFocus);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
    };
  }, []);
}
