const grid = document.querySelector("#drivers-grid");
const cards = [...grid.querySelectorAll(".driver-card")];
const search = document.querySelector("#driver-search");
const filter = document.querySelector("#driver-filter");
const sort = document.querySelector("#driver-sort");
const perPage = document.querySelector("#drivers-per-page");
const pages = document.querySelector("#driver-pagination");
const results = document.querySelector("#driver-results");
let page = 1;

const clean = value => value.toLowerCase().trim();

function render() {
  const query = clean(search.value);
  const size = Number(perPage.value);
  const filtered = cards.filter(card => {
    const name = clean(card.dataset.name);
    const vehicle = clean(card.dataset.vehicle);
    if (filter.value === "name") return name.includes(query);
    if (filter.value === "vehicle") return vehicle.includes(query);
    return name.includes(query) || vehicle.includes(query);
  });

  filtered.sort((a, b) => sort.value === "za"
    ? b.dataset.name.localeCompare(a.dataset.name)
    : a.dataset.name.localeCompare(b.dataset.name));

  const total = Math.max(1, Math.ceil(filtered.length / size));
  page = Math.min(page, total);
  const start = (page - 1) * size;

  cards.forEach(card => card.remove());
  filtered.slice(start, start + size).forEach(card => grid.append(card));

  results.textContent = filtered.length
    ? `Showing ${start + 1}-${Math.min(start + size, filtered.length)} of ${filtered.length} drivers`
    : "No drivers found";

  pages.innerHTML = "";
  if (!filtered.length || total === 1) return;

  const button = (text, number, disabled = false) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "driver-pagination__button";
    item.textContent = text;
    item.disabled = disabled;
    if (number === page) {
      item.classList.add("is-active");
      item.setAttribute("aria-current", "page");
    }
    item.onclick = () => {
      page = number;
      render();
    };
    pages.append(item);
  };

  button("Previous", page - 1, page === 1);
  for (let number = 1; number <= total; number++) button(number, number);
  button("Next", page + 1, page === total);
}

[search, filter, sort, perPage].forEach(control => {
  control.addEventListener(control === search ? "input" : "change", () => {
    page = 1;
    render();
  });
});

render();
