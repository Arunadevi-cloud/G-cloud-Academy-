/* G Cloud Academy - Gemini Master Class: scripts
   Add your YouTube embed link in VIDEO_EMBED_URL below. */

/* =====================================================================
   VIDEO SETTINGS
   To show your video, paste the YouTube embed link here. Example:
     https://www.youtube.com/embed/ABC123xyz
   (Use the video ID from the YouTube URL.) Leave it empty to keep the
   "Video coming soon" box.

   You can also set it directly in the HTML:
     <div class="video-frame" data-video-src="https://www.youtube.com/embed/ABC123xyz">
   ===================================================================== */
var VIDEO_EMBED_URL = "";   // [PLACEHOLDER] add the YouTube embed link here

/* ---------- Video frame ----------
   Reads the link, then adds an iframe. This is the only part you need to
   replace if you move to an LMS video player later. */
function loadVideo(frameElement, url) {
  if (!url) { return; }                       // no link yet, keep placeholder

  var placeholder = frameElement.querySelector(".video-placeholder");
  var iframe = document.createElement("iframe");
  iframe.src = url;
  iframe.title = frameElement.getAttribute("data-video-title") || "Course video";
  iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
  iframe.setAttribute("allowfullscreen", "");
  iframe.setAttribute("loading", "lazy");
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

  if (placeholder) { placeholder.remove(); }
  frameElement.appendChild(iframe);
}

var frame = document.getElementById("videoFrame");
loadVideo(frame, VIDEO_EMBED_URL || frame.getAttribute("data-video-src"));

/* ---------- Mobile menu ---------- */
var navToggle = document.getElementById("navToggle");
var mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", function () {
  var isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// Close the menu after tapping a link
mainNav.addEventListener("click", function (e) {
  if (e.target.tagName === "A") {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Placeholder WhatsApp link ---------- */
document.getElementById("joinLink").addEventListener("click", function (e) {
  if (this.getAttribute("href") === "#") {
    e.preventDefault();
    alert("The WhatsApp channel link will be added soon.");
  }
});
