console.log("Welcome to The Spotify");
let songIndex = 0;
let audioElement = new Audio('2.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar'); 
let mastersongname = document.getElementById('mastersongname'); 
let gif = document.getElementById('gif');
let songs = [
    {        songName:"LALA-MERI-MAA-KE-KANGAN-WAPAS-KAR-DE-TU", filePath:"1.mp3",coverPath:"1.jpg" },
    {        songName:"A Flying Jatt Song ", filePath:"2.mp3",coverPath:"2.jpg" },
    {        songName:"GARIB-KI-MASTI", filePath:"3.mp3",coverPath:"3.jpg" },
    {        songName:"APNE-BAAP-KA-NA-SAMJHO-MAL", filePath:"5.mp3",coverPath:"5.jpg" },
    {        songName:"raja-ko-rani-se", filePath:"6.mp3",coverPath:"6.jpg" },
    {        songName:"raja-ko-rani-se", filePath:"7.mp3",coverPath:"7.jpg" },
    {        songName:"raja-ko-rani-se", filePath:"8.mp3",coverPath:"8.jpg" },
    {        songName:"raja-ko-rani-se", filePath:"9.mp3",coverPath:"9.jpg" },
]


masterPlay.addEventListener ('click',()=>{
    if(audioElement.paused|| audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
        
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
         gif.style.opacity = 0;
    }
})

audioElement.addEventListener('timeupdate',()=>{
    console.log("timeupdate");
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    console.log(progress);
    myProgressBar.value = progress;

})
myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value*audioElement.duration/100;
})

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `${songIndex+1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
         gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
         masterPlay.classList.add('fa-pause-circle');
    })
})
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex = 0;
    }
    else
        {songIndex += 1;}
        audioElement.src = `${songIndex+1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
         gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
})
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex = 0;
    }
    else
        {songIndex -= 1;}
        audioElement.src = `${songIndex+1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
         gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        
})