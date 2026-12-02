(function(){
  var lightThemeVariables = {
    primaryColor: '#ECECFF',
    primaryTextColor: 'black',
    primaryBorderColor: 'hsl(259.6261682243, 59.7765363128%, 87.9019607843%)',
    lineColor: 'hsl(259.6261682243, 59.7765363128%, 87.9019607843%)'
  };

  var darkThemeVariables = {
    primaryColor: '#1f2020',
    primaryTextColor: 'lightgrey',
    primaryBorderColor: '#ccc',
    lineColor: '#ccc'
  };

  // SVG icons
  const ICON_ZOOM_IN = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-zoom-in" aria-hidden="true"><path d="M3.75 7.5a.75.75 0 0 1 .75-.75h2.25V4.5a.75.75 0 0 1 1.5 0v2.25h2.25a.75.75 0 0 1 0 1.5H8.25v2.25a.75.75 0 0 1-1.5 0V8.25H4.5a.75.75 0 0 1-.75-.75Z"></path><path d="M7.5 0a7.5 7.5 0 0 1 5.807 12.247l2.473 2.473a.749.749 0 1 1-1.06 1.06l-2.473-2.473A7.5 7.5 0 1 1 7.5 0Zm-6 7.5a6 6 0 1 0 12 0 6 6 0 0 0-12 0Z"></path></svg>';
  const ICON_ZOOM_OUT = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-zoom-out" aria-hidden="true"><path d="M4.5 6.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1 0-1.5Z"></path><path d="M0 7.5a7.5 7.5 0 1 1 13.307 4.747l2.473 2.473a.749.749 0 1 1-1.06 1.06l-2.473-2.473A7.5 7.5 0 0 1 0 7.5Zm7.5-6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z"></path></svg>';
  const ICON_RESET = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-sync" aria-hidden="true"><path d="M1.705 8.005a.75.75 0 0 1 .834.656 5.5 5.5 0 0 0 9.592 2.97l-1.204-1.204a.25.25 0 0 1 .177-.427h3.646a.25.25 0 0 1 .25.25v3.646a.25.25 0 0 1-.427.177l-1.38-1.38A7.002 7.002 0 0 1 1.05 8.84a.75.75 0 0 1 .656-.834ZM8 2.5a5.487 5.487 0 0 0-4.131 1.869l1.204 1.204A.25.25 0 0 1 4.896 6H1.25A.25.25 0 0 1 1 5.75V2.104a.25.25 0 0 1 .427-.177l1.38 1.38A7.002 7.002 0 0 1 14.95 7.16a.75.75 0 0 1-1.49.178A5.5 5.5 0 0 0 8 2.5Z"></path></svg>';
  const ICON_PAN_UP = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-chevron-up" aria-hidden="true"><path d="M3.22 10.53a.749.749 0 0 1 0-1.06l4.25-4.25a.749.749 0 0 1 1.06 0l4.25 4.25a.749.749 0 1 1-1.06 1.06L8 6.811 4.28 10.53a.749.749 0 0 1-1.06 0Z"></path></svg>';
  const ICON_PAN_DOWN = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-chevron-down" aria-hidden="true"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg>';
  const ICON_PAN_LEFT = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-chevron-left" aria-hidden="true"><path d="M9.78 12.78a.75.75 0 0 1-1.06 0L4.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L6.06 8l3.72 3.72a.75.75 0 0 1 0 1.06Z"></path></svg>'
  const ICON_PAN_RIGHT = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-chevron-right" aria-hidden="true"><path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z"></path></svg>'
  const ICON_EXPAND = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-arrow-both" aria-hidden="true"><path d="M3.72 3.72a.75.75 0 0 1 1.06 1.06L2.56 7h10.88l-2.22-2.22a.75.75 0 0 1 1.06-1.06l3.5 3.5a.75.75 0 0 1 0 1.06l-3.5 3.5a.75.75 0 1 1-1.06-1.06l2.22-2.22H2.56l2.22 2.22a.75.75 0 1 1-1.06 1.06l-3.5-3.5a.75.75 0 0 1 0-1.06Z"></path></svg>';
  const ICON_COPY = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-copy js-clipboard-copy-icon" aria-hidden="true"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>';
  const ICON_CHECK = '<svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-check js-clipboard-check-icon d-none" aria-hidden="true"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"></path></svg>';
  const ICON_CLOSE = '<svg version="1.1" width="24" height="24" viewBox="0 0 24 24" class="octicon octicon-x" aria-hidden="true"><path d="M5.72 5.72a.75.75 0 0 1 1.06 0L12 10.94l5.22-5.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L13.06 12l5.22 5.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L12 13.06l-5.22 5.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L10.94 12 5.72 6.78a.75.75 0 0 1 0-1.06Z"></path></svg>';

  function isDark() {
    var theme = document.body.getAttribute('data-theme');
    if (theme === 'dark') return true;
    if (theme === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function escapeHTML(str) {
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function getCode(node) {
    return node.dataset.code || node.textContent || '';
  }

  function createBtn(html, className, title, fn) {
    var b = document.createElement('button');
    b.className = `mermaid-toolbar-btn ${className}`;
    b.innerHTML = html;
    b.title = title;
    b.type = 'button';
    b.addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); fn(); });
    return b;
  }

  function attachZoomPan(viewport, svg) {
    svg.style.transformOrigin = '0 0';

    var scale = 1, panX = 0, panY = 0;
    var ZOOM_STEP = 0.2;
    var PAN_STEP = 50;
    var MIN_ZOOM = 0.1;
    var MAX_ZOOM = 10;

    function apply() {
      svg.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + scale + ')';
    }

    function zoomAt(newScale, cx, cy) {
      newScale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newScale));
      var ratio = newScale / scale;
      panX = cx - (cx - panX) * ratio;
      panY = cy - (cy - panY) * ratio;
      scale = newScale;
      apply();
    }

    function zoomCenter(delta) {
      zoomAt(scale + delta, viewport.clientWidth / 2, viewport.clientHeight / 2);
    }

    var buttons = [];
    buttons.push(createBtn(ICON_ZOOM_IN, 'zoom-in', 'Zoom in', function() { zoomCenter(ZOOM_STEP); }));
    buttons.push(createBtn(ICON_ZOOM_OUT, 'zoom-out', 'Zoom out', function() { zoomCenter(-ZOOM_STEP); }));
    buttons.push(createBtn(ICON_RESET, 'reset', 'Reset view', function() { scale = 1; panX = 0; panY = 0; apply(); }));
    buttons.push(createBtn(ICON_PAN_UP, 'up', 'Pan up', function() { panY += PAN_STEP; apply(); }));
    buttons.push(createBtn(ICON_PAN_DOWN, 'down', 'Pan down', function() { panY -= PAN_STEP; apply(); }));
    buttons.push(createBtn(ICON_PAN_LEFT, 'left', 'Pan left', function() { panX += PAN_STEP; apply(); }));
    buttons.push(createBtn(ICON_PAN_RIGHT, 'right', 'Pan right', function() { panX -= PAN_STEP; apply(); }));

    return buttons;
  }

  // Builds the zoomable viewport + bottom-right control panel around an SVG
  // and appends both to container.
  function buildViewer(container, svg) {
    var viewport = document.createElement('div');
    viewport.className = 'mermaid-viewport';

    if (svg.parentNode) svg.parentNode.removeChild(svg);
    viewport.appendChild(svg);

    var toolbar = document.createElement('div');
    toolbar.className = 'mermaid-viewer-control-panel';

    var zoomBtns = attachZoomPan(viewport, svg);
    for (var i = 0; i < zoomBtns.length; i++) toolbar.appendChild(zoomBtns[i]);

    container.appendChild(toolbar);
    container.appendChild(viewport);
  }

  function createCopyBtn(code) {
    var b = document.createElement('clipboard-copy');
    b.className = 'mermaid-toolbar-btn mermaid-copy ClipboardButton';
    b.setAttribute('aria-label', 'Copy mermaid code');
    b.setAttribute('data-copy-feedback', 'Copied!');
    b.setAttribute('data-tooltip-direction', 's');
    b.setAttribute('value', code);
    b.innerHTML = ICON_COPY + ICON_CHECK;
    return b;
  }

  function wrapWithControls(node) {
    var svg = node.querySelector('svg');
    if (!svg) return;

    buildViewer(node, svg);

    var actions = document.createElement('div');
    actions.className = 'mermaid-header-actions';
    var expand = createBtn(ICON_EXPAND, 'expand', 'Expand diagram', function() { openModal(node); });
    expand.setAttribute('aria-label', 'Open dialog');
    expand.setAttribute('aria-haspopup', 'dialog');
    actions.appendChild(expand);
    actions.appendChild(createCopyBtn(node.dataset.code || ''));
    node.appendChild(actions);
  }

  // ---- Expanded (modal) view ----
  var modal = null;
  var modalBody = null;
  var modalDiagram = null;
  var modalSource = null; // .mermaid node the modal currently shows

  function ensureModal() {
    if (modal) return modal;

    modal = document.createElement('dialog');
    modal.className = 'mermaid-modal';
    modal.setAttribute('aria-label', 'mermaid rendered container');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mermaid-modal-close';
    closeBtn.setAttribute('aria-label', 'Close dialog');
    closeBtn.innerHTML = ICON_CLOSE;
    closeBtn.addEventListener('click', function() { modal.close(); });

    modalBody = document.createElement('div');
    modalBody.className = 'mermaid-modal-body';
    modalDiagram = document.createElement('div');
    modalDiagram.className = 'mermaid-modal-diagram';
    modalBody.appendChild(modalDiagram);

    modal.appendChild(closeBtn);
    modal.appendChild(modalBody);

    // Click on the backdrop (outside the dialog box) closes the modal.
    modal.addEventListener('click', function(e) {
      if (e.target !== modal) return;
      var r = modal.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) modal.close();
    });
    modal.addEventListener('close', function() {
      modalDiagram.innerHTML = '';
      modalSource = null;
    });

    document.body.appendChild(modal);
    return modal;
  }

  async function renderModal() {
    if (!modalSource) return;
    var code = modalSource.dataset.code || '';
    try {
      var result = await mermaid.render('mermaid-modal-' + Date.now(), code);
      modalDiagram.innerHTML = result.svg;
      var svg = modalDiagram.querySelector('svg');
      if (!svg) return;
      buildViewer(modalDiagram, svg);
    } catch (err) {
      console.error('Mermaid render error:', err);
      modalDiagram.innerHTML = '<pre class="mermaid-error">Mermaid error:\n' + escapeHTML(err.message || String(err)) + '</pre>';
    }
  }

  async function openModal(node) {
    if (!window.mermaid) return;
    ensureModal();
    modalSource = node;
    if (!modal.open) modal.showModal();
    await renderModal();
  }

  function registerIconPacks() {
    var script = document.currentScript;
    var packs = script && script.dataset.iconPacks;
    if (!window.mermaid || !packs) return;

    mermaid.registerIconPacks(packs.split(',').map(function(name) {
      // unpkg and @1 as in the Mermaid docs; @1 picks up new icons without a go-grip release.
      var url = 'https://unpkg.com/@iconify-json/' + name + '@1/icons.json';
      var packPromise;
      return {
        name: name,
        // Mermaid caches a pack only once it has loaded, but draws flowchart nodes in parallel, so share one fetch.
        // A failure stays cached too: retrying would wait out a timeout per icon; reloading the page retries.
        loader: function() {
          if (!packPromise) {
            packPromise = fetch(url).then(function(res) { return res.json(); });
          }
          return packPromise;
        }
      };
    }));
  }

  async function renderAll() {
    if (!window.mermaid) return;

    var themeVars = isDark() ? darkThemeVariables : lightThemeVariables;
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: themeVars,
      securityLevel: 'loose',
      logLevel: 'error'
    });

    var nodes = document.querySelectorAll('.mermaid');
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var code = getCode(node).trim();
      // Preserve source code for re-renders
      if (!node.dataset.code) node.dataset.code = code;

      try {
        var id = 'mermaid-svg-' + i + '-' + Date.now();
        node.classList.remove('rendered');
        var result = await mermaid.render(id, code);
        node.innerHTML = result.svg;
        wrapWithControls(node);
        node.classList.remove('mermaid-error');
        node.classList.add('rendered');
      } catch(err) {
        console.error('Mermaid render error:', err);
        node.classList.add('mermaid-error');
        node.innerHTML = '<pre class="mermaid-error">Mermaid error:\n' + escapeHTML(err.message || String(err)) + '</pre>';
      }
    }

    // Keep an open expanded view in sync with the current theme.
    if (modal && modal.open) await renderModal();
  }

  document.addEventListener('DOMContentLoaded', function() {
    renderAll();

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', renderAll);
    }
    document.body.addEventListener('themechange', renderAll);
  });

  // Not in the DOMContentLoaded handler: document.currentScript is only set while this file runs.
  // After addEventListener so that a failure here cannot keep the diagrams from rendering.
  registerIconPacks();
})();
