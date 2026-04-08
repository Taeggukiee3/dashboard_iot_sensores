// Función para generar un número aleatorio en un rango (Simula el sensor)
function generarDatoSensor(min, max) {
    return (Math.random() * (max - min) + min).toFixed(2);
}

// Función principal de actualización
function actualizarDashboard() {
    // 1. Simular datos
    const temp = parseFloat(generarDatoSensor(35, 90)).toFixed(1); // Temperatura entre 35 y 90
    const hum = parseFloat(generarDatoSensor(40, 60)).toFixed(0);  // Humedad entre 40 y 60
    const volt = parseFloat(generarDatoSensor(4.8, 5.2)).toFixed(2); // Voltaje cerca de 5V

    // 2. Actualizar textos en el DOM
    document.getElementById('val-temp').innerText = temp;
    document.getElementById('val-hum').innerText = hum;
    document.getElementById('val-volt').innerText = volt;

    // 3. Actualizar barras (ancho en porcentaje)
    const barTemp = document.getElementById('bar-temp');
    barTemp.style.width = `${temp}%`;
    document.getElementById('bar-hum').style.width = `${hum}%`;
    
    // Para el voltaje, como es de 0 a 5, multiplicamos por 20 para hacer el 100%
    document.getElementById('bar-volt').style.width = `${(volt / 5) * 100}%`;

    // 4. Lógica de Alertas e Inteligencia UI
    const alertaTemp = document.getElementById('alerta-temp');
    const cardTemp = document.getElementById('card-temp');

    if (temp > 75) {
        // Estado Crítico
        barTemp.style.backgroundColor = "#ef4444"; // Rojo
        alertaTemp.innerText = "Advertencia: Sobrecalentamiento";
        cardTemp.style.borderTopColor = "#ef4444";
    } else if (temp > 60) {
        // Estado de Atención
        barTemp.style.backgroundColor = "#f59e0b"; // Naranja
        alertaTemp.innerText = "Modo de alto rendimiento";
        cardTemp.style.borderTopColor = "#f59e0b";
    } else {
        // Estado Normal
        barTemp.style.backgroundColor = "#10b981"; // Verde
        alertaTemp.innerText = "Sistema estable";
        cardTemp.style.borderTopColor = "#10b981";
    }
}

// Ejecutar la actualización cada 1.5 segundos (1500 milisegundos)
setInterval(actualizarDashboard, 1500);

// Ejecutar una vez al cargar la página para no esperar el primer segundo
actualizarDashboard();