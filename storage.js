/* Shared data layer: sample students + LocalStorage helpers. Load this BEFORE your own page script.
   Functions: getStudents, getStudent, saveStudent, getCurrentUserId, setCurrentUser,
              getRequests, sendRequest, updateRequestStatus, categoryOf, resetData */

var SKILL_CATEGORIES = {
  "Programming": ["Python", "C++", "Java"],
  "Graphic Designing": ["Graphic Designing", "Canva"],
  "Video Editing": ["Video Editing"],
  "Web Development": ["Web Development"],
  "Communication Skills": ["Public Speaking", "English Speaking"],
  "Microsoft Office": ["Excel", "PowerPoint"]
};

function categoryOf(skill) {
  for (var c in SKILL_CATEGORIES) { if (SKILL_CATEGORIES[c].indexOf(skill) !== -1) return c; }
  return "Other";
}

// 24 fictional students (no real data). Fields: id, name, department, offered[], wanted[], level
var SAMPLE_STUDENTS = [
  {id:1,  name:"Ali Raza",      department:"Artificial Intelligence", offered:["Python","C++"],            wanted:["Graphic Designing"],      level:"Advanced"},
  {id:2,  name:"Ahmed Khan",    department:"Software Engineering",    offered:["Graphic Designing"],       wanted:["Python"],                 level:"Intermediate"},
  {id:3,  name:"Sara Malik",    department:"Computer Science",        offered:["Video Editing"],           wanted:["Web Development"],        level:"Intermediate"},
  {id:4,  name:"Usman Tariq",   department:"Computer Science",        offered:["Web Development"],         wanted:["Video Editing"],          level:"Advanced"},
  {id:5,  name:"Hira Noor",     department:"Business",                offered:["Public Speaking"],         wanted:["Excel"],                  level:"Advanced"},
  {id:6,  name:"Bilal Hassan",  department:"Electrical Engineering",  offered:["Excel","PowerPoint"],      wanted:["Public Speaking"],        level:"Intermediate"},
  {id:7,  name:"Zainab Ali",    department:"Artificial Intelligence", offered:["Java"],                    wanted:["Canva"],                  level:"Intermediate"},
  {id:8,  name:"Hamza Sheikh",  department:"Software Engineering",    offered:["Canva","Graphic Designing"],wanted:["Java"],                  level:"Basic"},
  {id:9,  name:"Maryam Iqbal",  department:"Computer Science",        offered:["Python"],                  wanted:["Video Editing"],          level:"Advanced"},
  {id:10, name:"Daniyal Shah",  department:"Media Studies",           offered:["Video Editing"],           wanted:["Python"],                 level:"Intermediate"},
  {id:11, name:"Fatima Zahra",  department:"Business",                offered:["English Speaking"],        wanted:["Web Development"],        level:"Advanced"},
  {id:12, name:"Hassan Javed",  department:"Computer Science",        offered:["Web Development","Java"], wanted:["English Speaking"],       level:"Intermediate"},
  {id:13, name:"Areeba Khalid", department:"Software Engineering",    offered:["PowerPoint"],              wanted:["C++"],                    level:"Intermediate"},
  {id:14, name:"Talha Mehmood", department:"Artificial Intelligence", offered:["C++"],                     wanted:["PowerPoint"],             level:"Advanced"},
  {id:15, name:"Noor Fatima",   department:"Media Studies",           offered:["Graphic Designing"],       wanted:["Video Editing"],          level:"Advanced"},
  {id:16, name:"Saad Ahmed",    department:"Media Studies",           offered:["Video Editing"],           wanted:["Graphic Designing"],      level:"Basic"},
  {id:17, name:"Iqra Aslam",    department:"Business",                offered:["Excel"],                   wanted:["Python"],                 level:"Advanced"},
  {id:18, name:"Faizan Ullah",  department:"Computer Science",        offered:["Python"],                  wanted:["Excel"],                  level:"Intermediate"},
  {id:19, name:"Sana Yousaf",   department:"Electrical Engineering",  offered:["Public Speaking"],         wanted:["Canva"],                  level:"Intermediate"},
  {id:20, name:"Owais Qureshi", department:"Software Engineering",    offered:["Canva"],                   wanted:["Public Speaking"],        level:"Basic"},
  {id:21, name:"Laiba Rehman",  department:"Artificial Intelligence", offered:["Web Development"],         wanted:["Graphic Designing"],      level:"Intermediate"},
  {id:22, name:"Rayan Siddiqui",department:"Media Studies",           offered:["Graphic Designing"],       wanted:["Web Development"],        level:"Advanced"},
  {id:23, name:"Mahnoor Butt",  department:"Computer Science",        offered:["English Speaking"],        wanted:["Java"],                   level:"Basic"},
  {id:24, name:"Shahid Raza",   department:"Software Engineering",    offered:["Java"],                    wanted:["English Speaking"],       level:"Advanced"}
];

var KEY_STUDENTS = "skillswap_students", KEY_REQUESTS = "skillswap_requests", KEY_ME = "skillswap_current_user";

function _read(key, fallback) {
  try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
function _write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

function getStudents() {
  var s = _read(KEY_STUDENTS, null);
  if (!s) { s = SAMPLE_STUDENTS.slice(); _write(KEY_STUDENTS, s); }
  s.forEach(function (st) { st.category = categoryOf((st.offered || [])[0]); });
  return s;
}
function getStudent(id) {
  return getStudents().find(function (s) { return s.id === Number(id); }) || null;
}
function saveStudent(student) {            // adds a new student or updates an existing one
  var all = getStudents();
  if (!student.id) { student.id = all.reduce(function (m, s) { return Math.max(m, s.id); }, 0) + 1; }
  var i = all.findIndex(function (s) { return s.id === student.id; });
  if (i === -1) all.push(student); else all[i] = student;
  _write(KEY_STUDENTS, all);
  return student;
}
function getCurrentUserId() { return _read(KEY_ME, null); }
function setCurrentUser(id) { _write(KEY_ME, Number(id)); }

function getRequests() { return _read(KEY_REQUESTS, []); }   // {id, fromId, toId, status, date}
function sendRequest(fromId, toId) {
  var all = getRequests();
  var exists = all.some(function (r) { return r.fromId === fromId && r.toId === toId && r.status === "pending"; });
  if (exists) return null;
  var req = { id: Date.now(), fromId: fromId, toId: toId, status: "pending", date: new Date().toISOString().slice(0, 10) };
  all.push(req); _write(KEY_REQUESTS, all); return req;
}
function updateRequestStatus(requestId, status) {            // status: "accepted" | "rejected"
  var all = getRequests();
  all.forEach(function (r) { if (r.id === requestId) r.status = status; });
  _write(KEY_REQUESTS, all);
}
function resetData() { localStorage.removeItem(KEY_STUDENTS); localStorage.removeItem(KEY_REQUESTS); localStorage.removeItem(KEY_ME); }
