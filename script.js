const typed = document.getElementById("typed");
const roles = ["Aspiring Software Developer", "Web Developer", "AI & ML Enthusiast"];
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole(){
  if(!typed) return;
  const word = roles[roleIndex];
  typed.textContent = word.slice(0, charIndex);
  if(!deleting && charIndex < word.length){ charIndex++; setTimeout(typeRole, 75); }
  else if(!deleting){ deleting = true; setTimeout(typeRole, 1350); }
  else if(charIndex > 0){ charIndex--; setTimeout(typeRole, 32); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeRole, 220); }
}
typeRole();

const menu = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
if(menu && nav){
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
}

/* Scroll reveal: each item enters only as it reaches the viewport. */
const revealItems = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12, rootMargin: "0px 0px -45px 0px"});
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = item.style.transitionDelay || `${Math.min(index % 4, 3) * 55}ms`;
    observer.observe(item);
  });
}else{
  revealItems.forEach(item => item.classList.add("visible"));
}

/* Top reading progress and active navigation state. */
const progress = document.getElementById("progress");
function updateScroll(){
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if(progress) progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
  let active = "home";
  document.querySelectorAll("main section[id]").forEach(section => {
    if(window.scrollY >= section.offsetTop - 190) active = section.id;
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${active}`);
  });
}
window.addEventListener("scroll", updateScroll, {passive:true});
window.addEventListener("resize", updateScroll);
updateScroll();

const year = document.getElementById("year");
if(year) year.textContent = new Date().getFullYear();

/* Project screenshots stay hidden until the visitor clicks a project preview. */
const galleryData = {
  "little-genius": {
    title: "Little Genius Learning Hub — Project Screenshots",
    caption: "Actual pages and learning modules from the website project.",
    images: [
      ["little-genius-home-screen.jpeg","Home Page"],
      ["little-genius-modules.jpeg","Learning Modules"],
      ["little-genius-alphabet.jpeg","Alphabet Learning"],
      ["little-genius-numbers.jpeg","Numbers Learning"],
      ["little-genius-colours.jpeg","Colours Module"],
      ["little-genius-flowers.jpeg","Flowers Module"],
      ["little-genius-body-parts.jpeg","Body Parts Module"],
      ["little-genius-fruits.jpeg","Fruits Module"],
      ["little-genius-stories.jpeg","Stories"],
      ["little-genius-about.jpeg","About Us"],
      ["little-genius-contact.jpeg","Contact Page"]
    ]
  }
};
const modal = document.getElementById("galleryModal");
const title = document.getElementById("galleryTitle");
const stage = document.getElementById("galleryStage");
const caption = document.getElementById("galleryCaption");
function openGallery(key){
  const data = galleryData[key];
  if(!data || !modal) return;
  title.textContent = data.title;
  caption.textContent = data.caption;
  stage.innerHTML = "";
  if(data.images.length){
    data.images.forEach(([file,label]) => {
      const figure = document.createElement("figure");
      const img = document.createElement("img");
      img.src = `assets/${file}`;
      img.alt = label;
      img.loading = "lazy";
      const figcaption = document.createElement("figcaption");
      figcaption.textContent = label;
      figure.append(img, figcaption);
      stage.appendChild(figure);
    });
  }else{
    const note = document.createElement("p");
    note.className = "gallery-empty";
    note.textContent = "No project screenshots have been added for this project yet.";
    stage.appendChild(note);
  }
  if(typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open","");
}
document.querySelectorAll("[data-gallery]").forEach(button => {
  button.addEventListener("click", () => openGallery(button.dataset.gallery));
});
const close = document.getElementById("modalClose");
if(close && modal) close.addEventListener("click", () => modal.close());
if(modal) modal.addEventListener("click", event => { if(event.target === modal) modal.close(); });

/* Contact form prepares an email; it does not pretend to store messages. */
const contactForm = document.getElementById("contactForm");
if(contactForm){
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(contactForm);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:Shivanimohite710@gmail.com?subject=${subject}&body=${body}`;
  });
}

/* Optional theme switch, with a coordinated light palette. */
const themeToggle = document.getElementById("themeToggle");
if(themeToggle){
  themeToggle.addEventListener("click", () => {
    const light = document.body.classList.toggle("light-theme");
    themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    const label = themeToggle.querySelector(".theme-label");
    const icon = themeToggle.querySelector(".theme-icon");
    if(label) label.textContent = light ? "Dark mode" : "Light mode";
    if(icon) icon.textContent = light ? "☾" : "☼";
  });
}
