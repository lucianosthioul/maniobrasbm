document.querySelector('header button').addEventListener('click', () => {
    const texto = document.querySelector('header input').value.trim();
    if (!texto) {
        // Si no escribió nada, solo scrollea al formulario
        document.getElementById('plataforma').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    // Pega el texto en el textarea de detalles
    document.getElementById('cotizacion-detalles').value = texto;
    // Scrollea al formulario
    document.getElementById('plataforma').scrollIntoView({ behavior: 'smooth' });
    // Limpia el input del header
    document.querySelector('header input').value = '';
    // Enfoca el select de servicio para que el usuario complete
    setTimeout(() => document.getElementById('servicio-select').focus(), 600);
});