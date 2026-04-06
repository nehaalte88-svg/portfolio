document.getElementById("toggle").onclick = () => {
  document.body.classList.toggle("light");
};

function sendMsg(e){
  e.preventDefault();
  alert("Message Sent Successfully!");
}

let text="Frontend Developer";
let i=0;

function typing(){
  if(i<text.length){
    document.querySelector(".typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing,100);
  }
}
typing();