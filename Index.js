
/*Buena tarde instructor Alejandro, soy el aprendiz Juan Andrés Felipe. Quiero darle
las gracias por extenderme los plazos para cumplir con las evidencias de las actividades
que nos ha puesto a la ficha.

Al respecto de este código debe informarle; lo hice pero con ayuda de la IA de Chat GPT.

No siendo más: Buen resto de fin de semana.*/

const users = [
  {
    id: 1,
    name: "Juan Pérez",
    email: "juan.perez@example.com",
  },
  {
    id: 2,
    name: "María Gómez",
    email: "maria.gomez@example.com",
  },
  {
    id: 3,
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@example.com",
  },
  {
    id: 4,
    name: "Laura Martínez",
    email: "laura.martinez@example.com",
  },
  {
    id: 5,
    name: "Andrés López",
    email: "andres.lopez@example.com",
  },
];

function buscarUsuarioPorId(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuario = users.find(u => u.id === id);

      if (usuario) {
        resolve(usuario);
      } else {
        reject("Error: Usuario no encontrado.");
      }
    }, 2000);
  });
}

function buscar() {
  const id = parseInt(document.getElementById("inputId").value);
  const mensaje = document.getElementById("mensaje");
  const boton = document.querySelector("button");
  const finalDiv = document.getElementById("final");


  mensaje.innerHTML = "<h3>Buscando ... </h3>";
  mensaje.className = "resultado loading";
  boton.disabled = true;
  finalDiv.textContent = "";

  buscarUsuarioPorId(id)
    .then(usuario => {
      mensaje.innerHTML = `<h3>Resultado esxitoso: </h3>
      <p><strong>-ID: </strong>${usuario.id}</p>
      <p><strong>-Nombre: </strong>${usuario.name}</p>
      <p><strong>-E-mail: </strong>${usuario.email}</p>`;
      mensaje.className = "resultado";
    })
    .catch(error => {
      mensaje.textContent = error;
      mensaje.className = "resultado error"
    })
    .finally(() => {
      finalDiv.textContent = "Búsqueda finalizada.";
      finalDiv.className = "resultadoFinal";
      boton.disabled = false;
    });
}