document.getElementById("boton").addEventListener("click", envio);

function envio(event) {
    event.preventDefault();

    let nombrecito = document.getElementById("nombre");
    let mail = document.getElementById("email");
    let edad = document.getElementById("edad");
    let paises = document.getElementById("pais");

    let nombre = nombrecito.value.trim();
    let email = mail.value.trim();
    let edad2 = edad.value.trim();
    let pais = paises.value.trim();

    nombrecito.classList.remove("nop");
    mail.classList.remove("nop");
    edad.classList.remove("nop");
    paises.classList.remove("nop");

    let error = false;
    if (nombre === "") {
        nombrecito.classList.add("No");
        error = true;
    }
    if (email === "") {
        mail.classList.add("No");
        error = true;
    }
    if (edad2 === "") {
        edad.classList.add("No");
        error = true;
    }
    if (pais === "") {
        paises.classList.add("No");
        error = true;
    }

    if (error) {
       let label = document.querySelector(".label");
       label.textContent = "Por favor llena todos los campos";
       label.style.color = "red";
        return; 
    } else{
           localStorage.setItem("nombre", nombre);
    localStorage.setItem("email", email);
    localStorage.setItem("edad", edad2);
    localStorage.setItem("pais", pais);

    let label = document.querySelector("label");
    label.textContent = "Correvto gracias por llenar el formulario";
    label.style.color = "green";
    }

 
}



