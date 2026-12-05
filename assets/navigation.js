const menu = document.querySelector(".menu-button");
const nav = document.querySelector("#site-nav");

menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});

const search = document.querySelector(".site-search");
const input = search.querySelector("input");
const results = search.querySelector("ul");
let index;

async function loadIndex() {
  const entries = await Promise.allSettled([...nav.querySelectorAll("a")].map(async (link) => {
    if (link.hasAttribute("aria-current")) {
      return { title: link.textContent, url: link.href, content: document.querySelector("main").textContent };
    }
    const response = await fetch(link.href);
    if (!response.ok) throw new Error(response.statusText);
    const page = new DOMParser().parseFromString(await response.text(), "text/html");
    return { title: link.textContent, url: link.href, content: page.querySelector("main").textContent };
  }));
  return entries.filter(entry => entry.status === "fulfilled").map(entry => entry.value);
}

document.querySelector(".search-button").addEventListener("click", () => {
  search.showModal();
  input.focus();
  index ??= loadIndex();
});

input.addEventListener("input", async () => {
  const query = input.value.trim().toLowerCase();
  const entries = await (index ??= loadIndex());
  if (query !== input.value.trim().toLowerCase()) return;
  results.replaceChildren();
  if (!query) return;
  for (const { title, url, content } of entries) {
    if (!query.split(/\s+/).every(word => (title + " " + content).toLowerCase().includes(word))) continue;
    const link = document.createElement("a");
    link.href = url;
    link.textContent = title;
    results.appendChild(document.createElement("li")).appendChild(link);
  }
  if (!results.childElementCount) results.appendChild(document.createElement("li")).textContent = "No matching pages.";
});
