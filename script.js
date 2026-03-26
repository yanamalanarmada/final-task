const particles=document.querySelector(".particles");

if(particles){
  for(let i=0;i<25;i++){
    let span=document.createElement("span");
    span.style.left=Math.random()*100+"%";
    particles.appendChild(span);
  }
}

let data=JSON.parse(localStorage.getItem("appointments"))||[];

function show(){
  let c=document.getElementById("appointments");
  if(!c)return;

  let html="";
  data.forEach((d,i)=>{
    html+=`<div class="item">
      <b>${d.name}</b> (${d.service})<br>
      ${d.date} - ${d.time}<br>
      <button onclick="removeItem(${i})">Cancel</button>
    </div>`;
  });

  c.innerHTML=html;
  localStorage.setItem("appointments",JSON.stringify(data));
}
show();

function book(){
  let name=document.getElementById("name").value;
  let service=document.getElementById("service").value;
  let date=document.getElementById("date").value;
  let time=document.getElementById("time").value;

  if(!name||!date||!time)return;

  data.push({name,service,date,time});
  show();
  document.getElementById("msg").innerText="Booking Confirmed ✅";
}

function removeItem(i){
  data.splice(i,1);
  show();
}

// DARK MODE
const btn=document.getElementById("toggleMode");
if(btn){
  btn.onclick=()=>document.body.classList.toggle("dark");
}

// ACTIVE LINK
document.querySelectorAll("nav a").forEach(link=>{
  if(link.href===location.href)link.classList.add("active");
});