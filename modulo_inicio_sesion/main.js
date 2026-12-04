function alerta(event) {
            event.preventDefault();

            let correo = document.getElementById("correo").value;
            let contrasena = document.getElementById("contrasena").value;

            alert("Correo ingresado: " + correo);
        }

function iniciarSesion(){
    let correo = document.getElementById("correo").value;
    let contrasena = document.getElementById("contrasena").value;

    switch (`${correo}-${contrasena}`) {
        case "admin-admin123" :
            window.location.href = "/modulo_operativo/productos.html";
            break;

        case "aux-aux123" :
            window.location.href = "/modulo_operativo/productos.html";
            break;

        case "cliente-cliente123" :
            /*gestionar para acceso antes, despues y durante del pago*/ 
            break; 
        }
}