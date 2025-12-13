/*
 SECCIÓN 1: VARIABLES
 
 */

// 1. Declarar una constante que contenga tu color favorito e imprímelo.
const colorFavorito = "negro";
console.log(`1. Mi color favorito es: ${colorFavorito}`);

// 2. Declarar una variable que contenga un número decimal (promedio de notas).
let promedioNotas = 8.75;
console.log(`2. El promedio de notas del estudiante es: ${promedioNotas}`);

// 3. Crear una variable que contenga un booleano indicando si el estudiante aprobó.
let estudianteAprobo = true; 
console.log(`3. ¿El estudiante aprobó? ${estudianteAprobo}`);

/ 4. Declarar constantes de año y calcular la edad.
const año = 2025;
const año_nacimiento = 1991; 
let edad = año - año_nacimiento;
console.log(`4. La edad calculada es: ${edad}`);

// 5. Declarar una variable que contenga un array con 3 comidas favoritas.
let comidasFavoritas = ["Pizza", "Tacos", "Sushi"];
console.log("5. Mis comidas favoritas son:");
console.log(comidasFavoritas);

// 6. Usar typeof para mostrar el tipo de una variable que tenga el valor null.
  let valorNulo = null;
console.log(`6.  El valor 'null' tienen el tipo:  ${typeof valorNulo}`); // Resultado esperado: 'object'

// 7. Declarar una variable con tu lugar de nacimiento y usar console.log().
let lugarNacimiento = "San José, Costa Rica";
console.log(`7. Nací en ${lugarNacimiento}.`);

// 8. Crear una cadena de texto usando backticks (Template String).
let nombre = "Gemini";
 let pais = "Internet";
let resumen = `8. Resumen: Mi nombre es ${nombre}, tengo ${edad} años, y nací en ${pais}.`;
console.log(resumen);

// 9. Usar parseFloat para convertir un string "3.1416" a número decimal.
let cadenaPi = "3.1416";
let numeroPi = parseFloat(cadenaPi);
console.log(`9. La cadena "${cadenaPi}" convertida a número es: ${numeroPi}`);

// 10. Sumar a = 4 y b = "6" (sin parsear y con parseo).
let a_var = 4;
 let b_var = "6";
let resultadoSinParsear = a_var + b_var; // Concatenación
   let resultadoConParsear = a_var + parseInt(b_var); // Suma numérica
console.log(`10a. Suma sin parsear (concatenación): ${resultadoSinParsear}`);
console.log(`10b. Suma con parsear (numérica): ${resultadoConParsear}`);


/*
 
 SECCIÓN 2: OPERADORES DE ASIGNACIÓN

 */



// 1. a += b (10 + 5)
let a_op = 10;
let b_op = 5;
a_op += b_op; 
console.log(`1. Resultado de a += b: ${a_op}`); // 15

// 2. x -= 3 (8 - 3)
let x_op = 8;
x_op -= 3; 
  console.log(`2. Resultado de x -= 3: ${x_op}`); // 5

// 3. precio *= 2 (15 * 2)
let precio = 15;
precio *= 2; 
console.log(`3. Resultado de precio *= 2: ${precio}`); // 30

// 4. total /= 4 (100 / 4)
let total = 100;
total /= 4; 
console.log(`4. Resultado de total /= 4: ${total}`); // 25

// 5. residuo %= 5 (17 % 5)
let residuo = 17;
residuo %= 5; 
console.log(`5. Resultado de residuo %= 5: ${residuo}`); // 2

// 6. contador += 1 (tres veces)
let contador = 0;
contador += 1; 
contador += 1; 
contador += 1; 
console.log(`6. Resultado de contador += 1 (tres veces): ${contador}`); // 3

// 7. dinero -= 200 (1000 - 200)
let dinero = 1000;
dinero -= 200;
console.log(`7. Resultado de dinero -= 200: ${dinero}`); // 800

// 8. altura *= 3 (1.5 * 3)
let altura = 1.5;
altura *= 3;
console.log(`8. Nuevo valor de altura después de *= 3: ${altura}`); // 4.5

// 9. Secuencia de operaciones (10 += 5 -> 15 *= 2 -> 30 -= 4)
let x_secuencia = 10;
  x_secuencia += 5; 
x_secuencia *= 2; 
x_secuencia -= 4; 
console.log(`9. Resultado final de la secuencia de operaciones: ${x_secuencia}`); // 26

