const stories = [
  ["Systems", "I got my start supporting Colorado car dealerships. A single ticket could take me from a laptop to a network switch to a user’s access settings. That experience sparked my interest in systems and cybersecurity."],
  ["Aerospace", "At ExoTerra, our four-person team connected manufacturing orders with satellite production records. I built a way to drill into individual pauses and wrote 32 tests for a Python prototype that collected updates from Epsilon3."],
  ["Education", "I’m finishing my B.S. in Computer Science at Colorado School of Mines in Golden, Colorado, in May 2027. Before Mines, I earned 18 dual-enrollment credits and an academic honors award at Front Range Community College."],
  ["Development", "I use Python for automation and TypeScript and Node.js for IT tools. I also work with React, Flask, FastAPI, PostgreSQL and MongoDB, and write C++ and Java."],
  ["Off the clock", "At Mines, I serve as the social media officer for the women’s club basketball team. I’m also a member of Sigma Kappa."]
].map(([title, description]) => ({ title, description }));

const modal = document.querySelector("dialog");
modal.querySelector("button").onclick = () => modal.close();
modal.onclick = event => {
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) modal.close();
};

function renderCards(selector, items) {
  const shelf = document.querySelector(selector);
  items.forEach(({ title, description, image, url }, i) => {
    const card = document.createElement("button");
    card.className = "cover";
    card.style.setProperty("--pos", (i % 5) * 25 + "%");
    if (image) card.style.backgroundImage = 'url("' + image + '")';
    if (image) { card.style.backgroundSize = "cover"; card.style.backgroundPosition = "center"; }
    card.innerHTML = '<small></small><b></b><i aria-hidden="true">+</i>';
    card.querySelector("small").textContent = String(i+1).padStart(2, "0");
    card.querySelector("b").textContent = title;
    card.onclick = () => {
      modal.querySelector("h2").textContent = title;
      modal.querySelector("p").textContent = description;
      const link = modal.querySelector("a");
      link.hidden = !url;
      if (url) link.href = url;
      modal.showModal();
    };
    shelf.append(card);
  });
}
renderCards("#about .shelf", stories);
document.querySelector("#empty").hidden = projects.length > 0;
renderCards("#projects .shelf", projects);

const menu = document.querySelector(".menu");
function expand(open) {
  menu.setAttribute("aria-expanded", open);
  document.querySelector("nav").classList.toggle("open", open);
}
menu.onclick = () => expand(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", e => { if (!menu.contains(e.target)) expand(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") expand(false); });

