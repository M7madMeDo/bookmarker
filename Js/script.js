const url = document.querySelector(".url-input");
const websiteName = document.querySelector(".Name-input");
const colorButtons = document.querySelectorAll(".color-option");
const submitMark = document.querySelector(".add-bookmark");
const bookList = document.querySelector(".bookMark-List");
const couunt = document.querySelectorAll(".red-dot");

let markArr = JSON.parse(localStorage.getItem("myMarks")) || [];

function countList() {
  couunt.forEach((list) => {
    list.textContent = markArr.length;
  });
}
renderMarks();
function renderMarks() {
  if (!bookList) return;
  bookList.innerHTML = "";
  markArr.forEach((book, i) => {
    bookList.innerHTML += `
 <div class="col-12 item-${i}">
    <div class="link-card">
      <div class="d-flex align-items-center">
             <div class="dot" style="background-color: ${book.Color}"></div>
           <div class="link-info">
                <h5>${book.Url}</h5>
                <span>${book.Name}</span>
           </div>
      </div>
            <div class="action-icons">
              <i class="fa-solid fa-arrow-up-right-from-square" onclick='window.open("${book.Url}", "_blank")'></i>
              <i class="fa-regular fa-trash-can" onclick="delMarks(${i})"></i>
            </div>
   </div>
</div>
        `;
  });
}
let colorPick;
colorButtons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    colorPick = event.target.value;
    colorButtons.forEach((selected) => {
      selected.style.outline = "none";
      selected.style.borderColor = "transparent";
    });
    event.target.style.borderColor = `${colorPick}`;
    event.target.style.outline = "2px solid white";
    event.target.style.outlineOffset = "-4px  ";
  });
});

if (submitMark) {
  submitMark.addEventListener("submit", (event) => {
    event.preventDefault();
    if (url.value == "" || websiteName.value == "" || colorPick == null) {
      Swal.fire({
        icon: "error",
        title: "Empty Filed",
      });
      return;
    }
    const book = {
      Url: url.value,
      Name: websiteName.value,
      Color: colorPick,
    };
    markArr.push(book);
    renderMarks();
    countList();
    saveData();
    submitMark.reset();
    closeModal();
  });
}
countList();

// Delete the Marks
function delMarks(i) {
  markArr.splice(i, 1);
  renderMarks();
  saveData();
  countList();
  sreach.value = "";
}
// ---------------------------- Main Page Done
const modalUp = document.querySelector(".openaddModal");
const addUrlBtn = document.querySelector(".newUrl");
function closeModal() {
  addUrlBtn.classList.remove("active");
  document.body.classList.remove("modal-open");
}
modalUp.addEventListener("click", () => {
  addUrlBtn.classList.add("active");
  document.body.classList.add("modal-open");
});
// LocalStoragee
function saveData() {
  localStorage.setItem("myMarks", JSON.stringify(markArr));
}
// ----Sreach engine
const sreach = document.querySelector(".search-input");

sreach.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  markArr.forEach((list, i) => {
    const card = document.querySelector(`.item-${i}`);
    if (!card) return;
    if (list.Name.toLowerCase().includes(value)) {
      card.classList.remove("hide");
    } else {
      card.classList.add("hide");
    }
  });
});
