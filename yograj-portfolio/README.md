# Yograj Lodhi: Portfolio Website

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript. No build step and no dependencies, apart from Google Fonts loaded from the web.

All content comes from `Yograj_Resume.docx`. Nothing was added that is not in the resume.

## What is inside

```
portfolio/
├── index.html            # page structure and content
├── css/style.css         # design, light/dark themes, responsive rules
├── js/main.js            # animations, menu, typing test, contact form
├── js/config.js          # EDIT ME: GitHub, LinkedIn and project cards
├── assets/
│   ├── Yograj_Resume.docx   # file behind the Download Resume button
│   └── favicon.svg
└── README.md
```

Sections: Home, About, Technical Skills, Experience and Projects, Education, Contact. A Certifications section is not included because the resume lists none.

## 1. Add your GitHub and LinkedIn links

Your resume has no GitHub or LinkedIn address, so these buttons are hidden until you add them.

Open `js/config.js` and fill in:

```js
github: "https://github.com/your-username",
linkedin: "https://www.linkedin.com/in/your-profile",
```

Save the file. The GitHub and LinkedIn buttons then appear in the Home and Contact sections and open in a new tab.

## 2. Add projects

In `js/config.js`, add entries to `projects`:

```js
projects: [
  {
    title: "Project name",
    description: "One or two sentences about what it does.",
    tags: ["Excel", "Data Entry"],
    link: "https://github.com/your-username/your-repo",
    linkLabel: "View on GitHub"
  }
]
```

While the list is empty, the page shows your work experience card and a "More projects coming soon" card. The placeholder disappears once you add a project.

## 3. Update the resume file

Replace `assets/Yograj_Resume.docx` with a newer file of the **same name**. For a PDF, add `assets/Yograj_Resume.pdf` and change the two `href="assets/Yograj_Resume.docx"` links in `index.html` (Home and footer).

## 4. Preview on your computer

Open `index.html` in a browser. Or run a local server:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## 5. Deploy to GitHub Pages

1. Sign in to [github.com](https://github.com) and click **New repository**.
2. Name it `yourusername.github.io` for a main site at `https://yourusername.github.io`, or any name (for example `portfolio`) for `https://yourusername.github.io/portfolio`. Set it to **Public**, then click **Create repository**.
3. Upload the project files. In the new repository, click **uploading an existing file**, drag in everything **inside** the `portfolio` folder (`index.html`, `css`, `js`, `assets`, `README.md`), then click **Commit changes**. `index.html` must be at the top level of the repository.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Choose branch **main** and folder **/ (root)**, then click **Save**.
6. Wait 1 to 3 minutes and refresh the Pages screen. The live URL appears at the top.

### Using Git from the command line

```bash
cd portfolio
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Then follow steps 4 to 6 above.

### After deploying

Add the live URL to your LinkedIn profile and your resume. Edit any file on GitHub and commit; the site updates in about a minute.

## Notes

- **Contact form:** there is no server. Sending opens the visitor's email app with the message filled in, addressed to `yograjlodhi786@gmail.com`.
- **Privacy:** the site shows your email, phone number and city (Pune). Your date of birth, gender, marital status and street address from the resume are left out on purpose, because the page is public. Add them to `index.html` if you want them shown.
- **Theme:** the moon/sun button switches light and dark mode and remembers the choice.
- **Typing test:** a small interactive widget for visitors to try. It does not display your own speed.
- **Accessibility:** keyboard navigation, visible focus, skip link, and reduced-motion support are built in.
