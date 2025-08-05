let isOpen = false;
let typingInterval;

function openLetter() {
  const letter = document.getElementById("letter");
  const envelope = document.querySelector(".envelope");
  const music = document.getElementById("bg-music");

  if (!isOpen) {
    music.play();

    envelope.classList.add("open");
    letter.style.display = "block";
    letter.classList.add("show");
    letter.innerHTML = "";

    const text = `selamat ulang tahun yang ke-25, aa
pelan tapi pasti, umur bertambah,
harapan juga ikut tumbuh
semoga langkah aa makin kuat,
rezeki makin deras,
dan capek-capek yang aa simpan,
dibayar lunas sama semesta
semoga hidup aa makin ringan dijalanin
dikasih sehat, dikasih tenang,
dikasih banyak pintu rezeki yang gak disangka-sangka
dan yaa...
semoga uang jajannya ndo juga pelan-pelan nambah
biar makin semangat tiap hari
(gak maksa, cuma ngedoain 😌)

sekali lagi, selamat ulang tahun
semoga semua yang aa niatkan
bisa pelan-pelan jadi kenyataan`;

    let i = 0;
    clearInterval(typingInterval);
    typingInterval = setInterval(() => {
      if (i < text.length) {
        letter.innerHTML += text.charAt(i) === '\n' ? '<br>' : text.charAt(i);
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);

    isOpen = true;
  } else {
    envelope.classList.remove("open");
    clearInterval(typingInterval);
    letter.classList.remove("show");
    letter.style.display = "none";
    letter.innerHTML = "";
    isOpen = false;
  }
}

// Balloon generator with 2 & 5
function spawnBalloon() {
  const balloonsContainer = document.querySelector(".balloons");
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  const numbers = ["2", "5"];
  const left = Math.random() * 100;
  const size = 40 + Math.random() * 20;
  const duration = 8 + Math.random() * 4;

  balloon.style.left = `${left}%`;
  balloon.style.width = `${size}px`;
  balloon.style.height = `${size * 1.4}px`;
  balloon.style.animationDuration = `${duration}s`;

  const number = document.createElement("div");
  number.classList.add("balloon-number");
  number.textContent = numbers[Math.floor(Math.random() * numbers.length)];
  balloon.appendChild(number);

  balloonsContainer.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, duration * 1000);
}

setInterval(spawnBalloon, 500);
