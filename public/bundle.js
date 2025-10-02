'use strict';

const formulario$3 = document.getElementById('formulario');
const validarCantidad = () => {

// Expresion regular que solo acepta digitos del 0 al 9 y puntos solo con decimales (opcional)
const expRegCantidad = /^\d+(\.\d+)?$/;

// Obtener al imput de cantidad para validar
const inputCantidad = formulario$3.cantidad;

// Validamos la expresión regular con el input que se ingreso
if(expRegCantidad.test(inputCantidad.value)){
inputCantidad.classList.remove('formulario__input--error');

// Retornamos true o false porque se hacen dos validaciones, el return es para la validación del boton
return true;
}else {
inputCantidad.classList.add('formulario__input--error');
return false;
}



};

const formulario$2 = document.getElementById('formulario');
const validarNombre = () => {

// Expresion regular que solo acepta digitos del 0 al 9 y puntos solo con decimales (opcional)
const expRegNombre = /^[a-zA-ZÀ-ÿ\s]{1,40}$/;

// Obtener al imput de nombre para validar
const inputNombre = formulario$2['nombre-receptor'];

// Validamos la expresión regular con el input que se ingreso
if(expRegNombre.test(inputNombre.value)){
inputNombre.classList.remove('formulario__input--error');

// Retornamos true o false porque se hacen dos validaciones, el return es para la validación del boton
return true;
}else {
inputNombre.classList.add('formulario__input--error');
return false;
}



};

const marcarPaso = (paso) => {

    // accedemos a la linea pasos que es donde vienen todos los pasos
    // Luego buscamos aquel que tenga el atributo data como cantidad o lo que recibimos en la funcion como "paso"
    // Despues accedemos al span que es el boton y esto con el fin de cambiar la marca que tiene
    // Por ultimo le ponemos la clase para activar la palomita de que el paso fue validado
 document.querySelector(`.linea-pasos [data-paso="${paso}"] span`).classList.add('linea-pasos__paso-check--checked');
 //document.querySelector(`.linea-pasos [data-paso="${paso}"] span`).classList.remove('linea-pasos__paso-check--active')
};

const siguientePaso = () => {

    // Creamos un arreglo de todos los pasos para saber en que posición vamos a avanzar
const pasos = [...document.querySelectorAll('.linea-pasos__paso')];

// Obtener el paso activo, la siguiente clase solo la tienen 
const pasoActivo = document.querySelector('.linea-pasos__paso-check--active').closest('.linea-pasos__paso');

// Obtener el index del paso activo
const indexPasoActivo = pasos.indexOf(pasoActivo);

// Al ser un array usamos length -1
if (indexPasoActivo < pasos.length -1){
// Eliminamos la clase activa que no dejaba poner la palomita como logo
    pasoActivo.querySelector('span').classList.remove('linea-pasos__paso-check--active');

    // Le pondremos la clase activa al siguiente valor del arreglo
    pasos[indexPasoActivo +1 ].querySelector('span').classList.add('linea-pasos__paso-check--active');


    // Id de la siguiente plantilla a mostrar
    // obtenemos el identificador de la siguiente plantilla a mostrar
const id = pasos[indexPasoActivo +1].dataset.paso;

// accedemos al cuerpo del formulario (body) y a continuación a la seccion que queremos mostrar
// le colocaremos el scrollIntoview con varios parametros para que funcione y se muestre
document.querySelector(`.formulario__body [data-paso="${id}"]`).scrollIntoView({
    // Donde inicia la ventana: (start / al inicio)
    inline: 'start',
    // Cual es la transición: (con una animación)
    behavior: 'smooth'
});

}



};

const formulario$1 = document.getElementById('formulario');
const validarCorreo = () => {

// Expresion regular que solo acepta digitos del 0 al 9 y puntos solo con decimales (opcional)
const expRegCorreo = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

// Obtener al imput de nombre para validar
const inputCorreo = formulario$1['correo-receptor'];

// Validamos la expresión regular con el input que se ingreso
if(expRegCorreo.test(inputCorreo.value)){
inputCorreo.classList.remove('formulario__input--error');

// Retornamos true o false porque se hacen dos validaciones, el return es para la validación del boton
return true;
}else {
inputCorreo.classList.add('formulario__input--error');
return false;
}



};

const formulario = document.getElementById('formulario');
const formatearMoneda = new Intl.NumberFormat('es-MX',{style: 'currency', currency: 'MXN'} );

// Como todas las transiciones son scroll a la derecha necesitamos decirle que siempre que reiniciemos el código
// debemos volver a poner el body ( que es el que tiene todas las transiciones) en la posicion 0, osea pegado a la izquierda
formulario.querySelector('.formulario__body').scrollLeft = 0;



