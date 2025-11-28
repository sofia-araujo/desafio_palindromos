function palindromo(input) {
  // 1. Verificação de tipo
  if (typeof input !== "string" && typeof input !== "number") {
    return false;
  }

  // 2. Converter números para string
  let str = String(input);

  // 3. Remover acentos
  str = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // 4. Manter apenas caracteres alfanuméricos
  str = str.replace(/[^a-zA-Z0-9]/g, "");

  // 5. Case-insensitive
  str = str.toLowerCase();

  // 6. Casos extremos
  if (str.length === 0) return false;     // string vazia após normalização
  if (str.length === 1) return true;      // 1 caractere sempre é palíndromo

  // 7. Comparação final
  const invertido = str.split("").reverse().join("");
  return str === invertido;
}

// Testes
console.log(palindromo("ana"));                  // true
console.log(palindromo("Aba"));                  // true
console.log(palindromo("Roma"));                 // false
console.log(palindromo("A man a plan a canal Panama")); // true
console.log(palindromo("Árvore ó rávra"));       // true
console.log(palindromo("12321"));                // true
console.log(palindromo(12321));                  // true
console.log(palindromo(""));                     // false
console.log(palindromo("!@#$%"));                // false
