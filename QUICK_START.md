---
layout: default
title: Quick Start Guide
---

## Quick Start Guide - BIOL 406 Website

### 🌐 Access Your Website

**Website URL:** https://j-aragones-botany.github.io/UBC-BIOL-406-Labs.github.io/

The site is live and accessible immediately! GitHub Pages will automatically build and deploy any changes you make.

---

### 📚 What's Included

Your website comes with 4 main sections:

1. **Home Page** - Welcome, course overview, and quick links
2. **Lab Exercises** - 8 detailed lab protocols with learning objectives
3. **Resources** - Tools, guides, data analysis references, and links
4. **Schedule** - Semester timeline, deadlines, and lab times

---

### ✏️ How to Edit Content

All content is stored in **Markdown** files (`.md`). Here's how to make changes:

#### Option 1: Edit on GitHub (Easiest)

1. Go to your repository: `https://github.com/J-aragones-botany/UBC-BIOL-406-Labs.github.io`
2. Click on the file you want to edit (e.g., `labs.md`)
3. Click the pencil icon (Edit) at the top right
4. Make your changes
5. Click "Commit changes" at the bottom
6. The website updates automatically in ~1-2 minutes

#### Option 2: Edit Locally (For larger changes)

```bash
# Clone your repository (if not already done)
git clone https://github.com/J-aragones-botany/UBC-BIOL-406-Labs.github.io.git
cd UBC-BIOL-406-Labs.github.io

# Edit files in your favorite text editor
# Then commit and push
git add .
git commit -m "Updated lab content"
git push origin main
```

---

### 🔧 Common Customizations

#### Change Page Title or Description
Edit `_config.yml` and update:
```yaml
title: "Your New Title"
description: "Your new description"
```

#### Add or Remove Navigation Links
Edit `_layouts/default.html` around line 69. Add new `<li><a>` entries.

#### Change Colors
The color scheme is in `_layouts/default.html` in the `<style>` section:
- `#2d5016` = Dark green (main headings)
- `#3d6b1f` = Medium green (accents)
- `#24401a` = Dark green (nav background)

Change these hex codes to new colors.

#### Add a New Page
1. Create a new `.md` file (e.g., `faq.md`)
2. Start with:
```markdown
---
layout: default
title: FAQ
---

## Frequently Asked Questions

Your content here...
```
3. Add link to navigation in `_layouts/default.html`

---

### 📝 Markdown Formatting Quick Reference

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*
~~Strikethrough~~

[Link text](https://example.com)

- Bullet point
- Another point
  - Indented point

| Column 1 | Column 2 |
|----------|----------|
| Data 1   | Data 2   |

> Block quote

```code block```
```

---

### 🎨 Adding Images

1. Create a folder called `images/` in your repository
2. Upload images there
3. Reference in markdown:
```markdown
![alt text](/UBC-BIOL-406-Labs.github.io/images/my-image.jpg)
```

---

### 📥 Adding Downloadable Files

1. Create a folder called `files/` or `resources/`
2. Upload your PDFs, data files, etc.
3. Link to them in markdown:
```markdown
[Download Lab Protocol PDF](/UBC-BIOL-406-Labs.github.io/files/lab1-protocol.pdf)
```

---

### 🔍 Useful Markdown Features for Education

**Info box:**
```markdown
> **Note:** This is important information
```

**Lab procedure with numbering:**
```markdown
1. First step
2. Second step
3. Third step
```

**Multiple columns (cards):**
The HTML layout automatically formats lab cards. Just structure your content clearly with headings.

---

### 🛠️ Testing Locally (Optional)

To preview changes before pushing:

```bash
# Install Jekyll (if not already installed)
gem install jekyll bundler

# Navigate to your repository
cd UBC-BIOL-406-Labs.github.io

# Start local server
bundle exec jekyll serve

# Visit http://localhost:4000 in your browser
# Changes update automatically as you save files
```

---

### ⚠️ Important Notes

✓ Always use the correct baseurl in links: `/UBC-BIOL-406-Labs.github.io/`
✓ GitHub Pages rebuilds automatically, usually within 1-2 minutes
✓ The `_site/` folder is auto-generated - don't edit it
✓ All markdown files must have front matter at the top:
  ```
  ---
  layout: default
  title: Page Title
  ---
  ```

---

### 📞 Need Help?

**GitHub Help:** https://docs.github.com/en/pages
**Jekyll Documentation:** https://jekyllrb.com/docs/
**Markdown Guide:** https://www.markdownguide.org/

---

### 📋 File Structure Reference

```
UBC-BIOL-406-Labs.github.io/
├── README.md                (Project description)
├── _config.yml              (Site configuration - edit for title/description)
├── _layouts/
│   └── default.html         (Template - edit for styling)
├── index.md                 (Home page - main landing page)
├── labs.md                  (Lab exercises - main lab content)
├── resources.md             (Resources page)
├── schedule.md              (Schedule page)
├── images/                  (Create folder for images)
├── files/                   (Create folder for PDFs, etc.)
└── _site/                   (Auto-generated - don't edit)
```

---

**Happy teaching! 🌿**
