const scrollUp = document.querySelector(".scroll-up");
const loader = document.querySelector(".loader");

loader.style.display = "none";

window.onscroll = () => {
  if (window.scrollY > 500) {
    scrollUp.classList.add("scroll-active");
  } else {
    scrollUp.classList.remove("scroll-active");
  }
};

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {
  loader.style.display = "block";
  e.preventDefault();

  const url = e.target.action;

  fetch(url, {
  method: "POST",
  body: new FormData(contactForm),
  mode: "no-cours",
})
  
    .then(() => {
      loader.style.display = "none";
      window.location.href = "thankyou.html";
    })
    .catch((e) => alert("Error occurred"));
});


const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // mencegah form reload default
    window.location.href = "thankyou.html"; // pindah halaman
  });