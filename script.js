let h2=document.querySelector(".d")
let h3=document.querySelector(".hi")
setInterval(function(){
    let date=new Date();
    let h=date.getHours();
    let m=date.getMinutes();
    let s=date.getSeconds();
    let da=date.getDate();
    let mo=date.getMonth();
    let ye=date.getFullYear();
    h=h<10?"0"+h:h;
    m=m<10?"0"+m:m;
    s=s<10?"0"+s:s;
    h2.innerText=`Time=${h}:${m}:${s}`;
    h3.innerText=`Date=${da}:${mo}:${ye}`;

},1000)