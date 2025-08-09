# **App Name**: Lak Edu Exam

## Core Features:

- User Authentication: Firebase Authentication integration for secure student and teacher login.
- Exam Simulation: JFT-Basic exam simulation with sections: Script/Vocabulary, Conversation/Expression, Listening (audio replay limit 2, no review), and Reading. Total ~60 questions.
- Section Navigation: Section navigation with review allowed within first 3 sections; no review in Listening. Show 60 minute total timer and score.
- Adaptive Question Count: Tool that dynamically adapts to simulate the appropriate number of questions (~60 total, ~15 for Script & Vocab) using data analysis.
- Automated Scoring: Automated exam scoring with a scaled score (10-250), section scores for reference, and total score required ≥ 200 to pass.
- Question Management: Teacher interface to create/manage question sets (text, image, audio), publish exams, and view student results.
- Results Export: Export exam results as CSV for teachers.

## Style Guidelines:

- Primary color: Blue (#3498db), inspired by clarity and trust, for a focused exam environment.
- Background color: Light gray (#f0f0f0), for a neutral and distraction-free interface.
- Accent color: Green (#2ecc71) to indicate correct answers and progress.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for clear readability in both questions and results.
- Code font: 'Source Code Pro' for displaying code snippets. For the test, will not need code snippet, this will be useful for development to show what options/keys will be implemented
- Simple, professional icons for navigation and exam controls.
- Clean and organized layout with clear sections for questions, timer, and navigation buttons.