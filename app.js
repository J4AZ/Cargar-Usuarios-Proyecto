const BotonCargar = document.getElementById("BotonCargar");
const selectUsuarios = document.getElementById("selectUsuarios");
const informacion = document.getElementById("informacion");

BotonCargar.addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(usuarios => {
            let texto = '<option value="" selected disabled>Selecciona un usuario</option>';
            usuarios.forEach(usuario => {
                texto += `<option value="${usuario.id}">${usuario.name}</option>`;
            });
            selectUsuarios.innerHTML = texto;
        })
});

selectUsuarios.addEventListener("change", () => {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${selectUsuarios.value}`)
        .then(response => response.json())
        .then(posts => {
            let texto = "";
            posts.forEach(post => {
                texto += `
                    <div class="card mb-3 p-3">
                        <h5>${post.title}</h5>
                        <p>${post.body}</p>
                        <div class="d-flex gap-2 mb-2">
                            <button class="btn btn-sm btn-outline-primary" onclick="toggleComentarios(${post.id})">
                                Ver/Ocultar comentarios
                            </button>
                        </div>
                        <div id="comentarios-${post.id}" style="display: none;" class="mt-2 text-secondary"></div>
                    </div>`;
            });
            informacion.innerHTML = texto;
        });
});

window.toggleComentarios = function (postId) {
    const caja = document.getElementById(`comentarios-${postId}`);

    if (caja.style.display === "none") {
        caja.style.display = "block";
        if (caja.innerHTML === "") {
            cargarComentarios(postId);
        }
    } else {
        caja.style.display = "none";
    }
};

function cargarComentarios(postId) {
    const caja = document.getElementById(`comentarios-${postId}`);

    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
        .then(res => res.json())
        .then(comentarios => {
            let htmlComentarios = "<hr><h6>Comentarios:</h6>";
            
            comentarios.forEach(c => {
                htmlComentarios += `<p style="font-size: 0.85rem;"><strong>${c.email}:</strong> ${c.body}</p>`;
            });

            htmlComentarios += `
                <div class="mt-3 p-2 border-top">
                    <h6>Agregar Comentario</h6>
                    <input type="text" id="nombre-${postId}" class="form-control mb-2" placeholder="Tu nombre">
                    <textarea id="body-${postId}" class="form-control mb-2" placeholder="Tu comentario"></textarea>
                    <button class="btn btn-sm btn-success" onclick="enviarComentario(${postId})">Enviar</button>
                    <div id="msg-${postId}"></div>
                </div>
            `;

            caja.innerHTML = htmlComentarios;
        });
}

window.enviarComentario = function(postId) {
    const nombre = document.getElementById(`nombre-${postId}`).value;
    const comentario = document.getElementById(`body-${postId}`).value;
    const mensajeDiv = document.getElementById(`msg-${postId}`);

    fetch("https://jsonplaceholder.typicode.com/comments", {
        method: "POST",
        body: JSON.stringify({
            postId: postId,
            name: nombre,
            email: `${nombre.toLowerCase().replace(/\s/g, "")}@example.com`,
            body: comentario
        }),
        headers: { 'Content-type': 'application/json; charset=UTF-8' }
    })
    .then(res => res.json())
    .then(nuevoItem => {
        const caja = document.getElementById(`comentarios-${postId}`);
        const nuevoP = document.createElement("p");
        nuevoP.style.fontSize = "0.85rem";
        nuevoP.innerHTML = `<strong>${nuevoItem.email}:</strong> ${nuevoItem.body}`;
        
        caja.insertBefore(nuevoP, mensajeDiv.parentElement);
        
        mensajeDiv.innerHTML = "<span class='text-success'>¡Enviado!</span>";
        document.getElementById(`nombre-${postId}`).value = "";
        document.getElementById(`body-${postId}`).value = "";
    });
};