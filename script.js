let dark=false;



function changeTheme(){


    dark=!dark;


    document.body.classList.toggle(
        "dark",
        dark
    );


}



function showPage(page){


    document.querySelectorAll(".page")
    .forEach(p=>{

        p.classList.remove("active");

    });


    setTimeout(()=>{

        document
        .getElementById(page)
        .classList.add("active");


    },100);



}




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