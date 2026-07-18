
/* =========================================
   AMORIS OFFICIALIS
   Script actualizado con música ambiental
   ========================================= */



/* =========================================
   MÚSICA DE FONDO
========================================= */


const music =
document.getElementById("background-music");


const musicButton =
document.getElementById("music-btn");


let musicPlaying = false;



music.volume = 0.25;



musicButton.addEventListener("click",()=>{


    if(musicPlaying){


        music.pause();


        musicButton.innerHTML="🔇";


        musicPlaying=false;



    }else{


        music.play();


        musicButton.innerHTML="🔊";


        musicPlaying=true;



    }



});







/* =========================================
   CAMBIO DE PANTALLAS
========================================= */


const screens =
document.querySelectorAll(".screen");



function showScreen(id){


    screens.forEach(screen=>{

        screen.classList.remove("active");

    });



    document
    .getElementById(id)
    .classList.add("active");


}







/* =========================================
   INICIO
========================================= */


document
.getElementById("enter-btn")
.addEventListener("click",()=>{


    if(!musicPlaying){


        music.play();


        musicPlaying=true;


        musicButton.innerHTML="🔊";


    }



    showScreen("login-screen");



});








/* =========================================
   LOGIN
========================================= */


const correctPassword="210726";



document
.getElementById("login-btn")
.addEventListener("click",()=>{


const password =
document.getElementById("password").value;


const message =
document.getElementById("login-message");



if(password===correctPassword){


    message.innerHTML =
    "✨ Identidad confirmada ✨";



    setTimeout(()=>{


        showScreen("loading-screen");


        startLoading();



    },1200);



}else{


    message.innerHTML =
    "⚠️ Acceso denegado";


}



});








/* =========================================
   CARGA
========================================= */


function startLoading(){


let progress=0;



const bar =
document.getElementById("progress");



const text =
document.getElementById("loading-text");




const interval =
setInterval(()=>{


progress+=2;



bar.style.width =
progress+"%";



if(progress<40){


text.innerHTML=
"📜 Consultando archivos del Ministerio...";



}else if(progress<80){


text.innerHTML=
"🦉 Analizando vínculo mágico...";



}else{


text.innerHTML=
"✨ Expediente autorizado";



}




if(progress>=100){


clearInterval(interval);



setTimeout(()=>{


showScreen("scroll-screen");


},1500);



}



},80);



}








/* =========================================
   CARTA
========================================= */


document
.getElementById("open-letter")
.addEventListener("click",()=>{


showScreen("letter-screen");


writeLetter();


});






const letterText = `

⚠️ MINISTERIO DE MAGIA

EXPEDIENTE N.º 210726


Asunto:
Investigación sobre un vínculo mágico excepcional.


Después de una larga investigación,
el Ministerio de Magia ha detectado
un fenómeno bastante inusual.


Durante meses, dos personas han compartido
momentos, risas, apoyo y mucho cariño,
como si un hechizo ya las hubiera unido.


Sin embargo, existe un pequeño detalle pendiente...


La declaración oficial todavía no ha sido realizada.


Como dijo Albus Dumbledore:


"La felicidad puede hallarse incluso en los momentos más oscuros,
si somos capaces de usar bien la luz."


Y tú has traído mucha felicidad a mi vida.


Gracias por cada momento,
cada sonrisa y cada recuerdo.


Por ello el Ministerio autoriza lanzar:


✨ AMORIS OFFICIALIS ✨


Un hechizo creado para unir oficialmente
dos corazones que ya encontraron su magia.


`;



let letterIndex=0;



function writeLetter(){


const box =
document.getElementById("letter-text");



box.innerHTML="";


letterIndex=0;



const typing =
setInterval(()=>{


box.innerHTML +=
letterText[letterIndex];


letterIndex++;



if(letterIndex>=letterText.length){


clearInterval(typing);


}



},35);



}








/* =========================================
   HECHIZO
========================================= */


document
.getElementById("launch-btn")
.addEventListener("click",()=>{


createMagicExplosion();



showScreen("spell-screen");



setTimeout(()=>{


showScreen("proposal-screen");


},3500);



});







/* =========================================
   BOTÓN NO
========================================= */


const noButton =
document.getElementById("no-btn");



noButton.addEventListener("mouseover",()=>{


noButton.style.transform =

`translate(
${Math.random()*400-200}px,
${Math.random()*300-150}px
)`;



});







