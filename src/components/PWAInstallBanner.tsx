import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';
import { useOnlineStatus } from '../hooks/useOnlineStatus.ts';

export function PWAInstallCard() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'url' | 'cmd' | null>(null);

  if (isInstalled) {
    return null;
  }

  const appOrigin =
    typeof window !== 'undefined' ? window.location.origin : '';
  const manifestUrl = `${appOrigin}/manifest.webmanifest`;
  const bubblewrapCmd = `npx @bubblewrap/cli init --manifest=${manifestUrl} && npx @bubblewrap/cli build`;

  const handleCopy = async (text: string, key: 'url' | 'cmd') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API may be restricted in some preview frames
    }
  };

  return (
    <>
      <section className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900">
              Install TypePress on Android or package an APK
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              Install directly as a standalone Android app with camera support,
              or package a signed `.apk` from this app&apos;s PWA manifest.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {isInstallable && (
            <button
              type="button"
              onClick={install}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-md hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Install App
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowGuide(true)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isInstallable
                ? 'text-slate-700 bg-white border border-slate-200 hover:bg-slate-50'
                : 'text-white bg-blue-700 hover:bg-blue-800'
            }`}
          >
            {isIOS ? 'Install on iOS' : 'Android & APK guide'}
          </button>
        </div>
      </section>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="android-install-title"
          className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuide(false);
          }}
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <h2
                id="android-install-title"
                className="text-base font-semibold text-slate-900"
              >
                {isIOS
                  ? 'Install TypePress on iPhone / iPad'
                  : 'Install on Android or Create an APK'}
              </h2>
              <button
                type="button"
                aria-label="Close guide"
                onClick={() => setShowGuide(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-xs text-slate-600 leading-relaxed max-h-[75vh] overflow-y-auto">
              {isIOS ? (
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-900">
                    Add to Home Screen in Safari
                  </p>
                  <ol className="list-decimal list-inside space-y-1.5">
                    <li>Tap the Share button in the Safari toolbar.</li>
                    <li>Scroll down and tap Add to Home Screen.</li>
                    <li>Tap Add to launch TypePress as a full-screen app.</li>
                  </ol>
                </div>
              ) : (
                <>
                  {/* Method 1: Instant Android WebAPK */}
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      01. Install directly on Android (Instant WebAPK)
                    </p>
                    <p className="mt-1">
                      Open this app&apos;s URL in Chrome on your Android device,
                      tap the menu icon (&vellip;), and select{' '}
                      <strong className="text-slate-900">Install app</strong>{' '}
                      (or tap the Install App button when shown). Android
                      generates a native WebAPK with its own icon, full-screen
                      window, and direct camera access.
                    </p>
                  </div>

                  {/* Method 2: Standalone .APK via PWABuilder */}
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-sm font-semibold text-slate-900">
                      02. Build a downloadable .apk file (No Android Studio
                      needed)
                    </p>
                    <p className="mt-1">
                      TypePress is configured with a complete Web App Manifest,
                      Service Worker, and Android maskable icons so you can
                      package a signed <code className="font-mono">.apk</code>{' '}
                      using <strong className="text-slate-900">PWABuilder</strong>{' '}
                      (pwabuilder.com) while keeping live server-side font
                      detection and Word export working:
                    </p>
                    <ol className="mt-2 list-decimal list-inside space-y-1">
                      <li>Copy your hosted app URL below.</li>
                      <li>
                        Paste it at{' '}
                        <span className="font-mono text-slate-900">
                          pwabuilder.com
                        </span>{' '}
                        and click Start.
                      </li>
                      <li>
                        Select{' '}
                        <strong className="text-slate-900">
                          Package for Stores &rarr; Android
                        </strong>{' '}
                        and download your signed{' '}
                        <span className="font-mono">.apk</span>.
                      </li>
                    </ol>

                    <div className="mt-3 flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={appOrigin}
                        aria-label="Application URL"
                        className="flex-1 h-8 px-2.5 font-mono text-[11px] bg-slate-50 border border-slate-200 rounded text-slate-800"
                      />
                      <button
                        type="button"
                        onClick={() => handleCopy(appOrigin, 'url')}
                        className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === 'url' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy URL
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Method 3: Bubblewrap CLI */}
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-sm font-semibold text-slate-900">
                      03. Build an .apk locally via Bubblewrap CLI
                    </p>
                    <p className="mt-1">
                      If you have Node.js and Java/Android SDK on your computer,
                      run this command to compile{' '}
                      <span className="font-mono">app-release-signed.apk</span>:
                    </p>
                    <div className="mt-2 p-2.5 bg-slate-900 text-slate-100 rounded-md font-mono text-[11px] overflow-x-auto">
                      {bubblewrapCmd}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(bubblewrapCmd, 'cmd')}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                    >
                      {copiedKey === 'cmd' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Command copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy command
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              {isInstallable && (
                <button
                  type="button"
                  onClick={async () => {
                    const installed = await install();
                    if (installed) setShowGuide(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-md hover:bg-blue-800 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Install Now
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-md bg-amber-600 px-3.5 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline mode — reconnect to scan new photos or export Word files.</span>
    </div>
  );
}
