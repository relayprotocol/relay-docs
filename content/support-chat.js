(function () {
  const IDENTITY_URL = "https://relay.link/api/support/identity";
  const REFRESH_BEFORE_EXPIRY_MS = 2 * 60 * 1000;
  const REFRESH_RETRY_MS = 30 * 1000;
  const IDENTITY_TIMEOUT_MS = 5000;
  const SCRIPT_TIMEOUT_MS = 10 * 1000;

  let ready = false;

  const fetchIdentity = async () => {
    const response = await fetch(IDENTITY_URL, {
      method: "POST",
      credentials: "include",
      signal: AbortSignal.timeout(IDENTITY_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new Error(`Support identity request failed: ${response.status}`);
    }
    return response.json();
  };

  const appIdOf = (jwt) =>
    JSON.parse(atob(jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))
      .aud;

  const applyIdentity = (identity) => {
    window.pylon = {
      chat_settings: {
        app_id: appIdOf(identity.jwt),
        email: identity.email,
        name: identity.name,
        jwt: identity.jwt,
        account_id: identity.accountId,
      },
    };
  };

  const scheduleRefresh = (delay) => {
    setTimeout(async () => {
      try {
        const identity = await fetchIdentity();
        applyIdentity(identity);
        scheduleRefresh(
          identity.expiresAt - Date.now() - REFRESH_BEFORE_EXPIRY_MS,
        );
      } catch (error) {
        console.error(error);
        scheduleRefresh(REFRESH_RETRY_MS);
      }
    }, Math.max(delay, 0));
  };

  const loadPylon = (appId) =>
    new Promise((resolve, reject) => {
      const queue = function () {
        queue.q.push(arguments);
      };
      queue.q = [];
      window.Pylon = queue;
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://widget.usepylon.com/widget/${appId}`;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Pylon widget failed to load"));
      setTimeout(
        () => reject(new Error("Pylon widget load timed out")),
        SCRIPT_TIMEOUT_MS,
      );
      document.head.appendChild(script);
    });

  const bootPylon = async () => {
    const identity = await fetchIdentity();
    await loadPylon(appIdOf(identity.jwt));
    applyIdentity(identity);
    scheduleRefresh(identity.expiresAt - Date.now() - REFRESH_BEFORE_EXPIRY_MS);
  };

  const openFromHash = () => {
    if (!ready || window.location.hash !== "#intercom") return;
    window.Pylon("show");
    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  };

  const boot = async () => {
    try {
      await bootPylon();
    } catch (error) {
      console.error(error);
      delete window.pylon;
      return;
    }
    ready = true;
    openFromHash();
  };

  window.addEventListener("mintlify:route-change", openFromHash);

  if (document.readyState === "complete") {
    boot();
  } else {
    window.addEventListener("load", boot);
  }
})();
