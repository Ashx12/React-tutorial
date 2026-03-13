import { lessons } from "../lessons";

export default function LessonNav({ currentId, onSelect, completedIds }) {
  const categories = [...new Set(lessons.map((l) => l.category))];

  return (
    <nav className="lesson-nav">
      <div className="lesson-nav__header">
        <span className="lesson-nav__logo">⚛</span>
        <span className="lesson-nav__title">React Tutorial</span>
      </div>
      {categories.map((cat) => (
        <div key={cat} className="lesson-nav__group">
          <p className="lesson-nav__category">{cat}</p>
          {lessons
            .filter((l) => l.category === cat)
            .map((lesson) => (
              <button
                key={lesson.id}
                className={[
                  "lesson-nav__item",
                  lesson.id === currentId ? "lesson-nav__item--active" : "",
                  completedIds.includes(lesson.id)
                    ? "lesson-nav__item--done"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => onSelect(lesson.id)}
              >
                <span className="lesson-nav__status">
                  {completedIds.includes(lesson.id) ? "✓" : lesson.id}
                </span>
                {lesson.title}
              </button>
            ))}
        </div>
      ))}
    </nav>
  );
}
