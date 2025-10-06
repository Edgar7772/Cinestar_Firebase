import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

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

function imageExists(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

async function buscarImagenParaCine(id) {
  if (!id) return null;
  const maxChecks = 6;

  for (let i = 1; i <= maxChecks; i++) {
    const ruta = `img/cine/${id}.${i}.jpg`;
    if (await imageExists(ruta)) return ruta;
  }

  const ultima = `img/cine/${id}.jpg`;
  if (await imageExists(ultima)) return ultima;
  return null;
}

async function mostrarCines() {
  const contenedor = document.getElementById("contenido-interno");
  contenedor.innerHTML = "<br/><h1>Nuestros Cines</h1><br/>";

  try {
    const querySnapshot = await getDocs(collection(db, "cines"));
    if (querySnapshot.empty) {
      contenedor.innerHTML += "<p>No hay cines registrados aún.</p>";
      return;
    }

    for (const doc of querySnapshot.docs) {
      const cine = doc.data();
      console.log("🎬 Cine encontrado:", cine);

      const nombre = cine.RazonSocial || "Cine sin nombre";
      const direccion = cine.Direccion || "Dirección no registrada";
      const telefono = cine.Telefonos || "No disponible";
      const id = cine.id || doc.id;

      const imagen = await buscarImagenParaCine(id);

      contenedor.innerHTML += `
        <div class="contenido-cine" 
             style="width:230px; display:inline-block; text-align:center; margin:10px; vertical-align:top;">
          ${imagen 
            ? `<img src="${imagen}" width="210" height="170" style="border-radius:6px;" onerror="this.style.display='none'">`
            : `<div style="width:227px;height:170px;background:#eee;display:flex;align-items:center;justify-content:center;color:#666;">Sin imagen</div>`}
          <div class="datos-cine" style="margin-top:8px;">
            <h4 style="margin:5px 0;">${nombre}</h4>
            <p style="margin:0; font-size:14px;">${direccion}</p>
            <p style="margin:4px 0 6px 0; font-size:13px;">Teléfono: ${telefono}</p>
            <a href="cine.html?id=${id}">
              <img src="img/varios/ico-info2.png" width="150" height="40" alt="Ver más info"/>
            </a>
          </div>
        </div>
      `;
    }

    console.log("✅ Cines cargados correctamente desde Firebase.");
  } catch (error) {
    console.error("❌ Error al obtener los cines:", error);
    contenedor.innerHTML += "<p>Error al cargar los cines.</p>";
  }
}

mostrarCines();
