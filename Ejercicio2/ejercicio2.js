
const usuarios = new Map();

function registrarUsuario() {
    const email = document.getElementById("txtEmail").value.trim();

    
    if (email === "") {
        alert("Email introducido no válido");
        return;
    }

    // Validar si el email ya existe
    if (usuarios.has(email)) {
        alert("Este email ya está registrado.");
        return;
    }else{
        usuarios.set(email);
        alert("Usuario añadido correctamente")
    }

}

function mostrarUsuarios() {
    const listado = document.getElementById("listadoUsuarios");

    if (usuarios.size === 0) {
        alert("No hay usuarios registrados aún.");
        return;
    }

    // Convertir el mapa en un array de emails
    const listUsuarios = Array.from(usuarios.keys());

    listado.innerHTML = "<strong>Usuarios registrados:</strong><br>" + listUsuarios.join("<br>");
}

window.onload = function () {
    document.getElementById("btnRegistrar").addEventListener("click", registrarUsuario);
    document.getElementById("btnListadoRegistrados").addEventListener("click", mostrarUsuarios);
};