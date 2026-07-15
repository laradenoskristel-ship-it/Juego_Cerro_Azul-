
let nivel = 1;

const niveles = [

{
    titulo:"Muelle de Cerro Azul",
    imagen:"imagenes/muelle.png",
    personaje:"personajes/misu.png",
    mensaje:"🐰 ¡Hola! Soy Misu. El muelle de Cerro Azul fue inaugurado en 1924 para exportar azúcar desde las haciendas locales y hoy es un atractivo turístico esencial donde los visitantes disfrutan de la pesca artesanal y de un hermoso paisaje costero ideal para realizar paseos frente al mar."
},

{
    titulo:"Playa de Cerro Azul",
    imagen:"imagenes/playa.png",
    personaje:"personajes/tiger.png",
    mensaje:"🐯 ¡Hola! Soy Tiger. La playa de Cerro Azul es un destino popular en Cañete, reconocido por sus olas ideales para el surf y por ser un espacio familiar perfecto para disfrutar del sol y la deliciosa gastronomía marina local."
},

{
    
    titulo:"Monumento Japonés",
    imagen:"imagenes/monumento.png",
    personaje:"personajes/marquitos.png",
    mensaje:"🐵 ¡Hola! Soy Marquitos. El Monumento Japonés de Cerro Azul simboliza la amistad entre Perú y Japón y recuerda el aporte de la comunidad japonesa. Es un lugar muy visitado por quienes desean conocer la historia y disfrutar de un hermoso paisaje junto al mar."
}

];

let tableroEstado=[1,2,3,4,5,6,7,8,0];
let movimientos = 0;
let segundos = 0;
let temporizador;

const botonJugar = document.getElementById("jugar");

botonJugar.addEventListener("click", function(){

    iniciarJuego();
});

function iniciarJuego(){

    ayudaUsada = false;
    tableroEstado = [1,2,3,4,5,6,7,8,0];

    document.body.innerHTML = `
    <div class="nivel">

        <h1>🌊 NIVEL ${nivel} 🌊</h1>

        <h2>${niveles[nivel-1].titulo}</h2>

        <p>Arma el rompecabezas.</p>

        <img id="fotoLugar" src="${niveles[nivel-1].imagen}" alt="Muelle de Cerro Azul">
        <button id="mezclar">🔀 Mezclar piezas</button>

        <div id="tablero" class="tablero"></div>

        <button id="verInfo" style="display:none;">
        📖 Conocer este lugar
        </button>

        <button id="ayuda">
        🐰 Pedir ayuda
        </button>

        <div class="barraProgreso">

        <div class="progreso" id="progreso"></div>

        </div>

         <div class="infoJuego">
         <h3 id="tiempo">⏰ Tiempo: 00:00</h3>
         <h3 id="movimientos">🔢 Movimientos: 0</h3>
         <h3>🏆 Nivel ${nivel} de 3</h3>
        </div>

<div id="ventanaInfo" class="oculto">

    <div class="tarjeta">

       <img id="personaje"
       src="personajes/misu.png"
       alt="Misu">

        <h2>¡Lo lograste!</h2>

        <p id="textoInfo"></p>

        <button id="continuar" style="display:none;">
        ➡️ Continuar la aventura
        </button>

    </div>

</div>


        `;
   
    mezclarTablero();

    document.getElementById("progreso").style.width =
   (nivel*33)+"%";

   iniciarCronometro();

    document.getElementById("mezclar").addEventListener("click", mezclarTablero);

    document.getElementById("ayuda").addEventListener("click", usarAyuda);

    document.getElementById("verInfo").addEventListener("click", abrirInformacion);

    document.getElementById("continuar").addEventListener("click", siguienteNivel);

}

function dibujarTablero(){

    const tablero = document.getElementById("tablero");

    tablero.innerHTML = "";

    tableroEstado.forEach((valor, posicion)=>{

        const pieza = document.createElement("div");

        pieza.style.backgroundImage =
        `url("${niveles[nivel-1].imagen}")`;

        if(valor===0){
            pieza.className="pieza vacia";
        }else{
            pieza.className="pieza p"+valor;
        }

        pieza.addEventListener("click",()=>moverPieza(posicion));

        tablero.appendChild(pieza);

    });

}


function iniciarCronometro(){

    segundos=0;

    clearInterval(temporizador);

    temporizador=setInterval(()=>{

        segundos++;

        const min=Math.floor(segundos/60);
        const seg=segundos%60;

        document.getElementById("tiempo").textContent=
        `?? Tiempo: ${String(min).padStart(2,"0")}:${String(seg).padStart(2,"0")}`;

    },1000);

}
function mezclarTablero(){

    for(let i=0; i<100; i++){

        const a = Math.floor(Math.random()*9);
        const b = Math.floor(Math.random()*9);

        [tableroEstado[a], tableroEstado[b]] =
        [tableroEstado[b], tableroEstado[a]];

    }

    movimientos = 0;

    document.getElementById("movimientos").textContent =
    "🔢 Movimientos: 0";

    dibujarTablero();

}

