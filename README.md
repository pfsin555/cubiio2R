# Cubiio2R

Cubiio2R WebApp 2.1.0 supports the original Cubiio2 machine.

[Open Cubiio2R](https://pfsin555.github.io/cubiio2R/). Install it using your browser's app or Home Screen option. If you installed Cubiio2R before it moved to this address or shared an installation with GORDIX Studio2, open the link above in your browser and install Cubiio2R again. Future updates at this address arrive when you reopen the app online. The in-app guide has installation steps for each platform, and the Canvas and file conversion work offline after the initial load.


## Independent PWA updates

The latest UI is in `index.html`. Reopen this app online to receive updates; the current page is not automatically reloaded while editing. After the first successful load, Canvas and file conversion work offline.

The manifest identity, service-worker scope, cache namespace and browser preferences are separate for this app. Activation deletes only old caches in this app's own scope. Machine API requests and user artwork are not cached by the service worker. Build and asset fingerprints are recorded in `pwa-build.json`.
