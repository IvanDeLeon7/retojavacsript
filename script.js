//accionparalosbotones
//botondeagregar
//botondeeliminar
//botondeenseñar

// Selección de modales y elementos
const modal1 = document.querySelector(".modal1"); 
const modal2 = document.querySelector(".modal2"); 
const overlay = document.querySelector(".overlay");


const btnAgregar = document.getElementById("btn--agregar");
const btnEliminar = document.getElementById("btn--eliminar");


const btnMostrarAgregar = document.getElementById("button--agregar");
const listado = document.querySelector(".ul");
const cancelar = document.getElementById("btn--cancelar");
const btnCerrarDetalles = document.getElementById("btn--cerrar-detalles");


//botones de filtrado
const btnSoporteTI = document.getElementById("button--soporte-ti");
const btnDesarrollo = document.getElementById("button--desarrollo");
const btnRecursosHumanos = document.getElementById("button--recursos-humanos");
const btnAdministracion = document.getElementById("button--administracion");
const btnFinanzas = document.getElementById("button--finanzas");
const btnDeshacer = document.getElementById("deshacer");


// Abrir modal1
btnMostrarAgregar.addEventListener("click", function() {
    modal1.classList.remove("hidden");
    overlay.classList.remove("hidden");
});

// Cerrar modal1
const cerrarModal1 = function() {
    modal1.classList.add("hidden");
    overlay.classList.add("hidden");
}
cancelar.addEventListener("click", function(){
    cerrarModal1();
});


// Cerrar modal2
const cerrarModal2 = function() {
    modal2.classList.add("hidden");
    overlay.classList.add("hidden");
}

//boton para cerrar detalles
btnCerrarDetalles.addEventListener("click", function(){
    cerrarModal2();
});

//generamos un id para el registro de las tareas
function generarid(){
    let ultimoid = localStorage.getItem("ultimoid");
    if (!ultimoid){
        ultimoid = 0;
    }else {
        ultimoid = parseInt(ultimoid) + 1;
    }
    return ultimoid;
}



//agregamos las tareas y sus descripciones al localstorage
btnAgregar.addEventListener("click", function() {
    const titulotarea = document.getElementById("titulotarea").value;
    const descripcion = document.getElementById("descripcion").value;
    const seccion = document.getElementById("Seccion").value;
    const id = generarid();
    localStorage.setItem("tarea" + id, JSON.stringify({ titulotarea, descripcion, seccion }));
    localStorage.setItem("ultimoid", id);
    cerrarModal1();
    mostrarlistado();
    document.getElementById("titulotarea").value = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("Seccion").value = "";
});


//mostramos las tareas en forma de lista en la pestaña principal
function mostrarlistado(){
    const listado = document.querySelector(".ul");
    listado.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i);
        if (key.startsWith("tarea")) {
            const tarea = JSON.parse(localStorage.getItem(key));
            const tareaId = key.replace("tarea", "");
            const li = document.createElement("li");
            li.className = "li";
            li.innerHTML = `
                <span class="tarea-texto">${tarea.titulotarea}</span>
                <br>
                <span class="tarea-texto">Seccion: ${tarea.seccion}</span>
                <div class="li-botones">
                    <button class="button button--detalles" data-id="${tareaId}">Detalles</button>
                    <button class="button button--eliminar" data-id="${tareaId}">Eliminar</button>
                </div>
            `;
            listado.appendChild(li);
        }
    }
    
}



listado.addEventListener("click", function(e) {
    // Eliminar tarea
    if (e.target.classList.contains("button--eliminar")) {
        const tareaId = e.target.getAttribute("data-id");
        localStorage.removeItem("tarea" + tareaId);
        mostrarlistado();
    }
    // Ver detalles
    if (e.target.classList.contains("button--detalles")) {
        const tareaId = e.target.getAttribute("data-id");
        const tarea = JSON.parse(localStorage.getItem("tarea" + tareaId));
        document.getElementById("detalle-titulo").textContent = tarea.titulotarea;
        document.getElementById("detalle-descripcion").textContent = tarea.descripcion;
        document.getElementById("detalle-seccion").textContent = tarea.seccion;
        modal2.classList.remove("hidden");
        overlay.classList.remove("hidden");
    }
});
// Mostrar listado al cargar la página
window.addEventListener("DOMContentLoaded", mostrarlistado);

// Función para tecla escape
document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
        if(!modal1.classList.contains('hidden')){
            cerrarModal1();
        }
        if(!modal2.classList.contains('hidden')){
            cerrarModal2();
        }
    }
})

//mostrarresultadosfiltrados 
btnSoporteTI.addEventListener("click", function() {
    filtrarTareas("Soporte y TI");
});
btnDesarrollo.addEventListener("click", function() {
    filtrarTareas("Desarrollo");
});
btnRecursosHumanos.addEventListener("click", function() {
    filtrarTareas("Recursos Humanos");
});
btnAdministracion.addEventListener("click", function() {
    filtrarTareas("Administración");
});
btnFinanzas.addEventListener("click", function() {
    filtrarTareas("Finanzas");
});

btnDeshacer.addEventListener("click",function(){
    mostrarlistado();
});



//sistema de filtrado
function filtrarTareas(seccion) {
    const listado = document.querySelector(".ul");
    listado.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i);
        if (key.startsWith("tarea")) {
            const tarea = JSON.parse(localStorage.getItem(key));
            if (tarea.seccion === seccion) {
                const tareaId = key.replace("tarea", "");
                const li = document.createElement("li");
                li.className = "li";
                li.innerHTML = `
                    <span class="tarea-texto">${tarea.titulotarea}</span>
                    <br>
                    <span class="tarea-texto">Seccion: ${tarea.seccion}</span>
                    <div class="li-botones">
                        <button class="button button--detalles" data-id="${tareaId}">Detalles</button>
                        <button class="button button--eliminar" data-id="${tareaId}">Eliminar</button>
                    </div>
                `;
                listado.appendChild(li);
            }
        }
    }
}