async function verificarTitulo() {
  const codigoInput = document.getElementById("codigo");
  const codigo = codigoInput.value.trim();
  const resultado = document.getElementById("resultado");
  const btn = document.getElementById("btn-verificar") || document.querySelector("button");

  if (!codigo) {
    resultado.textContent = "Por favor, ingrese un código de verificación.";
    resultado.className = "resultado invalido";
    resultado.style.display = "block";
    return;
  }

  // Estado de carga
  const originalBtnText = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Consultando...";
  resultado.style.display = "none";
  // Limpiar contenido previo de forma segura
  while (resultado.firstChild) {
    resultado.removeChild(resultado.firstChild);
  }

  try {
    // URL dinámica para desarrollo o producción
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const apiUrl = isLocalhost ? 'http://localhost:3000/api/titulos/verificar' : '/api/titulos/verificar';

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ codigo })
    });

    // En caso de que el servidor no responda con JSON o haya error 500
    if (response.status === 500) {
      throw new Error("Error del servidor");
    }

    const data = await response.json();

    resultado.style.display = "block";

    if (response.ok && data.encontrado) {
      resultado.className = "resultado valido";
      
      const tituloEncabezado = document.createElement("h3");
      tituloEncabezado.textContent = "✅ Validación exitosa";
      resultado.appendChild(tituloEncabezado);

      const listaInfo = document.createElement("ul");
      listaInfo.style.textAlign = "left";
      listaInfo.style.listStyle = "none";
      listaInfo.style.padding = "0";

      const agregarItem = (etiqueta, valor) => {
        if (valor) {
          const li = document.createElement("li");
          const strong = document.createElement("strong");
          strong.textContent = `${etiqueta}: `;
          li.appendChild(strong);
          li.appendChild(document.createTextNode(valor));
          listaInfo.appendChild(li);
        }
      };

      agregarItem("Titular", data.titulo.nombreTitular);
      agregarItem("Documento", data.titulo.documentoEnmascarado);
      agregarItem("Programa", data.titulo.programa);
      agregarItem("Título otorgado", data.titulo.tituloOtorgado);
      agregarItem("Fecha de grado", data.titulo.fechaGrado);
      agregarItem("Número de acta", data.titulo.numeroActa);
      agregarItem("Número de registro", data.titulo.numeroRegistro);
      agregarItem("Estado institucional", data.titulo.estado);

      resultado.appendChild(listaInfo);
    } else {
      resultado.className = "resultado invalido";
      const mensajeError = document.createElement("p");
      mensajeError.textContent = data.mensaje || "No se encontró un título asociado al código suministrado.";
      resultado.appendChild(mensajeError);
    }

  } catch (error) {
    console.error("Error al consultar la API:", error);
    resultado.style.display = "block";
    resultado.className = "resultado invalido";
    const mensajeFallo = document.createElement("p");
    mensajeFallo.textContent = "No fue posible realizar la consulta en este momento. Intente nuevamente.";
    resultado.appendChild(mensajeFallo);
  } finally {
    // Restaurar el botón
    btn.disabled = false;
    btn.textContent = originalBtnText;
  }
}
