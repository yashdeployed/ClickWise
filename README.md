# ClickWise: Cybersecurity Company Website

Well my website **ClickWise** is a responsive, single-page website; It's basically my fictional cybersecurity firm offering penetration testing, cloud security reviews and incident response. Built with plain **HTML, CSS and vanilla JavaScript**, with no frameworks, libraries or build tools.

> **Student:** Yashwant Raj Yadav  | **Course:** Web Development
> **Live demo:** https://yash_deployed.github.io/ClickWise/ 

![ClickWise screenshot](assets/screenshot.png)
<!-- Take a screenshot of your site, save it as assets/screenshot.png, or delete the line above. -->

---

## Description

ClickWise presents a security company's services and work on one scrolling page. The navigation bar jumps to each section (Home, About, Services, Work, Blog, Contact) and highlights the section you are currently viewing. The design uses a calm navy and teal theme with light and dark modes.



## Features

### What visitors can do

- **Explore the company on one page.** The navigation bar scrolls smoothly to Home, About, Services, Work, Blog and Contact, and highlights the section you are currently reading.
- **See security in action.** The home page shows a live threat log that keeps updating with blocked attacks, so visitors immediately understand what ClickWise does (sample data).
- **Learn how an engagement works.** A four-step process (Scope, Test, Report, Retest) explains how a project runs from first call to final fix.
- **Browse services and get answers.** The Services section lists what ClickWise offers, and an expandable FAQ answers common questions about timing, safety and retesting.
- **Review past projects.** Clicking a case study in the Work section opens a pop-up with the problem and the outcome.
- **Read security articles.** The Blog lets visitors search by keyword or filter by topic, then open any article in a reader with a progress bar showing how far they have read.
- **Get in touch.** The contact form checks the name, email and message as the visitor types, shows clear error messages, and confirms with a pop-up notice when the message is sent.
- **Join the newsletter.** The footer signup checks the email address before accepting it.

### Comfort and usability

- **Light and dark modes.** Visitors can switch themes, and the site remembers their choice on the next visit. It also follows the device's own setting by default.
- **Works on any screen.** The layout adapts to phones, tablets and desktops, with a slide-in menu on small screens.
- **Easy navigation.** The header stays at the top and shrinks as you scroll, and a back-to-top button appears on long scrolls.
- **Smooth, gentle animations.** Content fades in as it scrolls into view, and animations are turned off for visitors who prefer reduced motion.

### Accessibility

- Fully usable with a keyboard, including the menu, pop-ups and accordion.
- Skip-to-content link, clear focus outlines and descriptive text for images and icon buttons.
- Semantic page structure and high-contrast colors for screen readers and low-vision users.



## Technologies Used

| Technology       | Purpose                                             |
|------------------|-----------------------------------------------------|
| HTML5            | Semantic structure                                  |
| CSS3             | Custom properties, Grid, Flexbox, responsive design |
| JavaScript (ES6) | All interactivity, no libraries                     |
| Google Fonts     | Archivo (headings), IBM Plex Sans (body)            |
| SVG              | Custom illustrations in `assets/`                   |


## How to Run

No installation needed.

**Option 1: open directly**
1. Download or clone this repository.
2. Double-click `index.html` to open it in your browser.

**Option 2: VS Code Live Server (recommended)**
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

**Option 3: Python**
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

An internet connection is needed only to load the Google Fonts. The site still works without it, using system fonts.

## Known Limitations

- The contact form and newsletter validate input but do not send data, as there is no backend.
- The threat log and case studies use sample data and fictional clients.
- Blog posts are stored in `main.js` rather than a database.

## Author

**Yashwant Raj Yadav**, UNIVERSITY OF BEDFORDSHIRE , 2026
GitHub: (https://github.com/yash_deployed)

## License

Created for educational purposes as a university assignment.