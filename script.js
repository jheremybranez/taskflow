const form = document.getElementById('form-tarea');
const input = document.getElementById('input-tarea');
const lista = document.getElementById('lista-tareas');
const statTotal = document.getElementById('stat-total');
const statPendientes = document.getElementById('stat-pendientes');
const statCompletadas = document.getElementById('stat-completadas');
const botonesFiltro = document.querySelectorAll('.filtros button');

let tareas = cargarTareas();
let filtroActual = 'todas';

function guardarTareas(){ localStorage.setItem('taskflow_tareas', JSON.stringify(tareas)); }
function cargarTareas(){ const d = localStorage.getItem('taskflow_tareas'); return d ? JSON.parse(d) : []; }

form.addEventListener('submit', function(e){
  e.preventDefault();
  const texto = input.value.trim();
  if(texto === '') return;
  tareas.push({ id: Date.now(), texto: texto, completada: false });
  input.value = '';
  guardarTareas(); render();
});

botonesFiltro.forEach(function(b){
  b.addEventListener('click', function(){
    filtroActual = b.dataset.filtro;
    botonesFiltro.forEach(x => x.classList.remove('activo'));
    b.classList.add('activo');
    render();
  });
});

function render(){
  lista.innerHTML = '';
  let visibles = tareas;
  if(filtroActual === 'pendientes') visibles = tareas.filter(t => !t.completada);
  else if(filtroActual === 'completadas') visibles = tareas.filter(t => t.completada);

  visibles.forEach(function(tarea){
    const li = document.createElement('li');
    if(tarea.completada) li.classList.add('completada');

    const span = document.createElement('span');
    span.className = 'texto';
    span.textContent = tarea.texto;
    li.appendChild(span);

    li.addEventListener('click', function(){
      tarea.completada = !tarea.completada;
      guardarTareas(); render();
    });

    const btn = document.createElement('button');
    btn.className = 'borrar';
    btn.textContent = '🗑️';
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      tareas = tareas.filter(t => t.id !== tarea.id);
      guardarTareas(); render();
    });

    li.appendChild(btn);
    lista.appendChild(li);
  });

  actualizarStats();
}

function actualizarStats(){
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  statTotal.textContent = total;
  statPendientes.textContent = total - completadas;
  statCompletadas.textContent = completadas;
}

render();