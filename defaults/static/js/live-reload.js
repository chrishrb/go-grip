// Live reload: go-grip sends a "reload" message over a WebSocket when
// something this page shows has changed (the Markdown file, an image it
// references, or for a folder page, the folder's entries). A WebSocket, not
// EventSource: browsers allow about six concurrent HTTP/1.1 connections per
// host, so one long-lived request per open page stalled the seventh tab.
(function () {
  if (!window.WebSocket) return;

  var pagePath = location.pathname;
  try {
    pagePath = decodeURIComponent(pagePath);
  } catch (e) {}
  var url =
    (location.protocol === "https:" ? "wss://" : "ws://") +
    location.host +
    "/__grip/events?path=" +
    encodeURIComponent(pagePath);

  // Delay before reconnecting after the server went away, doubling up to the
  // maximum.
  var minRetry = 500;
  var maxRetry = 5000;

  var socket = null;
  var retry = minRetry;
  var retryTimer = null;
  // Whether this page has had a connection. EventSource reconnected on its
  // own; a WebSocket does not, and a page the server never accepted (for
  // example, rejected with 400) must not retry forever.
  var hadConnection = false;

  function reload() {
    disconnect();
    location.reload();
  }

  function connect() {
    retryTimer = null;
    var ws = new WebSocket(url);
    ws.addEventListener("open", function () {
      if (hadConnection) {
        // The connection came back after the server went away: it probably
        // restarted, so the page may be stale.
        reload();
        return;
      }
      hadConnection = true;
      retry = minRetry;
    });
    ws.addEventListener("message", function (event) {
      if (event.data === "reload") reload();
    });
    ws.addEventListener("close", function () {
      if (socket !== ws) return; // closed on purpose
      socket = null;
      if (!hadConnection) return;
      retryTimer = setTimeout(connect, retry);
      retry = Math.min(retry * 2, maxRetry);
    });
    socket = ws;
  }

  function disconnect() {
    if (retryTimer !== null) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    if (socket) {
      var ws = socket;
      socket = null;
      ws.close();
    }
  }

  // Leaving the page. Chrome's back/forward cache freezes the page instead of
  // unloading it, and an open WebSocket makes the page ineligible for that
  // cache, so release the connection. An unload handler would also block it.
  window.addEventListener("pagehide", disconnect);

  // Back from the cache. Files may have changed while the page was frozen
  // and the server cannot tell which ones, so load the page fresh. On
  // localhost that costs one render, and the new page opens its own socket.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      location.reload();
    }
  });

  connect();
})();
