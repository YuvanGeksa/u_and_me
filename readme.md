<div align="center">

<img
  src="https://img.shields.io/badge/♡-LETTERS_FROM_DECEMBER-bb8493?style=for-the-badge&labelColor=242124"
  alt="Letters From December"
/>

<br/>
<br/>

# Letters From December

**A little archive of us.**

*A digital collection of letters, memories, and things left unsaid.*

<br/>

![Project](https://img.shields.io/badge/project-personal_archive-242124?style=flat-square)
![Status](https://img.shields.io/badge/status-in_development-bb8493?style=flat-square)
![Theme](https://img.shields.io/badge/theme-confession-c49aa5?style=flat-square)

<br/>

</div>

---

## About

Letters From December is a personal digital archive built around the idea of confession.

A quiet space for preserving words, photographs, music, and memories that deserve to be remembered.

> Some words are never meant to disappear.
> Some memories deserve a place to stay.

## Installation

Clone the repository and install its dependencies.

```bash
npm install

Development

npm run dev

Start the local server in a separate terminal:

npx serve .

Production

npm run build

This generates the production CSS file.

Customization

Most of the website's content can be edited directly through "script.js".

File| Description
"script.js"| Letters, messages, and main content
"src/input.css"| Source styles and visual design
"style.css"| Generated production stylesheet
"ASSETS_GUIDE.md"| Image and music references

Important: Make design changes inside "src/input.css". The "style.css" file is generated during the build process.

For multi-line messages, some content uses JavaScript template literals (backticks).

Deployment

Vercel

1. Create a private repository on GitHub.
2. Upload the project ZIP.
3. Open GitHub Codespaces.
4. Extract and push the project:

unzip -o letters-from-december.zip
rm letters-from-december.zip

git add -A
git commit -m "init"
git push

5. Import the repository into "Vercel" (https://vercel.com/).

Use the following configuration:

Setting| Value
Framework Preset| Other
Build Command| "npm run build"
Output Directory| "."

Alternative: GitHub Pages

GitHub Pages can also host the project. However, free GitHub Pages hosting generally requires a public repository.

Privacy

The deployed website is accessible to anyone who has its URL.

A private GitHub repository does not automatically make the deployed website private. Letters, photographs, and other website assets may still be publicly accessible.

Consider this before publishing personal content.

---

<div align="center"><br/>LETTERS FROM DECEMBER

A little archive of us.

<br/>"Made with love · December 2026"

<br/></div>
```