// El tipo de evento 'keyup' significa (alzar una tecla) y esta solo se ve reflejado en los imput 
// Pero se debe usar un condicional para que se refleje el evento
// EventListener cuando el usuario esta escribiendo en el input
formulario.addEventListener('keyup', (e)=>{

// tag.Name es el nombre de la etiqueta    
if (e.target.tagName === 'INPUT'){

    // La segunda validación es para saber que estamos en el input correcto
    if(e.target.id === 'cantidad'){
        validarCantidad();

         }else if (e.target.id === 'nombre-receptor'){
            validarNombre();
         }else if (e.target.id === 'correo-receptor'){
            validarCorreo();
         }
    }
});

// EventListener para el boton de enviar formulario
const btnFormulario = document.getElementById('formulario__btn');
    btnFormulario.addEventListener('click', (e) =>{
        // los botones de formulario por default tienen el comportamiento de enviar la información, lo que queremos es agregar el evento previniendo este comportamiento
        e.preventDefault();

        // Ahora debemos detectar en que paso del formulario estamos
        // Primero accedemos al elemento que tiene la clase activa y de ahi buscamos su elemento padre con 
        // el metodo closest, ponemos la clase de todos los pasos posibles y despues accedemos a su atributo data que es el que cambia 
        const pasoActual = document.querySelector('.linea-pasos__paso-check--active').closest('.linea-pasos__paso').dataset.paso;

        // Hacemos la segunda validacion (validar antes de enviar)
        if (pasoActual === 'cantidad'){
            if(validarCantidad()){

                //le pasamos a la funcion el identificador en el que estamos
            marcarPaso('cantidad');
            siguientePaso();
            }

        }else if (pasoActual === 'datos'){
            if(validarNombre() && validarCorreo()){
                //le pasamos a la funcion el identificador en el que estamos
            marcarPaso('datos');
            siguientePaso();
            }
        } else if (pasoActual === 'metodo'){
            marcarPaso('metodo');

// Guardamos todas las variables de los pasos anteriore para hacer un resumen breve de lo que se enviara
// dentro del boy estan "data-paso" que serian los pasos del formulario que se estan mostrando en pantalla
// Dentro del ultimo paso estan los "data-valor" que es donde vamos a guardar los imput que hizo el usuario en pasos anteriores

// Accedemos a al primer "data-valor" y en este buscaremos la etiqueta "span" que es donde pondremos el valor

  document.querySelector('[data-valor="cantidad"] span').innerText = formatearMoneda.format(formulario.cantidad.value);
    document.querySelector('[data-valor="nombre-receptor"] span').innerText = formulario['nombre-receptor'].value;
    document.querySelector('[data-valor="correo-receptor"] span').innerText = formulario['correo-receptor'].value;
    document.querySelector('[data-valor="metodo"] span').innerText = formulario.metodo.value;

    // Cambiamos el texto del btn a 'Transferir'
    // Accedemos al span que es el valor que queremos cambiar
btnFormulario.querySelector('span').innerText='Transferir';

// Agregamos la clase que dehabilita el boton
btnFormulario.classList.add('formulario__btn--disabled'); 

// ocultamos el boton de siguiente 
btnFormulario.querySelector('[data-icono="siguiente"]').classList.remove('formulario__btn-contenedor-icono--active');

// agregamos el icono de banco
btnFormulario.querySelector('[data-icono="banco"]').classList.add('formulario__btn-contenedor-icono--active');


            siguientePaso();

// Eliminar la clase disable para hacer visible el boton nuevamente
setTimeout(() => {
btnFormulario.classList.remove('formulario__btn--disabled');
}, 4000);

// Esta linea nos ayuda a comprobar si estamos en el paso actual = confirmacion y con el metodo matches
// Comprobamos si tiene la clase formulario__btn--disabled que es aquella que 
        }else if (pasoActual === 'confirmacion' && !btnFormulario.matches('.formulario__btn--disabled')){
// Aqui se haria la peticion al servidor, mediante redireccion



            // Cambiamos el texto del boton
            btnFormulario.querySelector('span').innerText='Transfiriendo... ';
// Despues de un click en el boton de tranferir deshabilitamos el boton para que el usuario no lo presione más d euna vez
btnFormulario.classList.add('formulario__btn--disabled'); 

setTimeout(() => {
formulario.classList.add('formulario--hidden');
document.getElementById('alerta').classList.add('alerta--active');
}, 4000);

        }
});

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
btnFormulario.querySelector('span').innerText = 'Siguiente';

// Ocultamos el icono del banco
btnFormulario.querySelector('[data-icono="banco"]').classList.remove('formulario__btn-contenedor-icono--active');

// Mostramos el icono de siguiente
btnFormulario.querySelector('[data-icono="siguiente"]').classList.add('formulario__btn-contenedor-icono--active');

// Ocultamos la clase disable
btnFormulario.classList.remove('formulario__btn--disabled');

// Navegar al nuevo paso
document.querySelector(`.formulario__body [data-paso="${id}"]`).scrollIntoView({ 
    inline: 'start',
behavior: 'smooth'
});




    console.log('Ok');
}



});
//# sourceMappingURL=bundle.js.map
