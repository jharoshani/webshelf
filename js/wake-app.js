const pingedApps = new Set();

export function prepareWakePing(app, triggerElement) {
  if (!app.wakeUrl) {
    return;
  }

  const wake = () => {
    if (pingedApps.has(app.id)) {
      return;
    }

    pingedApps.add(app.id);
    fetch(app.wakeUrl, { mode: "no-cors", credentials: "omit" }).catch(() => {
      // Wake-up requests are intentionally best-effort; launching the app must remain unaffected.
    });
  };

  triggerElement.addEventListener("pointerenter", wake, { once: true });
  triggerElement.addEventListener("focus", wake, { once: true });
}
