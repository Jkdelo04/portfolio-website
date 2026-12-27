# Julia DeLorenzo · Software Developer

[Explore my portfolio](https://jkdelo04.github.io/portfolio-website/) · [View my résumé](Julia-DeLorenzo.pdf)

I’m a computer science student at Colorado School of Mines, graduating in May 2027. I build software that helps people spot production delays, automate repetitive work, and make sense of complex systems.

## Explore the bookshelf

I designed the homepage as a bookshelf so you can pick a story that interests you and open it without losing your place. Each book has its own URL, so you can share a story directly.

Where did a satellite panel spend the most time waiting? Open **Aerospace** to explore that question in an interactive dashboard. You can compare four panels and trace a delay to a specific production step using fictional data.

Open **Nora’s Games** to see the Nerts board, Friends screen, and sample leaderboard, and read how I built an online card game for my partner and me. You can also visit the live game. [Nora’s Games](https://noras-games.com)

Open [Hand Dryer](https://jkdelo04.github.io/portfolio-website/#story/hand-dryer) to see the pitch animation I drew and watch my cardboard prototype respond to a hand. In the interactive Blender model, choose **Inside** to inspect the mechanism. Select **Simulate hands** and **Remove hands** to try the touchless sequence. Follow the nine views with **Next** or select a label on the model. Purple LEDs represent the cleaning cycle. The story links to the research behind its airborne bacteria chart.

## How I built it

The site runs on HTML, CSS, and vanilla JavaScript. Each illustrated cover is a WebP image. CSS adds the bindings, page edges and opening animation. I rendered the satellite body, a panel frame and individual solar cells in Blender as a single WebP image. The browser loads it when you open the story. As you scroll, the body fades away and the cells lift off the four frames. Readers who prefer reduced motion see the separated panels.

The dryer uses a local Three.js bundle that loads when you open the story. Its accelerated simulation illustrates the control logic. The power hardware and cable routing are conceptual, and the model does not establish drying or cleaning performance.

To run the site locally, open [index.html](index.html) in a browser. No installation or build step is required.
