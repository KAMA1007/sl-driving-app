import { Capacitor } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';

const VERSION_URL =
  'https://github.com/KAMA1007/sl-driving-app/releases/latest/download/version.json';

export async function initOtaUpdater() {
  if (!Capacitor.isNativePlatform()) return;

  try {
    await CapacitorUpdater.notifyAppReady();

    const res = await fetch(`${VERSION_URL}?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!res.ok) return;

    const remote = (await res.json()) as { version: string; url: string };
    const current = await CapacitorUpdater.current();

    if (remote.version && remote.version !== current.bundle.version) {
      const downloaded = await CapacitorUpdater.download({
        url: remote.url,
        version: remote.version,
      });
      await CapacitorUpdater.set(downloaded);
    }
  } catch {
    // Offline or network error - keep using current bundle safely
  }
}