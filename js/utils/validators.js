const EpiValidators = (() => {
  // Devuelve { value, status } con status: "ok" | "blank" | "invalid".
  // Solo se aceptan enteros >= 0; nada se convierte en silencio a 0.
  function readCell(id) {
    const raw = document.getElementById(id).value.trim();
    if (raw === "") return { value: NaN, status: "blank" };
    const value = Number(raw);
    if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
      return { value: NaN, status: "invalid" };
    }
    return { value, status: "ok" };
  }

  function hasZeroCell(table) {
    return [table.a, table.b, table.c, table.d].some((v) => v === 0);
  }

  function hasNegativeCell(table) {
    return [table.a, table.b, table.c, table.d].some((v) => v < 0);
  }

  function hasEmptyRows(table) {
    return (table.a + table.b === 0) || (table.c + table.d === 0);
  }

  return { readCell, hasZeroCell, hasNegativeCell, hasEmptyRows };
})();
