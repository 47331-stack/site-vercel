// =============================
// TEMA ESCURO
// =============================


let dark = false;



function changeTheme(){


    dark = !dark;



    document.body.classList.toggle(
        "dark",
        dark
    );


}









// =============================
// TROCA DE PÁGINAS
// =============================


function showPage(page){


    document
    .querySelectorAll(".page")
    .forEach(p=>{


        p.classList.remove("active");


    });




    setTimeout(()=>{


        document
        .getElementById(page)
        .classList.add("active");



    },100);



}









// =============================
// LOGIN
// =============================


function login(){



    let id = 
    document.getElementById("user").value;



    let password =
    document.getElementById("password").value;




    let error =
    document.getElementById("error");






    if(id==="1" && password==="123"){



        error.style.display="none";



        showPage("loadingPage");






        setTimeout(()=>{


            showPage("homePage");



        },4000);




    }

    else{


        error.style.display="block";


    }



}











// =============================
// LOGO MÓVEL + RASTRO NEON
// =============================



const logo = 
document.getElementById("movingLogo");



const canvas =
document.getElementById("trailCanvas");



const ctx =
canvas.getContext("2d");






function resizeCanvas(){


    canvas.width =
    window.innerWidth;



    canvas.height =
    window.innerHeight;



}



resizeCanvas();



window.addEventListener(
"resize",
resizeCanvas
);








let dragging = false;



let offsetX = 0;



let offsetY = 0;



let lastPosition = null;









// Quando clicar na logo

logo.addEventListener(
"pointerdown",
(e)=>{


    dragging = true;



    // ativa brilho

    logo.classList.add(
        "dragging"
    );




    logo.setPointerCapture(
        e.pointerId
    );





    const rect =
    logo.getBoundingClientRect();





    offsetX =
    e.clientX - rect.left;




    offsetY =
    e.clientY - rect.top;






    lastPosition = {


        x:e.clientX,


        y:e.clientY


    };



});











// Enquanto arrasta

logo.addEventListener(
"pointermove",
(e)=>{


    if(!dragging)
    return;






    let x =
    e.clientX - offsetX;



    let y =
    e.clientY - offsetY;







    logo.style.left =
    x + "px";



    logo.style.top =
    y + "px";




    logo.style.transform =
    "none";









    // cria o rastro

    if(lastPosition){



        ctx.beginPath();



        ctx.moveTo(

            lastPosition.x,

            lastPosition.y

        );






        ctx.lineTo(

            e.clientX,

            e.clientY

        );







        ctx.strokeStyle =
        "#fff000";





        ctx.lineWidth =
        5;






        ctx.shadowColor =
        "#ffff00";






        ctx.shadowBlur =
        25;






        ctx.lineCap =
        "round";







        ctx.stroke();



    }








    lastPosition = {


        x:e.clientX,


        y:e.clientY


    };



});











// Soltou a logo

logo.addEventListener(
"pointerup",
()=>{


    dragging = false;



    // remove brilho

    logo.classList.remove(
        "dragging"
    );




    lastPosition = null;



});









// Caso saia da tela segurando

logo.addEventListener(
"pointercancel",
()=>{


    dragging = false;



    logo.classList.remove(
        "dragging"
    );



});









// =============================
// LIMPEZA SUAVE DO RASTRO
// =============================


function fadeTrail(){



    ctx.globalCompositeOperation =
    "destination-out";



    ctx.fillStyle =
    "rgba(0,0,0,0.08)";



    ctx.fillRect(

        0,

        0,

        canvas.width,

        canvas.height

    );




    ctx.globalCompositeOperation =
    "source-over";



    requestAnimationFrame(
        fadeTrail
    );



}



fadeTrail();