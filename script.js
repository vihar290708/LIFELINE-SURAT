/* =========================
   LIFELINE SURAT - SCRIPT
   Basic navigation + future features setup
========================= */

/* Smooth scroll (for future internal links) */
document.addEventListener("DOMContentLoaded", () => {
  console.log("LIFELINE SURAT loaded successfully 🚨");

  // Highlight active page link (basic UX improvement)
  const links = document.querySelectorAll(".navbar nav a");
  const currentPage = window.location.pathname;

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.style.color = "#ff3b3b";
    }
  });
});

/* =========================
   FUTURE FUNCTIONS (WE WILL USE LATER)
   ========================= */

/* Emergency alert simulation */
function triggerEmergency() {
  alert("🚨 Emergency Mode Activated! Help is being prepared...");
}

/* Placeholder for hospital search (we will connect JSON later) */
function searchHospitals(query) {
  console.log("Searching hospitals for:", query);
}

/* Placeholder for chatbot connection */
function openChatbot() {
  console.log("Opening AI Chatbot...");
}