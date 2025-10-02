const marcarPaso = (paso) => {

    // accedemos a la linea pasos que es donde vienen todos los pasos
    // Luego buscamos aquel que tenga el atributo data como cantidad o lo que recibimos en la funcion como "paso"
    // Despues accedemos al span que es el boton y esto con el fin de cambiar la marca que tiene
    // Por ultimo le ponemos la clase para activar la palomita de que el paso fue validado
 document.querySelector(`.linea-pasos [data-paso="${paso}"] span`).classList.add('linea-pasos__paso-check--checked')
 //document.querySelector(`.linea-pasos [data-paso="${paso}"] span`).classList.remove('linea-pasos__paso-check--active')
};   
export default marcarPaso;