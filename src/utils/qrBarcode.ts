/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Generates a clean, vector SVG Barcode (Code 39 or Code 128 style) for a given text.
 */
export function generateBarcodeSVG(text: string, color: string = '#1E293B'): string {
  const code = text.toUpperCase().replace(/[^A-Z0-9]/g, '-');
  // Simple deterministic pseudo-bar representation for Code 39
  // We map each character to a unique pattern of 9 bars (narrow/wide)
  const charPatterns: { [key: string]: string } = {
    'A': '110101001011', 'B': '101101001011', 'C': '110110100101', 'D': '101011001011',
    'E': '110101100101', 'F': '101101100101', 'G': '101010011011', 'H': '110101001101',
    'I': '101101001101', 'J': '101011001101', 'K': '110101010011', 'L': '101101010011',
    'M': '110110101001', 'N': '101011010011', 'O': '110101101001', 'P': '101101101001',
    'Q': '101010110011', 'R': '110101011001', 'S': '101101011001', 'T': '101011011001',
    'U': '110010101011', 'V': '100110101011', 'W': '110011010101', 'X': '100101101011',
    'Y': '110010110101', 'Z': '100110110101', '0': '101001101101', '1': '110100101011',
    '2': '101100101011', '3': '110110010101', '4': '101001101011', '5': '110100110101',
    '6': '101100110101', '7': '101001011011', '8': '110100101101', '9': '101100101101',
    '-': '100101011011', '*': '100101101101', ' ': '100110101101'
  };

  const startStop = charPatterns['*'];
  let barData = startStop;

  for (let i = 0; i < code.length; i++) {
    const char = charPatterns[code[i]] ? code[i] : '-';
    barData += '0' + charPatterns[char]; // separate with narrow space
  }
  barData += '0' + startStop;

  const width = barData.length * 2.5;
  const height = 60;
  let svgContent = '';

  for (let x = 0; x < barData.length; x++) {
    if (barData[x] === '1') {
      svgContent += `<rect x="${x * 2.5}" y="0" width="2.5" height="45" fill="${color}" />`;
    }
  }

  // Add the human-readable text centered at the bottom
  svgContent += `<text x="${width / 2}" y="56" font-family="monospace" font-size="10" text-anchor="middle" fill="${color}">${code}</text>`;

  return `<svg width="100%" height="100%" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${svgContent}</svg>`;
}

/**
 * Generates a beautiful vector SVG QR Code with corner detection patterns.
 * Generates deterministic modules based on seed text.
 */
export function generateQRCodeSVG(text: string, color: string = '#1E293B'): string {
  // A standard QR code is a matrix (e.g. 25x25)
  const size = 25;
  const modules: boolean[][] = Array(size).fill(null).map(() => Array(size).fill(false));

  // Define position detection patterns (7x7 squares at three corners)
  const drawFinderPattern = (row: number, col: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        if (row + r < size && col + c < size) {
          modules[row + r][col + c] = isBorder || isCenter;
        }
      }
    }
  };

  // Top-left, Top-right, Bottom-left
  drawFinderPattern(0, 0);
  drawFinderPattern(0, size - 7);
  drawFinderPattern(size - 7, 0);

  // Simple alignment pattern at bottom-right (5x5, center at size-7, size-7)
  const ar = size - 7;
  const ac = size - 7;
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      const isBorder = Math.abs(r) === 2 || Math.abs(c) === 2;
      const isCenter = r === 0 && c === 0;
      modules[ar + r][ac + c] = isBorder || isCenter;
    }
  }

  // Timing lines (dotted line between finders)
  for (let i = 7; i < size - 7; i++) {
    modules[6][i] = i % 2 === 0;
    modules[i][6] = i % 2 === 0;
  }

  // Seeded random number generator based on the text
  let seed = 0;
  for (let i = 0; i < text.length; i++) {
    seed += text.charCodeAt(i) * (i + 1);
  }
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x) > 0.5;
  };

  // Populate data regions deterministically
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      // Skip finder patterns, timing patterns, and alignment pattern
      const isFinder = (r < 9 && c < 9) || (r < 9 && c >= size - 9) || (r >= size - 9 && c < 9);
      const isTiming = r === 6 || c === 6;
      const isAlignment = r >= size - 9 && r < size - 4 && c >= size - 9 && c < size - 4;

      if (!isFinder && !isTiming && !isAlignment) {
        modules[r][c] = random();
      }
    }
  }

  // Draw SVG
  const pixelSize = 8;
  const padding = 16;
  const boxSize = size * pixelSize + padding * 2;
  let svgContent = '';

  // Background white quiet zone
  svgContent += `<rect width="${boxSize}" height="${boxSize}" fill="#FFFFFF" rx="8" />`;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (modules[r][c]) {
        svgContent += `<rect x="${padding + c * pixelSize}" y="${padding + r * pixelSize}" width="${pixelSize}" height="${pixelSize}" fill="${color}" rx="1" />`;
      }
    }
  }

  return `<svg width="100%" height="100%" viewBox="0 0 ${boxSize} ${boxSize}" xmlns="http://www.w3.org/2000/svg">${svgContent}</svg>`;
}
