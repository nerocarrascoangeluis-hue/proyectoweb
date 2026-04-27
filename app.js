let bton = document.getElementById("buttom");

bton.addEventListener("click", () => {

    let nombre = document.getElementById("nombre");
    let apellido = document.getElementById("apellido");
    let email = document.getElementById("email");
    let fecha = document.getElementById("fecha");
    let servicios = document.getElementById("servicio");





    if (nombre.value === "" || apellido.value === "" || email.value === "" || fecha.value === "") {


        alert("campos vacios");






    }



})