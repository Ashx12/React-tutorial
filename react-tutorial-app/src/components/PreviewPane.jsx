import { useEffect, useRef } from "react";

const PREVIEW_HTML = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: system-ui, sans-serif; padding: 16px; margin: 0; background: #fff; color: #111; }
    #error { color: #c0392b; background: #fdecea; padding: 10px 14px; border-radius: 6px; font-size: 13px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <div id="root"></div>
  <div id="error"></div>
  <script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script>
    window.onerror = function(msg, src, line, col, err) {
      document.getElementById('error').textContent = err ? err.message : msg;
      document.getElementById('root').innerHTML = '';
    };
    window.__runCode = function(code) {
      const errEl = document.getElementById('error');
      errEl.textContent = '';
      document.getElementById('root').innerHTML = '';
      try {
        const transformed = Babel.transform(code, { presets: ['react'] }).code;
        const wrapped = transformed + '\\nif(typeof App !== "undefined") { const rootEl = document.getElementById("root"); const root = ReactDOM.createRoot(rootEl); root.render(React.createElement(App)); }';
        const fn = new Function('React','ReactDOM', wrapped);
        fn(React, ReactDOM);
      } catch(e) {
        errEl.textContent = e.message;
      }
    };
  </script>
</body>
</html>`;

export default function PreviewPane({ code }) {
  const iframeRef = useRef(null);
  const readyRef = useRef(false);
  const pendingRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const onLoad = () => {
      readyRef.current = true;
      const c = pendingRef.current ?? code;
      iframe.contentWindow.__runCode(c);
      pendingRef.current = null;
    };

    iframe.addEventListener("load", onLoad);
    readyRef.current = false;
    iframe.srcdoc = PREVIEW_HTML;

    return () => iframe.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    if (readyRef.current && iframe.contentWindow?.__runCode) {
      iframe.contentWindow.__runCode(code);
    } else {
      pendingRef.current = code;
    }
  }, [code]);

  return (
    <div className="preview-pane">
      <iframe
        ref={iframeRef}
        title="preview"
        sandbox="allow-scripts"
        style={{ width: "100%", height: "100%", border: "none", background: "#fff" }}
      />
    </div>
  );
}
