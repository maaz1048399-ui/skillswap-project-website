var students=getStudents(),skills={},pairs=0;
students.forEach(function(s){s.offered.forEach(function(k){skills[k]=1;});
  findMatches(s.id).forEach(function(m){if(m.mutual)pairs++;});});
pairs=pairs/2;                                    // each pair is counted twice
[[students.length,"Students"],[Object.keys(skills).length,"Skills offered"],[Object.keys(SKILL_CATEGORIES).length,"Categories"],[pairs,"Two-way matches"]]
 .forEach(function(x){document.getElementById("stats").innerHTML+='<div class="stat"><b>'+x[0]+"</b>"+x[1]+"</div>";});
Object.keys(SKILL_CATEGORIES).forEach(function(c){
  document.getElementById("cats").innerHTML+='<a class="chip" style="text-decoration:none" href="explore.html?cat='+encodeURIComponent(c)+'">'+c+"</a>";});
document.getElementById("featured").innerHTML=students.slice(0,3).map(function(s){return studentCard(s);}).join("");
