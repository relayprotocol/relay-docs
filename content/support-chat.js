(function () {
  const IDENTITY_URL = "https://relay.link/api/support/identity";
  const INTERCOM_APP_ID = "b09ps4q8";
  const REFRESH_BEFORE_EXPIRY_MS = 2 * 60 * 1000;
  const REFRESH_RETRY_MS = 30 * 1000;
  const IDENTITY_TIMEOUT_MS = 5000;
  const SCRIPT_TIMEOUT_MS = 10 * 1000;

  let provider = null;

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

  const bootIntercom = () => {
    window.intercomSettings = {
      api_base: "https://api-iam.intercom.io",
      app_id: INTERCOM_APP_ID,
    };
    const queue = function () {
      queue.c(arguments);
    };
    queue.q = [];
    queue.c = (args) => queue.q.push(args);
    window.Intercom = queue;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://widget.intercom.io/widget/${INTERCOM_APP_ID}`;
    document.head.appendChild(script);
  };

  const openFromHash = () => {
    if (!provider || window.location.hash !== "#intercom") return;
    if (provider === "pylon") {
      window.Pylon("show");
    } else {
      window.Intercom("show");
    }
    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  };

  const boot = async () => {
    try {
      await bootPylon();
      provider = "pylon";
    } catch (error) {
      console.error(error);
      delete window.pylon;
      bootIntercom();
      provider = "intercom";
    }
    openFromHash();
  };

  window.addEventListener("mintlify:route-change", openFromHash);

  if (document.readyState === "complete") {
    boot();
  } else {
    window.addEventListener("load", boot);
  }
})();
