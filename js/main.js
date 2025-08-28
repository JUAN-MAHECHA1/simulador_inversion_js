function simulador() {
    const contPre = document.getElementById("pre-simulation");
    const contPost = document.getElementById("post-simulation");


    //variables que capturan los valores de los campos
    let cNombres = document.getElementById("nombres_apellidos").value;
    let cTelefono = document.getElementById("telefono").value;
    let cEmail = document.getElementById("email").value;
    let cMonto = document.getElementById("monto_invertir").value;
    let cTiempo = document.getElementById("tiempo_inversion").value;

    //variables que capturan las etiquetas span en las que se muestran los valores por eso la s de show
    const sTiempo = document.getElementById("sTiempo");
    const sInteres = document.getElementById("sInteres");
    const sTotal = document.getElementById("sTotal");
    const sGanancia = document.getElementById("sGanancias");
    const sNombres = document.getElementById("sNombres");
    const sCorreo = document.getElementById("sCorreo");
    //variables para realizar los calculos 
    let ganancia = 0;
    let total = 0;


    if (cNombres == "" || cEmail == "" || cMonto == "" || cTiempo == "") {
        alert("Por favor llenar los campos correspondientes");
    } else {
        contPost.classList.remove('disabled');
        contPre.classList.add('disabled');

        switch (cTiempo) {
            case '1':
                // Si el tiempo corresponde a un año
                ganancia = (cMonto * 0.008) * 12;
                total = parseInt(cMonto) + parseInt(ganancia);
                sInteres.textContent = '0.8%';
                sTiempo.textContent = '12 Meses';
                break;

            case '2':
                // Si el tiempo corresponde a dos años
                ganancia = (cMonto * 0.013) * 24;
                total = parseInt(cMonto) + parseInt(ganancia);
                sInteres.textContent = '1.3%';
                sTiempo.textContent = '24 Meses';
                break;

            case '3':
                // Si el tiempo corresponde a tres años
                ganancia = (cMonto * 0.017) * 36;
                total = parseInt(cMonto) + parseInt(ganancia);
                sInteres.textContent = '1.7%';
                sTiempo.textContent = '36 Meses';
                break;
        }
    }


    sTotal.textContent = total.toFixed(2);
    sGanancia.textContent = ganancia.toFixed(2);
    sNombres.textContent = cNombres;
    sCorreo.textContent = cEmail;



}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("calcular").addEventListener("click", simulador);
});