// 10. Concatenar texto usando +=
let mensaje_op = "Hola";
mensaje_op += " mundo, ¡qué tal!";
console.log(`10. Mensaje concatenado: ${mensaje_op}`); 


/*

  SECCIÓN 3: CONTROL if else

 */



// 1. Verificar si es positivo, negativo o cero.
let numero_if = -10;
if (numero_if > 0) {
    console.log(`1. El número ${numero_if} es positivo.`);
} else if (numero_if < 0) {
    console.log(`1. El número ${numero_if} es negativo.`);
} else {
    console.log(`1. El número ${numero_if} es cero.`);
}

// 2. Verificar si el valor está entre 1 y 100.
let valor_rango = 55;
if (valor_rango >= 1 && valor_rango <= 100) {
    console.log(`2. El valor ${valor_rango} está entre 1 y 100.`);
} else {
    console.log(`2. El valor ${valor_rango} NO está entre 1 y 100.`);
}

// 3. Categorizar la edad.
let edad_categoria = 30;
if (edad_categoria >= 0 && edad_categoria <= 12) {
    console.log(`3. ${edad_categoria} corresponde a: niño.`);
} else if (edad_categoria >= 13 && edad_categoria <= 17) {
    console.log(`3. ${edad_categoria} corresponde a: adolescente.`);
} else if (edad_categoria >= 18 && edad_categoria <= 64) {
    console.log(`3. ${edad_categoria} corresponde a: adulto.`);
} else if (edad_categoria >= 65) {
    console.log(`3. ${edad_categoria} corresponde a: adulto mayor.`);
}

// 4. Verificar si es divisible entre 3.
let numero_divisible = 18;
if (numero_divisible % 3 === 0) {
    console.log(`4. El número ${numero_divisible} es divisible entre 3.`);
} else {
    console.log(`4. El número ${numero_divisible} NO es divisible entre 3.`);
}

// 5. Mostrar cuál de tres variables tiene el valor más alto.
let a_max = 50;
let b_max = 85;
let c_max = 70;
let maximo = a_max;
if (b_max > maximo) { maximo = b_max; }
if (c_max > maximo) { maximo = c_max; }
console.log(`5. El valor más alto entre ${a_max}, ${b_max}, y ${c_max} es: ${maximo}`);

// 6. Verificar si la contraseña tiene al menos 8 caracteres.
let contrasena = "MiPass123";
if (contrasena.length >= 8) {
    console.log(`6. La contraseña tiene ${contrasena.length} caracteres y es válida.`);
} else {
    console.log(`6. La contraseña tiene ${contrasena.length} caracteres y es demasiado corta.`);
}

// 7. Determinar la calificación (A, B, C, D, F).
let nota = 87;
let calificacion;
if (nota >= 90) { calificacion = 'A'; } 
else if (nota >= 80) { calificacion = 'B'; } 
else if (nota >= 70) { calificacion = 'C'; } 
else if (nota >= 60) { calificacion = 'D'; } 
else { calificacion = 'F'; }
console.log(`7. La nota ${nota} corresponde a la calificación: ${calificacion}`);

// 8. Verificar la edad para ingresar a una página (>= 18).
let edad_ingreso = 19;
if (edad_ingreso >= 18) {
    console.log(`8. Con ${edad_ingreso} años, la persona PUEDE ingresar.`);
} else {
    console.log(`8. Con ${edad_ingreso} años, la persona NO puede ingresar.`);
}

// 9. Verificar si la persona puede conducir (edad >= 18 y tiene licencia).
let tieneLicencia = true;
let edad_conducir = 25; 
if (edad_conducir >= 18 && tieneLicencia) {
    console.log("9. La persona PUEDE conducir.");
} else {
    console.log("9. La persona NO puede conducir.");
}

// 10. Comparar igualdad estricta (===) y de valor (==).
let x_comp = 10;
let y_comp = "10";
if (x_comp === y_comp) {
    console.log(`10. x y y son estrictamente iguales (===).`);
} else if (x_comp == y_comp) {
    console.log(`10. x y y son iguales en valor (==), pero NO estrictamente iguales (===).`);
} else {
    console.log("10. x y y no son iguales ni en valor ni en tipo.");
}


/**
 
 * SECCIÓN 4: CONTROL SWITCH
 
 */



// 1. Mostrar el nombre del mes.
let numeroMes = 6;
let nombreMes;
switch (numeroMes) {
    case 1: nombreMes = "Enero"; break;
    case 2: nombreMes = "Febrero"; break;
    case 6: nombreMes = "Junio"; break;
    case 12: nombreMes = "Diciembre"; break;
    default: nombreMes = "Número de mes inválido";
}
console.log(`1. El mes correspondiente a ${numeroMes} es: ${nombreMes}`);

