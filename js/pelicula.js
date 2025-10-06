// js/pelicula.js
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const contenedor = document.getElementById("detalle-pelicula");

async function cargarPelicula() {
  const docRef = doc(db, "peliculas", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const peli = docSnap.data();
    contenedor.innerHTML = `
      <h2>${peli.titulo}</h2>
      <img src="${peli.poster}" alt="${peli.titulo}" width="200">
      <p><strong>Género:</strong> ${peli.genero}</p>
      <p><strong>Duración:</strong> ${peli.duracion} minutos</p>
      <p><strong>Sinopsis:</strong> ${peli.sinopsis}</p>
    `;
  } else {
    contenedor.innerHTML = "<p>Película no encontrada.</p>";
  }
}

cargarPelicula();