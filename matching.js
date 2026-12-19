/* Matching starter (Maaz improves/owns this file). Needs storage.js loaded first.
   findMatches(studentId) returns [{student, score, mutual}] sorted by score, highest first.
   Score: 50 for each side of the swap (they offer what I want, I offer what they want) + up to 10 level bonus. */
function normalizeSkill(s) { return String(s).trim().toLowerCase(); }

function findMatches(studentId) {
  var me = getStudent(studentId);
  if (!me) return [];
  var myOffered = me.offered.map(normalizeSkill), myWanted = me.wanted.map(normalizeSkill);
  var results = [];
  getStudents().forEach(function (other) {
    if (other.id === me.id) return;
    var theyOffer = other.offered.map(normalizeSkill), theyWant = other.wanted.map(normalizeSkill);
    var canTeachMe = myWanted.some(function (w) { return theyOffer.indexOf(w) !== -1; });
    var iCanTeach = myOffered.some(function (o) { return theyWant.indexOf(o) !== -1; });
    if (!canTeachMe && !iCanTeach) return;
    var score = (canTeachMe ? 50 : 0) + (iCanTeach ? 50 : 0);
    if (other.level === me.level) score += 10;
    results.push({ student: other, score: score, mutual: canTeachMe && iCanTeach });
  });
  return results.sort(function (a, b) { return b.score - a.score; });
}
