/* VIDEO */
function openVideo() {
  document.getElementById("videoModal").style.display = "flex";
}

function closeVideo() {
  const modal = document.getElementById("videoModal");
  const video = modal.querySelector("video");
  video.pause();
  video.currentTime = 0;
  modal.style.display = "none";
}

/* RATING */
const stars = document.querySelectorAll(".star");
const ratingText = document.getElementById("ratingText");
let rating = localStorage.getItem("rating") || 0;

updateStars(rating);

stars.forEach(star => {
  star.addEventListener("click", () => {
    rating = star.dataset.value;
    localStorage.setItem("rating", rating);
    updateStars(rating);
    ratingText.innerText = `Kamu memberi ${rating} bintang`;
  });
});

function updateStars(value) {
  stars.forEach(star => {
    star.classList.toggle("active", star.dataset.value <= value);
  });
}

/* KOMENTAR */
const commentList = document.getElementById("commentList");
let comments = JSON.parse(localStorage.getItem("comments")) || [];

function renderComments() {
  commentList.innerHTML = "";
  comments.forEach(c => {
    const div = document.createElement("div");
    div.className = "comment-item";
    div.innerHTML = `<strong>${c.name}</strong><br>${c.text}<br><span>${c.time}</span>`;
    commentList.appendChild(div);
  });
}

renderComments();

function submitComment() {
  const name = document.getElementById("name").value || "Anonim";
  const text = document.getElementById("comment").value;

  if (text === "") return alert("Komentar tidak boleh kosong");

  comments.push({
    name,
    text,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("comments", JSON.stringify(comments));
  renderComments();

  document.getElementById("name").value = "";
  document.getElementById("comment").value = "";
}
