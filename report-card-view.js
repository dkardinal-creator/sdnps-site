// The school's report card. Used by the admin report card page and the parent result checker,
// so both always show the same one-page layout.
(function () {
  var PSY = ["Hand Writing", "Verbal Fluency", "Games", "Handling Tools", "Drawing and Painting", "Musical Skills"];
  var AFF = ["Punctuality", "Neatness", "Politeness", "Honesty", "Co-operation with others", "Leadership", "Relationship with other pupils", "Relationship with Staff", "Reliability", "Attitude to school work", "Attentiveness", "Perseverance", "Self Control"];
  var SHEET_W = 744, SHEET_MAX_H = 1000; // fits one A4 or Letter page

  function esc(x) {
    if (x === null || x === undefined) return "";
    return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  function ageFrom(dob) {
    if (!dob) return "";
    var b = new Date(dob + "T00:00:00"), t = new Date();
    var a = t.getFullYear() - b.getFullYear(), m = t.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < b.getDate())) a--;
    return a >= 0 ? a : "";
  }

  function classTeacherComment(pos, n, first) {
    if (!pos || !n) return first + " has worked hard this term. Keep it up and continue to aim high in every subject.";
    var ratio = pos / n;
    if (pos === 1) return "Outstanding performance, " + first + "! You came first in the class this term. Keep up this excellent work and continue to inspire your classmates.";
    if (pos <= 3) return "Excellent result, " + first + "! You are among the top three in the class. Well done, and keep pushing for excellence.";
    if (ratio <= 0.25) return "Very good performance, " + first + ". You are in the top quarter of the class. Keep it up and aim even higher next term.";
    if (ratio <= 0.5) return "Good effort this term, " + first + ". You are doing well and can move higher with steady practice.";
    if (ratio <= 0.75) return "A fair effort, " + first + ". Work harder in all subjects and do not hesitate to ask for help where you need it.";
    return first + ", you need to put in more effort next term. With more focus and daily practice, there is plenty of room to improve.";
  }

  function headTeacherComment(avg) {
    if (avg >= 70) return "An excellent term. Your hard work is commendable, and the school is proud of you. Keep striving for greater heights.";
    if (avg >= 50) return "A commendable effort this term. Keep working steadily and aim higher next term.";
    if (avg > 0) return "This term needs more effort. Work harder next term, and your teachers are ready to support you.";
    return "";
  }

  function fill(value, width) {
    return '<span class="f" style="min-width:' + (width || 50) + 'px">' + esc(value) + "</span>";
  }

  function traitTable(title, names, ratings) {
    var head = '<tr><th class="t">' + title + "</th>" + [5, 4, 3, 2, 1].map(function (n) { return "<th>" + n + "</th>"; }).join("") + "</tr>";
    return '<table class="trait">' + head + names.map(function (name) {
      var r = Number(ratings[name]);
      return '<tr><td class="t">' + name + "</td>" + [5, 4, 3, 2, 1].map(function (n) { return "<td>" + (r === n ? n : "") + "</td>"; }).join("") + "</tr>";
    }).join("") + "</table>";
  }

  // d: see report-card.html and results-check.html for the fields passed in
  function html(d) {
    var vertical = function (label) { return '<th class="v"><span>' + label + "</span></th>"; };
    var rows = d.subjects.map(function (s) {
      var cells = [s.first, s.second, s.exam, s.total, s.position, s.classAverage, s.term1, s.term2, s.term3, s.yearTotal, s.yearAverage, s.yearPosition, "", ""];
      return '<tr><td class="s">' + esc(s.name) + "</td>" + cells.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
    }).join("");
    var first = String(d.name || "").split(" ")[0];
    var formText = d.classTeacherComment || classTeacherComment(d.position, d.learners, first);
    var headText = d.headTeacherComment || headTeacherComment(Number(d.termAverage));
    var half = Math.ceil(AFF.length / 2);

    return '<div class="sheet">' +
      '<div class="head"><div class="logo">LOGO</div><div class="school"><h2>ST. DOMINIC\'S NURSERY AND PRIMARY SCHOOL</h2><p>Shachi, Terwase Agbadu, Makurdi</p>' +
      '<div class="title">CONTINUOUS ASSESSMENT FOR NURSERY AND PRIMARY SCHOOL</div></div><div class="logo">LOGO</div></div>' +

      '<div class="top"><div><div class="sec">1. ATTENDANCE</div><table class="att">' +
      '<tr><th class="t">School Attendance</th><th>Frequencies</th></tr>' +
      '<tr><td class="t">No. of Days School Opened</td><td>' + esc(d.daysOpened) + "</td></tr>" +
      '<tr><td class="t">No. of Days Present</td><td>' + esc(d.daysPresent) + "</td></tr>" +
      '<tr><td class="t">No. of Days Absent</td><td>' + esc(d.daysAbsent) + "</td></tr></table></div>" +
      '<div class="info">' +
      '<div class="line"><b>Name:</b>' + fill(d.name, 200) + "</div>" +
      '<div class="line"><b>Class:</b>' + fill(d.className) + "<b>Term:</b>" + fill(d.term) + "<b>Year:</b>" + fill(d.session) + "</div>" +
      '<div class="line"><b>State of Origin:</b>' + fill(d.state) + "<b>LGA:</b>" + fill(d.lga) + "</div>" +
      '<div class="line"><b>Sex:</b>' + fill(d.sex) + "<b>Age:</b>" + fill(ageFrom(d.dob), 24) + "<b>House:</b>" + fill(d.house) + "</div>" +
      '<div class="line"><b>Admission No.:</b>' + fill(d.admissionNumber) + "<b>Date of Birth:</b>" + fill(d.dob) + "</div>" +
      "</div></div>" +

      '<div class="sec">2. COGNITIVE TRAITS</div><table class="cog">' +
      '<colgroup><col style="width:23%"><col span="3" style="width:5.2%"><col span="3" style="width:6.4%"><col span="3" style="width:4.8%"><col style="width:5.4%"><col style="width:5.4%"><col style="width:4.8%"><col style="width:7%"><col style="width:4.6%"></colgroup>' +
      '<tr><th></th><th colspan="3">TERM</th><th colspan="3"></th><th colspan="8">SUMMARY FOR THE YEAR</th></tr>' +
      '<tr class="names"><th>SUBJECTS</th><th>1st<br>Test</th><th>2nd<br>Test</th><th>Exams</th><th>Total<br>Scores</th><th>Position<br>Per<br>Subject</th><th>Class<br>Average<br>Score</th>' +
      vertical("1st Term") + vertical("2nd Term") + vertical("3rd Term") + vertical("Total<br>Scores") + vertical("Average<br>Score") + vertical("Position") + vertical("Teacher\'s<br>Remarks") + vertical("Signature") + "</tr>" +
      "<tr><th>Marks Obtainable</th><th>20%</th><th>20%</th><th>60%</th><th>100%</th><th></th><th></th><th>100%</th><th>100%</th><th>100%</th><th>300%</th><th></th><th></th><th></th><th></th></tr>" +
      rows + "</table>" +

      '<div class="traits"><div>' + traitTable("3. PSYCHOMOTOR SKILLS", PSY, d.ratings) + "</div>" +
      "<div>" + traitTable("4. AFFECTIVE TRAIT", AFF.slice(0, half), d.ratings) + "</div>" +
      "<div>" + traitTable("AFFECTIVE TRAIT", AFF.slice(half), d.ratings) + "</div></div>" +
      '<div class="grading"><b>GRADINGS:</b> 5 - Excellent, 4 - Good, 3 - Fair, 2 - Poor, 1 - Very Poor</div>' +

      '<div class="line">Termly Total Score:' + fill(d.termTotal, 90) + "Cumulative Total:" + fill(d.cumulativeTotal, 90) + "</div>" +
      '<div class="line">Termly Average:' + fill(d.termAverage, 90) + "Cumulative Average:" + fill(d.cumulativeAverage, 90) + "</div>" +
      '<div class="line">Number of learners in Class:' + fill(d.learners) + "Termly Position:" + fill(d.position, 34) + "Out of:" + fill(d.learners, 34) + "Cumulative Position:" + fill(d.cumulativePosition, 34) + "</div>" +
      '<div class="line">School Honours and Prizes won:' + fill(d.honours, 180) + "Co-curricular activities:" + fill(d.coCurricular, 150) + "</div>" +
      '<div class="comment"><b>Class Teacher\'s Comment:</b> ' + esc(formText) + "</div>" +
      '<div class="line">Full Name:' + fill(d.classTeacher, 300) + "Signature:" + fill("", 160) + "</div>" +
      '<div class="comment"><b>Head Teacher\'s Comment:</b> ' + esc(headText) + "</div>" +
      '<div class="line">Head Teacher:' + fill(d.headTeacher, 280) + "Signature/Stamp:" + fill("", 160) + "</div>" +
      '<div class="line">Term Ends:' + fill(d.termEnds, 80) + "Next Term Begins:" + fill(d.nextTerm, 80) + "School Fees Next Term:" + fill(d.fees, 80) + "</div>" +
      "</div>";
  }

  // On a phone the whole page is shrunk to the screen width, so it looks as it prints
  function fit(box) {
    var sheet = box && box.querySelector(".sheet");
    if (!sheet || box.hidden || !box.clientWidth) return;
    var scale = Math.min(1, box.clientWidth / SHEET_W);
    sheet.style.transform = "scale(" + scale + ")";
    sheet.style.marginLeft = Math.max(0, (box.clientWidth - SHEET_W * scale) / 2) + "px";
    box.style.height = Math.ceil(sheet.offsetHeight * scale) + "px";
    sheet.style.setProperty("--print-zoom", String(Math.min(1, SHEET_MAX_H / sheet.offsetHeight)));
  }

  var boxes = [];
  window.addEventListener("resize", function () { boxes.forEach(fit); });

  window.ReportCard = {
    PSY: PSY,
    AFF: AFF,
    html: html,
    show: function (box, data) {
      box.innerHTML = html(data);
      box.hidden = false;
      if (boxes.indexOf(box) === -1) boxes.push(box);
      fit(box);
    }
  };
})();
