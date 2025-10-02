const formulario = document.getElementById('formulario');
const validarNombre = () => {

// Expresion regular que solo acepta digitos del 0 al 9 y puntos solo con decimales (opcional)
const expRegNombre = /^[a-zA-ZÀ-ÿ\s]{1,40}$/;

// Obtener al imput de nombre para validar
const inputNombre = formulario['nombre-receptor'];

// Validamos la expresión regular con el input que se ingreso
if(expRegNombre.test(inputNombre.value)){
inputNombre.classList.remove('formulario__input--error');

// Retornamos true o false porque se hacen dos validaciones, el return es para la validación del boton
return true;
}else {
inputNombre.classList.add('formulario__input--error');
return false;
}



}

export default validarNombre;