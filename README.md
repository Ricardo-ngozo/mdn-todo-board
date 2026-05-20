# MDN To-Do Board

A functioning to-do app built with only HTML, CSS, and vanilla JavaScript.

## Required Features

- Add a task
- Mark a task complete
- Delete a task
- Filter by all, active, or completed
- Persist tasks on page reload with `localStorage`

## MDN References Used

- https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
- https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener

## 100-Word Reflection

The MDN Window: localStorage page was the most useful reference because it explained that localStorage stores key-value data for the document origin and keeps it across browser sessions. That matched the assignment's persistence requirement exactly. Its examples for setItem(), getItem(), removeItem(), and clear() made saving and loading tasks feel direct without any library. I also used MDN's JSON.parse() and JSON.stringify() pages so the task array could become a string before storage and return to usable JavaScript objects after reload. Those pages helped keep the app simple, reliable, accessible, and fully vanilla JavaScript from start to finish for this assignment submission.
