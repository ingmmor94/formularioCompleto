const formulario = document.getElementById('formulario');
const validarCantidad = () => {

// Expresion regular que solo acepta digitos del 0 al 9 y puntos solo con decimales (opcional)
const expRegCantidad = /^\d+(\.\d+)?$/;

// Obtener al imput de cantidad para validar
const inputCantidad = formulario.cantidad;

// Validamos la expresión regular con el input que se ingreso
if(expRegCantidad.test(inputCantidad.value)){
inputCantidad.classList.remove('formulario__input--error');

// Retornamos true o false porque se hacen dos validaciones, el return es para la validación del boton
return true;
}else {
inputCantidad.classList.add('formulario__input--error');
return false;
}



}

export default validarCantidad;