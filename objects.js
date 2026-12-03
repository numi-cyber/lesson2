// חלק ב
const book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 65,
};
console.log(`${book.title} - ${book.pages} עמודים`);
book.inStock = true;
book.price = 55;

function bookCard(b) {
  return `<div class="book">📘 <b>${b.title}</b><br/>${b.author}<br/>${b.pages} עמודים<br/>💰 ${b.price} ש"ח</div>`;
}

function createBook(title, author, pages, price = 50) {
  return { title, author, pages, price };
}

const book2 = createBook("איסתרק", "מיה קינן", 480);

function discount(b, percent) {
  b.price = Math.round(b.price * (1 - percent / 100));
}

function renderBooks() {
  document.body.innerHTML = `
    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      ${bookCard(book)}
      ${bookCard(book2)}
    </div>
    <button onclick="giveDiscount()">הנחה של 10% לספר הראשון</button>
  `;
}

function giveDiscount() {
  discount(book, 10);
  renderBooks();
}

renderBooks();

function addOne(n) {
  n = n + 1;
}
let x = 5;
addOne(x);
console.log("x אחרי addOne:", x); // 5 - מספר עובר בערך
