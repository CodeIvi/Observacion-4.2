// Array para almacenar los emails registrados
        

        const usuarios = new Set();

        function registrarUsuario() {
            const email = document.getElementById("txtEmail").value.trim();

            // Validar que se haya introducido un email
            
            if (email === "") {
                alert("Email introducido no válido");
            }

            usuarios.add(email); // Añadir al array
            alert("Usuario registrado correctamente");
        }

    function mostrarUsuarios() {
    
    
    const listado = document.getElementById("listadoUsuarios");

    if (usuarios.length === 0) {
        alert("No hay usuarios registrados aún")
    } else {
        const listUsuarios = [...usuarios];
        listado.innerHTML = "<strong>Usuarios registrados:</strong><br>" + listUsuarios.join("<br>");
    }
}

     window.onload = function () {
    // Botón de registro
    document.getElementById("btnRegistrar").addEventListener("click", registrarUsuario);

    // Botón para listar usuarios registrados
    document.getElementById("btnListadoRegistrados").addEventListener("click", mostrarUsuarios);
};