import { Moon, Sun } from 'lucide-react';
import { SCHAEFFLER_LOGO_DATA_URI } from '../utils/schaefflerLogo';

export type AppMode = 'generator' | 'preview';

interface TopBarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  /** True when opened directly via ?l=xxxx (pure public guest view, no generator links) */
  isGuestMode: boolean;
  activeMode?: AppMode;
  onSelectMode?: (mode: AppMode) => void;
}

export function TopBar({
  theme,
  onToggleTheme,
  isGuestMode,
  activeMode = 'generator',
  onSelectMode,
}: TopBarProps) {
  const containerWidth = isGuestMode ? 'max-w-[640px]' : 'max-w-[1120px]';

  return (
    <header
      className="no-print border-b border-[var(--hairline)] bg-[var(--topbar-bg)]"
      role="banner"
    >
      <div className={`${containerWidth} mx-auto px-5 flex items-center justify-between gap-4`}>
        {/* Brand slot with official clearspace h around #00893D SCHAEFFLER wordmark */}
        <div className="flex items-center min-w-0">
          <div className="flex items-center py-4 pr-4 shrink-0">
            <img
              src={SCHAEFFLER_LOGO_DATA_URI}
              alt="Schaeffler"
              width={560}
              height={64}
              className="block w-[126px] h-auto"
            />
          </div>
          <div className="w-px h-7 bg-[var(--hairline)] shrink-0" aria-hidden="true" />
          <div className="pl-4 leading-tight min-w-0">
            <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--accent-text)] whitespace-nowrap">
              Weihnachtsfeier
            </div>
            <div className="text-[15px] font-normal text-[var(--text)] whitespace-nowrap">
              Wichteln
            </div>
          </div>
        </div>

        {/* Navigation (only shown in local Orga mode, never on scanned guest URLs) */}
        {!isGuestMode && onSelectMode && (
          <nav className="hidden sm:flex items-center gap-6" aria-label="Ansichten">
            <button
              type="button"
              onClick={() => onSelectMode('generator')}
              className={`py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                activeMode === 'generator'
                  ? 'border-[var(--green)] text-[var(--text)] font-bold'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)] font-normal'
              }`}
            >
              QR-Druckbogen
            </button>
            <button
              type="button"
              onClick={() => onSelectMode('preview')}
              className={`py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                activeMode === 'preview'
                  ? 'border-[var(--green)] text-[var(--text)] font-bold'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)] font-normal'
              }`}
            >
              Mobile Los-Ansicht
            </button>
          </nav>
        )}

        {/* Light / Dark mode toggle (local Orga generator only — actual guest website is dark-only) */}
        {!isGuestMode && activeMode === 'generator' && (
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Helles Farbschema aktivieren' : 'Dunkles Farbschema aktivieren'}
            title="Hell / Dunkel wechseln"
            className="w-10 h-10 inline-flex items-center justify-center bg-transparent text-[var(--text)] border border-[var(--card-line)] rounded-[4px] cursor-pointer shrink-0 hover:border-[var(--green)] transition-colors"
          >
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
          </button>
        )}
      </div>

      {/* Compact mobile view switch only in Orga mode on small screens */}
      {!isGuestMode && onSelectMode && (
        <div className="sm:hidden border-t border-[var(--hairline)] px-5 flex items-center gap-6">
          <button
            type="button"
            onClick={() => onSelectMode('generator')}
            className={`py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              activeMode === 'generator'
                ? 'border-[var(--green)] text-[var(--text)] font-bold'
                : 'border-transparent text-[var(--text-muted)] font-normal'
            }`}
          >
            QR-Druckbogen
          </button>
          <button
            type="button"
            onClick={() => onSelectMode('preview')}
            className={`py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              activeMode === 'preview'
                ? 'border-[var(--green)] text-[var(--text)] font-bold'
                : 'border-transparent text-[var(--text-muted)] font-normal'
            }`}
          >
            Mobile Los-Ansicht
          </button>
        </div>
      )}
    </header>
  );
}
