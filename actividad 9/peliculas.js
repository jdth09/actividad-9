document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenedor");
    const modal = document.getElementById("modal");
    const tituloModal = document.getElementById("titulo-modal");
    const detallesModal = document.getElementById("detalles-modal");
    const btnCerrar = document.getElementById("cerrar");

    // Cargar JSON con fetch
    fetch("peliculas.json")
        .then(res => res.json())
        .then(peliculas => {
            peliculas.forEach(p => {
                // tarjeta
                let card = document.createElement("div");
                card.classList.add("card");

                // imagen
                let img = document.createElement("img");
                img.src = p.imagen;
                img.alt = p.titulo;

                // info
                let info = document.createElement("div");
                info.classList.add("info");

                let titulo = document.createElement("h3");
                titulo.textContent = p.titulo;

                let genero = document.createElement("p");
                genero.textContent = "Género: " + p.genero;

                let desc = document.createElement("p");
                desc.textContent = p.descripcion;

                // botón
                let btn = document.createElement("button");
                btn.textContent = "Ver más info";
                btn.classList.add("btn-info");

                // evento para abrir modal
                btn.addEventListener("click", () => {
                    tituloModal.textContent = p.titulo;
                    detallesModal.textContent = p.detalles;
                    modal.style.display = "block";
                });

                // armar tarjeta
                info.appendChild(titulo);
                info.appendChild(genero);
                info.appendChild(desc);
                info.appendChild(btn);

                card.appendChild(img);
                card.appendChild(info);

                contenedor.appendChild(card);
            });
        })
        .catch(err => {
            console.log("Error cargando el JSON:", err);
            contenedor.innerHTML = "<p>No se pudo cargar la galería.</p>";
        });

    // cerrar modal
    btnCerrar.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // cerrar si se hace click fuera
    window.addEventListener("click", e => {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });
});
