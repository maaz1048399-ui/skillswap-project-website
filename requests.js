var tab="in",u=me(),list=document.getElementById("list");
function row(r){
  var other=getStudent(tab==="in"?r.fromId:r.toId);if(!other)return"";
  var acts=(tab==="in"&&r.status==="pending")?'<button class="btn small ok" data-a="accepted" data-id="'+r.id+'">Accept</button> <button class="btn small bad" data-a="rejected" data-id="'+r.id+'">Reject</button>':"";
  return '<div class="item">'+avatar(other.name)+'<div class="grow"><b><a href="profile.html?id='+other.id+'">'+esc(other.name)+'</a></b><div class="meta">Teaches '+esc(other.offered.join(", "))+" | Sent "+r.date+'</div></div><span class="status '+r.status+'">'+r.status+"</span>"+acts+"</div>";
}
function render(){
  var mine=getRequests().filter(function(r){return tab==="in"?r.toId===u.id:r.fromId===u.id;}).reverse();
  list.innerHTML=mine.length?mine.map(row).join(""):'<div class="empty">'+(tab==="in"?"No requests received yet.":"You have not sent any requests. Find a partner on the Explore page.")+"</div>";
}
if(!u){
  document.getElementById("view").innerHTML='<h1 class="page-title">Swap requests</h1><div class="empty">Create a profile or continue as a sample student to see requests.</div><div class="card" style="margin-top:18px" id="pick"></div>';
  accountPicker(document.getElementById("pick"));
}else{
  document.querySelector(".tabs").onclick=function(e){
    if(!e.target.dataset.t)return;tab=e.target.dataset.t;
    document.querySelectorAll(".tabs .chip").forEach(function(c){c.classList.toggle("on",c===e.target);});render();};
  list.onclick=function(e){var b=e.target.closest("[data-a]");if(!b)return;
    updateRequestStatus(Number(b.dataset.id),b.dataset.a);toast("Request "+b.dataset.a+".");render();};
  render();
}
