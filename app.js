const BotonCargar = document.getElementById("BotonCargar");
const selectUsuarios = document.getElementById("selectUsuarios");
const informacion = document.getElementById("informacion");

// 1. Cargar Usuarios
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
                        <button class="btn btn-sm btn-outline-primary w-25" onclick="cargarComentarios(${post.id})">
                            Ver comentarios
                        </button>
                        <div id="comentarios-${post.id}" class="mt-2 text-secondary"></div>
                    </div>`;    
            });
            informacion.innerHTML = texto;
        });
});

window.cargarComentarios = function (postId) {
    const divComentarios = document.getElementById(`comentarios-${postId}`);

    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
        .then(response => response.json())
        .then(comentarios => {
            let texto = "<hr><h6>Comentarios:</h6>";
            comentarios.forEach(c => {
                texto += `<p style="font-size: 0.85rem;"><strong>${c.email}:</strong> ${c.body}</p>`;
            });
            divComentarios.innerHTML = texto;
        });
};