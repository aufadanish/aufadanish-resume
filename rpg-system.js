document.addEventListener("DOMContentLoaded", function () {
  // 1. Bina & masukkan Jam Live pada Navbar
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const clockDiv = document.createElement("div");
    clockDiv.className = "rpg-clock";
    clockDiv.id = "liveClock";
    navbar.appendChild(clockDiv);

    function updateClock() {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      clockDiv.innerText = "🕒 " + timeString;
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  // 2. Bina kotak Pop-up RPG secara automatik
  const popupHTML = `
    <div id="rpgPopup" class="rpg-popup-overlay">
      <div class="rpg-popup-box">
        <h3>⚔️ TRAVEL QUEST</h3>
        <p id="popupMessage">Do you want to enter this area?</p>
        <div style="display: flex; justify-content: center; gap: 15px;">
          <button id="popupYes" class="rpg-btn">▶ YES</button>
          <button id="popupNo" class="rpg-btn" style="background: #e74c3c; color: #fff;">✖ NO</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", popupHTML);

  const popup = document.getElementById("rpgPopup");
  const popupMsg = document.getElementById("popupMessage");
  const btnYes = document.getElementById("popupYes");
  const btnNo = document.getElementById("popupNo");
  let targetUrl = "";

  // 3. Kesan klik pada semua pautan & butang navigasi
  const links = document.querySelectorAll("a[href]");
  links.forEach((link) => {
    const href = link.getAttribute("href");
    // Abaikan pautan '#' atau tab baharu (_blank) seperti Fullscreen Game
    if (!href || href === "#" || link.getAttribute("target") === "_blank") return;

    link.addEventListener("click", function (e) {
      e.preventDefault();
      targetUrl = href;
      const pageName = link.innerText.replace(/[▶▾🏠🖥️]/g, "").trim();
      popupMsg.innerText = `Proceed to "${pageName}" zone?`;
      popup.style.display = "flex";
    });
  });

  // Butang YES -> Pergi ke halaman seterusnya
  btnYes.addEventListener("click", function () {
    if (targetUrl) {
      window.location.href = targetUrl;
    }
  });

  // Butang NO -> Tutup pop-up
  btnNo.addEventListener("click", function () {
    popup.style.display = "none";
    targetUrl = "";
  });
});
