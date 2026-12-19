var cat=new URLSearchParams(location.search).get("cat")||"All";
var chipBox=document.getElementById("chips");
function drawChips(){
  chipBox.innerHTML=["All"].concat(Object.keys(SKILL_CATEGORIES)).map(function(c){
    return '<button class="chip'+(c===cat?" on":"")+'" data-c="'+c+'">'+c+"</button>";}).join("");
}
function render(){
  var q=document.getElementById("q").value.toLowerCase(),lv=document.getElementById("level").value;
  var list=getStudents().filter(function(s){
    var text=(s.name+" "+s.department+" "+s.offered.join(" ")+" "+s.wanted.join(" ")).toLowerCase();
    var inCat=cat==="All"||s.offered.some(function(k){return SKILL_CATEGORIES[cat].indexOf(k)!==-1;});
    return text.indexOf(q)!==-1&&inCat&&(lv==="All levels"||s.level===lv);
  });
  document.getElementById("count").textContent=list.length+" student"+(list.length===1?"":"s")+" found";
  document.getElementById("list").innerHTML=list.length?list.map(function(s){return studentCard(s);}).join(""):'<div class="empty">No students match. Try a different search or category.</div>';
}
chipBox.onclick=function(e){if(e.target.dataset.c){cat=e.target.dataset.c;drawChips();render();}};
document.getElementById("q").oninput=render;document.getElementById("level").onchange=render;
drawChips();render();
