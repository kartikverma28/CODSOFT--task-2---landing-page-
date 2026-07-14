const today = new Date();

document.getElementById("year").textContent = today.getFullYear();

document.getElementById("currentDate").textContent = today.toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric"
});