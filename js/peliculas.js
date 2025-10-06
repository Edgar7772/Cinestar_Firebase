// peliculas.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore, collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyDGL_aUFWAowXPOEs8X9B0aMQIGtR1PTSE",
  authDomain: "cinestar-bryan.firebaseapp.com",
  projectId: "cinestar-bryan",
  storageBucket: "cinestar-bryan.firebasestorage.app",
  messagingSenderId: "1060621824517",
  appId: "1:1060621824517:web:3ce8454244a26715b7626c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


const tipo = new URLSearchParams(window.location.search).get("id");


async function cargarPeliculas() {
  const contenedor = document.getElementById("contenido-interno");
  contenedor.innerHTML = `<br/><h1>${tipo === "estrenos" ? "Próximos Estrenos" : "Cartelera"}</h1><br/>`;

  try {

    const q = query(collection(db, "peliculas"), where("tipo", "==", tipo));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      contenedor.innerHTML += `<p>No hay películas disponibles.</p>`;
      return;
    }

    // 🔹 Recorre y muestra las películas
    querySnapshot.forEach((doc) => {
      const pelicula = doc.data();

      contenedor.innerHTML += `
        <div class="contenido-pelicula">
          <div class="datos-pelicula">
            <h2>${pelicula.titulo || "Sin título"} (${pelicula.clasificacion || ""})</h2><br/>
            <p>${pelicula.descripcion || "Sin descripción disponible."}</p><br/>
            <div class="boton-pelicula"> 
              <a href="${pelicula.link_info || "#"}" target="_blank">
                <img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
              </a>
            </div>
            <div class="boton-pelicula"> 
              <a href="${pelicula.link_trailer || "#"}" target="_blank">
                <img src="img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
              </a>
            </div> 
          </div>
          <img src="${pelicula.imagen || "img/varios/no-image.jpg"}" width="160" height="226"/><br/><br/>
        </div>
      `;
    });

  } catch (error) {
    console.error("Error al cargar las películas:", error);
    contenedor.innerHTML += `<p>Error al obtener los datos. Revisa la consola.</p>`;
  }
}

// 🔹 Ejecuta la función al cargar la página
cargarPeliculas();
