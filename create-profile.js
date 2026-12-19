var all=[];Object.keys(SKILL_CATEGORIES).forEach(function(c){all=all.concat(SKILL_CATEGORIES[c]);});
var pick={offered:[],wanted:[]};
function draw(key,cls){
  document.getElementById(key).innerHTML=all.map(function(k){
    return '<button type="button" class="chip '+cls+(pick[key].indexOf(k)!==-1?" on":"")+'" data-k="'+k+'">'+k+"</button>";}).join("");
}
["offered","wanted"].forEach(function(key){
  draw(key,key==="wanted"?"want":"");
  document.getElementById(key).onclick=function(e){
    var k=e.target.dataset.k;if(!k)return;
    var i=pick[key].indexOf(k);if(i===-1)pick[key].push(k);else pick[key].splice(i,1);
    draw(key,key==="wanted"?"want":"");
  };
});
document.getElementById("save").onclick=function(){
  var name=document.getElementById("name").value.trim(),err=document.getElementById("err");
  if(!name){err.textContent="Please enter your name.";return;}
  if(!pick.offered.length||!pick.wanted.length){err.textContent="Choose at least one skill to teach and one to learn.";return;}
  var same=pick.offered.filter(function(k){return pick.wanted.indexOf(k)!==-1;});
  if(same.length){err.textContent=same[0]+" is in both lists. Remove it from one.";return;}
  var s=saveStudent({name:name,department:document.getElementById("dept").value.trim()||"Not given",level:document.getElementById("lvl").value,offered:pick.offered,wanted:pick.wanted});
  setCurrentUser(s.id);location.href="dashboard.html";
};
