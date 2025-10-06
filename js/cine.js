// js/cine.js
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const contenedor = document.getElementById("detalle-cine");

async function cargarCine() {
  const docRef = doc(db, "cines", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const cine = docSnap.data();
    contenedor.innerHTML = `
      <h2>${cine.nombre}</h2>
      <p><strong>Dirección:</strong> ${cine.direccion}</p>
      <p><strong>Teléfono:</strong> ${cine.telefono}</p>
      <p><strong>Salas:</strong> ${cine.salas}</p>
    `;
  } else {
    contenedor.innerHTML = "<p>Cine no encontrado.</p>";
  }
}

cargarCine();