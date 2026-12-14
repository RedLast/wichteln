import { useEffect, useState } from 'react';
import { GeneratorView } from './components/GeneratorView';
import { TicketRevealView } from './components/TicketRevealView';
import { TopBar, type AppMode } from './components/TopBar';
import { encodeTicket } from './utils/ticketCodec';

const THEME_STORAGE_KEY = 'schaeffler-wichteln.theme';

function readInitialTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light') {
    return 'light';
  }
  return 'dark';
}

function readUrlTicketParam(): { hasParam: boolean; token: string | null } {
  if (typeof window === 'undefined') {
    return { hasParam: false, token: null };
  }
  const params = new URLSearchParams(window.location.search);
  if (params.has('l')) {
    return { hasParam: true, token: params.get('l') };
  }
  return { hasParam: false, token: null };
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(readInitialTheme);
  const [urlState, setUrlState] = useState(readUrlTicketParam);
  const [mode, setMode] = useState<AppMode>('generator');
  const [previewToken, setPreviewToken] = useState<string>(() => encodeTicket(0, 7));

  const isGuestMode = urlState.hasParam;
  const effectiveTheme: 'light' | 'dark' = isGuestMode || mode === 'preview' ? 'dark' : theme;

  useEffect(() => {
    document.documentElement.dataset.theme = effectiveTheme;
    document.documentElement.classList.toggle('dark', effectiveTheme === 'dark');
    if (!isGuestMode && mode === 'generator') {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ignore storage failures
      }
    }
  }, [effectiveTheme, isGuestMode, mode, theme]);

  useEffect(() => {
    const onPopState = () => setUrlState(readUrlTicketParam());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!urlState.hasParam && mode === 'generator') {
      document.title = 'Weihnachtsfeier · QR-Lose Druckbogen';
    }
  }, [urlState.hasParam, mode]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleTestTicketLocally = (token: string) => {
    setPreviewToken(token);
    setMode('preview');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-[var(--green)] focus:text-white focus:px-4 focus:py-2 focus:rounded-[4px] focus:font-bold"
      >
        Zum Inhalt
      </a>

      {!isGuestMode && (
        <TopBar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          activeMode={mode}
          onSelectMode={setMode}
        />
      )}

      {isGuestMode ? (
        <TicketRevealView token={urlState.token} isGuestMode={true} />
      ) : mode === 'preview' ? (
        <TicketRevealView
          token={previewToken}
          isGuestMode={false}
          onSelectPreviewToken={setPreviewToken}
          onBackToGenerator={() => setMode('generator')}
        />
      ) : (
        <GeneratorView onTestTicketLocally={handleTestTicketLocally} />
      )}
    </div>
  );
}
