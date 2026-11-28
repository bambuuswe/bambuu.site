/* ----- Time-based greeting ----- */
function setGreeting() {
  const hour = new Date().getHours();
  let word = "evening";
  if (hour >= 5 && hour < 12) word = "morning";
  else if (hour >= 12 && hour < 18) word = "afternoon";
  document.getElementById("greeting").textContent = "Good " + word + "!";
}

/* ----- Profile picture fallback ----- */
function setupAvatar() {
  const avatar = document.getElementById("avatar");
  const img = document.getElementById("avatar-img");
  const showFallback = () => avatar.classList.add("no-photo");
  img.addEventListener("error", showFallback);
  // The image may already have failed before this script ran
  if (img.complete && img.naturalWidth === 0) showFallback();
}

/* ----- Start everything ----- */
setGreeting();
setupAvatar();
