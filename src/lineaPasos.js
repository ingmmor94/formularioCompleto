import validarNombre from "./validaciones/validadNombre";
import validarCantidad from "./validaciones/validarCantidad";
import validarCorreo from "./validaciones/validarCorreo";


// Importartamos las validaciones que tenemos en las carpetas de validación
validarCantidad

// Hacemos una referencia a la linea de pasos
const linea = document.getElementById('linea-pasos');

// agregamos un evento para poder darle a cada span un regreso
linea.addEventListener('click',(e) =>{

    // Usamos el metodo closest para saber si el click se dio sobre un elemento con la clase que adelante tenemos marcada
// En este caso validaremos que no dimos click sobre una linea y si en un paso
// Cuando se usa un return false en automatico se corta la ejecución restamte.   
// Al usar el return podemos quitar las llaves del if
if(!e.target.closest('.linea-pasos__paso')) return false;


//  Esta linea nos ayuda a averiguar cual es el paso en que nos encontramos y si es que podemos cambiar de paso o no
// por eso tiene las validaciones
const pasoActual = document.querySelector('.linea-pasos__paso-check--active').closest('.linea-pasos__paso').dataset.paso;
if (pasoActual === 'cantidad'){
if (!validarCantidad()) return false;
} else if (pasoActual === 'datos'){
   if (!validarNombre() || !validarCorreo()) return false; 
}
// Identiicar si el paso al que le dimos click tiene la marca de check (asi evitamos que den saltos a pasos no completados)
// Usamos el closest porque puede dar el click en el svg o en el span y queremos irnos por el elemento padre
const pasoNavegar = e.target.closest('.linea-pasos__paso');

// Comprobar si el paso al que le estamos dando click tiene activa la clase que le da la palomita
if (pasoNavegar.querySelector('.linea-pasos__paso-check--checked')){

    const pasoActual = linea.querySelector('.linea-pasos__paso-check--active');
    pasoActual.classList.remove('linea-pasos__paso-check--active');

    // el identificaro del paso a navegar
    const id = pasoNavegar.dataset.paso;

    // Agregamos la clase active al nuevo paso
    linea.querySelector(`[data-paso="${id}"] span`).classList.add('linea-pasos__paso-check--active');

// Cambiar el texto del boton cuando regresemos a modificar valores
const btnFormulario = document.getElementById('formulario__btn');
btnFormulario.querySelector('span').innerText = 'Siguiente'

// Ocultamos el icono del banco
btnFormulario.querySelector('[data-icono="banco"]').classList.remove('formulario__btn-contenedor-icono--active');

// Mostramos el icono de siguiente
btnFormulario.querySelector('[data-icono="siguiente"]').classList.add('formulario__btn-contenedor-icono--active');

// Ocultamos la clase disable
btnFormulario.classList.remove('formulario__btn--disabled')

// Navegar al nuevo paso
document.querySelector(`.formulario__body [data-paso="${id}"]`).scrollIntoView({ 
    inline: 'start',
behavior: 'smooth'
});




    console.log('Ok');
}



});