#!/usr/bin/env node

/**
 * Generate an 11-stop Tailwind-style OKLCH palette from a seed color.
 *
 * No dependencies are required.
 *
 * Usage:
 *   node generate-oklch-scale.js --name brand --color '#6d28d9'
 *   node generate-oklch-scale.js --name brand --color '#6d28d9' --anchor 600
 *   node generate-oklch-scale.js --name brand --color 'oklch(57.23% 0.2153 295.29)'
 *   node generate-oklch-scale.js --name brand --color '#6d28d9' --format json
 */

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const TARGET_LIGHTNESS = {
  50: 0.985,
  100: 0.965,
  200: 0.925,
  300: 0.865,
  400: 0.78,
  500: 0.68,
  600: 0.585,
  700: 0.495,
  800: 0.41,
  900: 0.335,
  950: 0.235,
};

const CHROMA_PROFILE = {
  50: 0.1,
  100: 0.2,
  200: 0.38,
  300: 0.62,
  400: 0.84,
  500: 1,
  600: 1,
  700: 0.9,
  800: 0.76,
  900: 0.62,
  950: 0.42,
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function parseArgs(argv) {
  const args = {};

  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === "--help" || arg === "-h") {
      args.help = true;
      continue;
    }

    if (!arg.startsWith("--")) {
      throw new Error(`Unexpected argument: ${arg}`);
    }

    const key = arg.slice(2);
    const value = argv[i + 1];

    if (!value || value.startsWith("--")) {
      throw new Error(`Missing value for --${key}`);
    }

    args[key] = value;
    i += 1;
  }

  return args;
}

function printHelp() {
  console.log(`
Generate a Tailwind-style OKLCH color scale.

Usage:
  node generate-oklch-scale.js --name <token-name> --color <hex|oklch> [options]

Required:
  --name <name>       Token name, e.g. asoebi-purple
  --color <color>     Seed color, e.g. '#6d28d9' or 'oklch(57% 0.21 295)'

Options:
  --anchor <shade>    Force the seed onto 50|100|200|300|400|500|600|700|800|900|950
  --format <format>   css (default), json, or table
  --prefix <prefix>   CSS variable prefix (default: --color)
  --help              Show this help
`);
}

