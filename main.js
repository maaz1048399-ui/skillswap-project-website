/* Shared UI helpers and navbar. Every page needs <div id="site-nav"> and <body data-page="..."> */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function me(){var id=getCurrentUserId();return id?getStudent(id):null;}
function avatar(name,size){                       // coloured circle with initials
  var h=0;for(var i=0;i<name.length;i++)h=(h*31+name.charCodeAt(i))%360;
  var ini=name.split(" ").map(function(w){return w[0];}).slice(0,2).join("").toUpperCase();
  var st="background:hsl("+h+" 45% 36%);"+(size?"width:"+size+"px;height:"+size+"px;font-size:"+Math.round(size*0.38)+"px":"");
  return '<span class="avatar" style="'+st+'">'+esc(ini)+"</span>";
}
function tags(arr,cls){return arr.map(function(t){return '<span class="tag '+(cls||"")+'">'+esc(t)+"</span>";}).join("");}
function toast(msg){
  var t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=msg;
  document.body.appendChild(t);setTimeout(function(){t.remove();},2600);
}
function studentCard(s,opt){                      // opt: {score, mutual}
  opt=opt||{};var sent=false,u=me();
  if(u)sent=getRequests().some(function(r){return r.fromId===u.id&&r.toId===s.id&&r.status==="pending";});
  var match=opt.score!=null?'<div class="lbl">'+(opt.mutual?"Two-way match":"One-way match")+' <b class="score">'+Math.min(opt.score,100)+'%</b></div><div class="bar"><i style="width:'+Math.min(opt.score,100)+'%"></i></div>':"";
  return '<article class="card"><div class="who">'+avatar(s.name)+'<div><h3><a href="profile.html?id='+s.id+'">'+esc(s.name)+'</a></h3><div class="meta">'+esc(s.department)+"</div></div></div>"+
    '<div class="lbl">Can teach</div>'+tags(s.offered)+'<div class="lbl">Wants to learn</div>'+tags(s.wanted,"want")+
    '<div class="lbl">Level: '+esc(s.level)+"</div>"+match+
    '<div class="actions"><a class="btn alt small" href="profile.html?id='+s.id+'">View profile</a>'+
    '<button class="btn small" data-swap="'+s.id+'"'+(sent?" disabled":"")+">"+(sent?"Request sent":"Request swap")+"</button></div></article>";
}
function accountPicker(el){                       // demo "continue as" selector
  var opts=getStudents().map(function(s){return '<option value="'+s.id+'">'+esc(s.name)+"</option>";}).join("");
  el.innerHTML='<label for="acct">Continue as a sample student</label><div class="row"><select id="acct">'+opts+'</select><button class="btn" id="acctGo">Continue</button></div>';
  document.getElementById("acctGo").onclick=function(){setCurrentUser(document.getElementById("acct").value);location.reload();};
}
document.addEventListener("click",function(e){    // "Request swap" buttons anywhere
  var b=e.target.closest("[data-swap]");if(!b)return;
  var u=me(),to=Number(b.getAttribute("data-swap"));
  if(!u){toast("Create a profile or pick an account on the Dashboard first.");return;}
  if(u.id===to){toast("That is your own profile.");return;}
  if(sendRequest(u.id,to)){toast("Request sent!");b.textContent="Request sent";b.disabled=true;}
  else toast("You already have a pending request with this student.");
});

(function(){
  var pages=[["index","Home"],["explore","Explore"],["profile","Profile"],["create-profile","Create Profile"],["requests","Requests"],["dashboard","Dashboard"],["about","About"]];
  var cur=document.body.getAttribute("data-page"),u=typeof me==="function"?me():null;
  var links=pages.map(function(p){return '<li><a class="link'+(p[0]===cur?" active":"")+'" href="'+p[0]+'.html">'+p[1]+"</a></li>";}).join("");
  var chip=u?'<a class="nav-user" href="dashboard.html">'+avatar(u.name,32)+esc(u.name.split(" ")[0])+"</a>":'<a class="btn accent small" href="create-profile.html">Join now</a>';
  var nav=document.getElementById("site-nav");
  if(nav)nav.innerHTML='<nav class="nav"><div class="container"><a class="brand" href="index.html">Skill<span>Swap</span></a><ul>'+links+"</ul>"+chip+"</div></nav>";
  document.querySelectorAll("[data-avatar]").forEach(function(el){el.innerHTML=avatar(el.getAttribute("data-avatar"),Number(el.getAttribute("data-size"))||44);});
})();