// 2. Menú de restaurante.
let opcionMenu = 2;
let plato;
switch (opcionMenu) {
    case 1: plato = "Pizza 🍕"; break;
    case 2: plato = "Hamburguesa 🍔"; break;
    case 3: plato = "Ensalada 🥗"; break;
    default: plato = "Opción no disponible.";
}
console.log(`2. Usted ha elegido: ${plato}`);

// 3. Día laboral o fin de semana (1-5 laboral, 6-7 fin de semana).
let diaSemana = 6; 
let tipoDia;
switch (diaSemana) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        tipoDia = "Día laboral 💼";
        break;
    case 6:
    case 7:
        tipoDia = "Fin de semana 🎉";
        break;
    default:
        tipoDia = "Día inválido";
}
console.log(`3. El día ${diaSemana} es: ${tipoDia}`);

// 4. Mostrar un mensaje personalizado según el tipo de usuario.
let tipoUsuario = "editor";
let mensajeUsuario;
switch (tipoUsuario) {
    case "admin":
        mensajeUsuario = "Bienvenido, Administrador. Acceso total concedido.";
        break;
    case "editor":
        mensajeUsuario = "Hola, Editor. Puedes modificar contenido.";
        break;
    case "invitado":
        mensajeUsuario = "Saludos, Invitado. Solo tienes acceso de lectura.";
        break;
    default:
        mensajeUsuario = "Tipo de usuario no reconocido.";
}
console.log(`4. ${mensajeUsuario}`);

// 5. Verificar si el número es 10, 20, 30 o diferente.
let numero_verificar = 20;
switch (numero_verificar) {
    case 10:
    case 20:
    case 30:
        console.log(`5. El número es ${numero_verificar}.`);
        break;
    default:
        console.log(`5. El número ${numero_verificar} es diferente de 10, 20 o 30.`);
}

// 6. Sistema de categorías.
let categoria = "calzado";
let mensajeCategoria;
switch (categoria) {
    case "ropa":
        mensajeCategoria = "Explora las últimas tendencias en vestimenta.";
        break;
    case "calzado":
        mensajeCategoria = "Encuentra el par de zapatos perfecto para ti.";
        break;
    case "electrónica":
        mensajeCategoria = "Descubre la tecnología más innovadora.";
        break;
    default:
        mensajeCategoria = "Categoría no encontrada.";
}
console.log(`6. ${mensajeCategoria}`);

// 7. Verificar si es vocal o consonante.
let letra = "E";
let tipoLetra;
switch (letra.toLowerCase()) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        tipoLetra = "Vocal";
        break;
    default:
        tipoLetra = "Consonante"; 
}
console.log(`7. La letra ${letra} es una: ${tipoLetra}`);

// 8. Mostrar el nombre de un continente.
let numeroContinente = 3;
let continente;
switch (numeroContinente) {
    case 1: continente = "América"; break;
    case 2: continente = "Europa"; break;
    case 3: continente = "Asia"; break;
    case 4: continente = "África"; break;
    case 5: continente = "Oceanía"; break;
    default: continente = "Número de continente inválido";
}
console.log(`8. El número ${numeroContinente} corresponde a: ${continente}`);

// 9. Simular un semáforo.
let colorSemaforo = "verde";
let instruccion;
switch (colorSemaforo) {
    case "rojo":
        instruccion = "🔴 ¡Alto! El tráfico debe detenerse.";
        break;
    case "amarillo":
        instruccion = "🟡 Precaución.";
        break;
    case "verde":
        instruccion = "🟢 ¡Siga! El tráfico puede avanzar.";
        break;
    default:
        instruccion = "Color de semáforo no reconocido.";
}
console.log(`9. Estado del semáforo: ${instruccion}`);

// 10. Simular una app de clima y recomendación.
let tipoClima = "lluvioso";
let recomendacion;
switch (tipoClima) {
    case "soleado":
        recomendacion = "☀️ ¡Usa protector solar y disfruta del día!";
        break;
    case "lluvioso":
        recomendacion = "🌧️ Lleva un paraguas y un impermeable.";
        break;
    case "nublado":
        recomendacion = "☁️ Un día fresco, ideal para un café caliente.";
        break;
    default:
        recomendacion = "No tenemos recomendaciones específicas para este clima.";
}
console.log(`10. Recomendación de clima: ${recomendacion}`);