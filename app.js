const audios = [
  "audio/24.mp3",
  "audio/29.mp3",
  "audio/36.mp3",
  "audio/41.mp3",
  "audio/48.mp3",
  "audio/53.mp3",
  "audio/60.mp3",
  "audio/64.mp3",
  "audio/65.mp3",
  "audio/69.mp3",
  "audio/72.mp3",
  "audio/77.mp3",
  "audio/79.mp3",
  "audio/84.mp3",
  "audio/96.mp3",
];

let btn = document.querySelector("button");
let body = document.querySelector("body");
let h1 = document.querySelector("h1");

body.addEventListener("keydown", (dets) => {
  console.log(dets.key);
  if (dets.key === "a") {
    h1.innerText = "Key A";
    let audio = new Audio(audios[0]);
    audio.play();
  } else if (dets.key === "s") {
    h1.innerText = "Key S";
    let audio = new Audio(audios[1]);
    audio.play();
  } else if (dets.key === "d") {
    h1.innerText = "Key D";
    let audio = new Audio(audios[2]);
    audio.play();
  } else if (dets.key === "f") {
    h1.innerText = "Key F";
    let audio = new Audio(audios[3]);
    audio.play();
  } else if (dets.key === "g") {
    h1.innerText = "Key G";
    let audio = new Audio(audios[4]);
    audio.play();
  } else if (dets.key === "h") {
    h1.innerText = "Key H";
    let audio = new Audio(audios[5]);
    audio.play();
  } else if (dets.key === "j") {
    h1.innerText = "Key J";
    let audio = new Audio(audios[6]);
    audio.play();
  } else if (dets.key === "k") {
    h1.innerText = "Key K";
    let audio = new Audio(audios[7]);
    audio.play();
  } else if (dets.key === "l") {
    h1.innerText = "Key L";
    let audio = new Audio(audios[8]);
    audio.play();
  } else if (dets.key === "q") {
    h1.innerText = "Key Q";
    let audio = new Audio(audios[9]);
    audio.play();
  } else if (dets.key === "w") {
    h1.innerText = "Key W";
    let audio = new Audio(audios[10]);
    audio.play();
  } else if (dets.key === "e") {
    h1.innerText = "Key E";
    let audio = new Audio(audios[11]);
    audio.play();
  } else if (dets.key === "r") {
    h1.innerText = "Key R";
    let audio = new Audio(audios[12]);
    audio.play();
  } else if (dets.key === "t") {
    h1.innerText = "Key T";
    let audio = new Audio(audios[13]);
    audio.play();
  } else if (dets.key === "y") {
    h1.innerText = "Key Y";
    let audio = new Audio(audios[14]);
    audio.play();
  }
});
