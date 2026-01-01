const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionSection = document.getElementById("questionSection");
const celebration = document.getElementById("celebration");
const heartsContainer = document.getElementById("hearts");

let noBtnScale = 1;

// Make "No" button run away
noBtn.addEventListener("mouseenter", () => {
  noBtn.classList.add("moving");

  const container = document.querySelector(".container");
  const rect = container.getBoundingClientRect();

  const maxX = rect.width - noBtn.offsetWidth - 20;
  const maxY = rect.height - noBtn.offsetHeight - 20;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  // Grow Yes button slightly each time
  noBtnScale += 0.1;
  yesBtn.style.transform = `scale(${noBtnScale})`;
});

// In case someone is too fast
noBtn.addEventListener("click", () => {
  alert("Nice try. Still no 😌");
});

// Yes button logic
yesBtn.addEventListener("click", () => {
  questionSection.classList.add("hidden");
  celebration.style.display = "block";

  for (let i = 0; i < 20; i++) {
    setTimeout(createHeart, i * 120);
  }
});

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "❤️";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.bottom = "0";

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}
