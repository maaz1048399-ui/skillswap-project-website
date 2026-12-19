var id=new URLSearchParams(location.search).get("id")||getCurrentUserId();
var s=id?getStudent(id):null,box=document.getElementById("view"),u=me();
if(!s){
  box.innerHTML='<h1 class="page-title">Your profile</h1><div class="empty">You have no profile yet. <a href="create-profile.html">Create one</a> or continue as a sample student.</div><div class="card" style="margin-top:18px" id="pick"></div>';
  accountPicker(document.getElementById("pick"));
}else{
  var own=u&&u.id===s.id;
  var ms=findMatches(s.id).slice(0,3);
  box.innerHTML='<div class="profile-head">'+avatar(s.name,84)+'<div><h1>'+esc(s.name)+'</h1><p class="meta">'+esc(s.department)+', '+esc(s.level)+' level</p></div>'+
    (own?'':'<button class="btn" data-swap="'+s.id+'">Request swap</button>')+'</div>'+
    '<div class="cols"><div class="card"><h3>Can teach</h3>'+tags(s.offered)+'</div><div class="card"><h3>Wants to learn</h3>'+tags(s.wanted,"want")+'</div></div>'+
    '<h2 style="margin-top:34px">Best matches for '+esc(s.name.split(" ")[0])+'</h2><div class="grid">'+
    (ms.length?ms.map(function(m){return studentCard(m.student,m);}).join(""):'<div class="empty">No matches yet.</div>')+'</div>';
}
