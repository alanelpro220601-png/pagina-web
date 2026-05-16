function mensaje(){

  alert("Prueba funcional completada");

}

function api(){

  fetch("https://jsonplaceholder.typicode.com/users/1")

  .then(function(res){

    return res.json();

  })

  .then(function(data){

    document.getElementById("resultado").innerHTML =

    `
    <b>Usuario:</b> ${data.name} <br>
    <b>Email:</b> ${data.email} <br>
    <b>Ciudad:</b> ${data.address.city} <br>
    <b>Empresa:</b> ${data.company.name}
    `;

  })

  .catch(function(){

    document.getElementById("resultado").innerHTML =
    "Error al cargar datos";

  });

}