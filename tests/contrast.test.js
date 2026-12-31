import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(
  'assets/relax-tokens.css',
  'utf8'
);

function extractColors(block) {
  return Object.fromEntries(
    Array.from(
      block.matchAll(
        /(--color-[a-z-]+):\s*(#[0-9a-f]{6});/gi
      ),
      ([, name, value]) => [name, value]
    )
  );
}

function luminance(hex) {
  const rgb = hex
    .slice(1)
    .match(/../g)
    .map(value => parseInt(value, 16) / 255)
    .map(value =>
      value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4
    );

  return (
    0.2126 * rgb[0] +
    0.7152 * rgb[1] +
    0.0722 * rgb[2]
  );
}

function contrast(first, second) {
  const values = [
    luminance(first),
    luminance(second)
  ].sort((a, b) => b - a);

  return (values[0] + 0.05) / (values[1] + 0.05);
}

const coast = extractColors(
  source.match(/:root\s*\{([^}]+)\}/)[1]
);

const tide = extractColors(
  source.match(
    /:root\[data-appearance="tide"\]\s*\{([^}]+)\}/
  )[1]
);

for (const [name, colors] of [
  ['Coast', coast],
  ['Tide', tide]
]) {
  test(`${name} functional text contrast`, () => {
    const foregrounds = [
      '--color-text',
      '--color-text-muted',
      '--color-link',
      '--color-success',
      '--color-warning',
      '--color-error'
    ];

    const backgrounds = [
      '--color-background',
      '--color-surface',
      '--color-surface-secondary'
    ];

    for (const fg of foregrounds) {
      for (const bg of backgrounds) {
        const ratio = contrast(colors[fg], colors[bg]);

        assert.ok(
          ratio >= 4.5,
          `${name}: ${fg} on ${bg} = ${ratio.toFixed(2)}`
        );
      }
    }
  });

  test(`${name} button text contrast`, () => {
    for (const background of [
      '--color-accent',
      '--color-accent-hover'
    ]) {
      const ratio = contrast(
        colors['--color-accent-contrast'],
        colors[background]
      );

      assert.ok(
        ratio >= 4.5,
        `${name}: button contrast = ${ratio.toFixed(2)}`
      );
    }
  });
}
