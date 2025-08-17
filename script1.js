document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  
  document.getElementById("popup").style.display = "flex";
});


function closePopup() {
  document.getElementById("popup").style.display = "none";
  window.location.href = "index.html";
}