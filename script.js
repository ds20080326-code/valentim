const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let yesScale = 1;
let noScale = 1;

const noMessages = [
  "Não",
  "Tens a certeza?",
  "Absoluta?",
  "Pensa bem",
  "Ainda a negar?",
  "Por favor"
];

let noClickCount = 0;

noBtn.addEventListener("click", () => {
  // Grow Yes
  yesScale += 1;
  yesBtn.style.transform = `translateX(-50%) scale(${yesScale})`;

  // Shrink No
  noScale -= 0.15;
  noBtn.style.transform = `translateX(-50%) scale(${noScale})`;

  // Change No text
  if (noClickCount < noMessages.length) {
    noBtn.textContent = noMessages[noClickCount];
    noClickCount++;
  }

  // Hide No if too small
  if (noScale <= 0.1) {
    noBtn.style.display = "none";
  }
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      text-align:center;
      background:white;
      padding:20px;
    ">
	<img src="foto2.jpg" style="width:80%; max-width:300px; border-radius:16px; margin-bottom:20px;" />
      <h1>Amo-te muito princesa! 💖</h1>
      <p>Espero puder pedir-te todos os anos para seres minha. 😘</p>
    </div>
  `;
});

