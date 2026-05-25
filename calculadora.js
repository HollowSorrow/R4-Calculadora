// ===== Variables globales =====
var expresion = "";        // Almacena la expresión actual
var operacionRealizada = false;  // Indica si se acaba de calcular un resultado

// ===== Función: agregar un carácter a la pantalla =====
function agregarCaracter(valor) {
  var display = document.getElementById("display");

  // Si se acaba de calcular un resultado y se presiona un número, se reinicia
  if (operacionRealizada && !isNaN(valor) && valor !== ".") {
    expresion = "";
    operacionRealizada = false;
  }

  // Si se acaba de calcular y se presiona un operador, se continúa con el resultado
  if (operacionRealizada && (valor === "+" || valor === "-" || valor === "*" || valor === "/")) {
    operacionRealizada = false;
  }

  // Evitar que se inicie la expresión con un operador (excepto el signo negativo)
  if (expresion === "" && (valor === "*" || valor === "/" || valor === "+")) {
    return;
  }

  // Evitar operadores consecutivos
  var ultimoCaracter = expresion.slice(-1);
  var esOperador = ["+", "-", "*", "/"].includes(valor);
  var ultimoEsOperador = ["+", "-", "*", "/"].includes(ultimoCaracter);

  if (esOperador && ultimoEsOperador) {
    // Reemplaza el último operador por el nuevo
    expresion = expresion.slice(0, -1) + valor;
    display.value = expresion;
    return;
  }

  // Evitar múltiples puntos decimales en el mismo número
  if (valor === ".") {
    var partes = expresion.split(/[\+\-\*\/]/);
    var ultimaParte = partes[partes.length - 1];
    if (ultimaParte.includes(".")) {
      return;
    }
  }

  expresion += valor;
  display.value = expresion;
}

// ===== Función: calcular el resultado =====
function calcularResultado() {
  var display = document.getElementById("display");

  if (expresion === "") {
    return;
  }

  try {
    // eval() evalúa la expresión matemática almacenada como cadena
    var resultado = eval(expresion);

    // Verificar división entre cero
    if (!isFinite(resultado)) {
      display.value = "Error: división por cero";
      expresion = "";
      return;
    }

    // Redondear para evitar problemas de precisión con decimales
    resultado = parseFloat(resultado.toFixed(10));

    display.value = resultado;
    expresion = String(resultado);
    operacionRealizada = true;

  } catch (error) {
    display.value = "Error en la expresión";
    expresion = "";
  }
}

// ===== Función: limpiar la pantalla y reiniciar =====
function limpiar() {
  expresion = "";
  operacionRealizada = false;
  document.getElementById("display").value = "";
}
