# OreMatcha 🍵

A matcha cafe landing page with a scroll-driven menu section. This is my
first website where I designed the UI/UX and built it myself.

![Screenshot](assets/screenshot.png)

## Features

- Hero section with a glowing SVG text marquee
- Animated text carousel at the top of the page
- Menu section with horizontally scrolling rows, driven by scroll (GSAP ScrollTrigger)
- Glass-style floating "Lihat Menu" button
- 3D tilt effect on menu cards (vanilla-tilt.js)
- Responsive layout (mobile fixes included)

## Built with

- HTML, CSS, JavaScript
- [Bootstrap 5.3](https://getbootstrap.com/)
- [GSAP + ScrollTrigger](https://gsap.com/)
- [vanilla-tilt.js](https://micku7zu.github.io/vanilla-tilt.js/)

## Inspiration & credits

I learned by following tutorials, then
changed the design, branding, content and layout into my own matcha cafe concept.

- **Glowing text marquee (hero):** based on
  [Creating a Glowing Text Marquee Animation](https://tympanus.net/codrops/2024/06/26/creating-a-glowing-text-marquee-animation/)
  by Codrops. The original effect was seen on the Darkroom website. I used
  the same technique (SVG clip-path mask and blurred gradient images) with my
  own "OREMATCHA" title.
- **YouTube tutorials I followed:**
  - [Infinite Carousel](https://youtu.be/KD1Yo8a_Qis) by Coding2GO: text animation at the top of the page
  - [ScrollTrigger (GSAP)](https://youtu.be/_LWinkSulwU) by snorklTV: ScrollTrigger for my menu section
  - [Glass Button with Lights Effects](https://youtu.be/VnXf_9zDfgI) by 30SecFrontDev: floating menu button
  - [Glassy Cards with Tilt Effects](https://youtu.be/7ah9vA89-98) by WebKitCoding: product cards in the menu section

## What I learned

- How to plan a page as UI (layout, color, typography) and UX (flow, scrolling, mobile use)
- Using GSAP ScrollTrigger for scroll-based animation
- Fixing layout problems on mobile

## Run locally

Just open `index.html` in your browser, or use the Live Server extension in VS Code.
An internet connection is needed because Bootstrap and GSAP load from a CDN

## Assets & licenses

- Code from tutorials remains under the original authors' licenses.
- vanilla-tilt.js is MIT licensed.
- The Images were collected from Pinterest for this learning project and
  belong to their original creators. They are not covered by this repo's
  license. If you are the owner of an image and want it removed, please open
  an issue.
