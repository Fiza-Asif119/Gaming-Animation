var char1 = document.getElementById('char1');
var char2 = document.getElementById('char2');


var left = 0;
var right = 0;

function animatedChar(){
    console.log(event.keyCode);
    //____________________________________________________________________________________CHAR1 MOVEMENT_________________________________________________________
    if(event.keyCode === 68 && left < 1150){
        left = left +20;
        char1.style.left = left +"px";
        char1.src = 'https://www.fightersgeneration.com/characters3/ryo-cvs-retardrun.gif'
        char1.style.transform = "scaleX(1)";
        char1.style.width="200px"
    }
    if(event.keyCode === 65 && left > 5){
        left = left-20;
        char1.style.left = left +"px"
        char1.src = 'https://www.fightersgeneration.com/characters3/ryo-cvs-retardrun.gif'
        char1.style.transform = "scaleX(1)"
        char1.style.width = "200px"
    }
    if(event.keyCode === 32 && left<1040){
        char1.src = 'https://www.fightersgeneration.com/characters3/ryo-twokicks2.gif';
        char1.style.width="340px"
        char1.style.transform = "scaleX(-1)"
        setTimeout(()=>{
            char1.src = 'https://www.fightersgeneration.com/characters3/ryo-cvs-tauntin.gif'
            char1.style.width = "160px"
            char1.style.transform = "scaleX(1)";
        },2000)
    }
    //____________________________________________________________________________________CHAR2 MOVEMENT_________________________________________________________

    if(event.keyCode === 80 && right < 1150){
        right = right + 20;
        char2.style.right = right + "px"
        char2.src = "https://www.fightersgeneration.com/np7/char/gifs/kyo/kyo-xi-walk.gif"
        char2.style.width="133px"
    }
    if(event.keyCode === 75 && right > 0){
        right = right - 20;
        char2.style.right = right + "px"
        char2.src = "https://www.fightersgeneration.com/np7/char/gifs/kyo/kyo-xi-walk.gif"
        char2.style.width="133px"
        char2.style.transform = "scaleX(-1)"
    }
    if(event.keyCode === 83){
        char2.src = "https://www.fightersgeneration.com/characters2/kyo98-standingattacks.gif";
        char2.style.width="304px"
        char2.style.transform = "scaleX(-1)"
        setTimeout(()=>{
            char2.src = "https://www.fightersgeneration.com/characters2/kyo-old-reg-stance.gif"
            char2.style.width = "160px"
            char2.style.transform = "scaleX(-1)";
        },2000)
    }
}


function stopChar(){
    //____________________________________________________________________________________CHAR1 STOP_________________________________________________________
    if(event.keyCode === 65 && left >= 0){
        setTimeout(()=>{
            char1.src = 'https://www.fightersgeneration.com/characters3/ryo-cvs-tauntin.gif'
            char1.style.width = "160px"
            char1.style.transform = "scaleX(1)";
        },3000)
    }
    
    if(event.keyCode === 68){

        setTimeout(()=>{
            char1.src = 'https://www.fightersgeneration.com/characters3/ryo-cvs-tauntin.gif'
            char1.style.width = "160px"
            char1.style.transform = "scaleX(1)";
        },3000)
    }
    //____________________________________________________________________________________CHAR2 STOP_________________________________________________________
        if(event.keyCode === 80 && right >=5){
        setTimeout(()=>{
            char2.src = 'https://www.fightersgeneration.com/characters2/kyo-old-reg-stance.gif'
            char2.style.width = "160px"
            char2.style.transform = "scaleX(-1)";
        },3000)
    }

    if(event.keyCode === 75){

        setTimeout(()=>{
            char2.src = 'https://www.fightersgeneration.com/characters2/kyo-old-reg-stance.gif'
            char2.style.width = "160px"
            char2.style.transform = "scaleX(-1)";
        },3000)
    }
}
window.onkeydown = animatedChar;
window.onkeyup = stopChar;