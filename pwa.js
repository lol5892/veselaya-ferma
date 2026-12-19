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
  let controller = workers.controller;
  let reloading = false;

  function loadNewVersion() {
    if (reloading) return;
    reloading = true;
    location.reload();
  }

  workers.addEventListener("controllerchange", () => {
    const next = workers.controller;
    if (controller && next && next !== controller) loadNewVersion();
    if (next) controller = next;
  });

  // An old document can finish loading the new script after the worker changes.
  // Ask the controller to identify its shell before refreshing that document.
  if (controller && document.documentElement.dataset.farmShell !== "automatic") {
    const channel = new MessageChannel();
    channel.port1.onmessage = ({ data }) => {
      channel.port1.close();
      if (data?.shell === "automatic") loadNewVersion();
    };
    controller.postMessage({ type: "FARM_SHELL" }, [channel.port2]);
    setTimeout(() => channel.port1.close(), 2000);
  }

  workers.register("./sw.js", { updateViaCache: "none" }).then(registration => {
    let checkInProgress;

    function checkForUpdate() {
      if (reloading || checkInProgress || registration.installing ||
          document.visibilityState === "hidden" || !navigator.onLine) return;
      checkInProgress = registration.update().catch(() => {}).finally(() => {
        checkInProgress = null;
      });
    }

    checkForUpdate();
    window.addEventListener("online", checkForUpdate);
    window.addEventListener("pageshow", event => {
      if (event.persisted) checkForUpdate();
    });
    document.addEventListener("visibilitychange", checkForUpdate);
  }).catch(() => {
    // Registration and updates are optional for the first, online visit.
  });
}

