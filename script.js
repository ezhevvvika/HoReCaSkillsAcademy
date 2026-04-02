
const courses = [
 {id:1,title:'Сервіс 5★',rating:4.9,lessons:8},
 {id:2,title:'Гігієна HACCP',rating:4.7,lessons:6},
 {id:3,title:'Upsell & продажі',rating:4.8,lessons:7},
];

function renderCourses(list){
 const el = document.getElementById('courses');
 if(!el) return;
 el.innerHTML = '';
 list.forEach(c=>{
  el.insertAdjacentHTML('beforeend',`
   <div class="card">
     <div class="badge">курс</div>
     <h3>${c.title}</h3>
     <p>⭐ ${c.rating} • ${c.lessons} уроків</p>
     <a class="btn" href="course.html?id=${c.id}">Відкрити</a>
   </div>
  `);
 });
}

document.addEventListener('DOMContentLoaded', ()=>{
 const el = document.getElementById('courses');
 if(el){
   renderCourses(courses);
   document.getElementById('search').addEventListener('input', e=>{
     const v = e.target.value.toLowerCase();
     renderCourses(courses.filter(c=>c.title.toLowerCase().includes(v)));
   });
 }
 // restore progress
 const pb = document.getElementById('pb');
 if(pb){
   const p = +localStorage.getItem('progress')||20;
   pb.style.width = p+'%';
   document.getElementById('pval').innerText = p+'%';
 }
 // employees
 const list = document.getElementById('empList');
 if(list){
   const data = JSON.parse(localStorage.getItem('emps')||'[]');
   data.forEach(n=>list.insertAdjacentHTML('beforeend',`<li>${n}</li>`));
 }
});

function login(){
 const role = document.getElementById('role').value;
 localStorage.setItem('role', role);
 location.href = `dashboard-${role}.html`;
}

function addEmployee(){
 const name = document.getElementById('empName').value.trim();
 if(!name) return;
 const data = JSON.parse(localStorage.getItem('emps')||'[]');
 data.push(name);
 localStorage.setItem('emps', JSON.stringify(data));
 document.getElementById('empList').insertAdjacentHTML('beforeend',`<li>${name}</li>`);
 document.getElementById('empName').value='';
}

function progressInc(){
 let p = +localStorage.getItem('progress')||0;
 p = Math.min(100, p+10);
 localStorage.setItem('progress', p);
 document.getElementById('pb').style.width = p+'%';
 document.getElementById('pval').innerText = p+'%';
}

function openModal(){document.getElementById('modal').classList.add('show')}
function closeModal(){document.getElementById('modal').classList.remove('show')}

function addComment(){
 const v = document.getElementById('cmt').value.trim();
 if(!v) return;
 const ul = document.getElementById('comments');
 ul.insertAdjacentHTML('beforeend', `<li>${v}</li>`);
 document.getElementById('cmt').value='';
}