/* =========================================
   BOTÓN SÍ
========================================= */


document
.getElementById("yes-btn")
.addEventListener("click",()=>{


createMagicExplosion();



setTimeout(()=>{


showScreen("certificate-screen");


},2500);



});








/* =========================================
   EXPLOSIÓN
========================================= */


function createMagicExplosion(){



const explosion =
document.createElement("div");



explosion.className =
"particles-explosion";



document.body.appendChild(explosion);




for(let i=0;i<100;i++){


let particle =
document.createElement("span");



particle.style.setProperty(
"--x",
`${Math.random()*600-300}px`
);



particle.style.setProperty(
"--y",
`${Math.random()*600-300}px`
);



explosion.appendChild(particle);



}



setTimeout(()=>{


explosion.remove();


},3000);



}




/* =========================================
   CERTIFICADO PDF OFICIAL
========================================= */

const sello = new Image();
sello.src = "assets/sello.png";

document
.getElementById("download-btn")
.addEventListener("click",()=>{

// Mostrar carga del certificado

const loader = document.getElementById("certificate-loader");
const loaderText = document.getElementById("loader-text");


loader.classList.add("active");


loaderText.innerHTML =
"Verificando identidad...";


setTimeout(()=>{

loaderText.innerHTML =
"Creando certificado oficial...";

},1000);


setTimeout(()=>{

loaderText.innerHTML =
"Aplicando sello digital...";

},2000);


setTimeout(()=>{

loaderText.innerHTML =
"Certificado listo ✨";

},3000);

const { jsPDF } =
window.jspdf;



const pdf =
new jsPDF({

    orientation:"portrait",

    unit:"mm",

    format:"a4"

});


/* Fondo pergamino */


pdf.setFillColor(244,223,170);

pdf.rect(
0,
0,
210,
297,
"F"
);




/* Marco exterior */


pdf.setDrawColor(184,135,44);

pdf.setLineWidth(3);


pdf.rect(
15,
15,
180,
267
);



pdf.setLineWidth(1);


pdf.rect(
22,
22,
166,
253
);






/* Título */


pdf.setTextColor(90,55,10);


pdf.setFontSize(22);


pdf.text(
"MINISTERIO DE MAGIA",
105,
50,
{
align:"center"
}
);






pdf.setFontSize(16);


pdf.text(
"CERTIFICADO OFICIAL DE HECHIZO",
105,
65,
{
align:"center"
}
);






/* Contenido */


pdf.setFontSize(11);


const lines = [

"Expediente Nº 210726",

"",

"Por medio del presente documento mágico,",
"el Ministerio de Magia certifica que:",

"",

"JUAN DAVID NARANJO",

"",

"ha aceptado oficialmente el hechizo:",

"",

"AMORIS OFFICIALIS",

"",

"convirtiéndose oficialmente en el novio de:",

"",

"JHOJHAN STEBAN SANCHEZ",

"",

"Este certificado reconoce el inicio",
"de una nueva historia llena de cariño,",
"magia y momentos inolvidables.",

"",

"Fecha de emisión:",
"21/07/2026",

"",

"Emitido por:",
"Ministerio de Magia",

"",

"\"Las mejores historias no necesitan magia",
"para ser increíbles...",
"porque algunas personas ya hacen que",
"todo parezca mágico.\""

];


let y = 95;


lines.forEach(line=>{


pdf.text(
line,
105,
y,
{
align:"center"
}
);


y += 5;


});


/* Sello */

pdf.setDrawColor(150,100,20);

pdf.setLineWidth(2);

pdf.circle(
105,
253,
16
);


// Texto del sello

pdf.setFontSize(7);

pdf.text(
"AMORIS",
105,
250,
{
align:"center"
}
);


pdf.setFontSize(9);

pdf.text(
"AO",
105,
254,
{
align:"center"
}
);


pdf.setFontSize(6);

pdf.text(
"OFFICIALIS",
105,
258,
{
align:"center"
}
);


pdf.save(
"Certificado_Amoris_Officialis.pdf"
);


// Mantener pantalla para mostrar cierre

setTimeout(()=>{

document.querySelector(".loader-box").style.display="none";

document.getElementById("final-message").style.display="block";


},4500);

document
.getElementById("restart-btn")
.addEventListener("click",()=>{

location.reload();

});

});