function moverPieza(posicion){

    const vacia = tableroEstado.indexOf(0);

    const mismaFila = Math.floor(posicion/3)===Math.floor(vacia/3);

    const puedeMover =
        Math.abs(posicion-vacia)===3 ||
        (Math.abs(posicion-vacia)===1 && mismaFila);

    if(!puedeMover) return;

    [tableroEstado[posicion],tableroEstado[vacia]] =
    [tableroEstado[vacia],tableroEstado[posicion]];

    movimientos++;

    document.getElementById("movimientos").textContent =
    "Movimientos: "+movimientos;

    dibujarTablero();

    verificarVictoria();

}

function verificarVictoria(){

    const solucion = [1,2,3,4,5,6,7,8,0];

    for(let i=0; i<9; i++){

        if(tableroEstado[i] !== solucion[i]){
            return;
        }

    }

    clearInterval(temporizador);

    document.getElementById("personaje").src =
    niveles[nivel-1].personaje;

    document.getElementById("textoInfo").textContent = "";

    document.getElementById("continuar").style.display = "none";

    if(nivel === 3){
        document.getElementById("continuar").textContent = "🏆 Ver resultado";
    }else{
        document.getElementById("continuar").textContent = "➡️ Continuar la aventura";
    }

    document.getElementById("verInfo").style.display = "inline-block";

}

function siguienteNivel(){

    document.getElementById("ventanaInfo").classList.add("oculto");

    document.getElementById("continuar").disabled = false;

    nivel++;

    if(nivel > 3){

        document.body.innerHTML = `

        <div class="pantallaFinal">

            <h1>🏆 ¡FELICIDADES! 🏆</h1>

            <h2>Terminaste la aventura turística</h2>

            <div class="personajesFinal">

                <img src="personajes/misu.png" width="140">

                <img src="personajes/tiger.png" width="140">

                <img src="personajes/marquitos.png" width="140">

            </div>

            <p>
            🌊 Gracias por recorrer los lugares turísticos de Cerro Azul.
            Esperamos que hayas aprendido y disfrutado esta aventura junto a nuestras mascotas.
            </p>

            <h3>🐰 Misu • 🐯 Tiger • 🐵 Marquitos</h3>

            <button onclick="location.reload()">
                🎮 Volver a jugar
            </button>

        </div>

        `;

        return;

    }
document.body.innerHTML = `
<div class="pantallaFinal">

<h1>🌸 ¡Excelente trabajo! 🌸</h1>

<h2>Preparando el siguiente lugar turístico...</h2>

<p>Nuestros amigos están listos para seguir la aventura. 🌊</p>

</div>
`;

setTimeout(() => {

    tableroEstado = [1,2,3,4,5,6,7,8,0];

    movimientos = 0;

    iniciarJuego();

},2000);


}


function escribirTexto(texto){

    const cuadro = document.getElementById("textoInfo");

    cuadro.textContent = "";

    let i = 0;

    const intervalo = setInterval(()=>{

        cuadro.textContent += texto.charAt(i);

        i++;


    if(i >= texto.length){

    clearInterval(intervalo);

    document.getElementById("continuar").disabled = false;

    document.getElementById("continuar").style.display = "inline-block";

    if(nivel === 3){
        document.getElementById("continuar").textContent = "🏆 Ver resultado";
    }else{
        document.getElementById("continuar").textContent = "➡️ Siguiente nivel";
    }

}

    },40);

}

let ayudaUsada = false;

document.getElementById("personaje").src =
"personajes/tiger.png";

document.getElementById("continuar").textContent =
"🐯 Siguiente nivel";

document.getElementById("continuar").style.display =
"inline-block";

function usarAyuda(){

    if(ayudaUsada){
        return;
    }

    ayudaUsada = true;

    alert("🐰 Misu: ¡Te ayudaré con una pieza!");

    const solucion = [1,2,3,4,5,6,7,8,0];

    for(let i=0; i<9; i++){

        if(tableroEstado[i] !== solucion[i]){

            const posicionCorrecta = tableroEstado.indexOf(solucion[i]);

            [tableroEstado[i], tableroEstado[posicionCorrecta]] =
            [tableroEstado[posicionCorrecta], tableroEstado[i]];

            break;

        }

    }

    dibujarTablero();

    document.getElementById("ayuda").disabled = true;

    document.getElementById("ayuda").textContent =
    "✅ Ayuda usada";


}


function abrirInformacion(){

    console.log("Entró a abrirInformacion");

    document.getElementById("verInfo").style.display = "none";

    document.getElementById("ventanaInfo").classList.remove("oculto");

    document.getElementById("personaje").src =
    niveles[nivel-1].personaje;

    escribirTexto(niveles[nivel-1].mensaje);

}