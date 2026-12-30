'use client';

import { useState } from 'react';
import type { Lesson } from '@/data/course';

/** The course list. A ready lesson opens in place: the video, then its short quiz. */
export default function Lessons({ course }: { course: { chapter: string; lessons: Lesson[] }[] }) {
  const [open, setOpen] = useState('');
  return course.map(({ chapter, lessons }) => (
    <div className="co" key={chapter}>
      <h3>{chapter}</h3>
      <ol>
        {lessons.map((l) => {
          const on = open === l.title;
          return (
            <li key={l.title} className={l.video ? (on ? 'ls on' : 'ls') : 'soon'}>
              {l.video ? (
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? '' : l.title)}>
                  {l.title}
                  <span>{l.length}</span>
                </button>
              ) : (
                <>
                  {l.title}
                  <span>Coming soon</span>
                </>
              )}
              {on && (
                <div>
                  <video src={l.video} controls playsInline preload="metadata" aria-label={l.title} />
                  {l.quiz.length > 0 && <Quiz lesson={l} />}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  ));
}

function Quiz({ lesson }: { lesson: Lesson }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const right = lesson.quiz.filter((q, i) => picked[i] === q.correct).length;
  return (
    <div className="qz">
      <h4>Quick quiz</h4>
      {lesson.quiz.map((q, i) => (
        <fieldset key={q.question}>
          <legend>
            {i + 1}. {q.question}
          </legend>
          {q.options.map((o, j) => {
            const chosen = picked[i];
            const mark = chosen === undefined ? '' : j === q.correct ? 'yes' : j === chosen ? 'no' : '';
            return (
              <button key={o} type="button" className={mark} disabled={chosen !== undefined} onClick={() => setPicked({ ...picked, [i]: j })}>
                {o}
                {mark && <b>{mark === 'yes' ? 'Right' : 'Not this one'}</b>}
              </button>
            );
          })}
        </fieldset>
      ))}
      {Object.keys(picked).length === lesson.quiz.length && (
        <p role="status">
          You got {right} of {lesson.quiz.length}.
        </p>
      )}
    </div>
  );
}
