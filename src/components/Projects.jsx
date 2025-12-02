export default function Projects() {
return (
<section id="projects" className="projects">
<h1>My Projects</h1>
<div className="projects__container">
<div className="project__card" onClick={() => window.open("https://github.com/outhmanahmed0/luckySHRUb1") }>
<img src="\public\photo_2025-12-03_02-00-25.jpg" />
<h2>Lucky Shrub</h2>
<p>Tools: HTML, CSS, Bootstrap</p>
</div>


<div className="project__card" onClick={() => window.open("https://github.com/outhmanahmed0/calc_task_ITS") }>
<img src="\public\photo_2025-12-03_02-00-35.jpg" />
<h2>Calculator</h2>
<p>Tools: HTML, JS, TailwindCSS</p>
</div>


<div className="project__card" onClick={() => window.open("https://github.com/iamshaunjp/JavaScript-DOM-Tutorial") }>
<img src="\public\photo_2025-12-03_02-00-30.jpg" />
<h2>Todo List</h2>
<p>Tools: HTML, JS, TailwindCSS</p>
</div>
</div>
</section>
);
}