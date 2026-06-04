// Todo tu JavaScript se reduce a este bloque único:

// Variable para el secreto (Ya la tenías)
let hizoClicEnSecreto = false;

// 1. ESTO HACE QUE ARRANQUE EN "INICIO" APENAS CARGA LA PÁGINA
mostrarSeccion("inicio");

// 2. FUNCIÓN PRINCIPAL QUE CAMBIA EL CONTENIDO
function mostrarSeccion(seccion) {
    const escenario = document.getElementById("contenido-principal");
    let textoHTML = "";

    switch (seccion) {
        
        case "inicio":
            textoHTML = "<h2>Bienvenidos a Inicio</h2><p>Esta es la página principal.</p>";
            
            // Cumplimos con el requisito del IF
            if (hizoClicEnSecreto === true) {
                textoHTML += "<p style='color: blue;'><strong>¡Mensaje Secreto Revelado!</strong></p>";
            } else {
                textoHTML += "<button onclick='activarSecreto()'>Ver secreto</button>";
            }
            break;

        case "videojuegos":
            textoHTML = "<h2>Videojuegos</h2><p>Texto de videos...</p>";
            
            // Cumplimos con el requisito del WHILE (Un contador simple de ejemplo)
            let contador = 1;
            textoHTML += "<ul>";
            while (contador <= 3) {
                textoHTML += `<li>Consola recomendada N° ${contador}</li>`;
                contador++; // Sumamos 1 para que el bucle avance y no se rompa la página
            }
            textoHTML += "</ul>";
            break;

        case "juegos":
            textoHTML = "<h2>Mis Juegos</h2><p>Lista de juegos...</p>";
            
            // Cumplimos con el requisito del ARRAY y el FOR
            let misJuegosFavoritos = ["Minecraft", "GTA San Andreas", "PES", "Sonic"];
            
            textoHTML += "<ul>";
            // El bucle FOR recorre el array uno por uno
            for (let i = 0; i < misJuegosFavoritos.length; i++) {
                textoHTML += `<li>🎮 ${misJuegosFavoritos[i]}</li>`;
            }
            textoHTML += "</ul>";
            break;
    }

    // Al final, inyecta todo el texto generado dentro del <main> del HTML
    escenario.innerHTML = textoHTML;
}

// 3. FUNCIÓN PARA EL BOTÓN SECRETO (Ya la tenías)
function activarSecreto() {
    hizoClicEnSecreto = true;
    mostrarSeccion("inicio"); // Recarga "inicio" para que el IF detecte el cambio
}
