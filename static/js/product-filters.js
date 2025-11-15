// ==========================
// ДАННЫЕ О ВАРИАНТАХ ТОВАРА
// ==========================
const products = [
  { size: "0.75 л", color: "Белый (BW)", usage: "до 10", price: "1200 ₽", stock: true },
  { size: "2.5 л", color: "Белый (BW)", usage: "до 25", price: "3200 ₽", stock: true },
  { size: "5 л",   color: "Белый (BW)", usage: "до 50", price: "6750 ₽", stock: true },
  { size: "9 л",   color: "Белый (BW)", usage: "до 90", price: "8900 ₽", stock: false },

  { size: "2.5 л", color: "RAL 9003", usage: "до 25", price: "3400 ₽", stock: true },
  { size: "5 л",   color: "RAL 9003", usage: "до 50", price: "6900 ₽", stock: true },

  { size: "2.5 л", color: "RAL 9005", usage: "до 25", price: "3600 ₽", stock: true },
  { size: "5 л",   color: "RAL 9005", usage: "до 50", price: "7100 ₽", stock: true },

  { size: "2.5 л", color: "RAL 7016", usage: "до 25", price: "3550 ₽", stock: true },
  { size: "5 л",   color: "RAL 7016", usage: "до 50", price: "7000 ₽", stock: false },

  { size: "2.5 л", color: "RAL 7042", usage: "до 25", price: "3500 ₽", stock: true },
  { size: "5 л",   color: "RAL 7042", usage: "до 50", price: "6950 ₽", stock: true }
];

// ==========================
// ФИЛЬТРЫ И ТАБЛИЦА
// ==========================
const filtersForm = document.getElementById("filtersForm");
const resetBtn = document.getElementById("resetFilters");
const resultsCount = document.getElementById("resultsCount");
const tableBody = document.querySelector("#variantsTable tbody");

function renderTable(data) {
  tableBody.innerHTML = "";
  const isMobile = window.innerWidth <= 768;

  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="${isMobile ? 1 : 5}" style="text-align:center; padding:16px;">Нет подходящих вариантов</td></tr>`;
    resultsCount.textContent = "0";
    return;
  }

  data.forEach(item => {
    const row = document.createElement("tr");

    if (isMobile) {
      // Мобильная карточка
      row.innerHTML = `
        <td>
          <strong>Фасовка</strong> — ${item.size}<br>
          <strong>Цвет</strong> — ${item.color}<br>
          <strong>Расход</strong> — ${item.usage}<br>
          <strong>Цена</strong> — ${item.price}<br>
          <strong>Наличие</strong> — ${item.stock ? "В наличии" : "Нет в наличии"}
        </td>
      `;
    } else {
      // Обычная таблица
      row.innerHTML = `
        <td>${item.size}</td>
        <td>${item.color}</td>
        <td>${item.usage}</td>
        <td>${item.price}</td>
        <td>${item.stock ? "В наличии" : "Нет в наличии"}</td>
      `;
    }

    tableBody.appendChild(row);
  });

  resultsCount.textContent = data.length;
}

window.addEventListener("resize", () => {
  applyFilters(); // перерисовать таблицу с учётом текущих фильтров
});


function applyFilters() {
  const formData = new FormData(filtersForm);
  const selectedSizes = formData.getAll("size");
  const selectedColors = formData.getAll("color");

  let filtered = products;

  if (selectedSizes.length > 0) {
    filtered = filtered.filter(p => selectedSizes.includes(p.size));
  }
  if (selectedColors.length > 0) {
    filtered = filtered.filter(p => selectedColors.includes(p.color));
  }

  renderTable(filtered);
}

function resetFilters() {
  filtersForm.reset();
  renderTable(products);
}

filtersForm.addEventListener("change", applyFilters);
resetBtn.addEventListener("click", resetFilters);

// ==========================
// ГАЛЕРЕЯ ИЗОБРАЖЕНИЙ
// ==========================
const images = [
  "img/items/1/2.jpg",
  "img/items/1/2.png"
];
let currentIndex = 0;

const mainImage = document.getElementById("mainImage");
const thumbnails = document.querySelectorAll(".thumbnail");

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeBtn = modal.querySelector(".close");
const prevBtn = modal.querySelector(".prev");
const nextBtn = modal.querySelector(".next");

thumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    const src = thumb.dataset.image;
    mainImage.src = src;
    currentIndex = index;

    thumbnails.forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});

mainImage.addEventListener("click", () => {
  modal.style.display = "block";
  modalImage.src = images[currentIndex];
  modal.setAttribute("aria-hidden", "false");
  modalImage.classList.add("fade-in");
});

function closeModal() {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}
closeBtn.addEventListener("click", closeModal);

function changeModalImage(direction) {
  currentIndex = (currentIndex + direction + images.length) % images.length;

  modalImage.classList.remove("fade-in");
  void modalImage.offsetWidth;
  modalImage.src = images[currentIndex];
  modalImage.classList.add("fade-in");
}
prevBtn.addEventListener("click", () => changeModalImage(-1));
nextBtn.addEventListener("click", () => changeModalImage(1));

document.addEventListener("keydown", (e) => {
  if (modal.style.display === "block") {
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") changeModalImage(-1);
    if (e.key === "ArrowRight") changeModalImage(1);
  }
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// ==========================
// ИНИЦИАЛИЗАЦИЯ
// ==========================
renderTable(products);
