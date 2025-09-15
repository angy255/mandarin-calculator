let fire = "Huǒ (火)"

document.querySelector('#firstWord').addEventListener('click', train)
document.querySelector('#secondWord').addEventListener('click', hotpot)
document.querySelector('#thirdWord').addEventListener('click', volcano)
document.querySelector('#fourthWord').addEventListener('click', fiery)
document.querySelector('#fifthWord').addEventListener('click', mars)

// made these results a string I guess, could use const instead of let to avoid errors

// INSTEAD OF SONGS HERE, COULD ADD PRONUNCIATION FOR EACH AS AUDIO FILE

let img = document.createElement('img');
let div = document.querySelector('div');

// // should be const instead of let since we are creating new audio clips for each

let vanilla = new Audio ('img/train.mp3');
let strawberry = new Audio('img/hotpot.mp3');
let chocolate = new Audio('img/volcano.mp3');
let pecan = new Audio ('img/fiery.mp3');
let oreo = new Audio ('img/mars.mp3');


function train() {
  let compound = fire + " + chē (车) = Huǒchē (火车)"
  document.querySelector('#placeToPutResult').innerText = compound
  img.src="img/train.jpg" 
  div.appendChild(img)
  vanilla.play();
  strawberry.pause();
  chocolate.pause();
  pecan.pause();
  oreo.pause();
}

function hotpot() {
  let compound = fire + " + guō (锅) = Huǒguō (火锅)"
  document.querySelector('#placeToPutResult').innerText = compound
  img.src="img/hotpot.jpg" 
  div.appendChild(img)
  strawberry.play();
  chocolate.pause();
  pecan.pause();
  oreo.pause();
  vanilla.pause();
}

function volcano() {
  let compound = fire + " + shān (山) = Huǒshān (火山)"
  document.querySelector('#placeToPutResult').innerText = compound
  img.src="img/volcano.jpg" 
  div.appendChild(img)
  chocolate.play();
  pecan.pause();
  oreo.pause();
  vanilla.pause();
  strawberry.pause ();
}

function fiery() {
  let compound = fire + " + rè (热) = Huǒrè (火热)"
  document.querySelector('#placeToPutResult').innerText = compound
  img.src="img/fiery.jpg" 
  div.appendChild(img)
  chocolate.pause();
  pecan.play();
  oreo.pause();
  vanilla.pause();
  strawberry.pause ();
}

function mars() {
  let compound = fire + " + xīng (热) = Huǒxīng (火星)"
  document.querySelector('#placeToPutResult').innerText = compound
  img.src="img/mars.jpg" 
  div.appendChild(img)
  chocolate.pause();
  pecan.pause();
  oreo.play();
  vanilla.pause();
  strawberry.pause ();
}
