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
    pasoActivo.querySelector('span').classList.remove('linea-pasos__paso-check--active')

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

export default siguientePaso;