
     
     // Array para almacenar los emails registrados
        let usuarios = [];

        function registrarUsuario() {
            const email = document.getElementById("txtEmail").value.trim();
            const resultado = document.getElementById("resultadoRegistro");

            // Validar que se haya introducido un email
            
            if (email === "") {
                alert("Email introducido no válido");
            }

            // Comprobar si el email ya está registrado

            if (usuarios.includes(email)) {
               alert(`El usuario ya esta registrado con el email ${email}`);
            } else {
                usuarios.push(email);
                alert("Usuario registrado correctamente");
            }
        }

    function mostrarUsuarios() {
    const listado = document.getElementById("listadoUsuarios");

    if (usuarios.length === 0) {
        listado.textContent = "No hay usuarios registrados aún.";
    } else {
        listado.innerHTML = "<strong>Usuarios registrados:</strong><br>" + usuarios.join("<br>");
    }
}

     window.onload = function () {
    // Botón de registro
    document.getElementById("btnRegistrar").addEventListener("click", registrarUsuario);

    // Botón para listar usuarios registrados
    document.getElementById("btnListadoRegistrados").addEventListener("click", mostrarUsuarios);
};