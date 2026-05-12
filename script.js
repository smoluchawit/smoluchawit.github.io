// 1. Efekt "pisania" (Typing effect)
const roles = ["Studentem I roku Informatyki"];
let roleIndex = 0;
let charIndex = 0;
const typedTextSpan = document.getElementById("typed-role");

function type() {
    if (charIndex < roles[roleIndex].length) {
        typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100); // Szybkość pisania
    } else {
        setTimeout(erase, 2000); // Czas oczekiwania przed znikaniem
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50); // Szybkość znikania
    } else {
        roleIndex++;
        if (roleIndex >= roles.length) roleIndex = 0;
        setTimeout(type, 500); // Czas oczekiwania przed kolejnym słowem
    }
}

// Uruchomienie animacji pisania po załadowaniu
document.addEventListener("DOMContentLoaded", () => {
    if(roles.length) setTimeout(type, 1000);
});

// 2. Automatyczna aktualizacja roku w stopce
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Pojawianie się elementów przy scrollowaniu (Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15 // Animacja odpala się, gdy 15% elementu jest widoczne na ekranie
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // Animacja wykonuje się tylko raz
        }
    });
}, observerOptions);

// Znajdź wszystkie elementy z klasami animacji i zacznij je obserwować
document.querySelectorAll('.fade-in, .slide-up').forEach((el) => {
    observer.observe(el);
});