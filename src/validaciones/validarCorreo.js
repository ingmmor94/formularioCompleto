const formulario = document.getElementById('formulario');
const validarCorreo = () => {

// Expresion regular que solo acepta digitos del 0 al 9 y puntos solo con decimales (opcional)
const expRegCorreo = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

// Obtener al imput de nombre para validar
const inputCorreo = formulario['correo-receptor'];

// Validamos la expresión regular con el input que se ingreso
if(expRegCorreo.test(inputCorreo.value)){
inputCorreo.classList.remove('formulario__input--error');

// Retornamos true o false porque se hacen dos validaciones, el return es para la validación del boton
return true;
}else {
inputCorreo.classList.add('formulario__input--error');
return false;
}



}

export default validarCorreo;