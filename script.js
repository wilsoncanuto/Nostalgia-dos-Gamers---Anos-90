const canvas = document.getElementById("maze-canvas");
const ctx = canvas.getContext("2d");

let width,height;
let actors=[];

function resize(){
width=window.innerWidth;
height=window.innerHeight;

canvas.width=width;
canvas.height=height;
}

class Actor{

constructor(type,color){
this.type=type;
this.color=color;
this.reset();
}

reset(){

this.size=20;

this.x=Math.random()*width;
this.y=Math.random()*height;

this.speed=1.5+Math.random();

this.dir=Math.floor(Math.random()*4);

this.mouthOpen=0;
this.mouthDir=1;

}

update(){

if(this.dir===0) this.x+=this.speed;
if(this.dir===1) this.x-=this.speed;
if(this.dir===2) this.y-=this.speed;
if(this.dir===3) this.y+=this.speed;

if(
this.x<-40 ||
this.x>width+40 ||
this.y<-40 ||
this.y>height+40 ||
Math.random()<0.01
){

this.dir=Math.floor(Math.random()*4);

if(this.x<-40) this.x=width;
if(this.x>width+40) this.x=0;

if(this.y<-40) this.y=height;
if(this.y>height+40) this.y=0;

}

if(this.type==="pacman"){

this.mouthOpen+=0.1*this.mouthDir;

if(
this.mouthOpen>0.3 ||
this.mouthOpen<0
){
this.mouthDir*=-1;
}

}

}

draw(){

ctx.fillStyle=this.color;
ctx.globalAlpha=.3;

if(this.type==="pacman"){

let a=this.dir*(Math.PI/2);

ctx.beginPath();

ctx.moveTo(this.x,this.y);

ctx.arc(
this.x,
this.y,
this.size/2,
(0.2+this.mouthOpen)*Math.PI+a,
(1.8-this.mouthOpen)*Math.PI+a
);

ctx.lineTo(this.x,this.y);

ctx.fill();

}else{

ctx.fillRect(this.x-8,this.y-8,16,12);

ctx.beginPath();
ctx.arc(this.x,this.y-8,8,Math.PI,0);
ctx.fill();

ctx.fillRect(this.x-8,this.y+4,4,4);
ctx.fillRect(this.x,this.y+4,4,4);
ctx.fillRect(this.x+4,this.y+4,4,4);

ctx.fillStyle="white";

ctx.fillRect(this.x-5,this.y-5,3,3);
ctx.fillRect(this.x+2,this.y-5,3,3);

}

}

}

function init(){

resize();

actors=[
new Actor("pacman","#facc15"),
new Actor("ghost","#ef4444"),
new Actor("ghost","#f472b6"),
new Actor("ghost","#22d3ee"),
new Actor("ghost","#fb923c")
];

}

function animate(){

ctx.clearRect(0,0,width,height);

actors.forEach(actor=>{
actor.update();
actor.draw();
});

requestAnimationFrame(animate);

}

window.addEventListener("resize",resize);

init();
animate();

console.log(
"%c WAKA WAKA WAKA ",
"background:#1e3a8a;color:#facc15;padding:5px;"
);