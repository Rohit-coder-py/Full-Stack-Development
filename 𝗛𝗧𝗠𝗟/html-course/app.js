const $ = id => document.getElementById(id);
let current = 0, done = [];
try { done = JSON.parse(localStorage.getItem("htmlDone")) || []; } catch (e) {}

function menu() {
  $("menu").innerHTML = "";
  let level = "";
  lessons.forEach((l, i) => {
    if (l[0] !== level) {
      level = l[0];
      $("menu").insertAdjacentHTML("beforeend", "<h4>" + level + "</h4>");
    }
    const b = document.createElement("button");
    b.textContent = (done.includes(i) ? "✓ " : "") + (i + 1) + ". " + l[1];
    if (i === current) b.className = "on";
    b.onclick = () => show(i);
    $("menu").appendChild(b);
  });
  $("bar").max = lessons.length;
  $("bar").value = done.length;
  $("count").textContent = done.length + " of " + lessons.length + " complete";
}
const run = () => $("out").srcdoc = $("code").value;
function show(i) {
  current = i;
  const [, title, theory, code, task] = lessons[i];
  $("title").textContent = title;
  $("theory").innerHTML = theory;
  $("code").value = code;
  $("task").textContent = task;
  $("prev").disabled = i === 0;
  $("next").disabled = i === lessons.length - 1;
  run();
  menu();
  window.scrollTo(0, 0);
}
$("code").oninput = run;
$("reset").onclick = () => show(current);
$("prev").onclick = () => show(current - 1);
$("next").onclick = () => show(current + 1);
$("done").onclick = () => {
  if (!done.includes(current)) done.push(current);
  try { localStorage.setItem("htmlDone", JSON.stringify(done)); } catch (e) {}
  menu();
};
show(0);
