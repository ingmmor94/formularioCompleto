import validarCantidad from "./validaciones/validarCantidad";
import validarNombre from "./validaciones/validadNombre";
import marcarPaso from "./marcarPaso";
import siguientePaso from "./siguientePaso";
import validarCorreo from "./validaciones/validarCorreo";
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
btnFormulario.classList.remove('formulario__btn--disabled')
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
formulario.classList.add('formulario--hidden')
document.getElementById('alerta').classList.add('alerta--active');
}, 4000);

        }
});

