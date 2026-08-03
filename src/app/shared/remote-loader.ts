declare const __webpack_init_sharing__: (scope: string) => Promise<void>;
declare const __webpack_share_scopes__: { default?: unknown };

declare global {
  interface Window {
    [remoteName: string]: any;
  }
}

function getRemoteContainer(remoteName: string): any {
  return (
    (globalThis as any)[remoteName] ||
    (globalThis as any).window?.[remoteName] ||
    (globalThis as any).self?.[remoteName]
  );
}

async function waitForRemoteContainer(remoteName: string): Promise<void> {
  const timeout = Date.now() + 200;
  while (Date.now() < timeout) {
    if (getRemoteContainer(remoteName)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error(`Remote entry loaded but container ${remoteName} was not registered.`);
}

async function loadRemoteScript(remoteName: string, remoteEntryUrl: string): Promise<void> {
  if (getRemoteContainer(remoteName)) {
    return;
  }

  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = remoteEntryUrl;
    script.type = 'text/javascript';
    script.async = false;
    script.crossOrigin = 'anonymous';
    script.onload = async () => {
      try {
        await waitForRemoteContainer(remoteName);
        resolve();
      } catch (error) {
        reject(error instanceof Error ? error : new Error(String(error)));
      }
    };
    script.onerror = (event) => {
      const error = new Error(`Failed to load remote entry: ${remoteEntryUrl}`);
      (error as any).cause = event;
      reject(error);
    };
    document.head.appendChild(script);
  });
}

async function initializeRemoteContainer(remoteName: string): Promise<void> {
  const container = (window as any)[remoteName];
  if (!container) {
    throw new Error(`Remote container ${remoteName} was not found after loading the remote entry.`);
  }

  if ((container as any).__initialized) {
    return;
  }

  if (typeof __webpack_init_sharing__ === 'function') {
    await __webpack_init_sharing__('default');
  }

  if (typeof container.init === 'function') {
    const shareScope = (window as any).__webpack_share_scopes__?.default ?? {};
    await container.init(shareScope);
  }

  (container as any).__initialized = true;
}

function loadRemoteStyles(remoteEntryUrl: string, remoteName: string): Promise<void> {
  const baseUrl = new URL(remoteEntryUrl, window.location.href);
  baseUrl.pathname = baseUrl.pathname.replace(/\/[^/]*$/, '/');
  const href = `${baseUrl.toString()}styles.css`;

  if (document.querySelector(`link[data-mf-style="${remoteName}"]`)) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset['mfStyle'] = remoteName;
    link.onload = () => resolve();
    link.onerror = () => reject(new Error(`Failed to load remote styles: ${href}`));
    document.head.appendChild(link);
  });
}

export async function loadRemoteModule<T = any>(
  remoteName: string,
  remoteEntryUrl: string,
  exposedModule: string
): Promise<T> {
  await loadRemoteScript(remoteName, remoteEntryUrl);
  await loadRemoteStyles(remoteEntryUrl, remoteName).catch(() => undefined);
  await initializeRemoteContainer(remoteName);

  const container = (window as any)[remoteName];
  if (!container?.get) {
    throw new Error(`Remote container ${remoteName} does not expose a get() function.`);
  }

  const factory = await container.get(exposedModule);
  if (!factory) {
    throw new Error(`Module ${exposedModule} was not found in remote ${remoteName}.`);
  }

  return factory();
}
