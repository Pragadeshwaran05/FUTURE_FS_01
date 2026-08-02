const words=[
"Software Developer",
"Full Stack Developer",
"Machine Learning Enthusiast",
"Python Developer"
];

let i=0;
let j=0;
let current="";
let isDeleting=false;

function type(){

    current=words[i];

    if(!isDeleting){

        document.getElementById("typing").textContent=
        current.substring(0,j++);

        if(j>current.length){

            isDeleting=true;

            setTimeout(type,1200);

            return;
        }

    }else{

        document.getElementById("typing").textContent=
        current.substring(0,j--);

        if(j==0){

            isDeleting=false;

            i++;

            if(i>=words.length)i=0;

        }

    }

    setTimeout(type,isDeleting?60:120);

}

type();
const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "300px";
glow.style.height = "300px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background = "radial-gradient(circle,#2563eb55,transparent 70%)";
glow.style.transform = "translate(-50%,-50%)";
glow.style.zIndex = "-1";

document.body.appendChild(glow);

document.addEventListener("mousemove",e=>{

    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";

});
