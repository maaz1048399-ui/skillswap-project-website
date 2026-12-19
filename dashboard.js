var u=me(),box=document.getElementById("view");
if(!u){
  box.innerHTML='<h1 class="page-title">Dashboard</h1><p class="page-sub">Create a profile to get matches, or explore the app as a sample student.</p><a class="btn accent" href="create-profile.html">Create profile</a><div class="card" style="margin-top:22px" id="pick"></div>';
  accountPicker(document.getElementById("pick"));
}else{
  var ms=findMatches(u.id),reqs=getRequests();
  var inc=reqs.filter(function(r){return r.toId===u.id;}),out=reqs.filter(function(r){return r.fromId===u.id;});
  var pending=inc.filter(function(r){return r.status==="pending";}).length;
  var swaps=reqs.filter(function(r){return r.status==="accepted"&&(r.toId===u.id||r.fromId===u.id);}).length;
  function stat(n,l){return '<div class="stat"><b>'+n+"</b>"+l+"</div>";}
  var recent=inc.concat(out).sort(function(a,b){return b.id-a.id;}).slice(0,5).map(function(r){
    var o=getStudent(r.toId===u.id?r.fromId:r.toId),dir=r.toId===u.id?"Received from":"Sent to";
    return '<div class="item">'+avatar(o.name,36)+'<div class="grow"><b>'+esc(o.name)+'</b><div class="meta">'+dir+'</div></div><span class="status '+r.status+'">'+r.status+"</span></div>";}).join("");
  box.innerHTML='<div class="profile-head">'+avatar(u.name,64)+'<div><h1>Hi, '+esc(u.name.split(" ")[0])+'</h1><p class="meta">'+esc(u.department)+', '+esc(u.level)+' level</p></div></div>'+
    '<div class="stats" style="margin-top:0">'+stat(ms.length,"Suggested partners")+stat(pending,"Pending requests")+stat(out.length,"Requests sent")+stat(swaps,"Accepted swaps")+"</div>"+
    '<div class="cols" style="margin-top:28px"><div class="card"><h3>You can teach</h3>'+tags(u.offered)+'</div><div class="card"><h3>You want to learn</h3>'+tags(u.wanted,"want")+"</div></div>"+
    '<h2 style="margin-top:34px">Suggested learning partners</h2><div class="grid">'+(ms.length?ms.slice(0,6).map(function(m){return studentCard(m.student,m);}).join(""):'<div class="empty">No matches yet. Add more skills to your profile.</div>')+"</div>"+
    '<h2 style="margin-top:34px">Recent activity</h2><div class="card">'+(recent||'<div class="empty">No requests yet.</div>')+"</div>"+
    '<p style="margin-top:26px"><a class="btn alt small" href="requests.html">Manage requests</a> <button class="btn alt small" id="switch">Switch account</button> <button class="btn alt small" id="reset">Reset demo data</button></p><div id="pick"></div>';
  document.getElementById("switch").onclick=function(){accountPicker(document.getElementById("pick"));};
  document.getElementById("reset").onclick=function(){resetData();location.href="index.html";};
}
