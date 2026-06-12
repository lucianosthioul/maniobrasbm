document.getElementById('btn-cotizar').addEventListener('click', () => {
    const servicio = document.getElementById('servicio-select').value;
    const detalles = document.getElementById('cotizacion-detalles').value.trim();

    // Validación
    let valido = true;
    if (!servicio) {
        document.getElementById('error-servicio').classList.remove('hidden');
        valido = false;
    } else {
        document.getElementById('error-servicio').classList.add('hidden');
    }
    if (!detalles) {
        document.getElementById('error-detalles').classList.remove('hidden');
        valido = false;
    } else {
        document.getElementById('error-detalles').classList.add('hidden');
    }
    if (!valido) return;

    // Armar mensaje
    const mensaje = `Hola! Me contacto desde la web de COVEPA.\n\n*Servicio:* ${servicio}\n*Detalles:* ${detalles}\n\nQuedo atento/a a su respuesta.`;

    // REEMPLAZA el número con el del cliente (formato: código país + número, sin + ni espacios)
    const numero = '56936521518';

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
});