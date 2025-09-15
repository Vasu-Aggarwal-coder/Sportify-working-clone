console.log("hi ia am working ");
let song=new Audio();// it is a object that contain the song which is played it is current playing song its src is changed to change the song  
let songli=[];

async function getlink() {
let a =await fetch("http://127.0.0.1:5500/songs/")
let t=await a.text();
console.log(t);   
let div=document.createElement("div")
div.innerHTML=t
let i= div.getElementsByClassName("icon icon-mp3")
console.log(i);   
let song=[]; 
for (let ind=0 ; ind<i.length  ; ind++) {
  song.push(i[ind].href.split(`/songs/`)[1])
}
let namesongs=[];
for(let index=0;index<song.length;index++)
{
       console.log(song[index])

    namesongs[index]=((song[index].slice(32)).replaceAll("%20"," ").replace("128 Kbps.mp3",""))
     
}

let p=document.getElementsByClassName("lib")[0].firstElementChild;
for (const i of song) {
  p.innerHTML=p.innerHTML+`     <li class="so">
            <img class="imag" src="music.svg" alt="">
            <div class="inf">
        
            <div class="sn">${ (i.replaceAll("%20"," "))}</div>
            <div class="an">artist name</div>
        </div>
        <div class="playnow">play now</div>
        <img class="imag" src="play.svg" alt="">

    </li> `
}

Array.from(document.querySelector(".lib").getElementsByTagName("li")).forEach(e => {
  e.addEventListener("click", element => {
      // playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
// console.log(e.querySelector(".inf").firstElementChild.innerHTML)
console.log(e)

let playm=((e.querySelector(".inf").firstElementChild.innerHTML).trim())
// console.log(playm)
console.log(playm)


playsong(playm)
})
})




return song;
}



async function playsong(track){

 song.src="/songs/"+track;
 song.play();
 document.querySelector(".songname").innerHTML=track
 document.querySelector(".duration").innerHTML=track

}


function sectomin(a)
{
  let a1=Math.ceil(a%60);
  let a2=Math.ceil(a/60)-1;
  if(a2<=9)
  {
    a2="0"+a2;
  }
  if(a1<=9)
    {
      a1="0"+Math.ceil(a1);
    }
    if(isNaN(a2)||isNaN(a1))
    {
      return "00:00";
    }
  return a2+":"+a1;

}

function sectodis(a,b)
{
  return (a/b)*100;

}


async function f1()
{   
  
 songli=await getlink();
 song.src="/songs/"+songli[0];
 document.querySelector(".songname").innerHTML=(song.src).replaceAll("%20"," ").replace("http://127.0.0.1:5500/songs/","")
 document.querySelector(".duration").innerHTML="00:00/00:00"

console.log("hi")
 


play.addEventListener("click", () => {
  if (song.paused) {
      song.play()
      play.src = "pause.svg"
  }
  else {
      song.pause()
      play.src = "play.svg"
  }
})

song.addEventListener("timeupdate",()=>{
  // console.log(song.currentTime,song.duration)
  // console.log("")
 document.querySelector(".duration").innerHTML=sectomin(song.currentTime)+"/"+ sectomin(song.duration)           ;

 document.querySelector(".circle").style.left = (song.currentTime / song.duration) * 100 + "%";

})

document.querySelector(".seekbar").addEventListener("click",e=>{
let p=((e.offsetX/e.target.getBoundingClientRect().width)*100)
console.log(p)
document.querySelector(".circle").style.left = p+"%";
song.currentTime=(song.duration*p)/100;

})


document.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
      event.preventDefault(); // Prevent scrolling when space is pressed
      if (song.paused) {
          song.play(); 
           play.src="pause.svg"
      } else {
          song.pause();
          play.src="play.svg"

      }
  }

})




next.addEventListener("click", () => {
// console.log(song.src);

// for (const e of songli) {
//   console.log(e);
  
// }

 let inde= songli.indexOf((song.src).replace("http://127.0.0.1:5500/songs/",""));
//  console.log(inde);
playsong((songli[(inde+1)%songli.length]).replaceAll("%20"," "));


      
})






prev.addEventListener("click", () => {
   let inde= songli.indexOf((song.src).replace("http://127.0.0.1:5500/songs/",""));
  playsong((songli[(inde-1)%songli.length]).replaceAll("%20"," "));
  
  
        
  })

}



console.log("hi 2")


f1()