# Smart SkillSwap (GE 100)  -  frontend only (HTML/CSS/JS + LocalStorage)

## Rules for everyone
1. Copy `template.html` to start your page. Keep `data-page` equal to your file name.
2. Do NOT edit `css/style.css`, `js/main.js` or `js/storage.js` without telling the group. Put page-only styles in a `<style>` tag or your own js file.
3. Always load scripts in this order: storage.js, matching.js, main.js, then your own file.
4. Test your page by opening it in the browser. Use `resetData()` in the console to reset LocalStorage.

## Who builds what
| Member | Files |
|---|---|
| Muhammad Khalil Ur Rehman | repo, index.html, final merge and testing |
| Maaz Ahmed | js/matching.js (matching + score) |
| Umme Hani | explore.html, js/explore.js (categories, search, filter) |
| Ayesha Abbas | create-profile.html, profile.html, js/profile.js |
| Aqsa Musaddaq | requests.html, js/requests.js |
| Amber | dashboard.html, about.html, sample data review |

## Shared functions (js/storage.js, js/matching.js)
getStudents(), getStudent(id), saveStudent(obj), getCurrentUserId(), setCurrentUser(id),
getRequests(), sendRequest(fromId, toId), updateRequestStatus(requestId, "accepted"|"rejected"),
findMatches(studentId) -> [{student, score, mutual}], categoryOf(skill), SKILL_CATEGORIES
