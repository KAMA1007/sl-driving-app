interface BackButtonEvent {
  canGoBack?: boolean;
}

interface PluginListenerHandle {
  remove: () => Promise<void> | void;
}

interface CapacitorAppPlugin {
  addListener: (
    eventName: 'backButton',
    listenerFunc: (event: BackButtonEvent) => void,
  ) => Promise<PluginListenerHandle> | PluginListenerHandle;
  exitApp: () => Promise<void> | void;
}

interface CapacitorGlobal {
  isNativePlatform?: () => boolean;
  Plugins?: {
    App?: CapacitorAppPlugin;
  };
}

function getCapacitorApp(): CapacitorAppPlugin | null {
  const cap = (window as unknown as { Capacitor?: CapacitorGlobal }).Capacitor;
  if (!cap?.isNativePlatform?.()) return null;
  return cap.Plugins?.App ?? null;
}

export function registerAndroidBackHandler(onBack: () => boolean) {
  const appPlugin = getCapacitorApp();
  if (!appPlugin) {
    return () => {};
  }

  const listenerOrPromise = appPlugin.addListener('backButton', ({ canGoBack }) => {
    const handled = onBack();
    if (!handled && !canGoBack) {
      void appPlugin.exitApp();
    }
  });

  return () => {
    void Promise.resolve(listenerOrPromise).then((handle) => handle.remove());
  };
}
