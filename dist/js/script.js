// Typed.js
const words=["Muhammad Al Farizi","Fullstack Developer","Network Engineer"];
let i=0;
setInterval(()=>element.innerHTML=`<span class="hero-anim">${words[i++%words.length]}</span>`,2200);

// AOS
AOS.init({ duration: 700, once: true });

// Scroll Up Button
const scrollUpBtn = document.getElementById("scrollUp");
window.addEventListener("scroll", () => scrollUpBtn.classList.toggle("active", window.scrollY > 300));

// Active Nav Highlight
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-item");
window.addEventListener("scroll", () => {
let cur="";
sections.forEach(s=>{if(window.scrollY+window.innerHeight/2>=s.offsetTop)cur=s.id});
navLinks.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+cur));
});

// Modal Sertifikat
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
document.querySelectorAll(".lihat-sertifikat").forEach(btn => {
  btn.addEventListener("click", e => { e.preventDefault(); modal.style.display = "flex"; modalImg.src = btn.dataset.img; });
});
document.querySelector(".close").onclick = () => modal.style.display = "none";
modal.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// Form Kontak
function handleForm(e) {
  e.preventDefault();
  const btn = document.getElementById("btn-text");
  btn.textContent = "Mengirim...";
  setTimeout(() => { document.getElementById("form-success").style.display = "block"; btn.textContent = "Kirim Pesan"; e.target.reset(); }, 1200);
}