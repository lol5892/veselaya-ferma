"use strict";

const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const safari = /Safari/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent);
const standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
const canRegister = window.isSecureContext && /^https?:$/.test(location.protocol) && "serviceWorker" in navigator;

if (appleMobile && safari && !standalone && canRegister) {
  document.querySelector("#installHint").hidden = false;
}

if (canRegister) {
  const workers = navigator.serviceWorker;
  const notice = document.querySelector("#updateNotice");
  let controlled = Boolean(workers.controller);
  workers.addEventListener("controllerchange", () => {
    if (controlled) location.reload();
    controlled = Boolean(workers.controller);
  });

  workers.register("./sw.js", { updateViaCache: "none" }).then(registration => {
    const offerUpdate = () => {
      notice.hidden = !(workers.controller && registration.waiting);
    };

    offerUpdate();
    registration.addEventListener("updatefound", () => {
      registration.installing?.addEventListener("statechange", offerUpdate);
    });
    document.querySelector("#updateApp").onclick = () => {
      registration.waiting?.postMessage({ type: "INSTALL_UPDATE" });
    };
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") registration.update().catch(() => {});
    });
  }).catch(() => {
    // The farm is usable online even if storage or service workers are disabled.
  });
}

