// Converte um texto de preço (ex.: "$1,299.00") em número (1299)
export const parsePrice = (text) =>
  Number.parseFloat(text.replace(/[^0-9.]/g, ""));
