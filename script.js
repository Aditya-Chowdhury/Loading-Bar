let interval;
function fun() {
    interval=setInterval(Action,60);
}
function Action(){
   let element=document.getElementById('line');
   let width=element.offsetWidth;
   if(width>=300){
    clearInterval(interval);
    return;
   }
    width+=5;
    element.style.width=width+"px";
}

