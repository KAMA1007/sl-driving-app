import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';

export function registerAndroidBackHandler(onBack: () => boolean) {
  if (!Capacitor.isNativePlatform()) return () => {};
  const listenerPromise = App.addListener('backButton', ({ canGoBack }) => {
    const handled = onBack();
    if (!handled && !canGoBack) App.exitApp();
  });
  return () => { void listenerPromise.then((h) => h.remove()); };
}
