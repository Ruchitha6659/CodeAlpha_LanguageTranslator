# 🌐 CodeAlpha - Language Translation Tool

This is **Task 1** of my AI Engineer Internship at **CodeAlpha**.

A web-based Language Translation Tool that allows users to enter text, select source and target languages, and get real-time translations using a translation API.

---

## 📋 Task Requirements

- ✅ Create a user interface where user can enter text and select source & target languages
- ✅ Use a translation API to process the input
- ✅ Send the text to the API and get the translated response
- ✅ Display the translated text clearly on the screen
- ✅ Optional: Add a copy button for better usability

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure of the web page |
| CSS3 | Styling, layout, and gradient design |
| JavaScript (Vanilla) | Logic, API calls, DOM manipulation |
| MyMemory Translation API | Real-time text translation |

---

## 🔑 About the Translation API

Initially, the task suggested using Google Translate API or Microsoft Translator. I explored both options:

- **Google Cloud Translation API** — requires a credit card for account verification, which I didn't have access to.
- **Microsoft Azure Translator** — requires Azure for Students verification, which had signup issues on my end.

After discussing this with my mentor, I got approval to use a **free translation API** instead. I chose **MyMemory Translation API**, a real, production-grade REST API that:
- Requires no API key or credit card
- Supports 50+ languages
- Returns JSON responses with translated text

**Mentor approval screenshot is included in the repo / available on request.**

---

## 📂 Project Structure
CodeAlpha_LanguageTranslator/

│

├── index.html      → Page structure (input fields, dropdowns, buttons)

├── style.css       → Styling (gradient background, card layout, buttons)

├── script.js       → Logic (API call, translation, copy feature)

└── README.md       → Project documentation
---

## 🚀 How I Built This — Step by Step

### Step 1: Project Setup
Created a project folder with three separate files — `index.html`, `style.css`, and `script.js` — following standard web development structure, opened in VS Code.

### Step 2: Building the User Interface (HTML)
Built the structure with:
- A text area for entering the source text
- Two dropdown menus to select source and target languages (English, Hindi, Telugu, French, German, Spanish, Japanese, Korean, Arabic)
- An output box to display the translated text
- Translate and Copy buttons

### Step 3: Styling (CSS)
Designed a clean, modern interface with:
- A purple gradient background
- A white card-style container with rounded corners and shadow
- Color-coded buttons (gradient styling for Translate and Copy)
- Responsive layout that adjusts for smaller screens

### Step 4: Connecting the Translation API (JavaScript)
- Used the `fetch()` API to send a GET request to MyMemory's endpoint
- Passed the input text and language pair (e.g. `en|hi`) as URL parameters
- Parsed the JSON response and extracted `responseData.translatedText`
- Displayed the result in the output box
- Added loading state ("Translating...") and error handling for failed requests

### Step 5: Adding the Copy Feature
- Used the browser's built-in `navigator.clipboard.writeText()` API
- Added visual feedback ("Copied!") when the button is clicked

### Step 6: Testing
- Tested with multiple language pairs (English → Hindi, English → French, etc.)
- Verified the UI is responsive and the translation updates correctly
- Used Chrome/Edge DevTools to debug and confirm no console errors

### Step 7: Running Locally
- Used the **Live Server** extension in VS Code to serve the project locally (avoids file:// security restrictions)
- Right-clicked `index.html` → "Open with Live Server"

### Step 8: Deployment to GitHub
- Created a GitHub repository named `CodeAlpha_LanguageTranslator`
- Used **GitHub Desktop** to commit and push all project files
- Kept the repository public for submission and review

---

## 💻 How to Run This Project

1. Clone or download this repository
2. Open the folder in VS Code
3. Right-click `index.html` → **Open with Live Server** (or simply double-click `index.html` to open in a browser)
4. Enter text, select source and target languages
5. Click **Translate** to see the result
6. Click **Copy** to copy the translated text

---

## 📸 Features in Action

- Enter text in any supported language
- Select source and target language from dropdowns
- Get instant translation
- Copy translated text with one click

---

## 🙋‍♀️ Author

**Ruchitha Gedela**
B.Tech CSE Student | AI Engineer Intern at CodeAlpha
[GitHub](https://github.com/Ruchitha6659) · [LinkedIn](https://linkedin.com/in/ruchitha-gedela)

---

## 📌 Note

This project was built as part of the CodeAlpha internship program (Task 1: Language Translation Tool).