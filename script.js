console.log("Página TEVRA cargada correctamente");
alert("Bienvenido a TEVRA, tecnología sin límites!");
// Detectar scroll y mostrar secciones
window.addEventListener("scroll", function() {
    const sections = document.querySelectorAll("section");
    const triggerBottom = window.innerHeight / 5 * 4;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < triggerBottom) {
            section.classList.add("visible");
        }
    });
});
TEVRA