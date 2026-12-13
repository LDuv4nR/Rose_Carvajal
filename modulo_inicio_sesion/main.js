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
        case "admin@12-admin123" :
            window.location.href = "/modulo_operativo/categorias.html";
            break;

        case "aux@12-aux123" :
            window.location.href = "/modulo_operativo/categorias.html";
            break;

        case "cliente@12-cliente123" :
            window.location.href ="/modulo_catalogo/index.html";
            break; 
        default:
            alert("Correo o contraseña incorrectos");
            break;
        }
}