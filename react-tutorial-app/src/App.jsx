import { useState, useCallback } from "react";
import CodeEditor from "./components/CodeEditor";
import PreviewPane from "./components/PreviewPane";
import Feedback from "./components/Feedback";
import LessonNav from "./components/LessonNav";
import { lessons } from "./lessons";
import "./App.css";

export default function App() {
  const [currentId, setCurrentId] = useState(1);
  const [codes, setCodes] = useState(() =>
    Object.fromEntries(lessons.map((l) => [l.id, l.starterCode]))
  );
  const [runCode, setRunCode] = useState("");
  const [tips, setTips] = useState([]);
  const [passed, setPassed] = useState(false);
  const [completedIds, setCompletedIds] = useState([]);

  const lesson = lessons.find((l) => l.id === currentId);
  const code = codes[currentId];

  const handleSelect = useCallback((id) => {
    setCurrentId(id);
    setTips([]);
    setPassed(false);
    setRunCode("");
  }, []);

  const handleChange = (val) => {
    setCodes((prev) => ({ ...prev, [currentId]: val }));
    setPassed(false);
    setTips([]);
  };

  const handleRun = () => {
    const result = lesson.validate(code);
    setTips(result);
    const ok = result.length === 0;
    setPassed(ok);
    setRunCode(code);
    if (ok && !completedIds.includes(currentId)) {
      setCompletedIds((prev) => [...prev, currentId]);
    }
  };

  const handleReset = () => {
    setCodes((prev) => ({ ...prev, [currentId]: lesson.starterCode }));
    setRunCode("");
    setTips([]);
    setPassed(false);
  };

  const handleShowSolution = () => {
    setCodes((prev) => ({ ...prev, [currentId]: lesson.solution }));
    setTips([]);
    setPassed(false);
    setRunCode("");
  };

  const handleNext = () => {
    const idx = lessons.findIndex((l) => l.id === currentId);
    if (idx < lessons.length - 1) handleSelect(lessons[idx + 1].id);
  };

  const handlePrev = () => {
    const idx = lessons.findIndex((l) => l.id === currentId);
    if (idx > 0) handleSelect(lessons[idx - 1].id);
  };

  const idx = lessons.findIndex((l) => l.id === currentId);

  return (
    <div className="layout">
      <LessonNav
        currentId={currentId}
        onSelect={handleSelect}
        completedIds={completedIds}
      />

      <main className="main">
        <header className="lesson-header">
          <div className="lesson-header__meta">
            <span className="badge">{lesson.category}</span>
            <span className="lesson-header__num">
              Lesson {idx + 1} / {lessons.length}
            </span>
          </div>
          <h1 className="lesson-header__title">{lesson.title}</h1>
          <p className="lesson-header__desc">{lesson.description}</p>
          <div className="instructions">
            <strong>Task:</strong> {lesson.instructions}
          </div>
        </header>

        <div className="workspace">
          <section className="editor-section">
            <div className="section-label">
              <span>Editor</span>
              <div className="editor-actions">
                <button
                  className="btn btn--ghost btn--sm"
                  onClick={handleReset}
                  title="Reset to starter code"
                >
                  Reset
                </button>
                <button
                  className="btn btn--ghost btn--sm"
                  onClick={handleShowSolution}
                  title="Show solution"
                >
                  Solution
                </button>
              </div>
            </div>
            <CodeEditor value={code} onChange={handleChange} />

            <div className="run-bar">
              <button className="btn btn--primary" onClick={handleRun}>
                ▶ Run &amp; Check
              </button>
              <Feedback tips={tips} passed={passed} />
            </div>
          </section>

          <section className="preview-section">
            <div className="section-label">Preview</div>
            <PreviewPane code={runCode} />
            {!runCode && (
              <div className="preview-empty">
                Press <strong>Run &amp; Check</strong> to see output here.
              </div>
            )}
          </section>
        </div>

        <div className="lesson-footer">
          <button
            className="btn btn--secondary"
            onClick={handlePrev}
            disabled={idx === 0}
          >
            ← Previous
          </button>
          <div className="progress-dots">
            {lessons.map((l) => (
              <button
                key={l.id}
                className={[
                  "dot",
                  l.id === currentId ? "dot--active" : "",
                  completedIds.includes(l.id) ? "dot--done" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => handleSelect(l.id)}
                title={l.title}
              />
            ))}
          </div>
          <button
            className="btn btn--secondary"
            onClick={handleNext}
            disabled={idx === lessons.length - 1}
          >
            Next →
          </button>
        </div>
      </main>
    </div>
  );
}
