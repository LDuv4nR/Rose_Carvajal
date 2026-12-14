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

/* diseño del apartado de registro */

function Registro(event) {
    if (event) event.preventDefault();

    let correo = document.getElementById("correo").value;
    alert("Correo ingresado: " + correo);            
}

function Numerotelefonico(event) {
    if (event) event.preventDefault();

    let Telefono = document.getElementById("Telefono").value;
    alert("Numero registrado: " + Telefono);
    cerrarPopup("miPopup");
}

function Appleregistro(event) {
    if (event) event.preventDefault();

    let Apples = document.getElementById("Apples").value;
    alert("Numero o correo registrado: " + Apples);
    cerrarPopup("miPopup3");
}

function abrirPopup(idPopup) {
    document.querySelectorAll(".popup, .popup2, .popup3").forEach((el) => {
        el.style.display = "none";
    });

    const popup = document.getElementById(idPopup);
    if (popup) {
        popup.style.display = "block";
    }
}

function cerrarPopup(idPopup) {
    const popup = document.getElementById(idPopup);
    if (popup) {
        popup.style.display = "none";
    }
}