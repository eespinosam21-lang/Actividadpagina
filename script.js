// Expresiones regulares para validar las entradas
const regexCorreo1 = /^[a-z]+[0-9]{1,2}@curnvirtual\.edu\.co$/;
const regexCorreo2 = /^[aeiou][a-z]+[._][a-z]+@curn\.edu\.co$/;
const regexHexadecimal = /^#[0-9A-Fa-f]{3}$|^#[0-9A-Fa-f]{6}$/;
const regexDecimal = /^(0|[1-4]|5),(?:[0-9])$/;  // decimal entre 0,0 y 5,0 siempre con coma y un decimal

// Función para mostrar resultados
function mostrarResultado(id, mensaje, esValido) {
  const el = document.getElementById(id);
  el.textContent = mensaje;
  el.classList.toggle('valid', esValido);
  el.classList.toggle('invalid', !esValido);
}

// Validar correo institucional
function verificarCorreo() {
  const correo = document.getElementById('correo').value.trim();
  if (regexCorreo1.test(correo) || regexCorreo2.test(correo)) {
    mostrarResultado('resultCorreo', 'Correo Institucional: Válido.', true);
  } else {
    mostrarResultado('resultCorreo', 'Correo Institucional: Inválido.', false);
  }
}

// Validar número hexadecimal
function verificarHexadecimal() {
  const hex = document.getElementById('hexadecimal').value.trim();
  if (regexHexadecimal.test(hex)) {
    mostrarResultado('resultHexadecimal', 'Número Hexadecimal: Válido.', true);
  } else {
    mostrarResultado('resultHexadecimal', 'Número Hexadecimal: Inválido.', false);
  }
}

// Validar número decimal entre 0,0 y 5,0 con coma decimal
function verificarDecimal() {
  const dec = document.getElementById('decimal').value.trim();

  // Validar regex primero
  if (!regexDecimal.test(dec)) {
    mostrarResultado('resultDecimal', 'Número Decimal: Inválido.', false);
    return;
  }

  // Extraer parte entera y decimal
  const partes = dec.split(',');
  const entero = Number(partes[0]);
  const decimal = Number(partes[1]);

  // Validar rango exacto entre 0,0 y 5,0
  if (
    entero >= 0 && entero <= 5 &&
    decimal >= 0 && decimal <= 9 &&
    (entero < 5 || decimal === 0) // para 5,0 máximo
  ) {
    mostrarResultado('resultDecimal', 'Número Decimal: Válido.', true);
  } else {
    mostrarResultado('resultDecimal', 'Número Decimal: Inválido.', false);
  }
}
