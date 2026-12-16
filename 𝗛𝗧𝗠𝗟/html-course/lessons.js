// [level, title, theory, practice code, task]
const lessons = [
["Basics","What is HTML?",`<p>HTML (HyperText Markup Language) gives a web page its structure. CSS adds style and JavaScript adds behaviour.</p><p>A <b>tag</b> like <code>&lt;p&gt;</code> opens an element and <code>&lt;/p&gt;</code> closes it. Save a file as <code>name.html</code> and open it in a browser.</p>`,
`<h1>Hello World!</h1>
<p>This is my first web page.</p>`,"Change the heading to your name."],
["Basics","Page structure",`<p><code>&lt;!DOCTYPE html&gt;</code> declares modern HTML. <code>&lt;head&gt;</code> holds information about the page and <code>&lt;body&gt;</code> holds what you see.</p>`,
`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Page</title>
</head>
<body>
  <p>Visible content goes here.</p>
</body>
</html>`,"Add a second paragraph inside the body."],
["Basics","Comments",`<p>Comments are notes for people. The browser does not show them. Write <code>&lt;!-- your note --&gt;</code>. Shortcut in most editors: <code>Ctrl + /</code>.</p><p>Comments are still visible in the page source, so never put passwords in them.</p>`,
`<!-- This is a comment -->
<p>You can see me.</p>
<!-- <p>I am hidden.</p> -->`,"Un-comment the hidden line, then add your own comment."],
["Basics","Headings and paragraphs",`<p>Headings run from <code>&lt;h1&gt;</code> (most important) to <code>&lt;h6&gt;</code>. Use <code>&lt;br&gt;</code> for a line break and <code>&lt;hr&gt;</code> for a divider.</p>`,
`<h1>Main title</h1>
<h2>Sub title</h2>
<p>Line one<br>Line two</p>
<hr>`,"Add an h3 and a paragraph below the line."],
["Text","Bold, italic, underline",`<p><code>&lt;b&gt;</code> bold, <code>&lt;strong&gt;</code> important, <code>&lt;i&gt;</code> italic, <code>&lt;em&gt;</code> emphasis, <code>&lt;u&gt;</code> underline, <code>&lt;s&gt;</code> strike, <code>&lt;mark&gt;</code> highlight, <code>&lt;sub&gt;</code> and <code>&lt;sup&gt;</code> for low and high text.</p>`,
`<p><b>Bold</b>, <i>italic</i>, <u>underline</u></p>
<p><s>Old price</s> <mark>New offer</mark></p>
<p>H<sub>2</sub>O and x<sup>2</sup></p>`,"Make one word bold, italic and underlined together."],
["Text","Colours",`<p>Use the <code>style</code> attribute: <code>color</code> for text and <code>background-color</code> behind it. Colours can be a name (<code>red</code>), HEX (<code>#ff0000</code>) or RGB (<code>rgb(255,0,0)</code>).</p>`,
`<body style="background-color:#eef6ff">
<h1 style="color:red">Red by name</h1>
<p style="color:#0a7d32">Green by HEX</p>
<p style="background-color:rgb(255,230,0)">Yellow background</p>
</body>`,"Make a white heading on a purple background."],
["Content","Links",`<p><code>&lt;a href="address"&gt;</code> makes a link. <code>target="_blank"</code> opens it in a new tab. <code>href="#id"</code> jumps to a part of the same page.</p>`,
`<a href="#end">Jump to the end</a>
<p style="margin-bottom:400px">Scroll area</p>
<h2 id="end">The end</h2>`,"Add a link to your favourite website (it opens when you use your own saved file)."],
["Content","Images",`<p><code>&lt;img src="photo.jpg" alt="description"&gt;</code> shows a picture. It has no closing tag. <code>alt</code> is read by screen readers and shown if the image fails. Keep the photo in the same folder as your page.</p>`,
`<img src="photo.jpg" alt="My photo" width="200">`,"Change the alt text and width."],
["Content","Lists",`<p><code>&lt;ul&gt;</code> is a bullet list, <code>&lt;ol&gt;</code> is numbered. Each item is an <code>&lt;li&gt;</code>. Lists can go inside lists.</p>`,
`<ul>
  <li>Fruits
    <ol><li>Mango</li><li>Apple</li></ol>
  </li>
  <li>Vegetables</li>
</ul>`,"Make a numbered list of your daily routine."],
["Content","Tables",`<p><code>&lt;table&gt;</code> holds rows <code>&lt;tr&gt;</code>. Rows hold headings <code>&lt;th&gt;</code> or cells <code>&lt;td&gt;</code>. Use <code>colspan</code> or <code>rowspan</code> to merge cells.</p>`,
`<style>
table{border-collapse:collapse}
th,td{border:1px solid black;padding:8px}
th{background:gold}
</style>
<table>
  <caption>Marks</caption>
  <tr><th>Name</th><th>Maths</th></tr>
  <tr><td>Asha</td><td>92</td></tr>
  <tr><td colspan="2">End of list</td></tr>
</table>`,"Add a Science column and one more student."],
["Intermediate","Forms",`<p>A <code>&lt;form&gt;</code> collects input. Connect each <code>&lt;label for&gt;</code> to an input's <code>id</code>. Types include text, email, password, number, date, radio and checkbox. <code>required</code> stops empty submissions.</p>`,
`<form>
  <label for="n">Name</label> <input id="n" required><br>
  <label for="e">Email</label> <input id="e" type="email"><br>
  <label><input type="checkbox"> I agree</label><br>
  <select><option>India</option><option>Nepal</option></select>
  <textarea placeholder="Message"></textarea>
  <button>Send</button>
</form>`,"Add a password field and two radio buttons."],
["Intermediate","Block, inline, div, id and class",`<p>Block elements (<code>div</code>, <code>p</code>) start on a new line. Inline ones (<code>span</code>, <code>a</code>) stay in the line. An <code>id</code> names one element; a <code>class</code> can be shared by many.</p>`,
`<style>
.card{border:2px solid navy;padding:10px;margin:8px}
#top{background:khaki}
</style>
<div class="card" id="top">First <span style="color:red">card</span></div>
<div class="card">Second card</div>`,"Add a third card with its own colour."],
["Intermediate","CSS basics",`<p>CSS can be inline (<code>style=""</code>), internal (<code>&lt;style&gt;</code>) or external (<code>&lt;link rel="stylesheet" href="style.css"&gt;</code>). Every box has content, padding, border and margin.</p>`,
`<style>
h1{font-family:Georgia;text-align:center}
p{padding:20px;border:3px dashed teal;margin:30px}
</style>
<h1>Styled page</h1>
<p>Box model practice</p>`,"Change padding and margin and notice the difference."],
["Advanced","Semantic HTML",`<p>Tags such as <code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code> and <code>footer</code> describe meaning. This helps search engines and screen readers.</p>`,
`<header><h1>My Blog</h1><nav><a href="#a">Posts</a></nav></header>
<main><article id="a"><h2>Day one</h2><p>I learned HTML.</p></article></main>
<footer>&copy; 2026</footer>`,"Add an aside with a short note."],
["Advanced","Audio, video and iframe",`<p><code>&lt;video controls&gt;</code> and <code>&lt;audio controls&gt;</code> play media files from your folder. <code>&lt;iframe&gt;</code> puts one page inside another.</p>`,
`<video src="clip.mp4" controls width="250"></video><br>
<audio src="song.mp3" controls></audio><br>
<iframe srcdoc="<h3>A page inside a page</h3>"></iframe>`,"Put your own mp4 and mp3 files beside your saved page."],
["Advanced","Responsive design",`<p>The viewport meta tag makes pages fit phones. Flexbox arranges items, and a <code>@media</code> rule changes styles on small screens.</p>`,
`<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
.row{display:flex;gap:10px}
.row div{flex:1;background:plum;padding:20px}
@media(max-width:500px){.row{flex-direction:column}}
</style>
<div class="row"><div>One</div><div>Two</div><div>Three</div></div>`,"Add a fourth box and change the breakpoint."],
["Advanced","JavaScript with HTML",`<p><code>&lt;script&gt;</code> adds behaviour. Find an element with <code>getElementById</code> and react to clicks.</p>`,
`<h2 id="msg">Count: 0</h2>
<button id="b">Add</button>
<script>
let c = 0;
document.getElementById("b").onclick = function () {
  c++;
  document.getElementById("msg").textContent = "Count: " + c;
};
</script>`,"Add a Reset button."],
["Final","Final project: portfolio",`<p>Combine everything: semantic tags, a list, a table, a form and colours. Then save your code as <code>portfolio.html</code>.</p>`,
`<!DOCTYPE html>
<html>
<head>
<title>Portfolio</title>
<style>body{font-family:Arial;margin:20px}header{background:navy;color:white;padding:15px}</style>
</head>
<body>
<header><h1>Your Name</h1></header>
<section><h2>Skills</h2><ul><li>HTML</li></ul></section>
<!-- Add education table here -->
<!-- Add contact form here -->
</body>
</html>`,"Fill in the education table and contact form."]
];
