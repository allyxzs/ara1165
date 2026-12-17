
export function graficoSVG(): string {
  const barras: Array<[string, number]> = [["Care", 50], ["Breaks", 33], ["Sleep", 69], ["Balance", 80]];
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 420">\n<rect width="720" height="420" fill="#06170f"/>\n<text x="36" y="52" fill="#2ee6a8" font-family="sans-serif" font-size="27" font-weight="700">ARA 1165 - Caregiver Companion (demo)</text>\n`;
  barras.forEach(([rotulo, valor], i) => {
    const y = 96 + i * 76; const w = valor * 5;
    out += `<text x="36" y="${y + 24}" fill="#f4f6fb" font-family="sans-serif" font-size="19">${rotulo}</text>\n<rect x="190" y="${y}" width="${w}" height="34" rx="10" fill="#2ee6a8"/>\n<text x="${202 + w}" y="${y + 24}" fill="#8be04e" font-family="sans-serif" font-size="19">${valor}%</text>\n`;
  });
  return out + "</svg>\n";
}
