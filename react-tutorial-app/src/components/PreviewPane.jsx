import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import * as ReactDOM from "react-dom/client";
import * as Babel from "@babel/standalone";
import * as React from "react";

// Strip ES import statements – the sandbox provides them via scope
function stripImports(code) {
  return code.replace(/^import\s+.*?['"][^'"]+['"]\s*;?\s*$/gm, "");
}

export default function PreviewPane({ code }) {
  const containerRef = useRef(null);
  const rootRef = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!code) {
      setError(null);
      return;
    }
    if (!containerRef.current) return;

    // Tear down previous React tree
    if (rootRef.current) {
      try { rootRef.current.unmount(); } catch (_) {}
      rootRef.current = null;
    }

    try {
      const stripped = stripImports(code);
      const { code: transformed } = Babel.transform(stripped, {
        presets: ["react"],
        filename: "sandbox.jsx",
      });

      // Expose common hooks so user code can reference them without imports
      // eslint-disable-next-line no-new-func
      const factory = new Function(
        "React",
        "useState",
        "useEffect",
        "useRef",
        "useCallback",
        "useMemo",
        `${transformed}\nif(typeof App!=="undefined")return App;return null;`
      );

      const AppComponent = factory(
        React,
        React.useState,
        React.useEffect,
        React.useRef,
        React.useCallback,
        React.useMemo
      );

      if (!AppComponent) {
        setError("No App component found. Make sure you define a function called App.");
        return;
      }

      rootRef.current = ReactDOM.createRoot(containerRef.current);
      rootRef.current.render(React.createElement(AppComponent));
      setError(null);
    } catch (e) {
      setError(e.message);
    }

    return () => {
      if (rootRef.current) {
        try { rootRef.current.unmount(); } catch (_) {}
        rootRef.current = null;
      }
    };
  }, [code]);

  return (
    <div className="preview-pane-inner">
      {error && <pre className="preview-error">{error}</pre>}
      <div ref={containerRef} className="preview-output" />
    </div>
  );
}
