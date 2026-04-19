import { useState,useEffect,useRef } from "react";

export default function App(){

const correctPassword="2772007";

const [password,setPassword]=useState("");
const [open,setOpen]=useState(false);
const [showMessage,setShowMessage]=useState(false);
const [hearts,setHearts]=useState([]);
const [started,setStarted]=useState(false);

const audioRef=useRef(null);


// توليد القلوب
useEffect(()=>{

let arr=[];

for(let i=0;i<180;i++){

arr.push({

left:Math.random()*100,
delay:Math.random()*6,
size:Math.random()*30+10

});

}

setHearts(arr);

},[]);


// typing animation
const TypingText=({text,speed=50})=>{

const [display,setDisplay]=useState("");

useEffect(()=>{

let i=0;

const interval=setInterval(()=>{

setDisplay(text.slice(0,i+1));

i++;

if(i===text.length){

clearInterval(interval);

}

},speed);

return ()=>clearInterval(interval);

},[text]);

return <span>{display}</span>;

};


// تحقق الباسورد + تشغيل الأغنية
const checkPassword=()=>{

if(password.trim()===correctPassword){

setOpen(true);

setTimeout(()=>{

audioRef.current.play();

},300);

}else{

alert("الباسورد غلط ❤️");

}

};


// شاشة البداية
if(!started){

return(

<div style={{

height:"100vh",
background:"linear-gradient(#ff9eb5,#ffc0cb)",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
fontFamily:"cursive",
color:"white"

}}>

<h1>

<TypingText text="Welcome Omnia ❤️" speed={120}/>

</h1>


<button

onClick={()=>setStarted(true)}

style={{

marginTop:"40px",
padding:"15px 40px",
borderRadius:"20px",
border:"none",
background:"#ff4d6d",
color:"white",
fontSize:"20px",
cursor:"pointer",
boxShadow:"0 0 30px pink"

}}

>

Start Experience ✨

</button>

</div>

);

}


// بعد الدخول النهائي
if(open){

return(

<div style={{

height:"100vh",
background:"linear-gradient(#ff9eb5,#ffc0cb)",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
fontFamily:"cursive",
position:"relative",
overflow:"hidden",
color:"white"

}}>


<audio ref={audioRef} src="/love.mp3"/>


{[...Array(60)].map((_,i)=>(

<div key={i}

style={{

position:"absolute",
top:-100,
left:Math.random()*100+"%",
animation:`fall 6s linear infinite`,
animationDelay:(Math.random()*5)+"s",
fontSize:"22px"

}}

>

بحبك ❤️

</div>

))}


<style>

{`

@keyframes fall{

0%{transform:translateY(0);opacity:1;}

100%{transform:translateY(120vh);opacity:0;}

}

@keyframes popup{

from{transform:scale(.5);opacity:0;}

to{transform:scale(1);opacity:1;}

}

`}

</style>


<img

src="/her.jpg"

style={{

width:"260px",
borderRadius:"25px",
boxShadow:"0 0 50px pink",
marginBottom:"20px",
animation:"popup 1.5s ease"

}}

/>


<h1>

<TypingText text="Omnia ❤️" speed={150}/>

</h1>


<h2>

<TypingText text="أنا بحبك " speed={60}/>

</h2>


<button

onClick={()=>setShowMessage(true)}

style={{

marginTop:"25px",
padding:"12px 35px",
borderRadius:"15px",
border:"none",
background:"#ff4d6d",
color:"white",
fontSize:"18px",
cursor:"pointer"

}}

>

افتحي الرسالة 💌

</button>


{showMessage && (

<div style={{

position:"absolute",
background:"white",
color:"#333",
padding:"30px",
borderRadius:"20px",
maxWidth:"500px",
lineHeight:"2",
animation:"popup 1s ease",
boxShadow:"0 0 40px pink",
textAlign:"center"

}}

>

<TypingText

text="من أول مرة شوفتك وأنا حسيت إنك مختلفة عن أي حد قابلته قبل كده... وجودك في حياتي بقى حاجة مهمة جدًا بالنسبالي، ويمكن الموقع ده مجرد محاولة بسيطة أقولك بيها إني بحبك بجد ❤️"

speed={40}

/>


<br/><br/>


<a

href="https://wa.me/201147027325?text=أنا%20كنت%20عايز%20أقولك%20حاجة...%20أنا%20بحبك%20❤️"

target="_blank"

style={{

display:"inline-block",
marginTop:"10px",
padding:"12px 30px",
background:"#25D366",
color:"white",
borderRadius:"12px",
textDecoration:"none",
fontSize:"17px",
boxShadow:"0 0 20px #25D366"

}}

>

ابعتلي ردك على واتساب 💬

</a>


</div>

)}

</div>

);

}


// صفحة الباسورد
return(

<div style={{

height:"100vh",
background:"linear-gradient(#ff9eb5,#ffc0cb)",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
fontFamily:"cursive",
position:"relative",
overflow:"hidden"

}}>


{hearts.map((heart,index)=>(

<div key={index}

style={{

position:"absolute",
left:heart.left+"%",
bottom:"-50px",
fontSize:heart.size+"px",
animation:`float 6s linear infinite`,
animationDelay:heart.delay+"s"

}}

>

❤️

</div>

))}


<style>

{`

@keyframes float{

0%{transform:translateY(0);opacity:1;}

100%{transform:translateY(-120vh);opacity:0;}

}

`}

</style>


<h2 style={{color:"white"}}>

مفاتيح قلبك معايا 🔐

</h2>


<img

src="/me.jpg"

style={{

width:"170px",
borderRadius:"50%",
margin:"20px",
boxShadow:"0 0 40px #ff4d6d"

}}

/>


<input

type="password"
placeholder="ادخلي تاريخ ميلادك"
value={password}
onChange={(e)=>setPassword(e.target.value)}

style={{

padding:"15px",
fontSize:"18px",
borderRadius:"15px",
border:"none",
outline:"none",
background:"#333",
color:"white",
marginBottom:"15px"

}}

/>


<button

onClick={checkPassword}

style={{

padding:"12px 35px",
border:"none",
borderRadius:"15px",
background:"#ff4d6d",
color:"white",
fontSize:"18px",
cursor:"pointer",
boxShadow:"0 0 25px #ff4d6d"

}}

>

دخول ❤️

</button>


</div>

);

}