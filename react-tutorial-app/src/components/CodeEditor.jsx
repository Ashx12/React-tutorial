import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";

export default function CodeEditor({ value, onChange }) {
  return (
    <div className="editor-wrapper">
      <CodeMirror
        value={value}
        height="320px"
        theme={oneDark}
        extensions={[javascript({ jsx: true })]}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLine: true,
          indentOnInput: true,
          tabSize: 2,
        }}
        style={{ fontSize: "14px" }}
      />
    </div>
  );
}
