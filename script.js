let lastVerifiedCode = "";

document.addEventListener("DOMContentLoaded", () => {
  const codigoInput = document.getElementById("codigo");
  const resultado = document.getElementById("resultado");

  codigoInput.addEventListener("input", () => {
    // Si el usuario modifica el código, se invalida el estado anterior
    if (resultado.style.display !== "none") {
      resultado.style.display = "none";
      while (resultado.firstChild) {
        resultado.removeChild(resultado.firstChild);
      }
    }
  });

  // Fase 5A: Verificación directa mediante enlace
  const params = new URLSearchParams(window.location.search);
  const paramCodigo = params.get("codigo");

  if (paramCodigo) {
    const cleanCodigo = paramCodigo.trim();
    if (cleanCodigo.length > 0 && cleanCodigo.length <= 200) {
      codigoInput.value = cleanCodigo;
      verificarTitulo(); // Ejecutar automáticamente
    } else {
      // Mensaje genérico para parámetro inválido sin hacer petición
      resultado.textContent = "Por favor, ingrese un código de verificación válido.";
      resultado.className = "resultado invalido";
      resultado.style.display = "block";
    }
  }
});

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

      // Botón de descarga
      const btnDescarga = document.createElement("button");
      btnDescarga.textContent = "Descargar documento";
      btnDescarga.style.marginTop = "20px";
      btnDescarga.onclick = () => descargarDocumento(codigo, btnDescarga);
      resultado.appendChild(btnDescarga);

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

async function descargarDocumento(codigo, btnDescarga) {
  const originalBtnText = btnDescarga.textContent;
  btnDescarga.disabled = true;
  btnDescarga.textContent = "Descargando...";

  try {
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const apiDownloadUrl = isLocalhost ? 'http://localhost:3000/api/titulos/descargar' : '/api/titulos/descargar';

    const response = await fetch(apiDownloadUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ codigo })
    });

    if (!response.ok) {
      throw new Error("Error en la descarga");
    }

    const blob = await response.blob();
    
    if (blob.type !== 'application/pdf') {
      throw new Error("El archivo recibido no es un PDF");
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "titulo_verificado.pdf";
    document.body.appendChild(a);
    a.click();
    
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

  } catch (error) {
    console.error("Error al descargar el documento:", error);
    // Para no romper la validación exitosa, mostramos un alert o un parrafito de error temporal
    alert("No fue posible descargar el documento en este momento.");
  } finally {
    btnDescarga.disabled = false;
    btnDescarga.textContent = originalBtnText;
  }
}
