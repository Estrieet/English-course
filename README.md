# 📚 My English Journey — IELTS-Based Learning Site (A1 → C1)

A complete static English-learning website for adult learners, built with the IELTS method and a teacher-approval homework workflow.

## 🌟 Features

- **5 levels** — A1 (Beginner) → A2 → B1 → B2 → C1 (Advanced)
- **15 full lessons** covering Listening, Reading, Writing, Speaking, Vocabulary, Grammar, Pronunciation, Comprehension, Error Correction, and Fluency
- **Interactive quizzes** with instant feedback
- **Error-correction exercises** ("find and fix the mistake")
- **Reading comprehension** with multiple-choice questions
- **Homework system** — every lesson ends with 4 tasks (speak, write, read, listen)
- **Teacher dashboard** — review submissions, approve, or send back for practice
- **Lesson unlocking** — next lesson opens only after teacher approval
- **Progress tracking** — visual progress bars per level and overall
- **Saved in Local Storage** — works fully offline, no account needed
- **Senior-friendly** — large text, clear buttons, high contrast, simple language
- **Mobile-friendly** — responsive on phone, tablet, desktop
- **No frameworks, no build step, no server** — pure HTML, CSS, JavaScript

## 🚀 How to Deploy on GitHub Pages

1. **Create a new repository** on GitHub (e.g. `my-english-journey`).
2. **Upload all files and folders** from this ZIP into the repository (keep the folder structure exactly as it is).
3. Go to **Settings → Pages**.
4. Under **Source**, choose `Deploy from a branch`.
5. Pick the `main` branch and `/ (root)` folder. Click **Save**.
6. Wait 1–2 minutes. Your site will be live at:
   `https://YOUR-USERNAME.github.io/my-english-journey/`

That's it! No build commands, no installation.

## 💻 Test Locally

Just open `index.html` in any web browser. Everything works offline.

For best results (so paths work cleanly), you can run a tiny local server:

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000
```

## 📂 Folder Structure

```
index.html                  ← Homepage
pages/
  lessons.html              ← Lesson list (filter by level)
  lesson-view.html          ← Single lesson view
  homework.html             ← Homework form / list of submissions
  reading.html              ← All reading exercises
  writing.html              ← All writing exercises
  listening.html            ← All listening scripts
  speaking.html             ← All speaking prompts
  practice.html             ← Practice landing
  progress.html             ← Progress dashboard
  teacher.html              ← Teacher approval dashboard
  help.html                 ← How to use the site
css/
  styles.css                ← All styling
js/
  app.js                    ← Lesson rendering, helpers
  navigation.js             ← Mobile menu
  progress.js               ← Local Storage progress
  homework.js               ← Homework submission UI
  teacher.js                ← Teacher dashboard
  quiz.js                   ← Quiz / exercise rendering
  shared-header.js          ← Header injected into sub-pages
content/
  lessons.js                ← All lesson content (A1–C1)
  A1/ A2/ B1/ B2/ C1/       ← Reserved for future per-level resources
assets/
  images/                   ← Reserved for images
  icons/                    ← Reserved for icons
data/
  progress.json             ← Sample progress structure (reference)
README.md                   ← This file
```

## 👩‍🏫 How to Use (Quick Guide)

### For the Learner

1. Open the site.
2. Click **Start Learning** → choose **Level A1**.
3. Read the lesson, do the practice activities, take the quiz.
4. Click **Go to Homework** at the end of the lesson.
5. Complete all 4 homework tasks (speaking, writing, reading, listening).
6. Click **"Homework Complete"**.
7. Wait for the teacher to approve.
8. Once approved, the next lesson unlocks!

### For the Teacher

1. Click **Teacher** in the menu.
2. See all pending homework submissions.
3. **Listen to the learner** speak the speaking task in person.
4. Read the writing task.
5. Click **✓ Approve** (next lesson unlocks) or **⚠ Needs Practice** (with a comment).
6. Add a kind comment to encourage the learner.

## 🎓 Teaching Method (IELTS-Aligned)

Every lesson follows IELTS progression principles:

- **Listening** — short scripts to read aloud and listen to
- **Reading** — paragraphs with comprehension questions
- **Writing** — guided prompts with examples
- **Speaking** — out-loud practice prompts
- **Vocabulary** — key words with simple meanings
- **Grammar** — one focused tip per lesson
- **Pronunciation** — practiced through the listening read-aloud
- **Comprehension** — multiple-choice questions on each paragraph
- **Error correction** — find-and-fix sentence exercises
- **Fluency development** — encouraged via daily homework + teacher feedback

Difficulty grows step-by-step from A1 (greetings, numbers, family) up to C1 (abstract topics, persuasive writing, fluency).

## 🛠️ Customizing

Want to add more lessons? Open `content/lessons.js` and add new objects to the `LESSONS.A1` (or any level) array. Follow the existing format. Save the file and refresh.

## 💖 A Note for Mom

Take your time. Practice a little every day. Mistakes are not failures — they are how you learn. You can do this!