function parseHex(hex) {
  const normalized = hex.trim().replace(/^#/, "");

  if (
    ![3, 6].includes(normalized.length) ||
    !/^[0-9a-f]+$/i.test(normalized)
  ) {
    throw new Error(`Invalid HEX color: ${hex}`);
  }

  const expanded =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  return {
    r: parseInt(expanded.slice(0, 2), 16) / 255,
    g: parseInt(expanded.slice(2, 4), 16) / 255,
    b: parseInt(expanded.slice(4, 6), 16) / 255,
  };
}

function parseOklch(input) {
  const match = input
    .trim()
    .match(
      /^oklch\(\s*([+-]?(?:\d+\.?\d*|\.\d+))(%?)\s+([+-]?(?:\d+\.?\d*|\.\d+))\s+([+-]?(?:\d+\.?\d*|\.\d+))(?:deg)?(?:\s*\/\s*[\d.]+%?)?\s*\)$/i,
    );

  if (!match) {
    throw new Error(`Invalid OKLCH color: ${input}`);
  }

  const lightness = Number(match[1]) / (match[2] === "%" ? 100 : 1);
  const chroma = Number(match[3]);
  const hue = ((Number(match[4]) % 360) + 360) % 360;

  if (lightness < 0 || lightness > 1 || chroma < 0) {
    throw new Error(`OKLCH values out of range: ${input}`);
  }

  return { l: lightness, c: chroma, h: hue };
}

function srgbToLinear(value) {
  return value <= 0.04045
    ? value / 12.92
    : ((value + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(value) {
  return value <= 0.0031308
    ? 12.92 * value
    : 1.055 * value ** (1 / 2.4) - 0.055;
}

function srgbToOklab({ r, g, b }) {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

  const lRoot = Math.cbrt(l);
  const mRoot = Math.cbrt(m);
  const sRoot = Math.cbrt(s);

  return {
    l:
      0.2104542553 * lRoot +
      0.793617785 * mRoot -
      0.0040720468 * sRoot,
    a:
      1.9779984951 * lRoot -
      2.428592205 * mRoot +
      0.4505937099 * sRoot,
    b:
      0.0259040371 * lRoot +
      0.7827717662 * mRoot -
      0.808675766 * sRoot,
  };
}

function oklabToOklch({ l, a, b }) {
  const c = Math.sqrt(a * a + b * b);
  const h =
    c < 1e-8
      ? 0
      : ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;

  return { l, c, h };
}

function oklchToOklab({ l, c, h }) {
  const radians = (h * Math.PI) / 180;

  return {
    l,
    a: c * Math.cos(radians),
    b: c * Math.sin(radians),
  };
}

function oklabToLinearSrgb({ l, a, b }) {
  const lRoot = l + 0.3963377774 * a + 0.2158037573 * b;
  const mRoot = l - 0.1055613458 * a - 0.0638541728 * b;
  const sRoot = l - 0.0894841775 * a - 1.291485548 * b;

  const ll = lRoot ** 3;
  const mm = mRoot ** 3;
  const ss = sRoot ** 3;

  return {
    r:
      4.0767416621 * ll -
      3.3077115913 * mm +
      0.2309699292 * ss,
    g:
      -1.2684380046 * ll +
      2.6097574011 * mm -
      0.3413193965 * ss,
    b:
      -0.0041960863 * ll -
      0.7034186147 * mm +
      1.707614701 * ss,
  };
}

function oklchToSrgb(oklch) {
  const linear = oklabToLinearSrgb(oklchToOklab(oklch));

  return {
    r: linearToSrgb(linear.r),
    g: linearToSrgb(linear.g),
    b: linearToSrgb(linear.b),
  };
}

function isInSrgbGamut(oklch) {
  const linear = oklabToLinearSrgb(oklchToOklab(oklch));
  const epsilon = 1e-7;

  return [linear.r, linear.g, linear.b].every(
    (channel) => channel >= -epsilon && channel <= 1 + epsilon,
  );
}

function gamutMapChroma(oklch) {
  if (isInSrgbGamut(oklch)) {
    return oklch;
  }

  let low = 0;
  let high = oklch.c;

  for (let i = 0; i < 30; i += 1) {
    const mid = (low + high) / 2;
    const candidate = { ...oklch, c: mid };

    if (isInSrgbGamut(candidate)) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return { ...oklch, c: low };
}

function parseColor(input) {
  if (input.trim().startsWith("#")) {
    return oklabToOklch(srgbToOklab(parseHex(input)));
  }

  if (/^oklch\(/i.test(input.trim())) {
    return parseOklch(input);
  }

  throw new Error("Supported seed formats are HEX and OKLCH.");
}

function chooseAnchor(lightness) {
  return SHADES.reduce((best, shade) => {
    const distance = Math.abs(
      TARGET_LIGHTNESS[shade] - lightness,
    );
    const bestDistance = Math.abs(
      TARGET_LIGHTNESS[best] - lightness,
    );

    if (distance < bestDistance) return shade;

    if (distance === bestDistance) {
      return Math.abs(shade - 550) < Math.abs(best - 550)
        ? shade
        : best;
    }

    return best;
  }, 500);
}

function warpLightness(
  target,
  anchorTarget,
  sourceLightness,
) {
  if (Math.abs(target - anchorTarget) < 1e-9) {
    return sourceLightness;
  }

  if (target > anchorTarget) {
    const denominator = 1 - anchorTarget;
    const progress =
      denominator <= 0
        ? 0
        : (target - anchorTarget) / denominator;

    return (
      sourceLightness +
      progress * (1 - sourceLightness)
    );
  }

  const denominator = anchorTarget;
  const progress =
    denominator <= 0 ? 0 : target / denominator;

  return sourceLightness * progress;
}

function generateScale(seed, anchor) {
  const anchorTarget = TARGET_LIGHTNESS[anchor];
  const anchorProfile = CHROMA_PROFILE[anchor];

  return SHADES.map((shade) => {
    if (shade === anchor) {
      return {
        shade,
        color: seed,
        isAnchor: true,
      };
    }

    const l = clamp(
      warpLightness(
        TARGET_LIGHTNESS[shade],
        anchorTarget,
        seed.l,
      ),
      0,
      1,
    );

    const relativeChroma =
      CHROMA_PROFILE[shade] / anchorProfile;

    const desired = {
      l,
      c: Math.max(0, seed.c * relativeChroma),
      h: seed.h,
    };

    return {
      shade,
      color: gamutMapChroma(desired),
      isAnchor: false,
    };
  });
}

function cleanNumber(value, digits) {
  return Number(value.toFixed(digits));
}

function formatOklch(color) {
  const lightness = cleanNumber(color.l * 100, 2);
  const chroma = cleanNumber(color.c, 4);
  const hue = cleanNumber(color.h, 2);

  return `oklch(${lightness}% ${chroma} ${hue})`;
}

function toHex(oklch) {
  const rgb = oklchToSrgb(oklch);

  const channels = [rgb.r, rgb.g, rgb.b].map(
    (channel) =>
      Math.round(clamp(channel, 0, 1) * 255)
        .toString(16)
        .padStart(2, "0"),
  );

  return `#${channels.join("")}`;
}

function formatCss(name, prefix, scale, anchor) {
  const lines = scale.map(({ shade, color }) => {
    return `${prefix}-${name}-${shade}: ${formatOklch(color)};`;
  });

  return `/* ${name} — source anchored at ${anchor} */
${lines.join("\n")}`;
}

function formatJson(name, scale, anchor) {
  const values = Object.fromEntries(
    scale.map(({ shade, color, isAnchor }) => [
      shade,
      {
        oklch: formatOklch(color),
        hex: toHex(color),
        anchor: isAnchor,
      },
    ]),
  );

  return JSON.stringify(
    { name, anchor, colors: values },
    null,
    2,
  );
}

function formatTable(scale, anchor) {
  const rows = scale.map(
    ({ shade, color, isAnchor }) => {
      const marker = isAnchor ? " *" : "";

      return `${String(shade).padStart(3)}${marker.padEnd(3)} ${formatOklch(color).padEnd(30)} ${toHex(color)}`;
    },
  );

  return `Anchor: ${anchor}

Shade  OKLCH                          HEX
${rows.join("\n")}`;
}

function main() {
  const args = parseArgs(process.argv);

  if (args.help) {
    printHelp();
    return;
  }

  if (!args.name || !args.color) {
    printHelp();
    throw new Error("--name and --color are required.");
  }

  const name = args.name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-");

  const seed = parseColor(args.color);

  const anchor = args.anchor
    ? Number(args.anchor)
    : chooseAnchor(seed.l);

  if (!SHADES.includes(anchor)) {
    throw new Error(
      `Invalid anchor: ${args.anchor}. Expected one of ${SHADES.join(", ")}.`,
    );
  }

  if (!isInSrgbGamut(seed)) {
    throw new Error(
      "The supplied OKLCH seed is outside sRGB. Provide an sRGB-safe seed if exact anchor preservation is required.",
    );
  }

  const scale = generateScale(seed, anchor);
  const format = (args.format || "css").toLowerCase();
  const prefix = args.prefix || "--color";

  if (format === "css") {
    console.log(
      formatCss(name, prefix, scale, anchor),
    );
  } else if (format === "json") {
    console.log(formatJson(name, scale, anchor));
  } else if (format === "table") {
    console.log(formatTable(scale, anchor));
  } else {
    throw new Error(
      `Unknown format: ${format}. Use css, json, or table.`,
    );
  }
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
