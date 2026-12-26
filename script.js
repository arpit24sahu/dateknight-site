const FORM_ENDPOINT = ""; // Paste a form endpoint here to capture emails silently. Empty uses mailto fallback.
const FALLBACK_EMAIL = "arpit24sahu@gmail.com";
const cards = [
  ["After Dinner", "What is one small thing I do that makes you feel chosen?"],
  ["Deep Talk", "When did you first feel safe being fully yourself with me?"],
  ["First Blush", "What was your first honest impression of me?"],
  ["Spiced Up", "What kind of closeness makes you melt fastest?"],
  ["Long Distance", "If we had one perfect evening this week, how would it unfold?"],
  ["After Dinner", "What memory of us do you replay when you miss me?"],
  ["Deep Talk", "What do you need more of from me, said with love?"],
  ["Spiced Up", "What is one playful thing you want us to try together?"]
];
let index = 0;
function showCard(targetDeck, targetCard) {
  index = (index + 1) % cards.length;
  document.getElementById(targetDeck).textContent = cards[index][0];
  document.getElementById(targetCard).textContent = cards[index][1];
}
document.getElementById("drawHero")?.addEventListener("click", () => {
  index = (index + 1) % cards.length;
  document.getElementById("heroCard").textContent = cards[index][1];
});
document.getElementById("nextCard")?.addEventListener("click", () => showCard("sampleDeck", "sampleCard"));
document.getElementById("skipCard")?.addEventListener("click", () => showCard("sampleDeck", "sampleCard"));

const modal = document.getElementById("signupModal");
const email = document.getElementById("email");
function openModal() { modal.hidden = false; setTimeout(() => email.focus(), 50); }
function closeModal() { modal.hidden = true; }
document.querySelectorAll("[data-open-signup]").forEach((button) => button.addEventListener("click", openModal));
document.getElementById("closeModal")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

document.getElementById("signupForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  const value = email.value.trim();
  if (!value) return;
  status.textContent = "Saving your spot...";
  if (FORM_ENDPOINT) {
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source: "dateknight_landing", interest: "early_access_premium_free" })
      });
      if (!response.ok) throw new Error("Form endpoint failed");
      status.textContent = "You are in. Premium features will be free for you.";
      event.target.reset();
      return;
    } catch (error) {
      status.textContent = "Opening email so your spot is not lost.";
    }
  }
  const subject = encodeURIComponent("DateKnight early access");
  const body = encodeURIComponent(`Please add me to DateKnight early access with premium features free.\n\nEmail: ${value}`);
  window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}`;
  status.textContent = "Your email app is opening. Press send to save your spot.";
});
