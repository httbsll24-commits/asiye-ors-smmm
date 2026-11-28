import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const design = readFileSync(new URL("../docs/DESIGN_SYSTEM.md", import.meta.url), "utf8");
const colors = new Map(
  [...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map((m) => [m[1], m[2].toUpperCase()]),
);

function color(token: string): string {
  const value = colors.get(token);
  assert.ok(value, `Tanımsız renk: ${token}`);
  return value;
}

function luminance(hex: string): number {
  const channels = hex.slice(1).match(/../g)!.map((channel) => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(foreground: string, background: string): number {
  const values = [luminance(foreground), luminance(background)];
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
}

test("Uygulama renkleri onaylanan tasarım belgesindeki tokenlarla eşleşir", () => {
  const rows = [...design.matchAll(/\| `([\w.]+)` \| `(#[0-9A-F]{6})` \|/g)];
  assert.equal(rows.length, 19);
  for (const [, token, hex] of rows) {
    const name = token.replaceAll(".", "-").replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    assert.equal(color(name), hex, token);
  }
});

test("Gerçek metin renkleri default, hover ve basılı durumlarda AA normal metin eşiğini aşar", () => {
  const pairs = [
    ["background-surface", "brand-primary"],
    ["background-surface", "brand-hover"],
    ["background-surface", "brand-active"],
    ["text-primary", "background-page"],
    ["text-secondary", "background-blue"],
    ["text-primary", "accent-primary"],
    ["text-primary", "accent-hover"],
    ["text-secondary", "background-disabled"],
    ["accent-text", "accent-surface"],
    ["status-error", "background-surface"],
    ["status-success", "background-blue"],
  ];
  for (const [fg, bg] of pairs) {
    assert.ok(contrast(color(fg), color(bg)) >= 4.5, `${fg}/${bg}`);
  }
});

test("Kontrol sınırları ve bağlama göre odak renkleri en az 3:1 kontrast sağlar", () => {
  for (const background of ["background-surface", "background-page", "background-blue"]) {
    assert.ok(contrast(color("focus-ring"), color(background)) >= 3);
    assert.ok(contrast(color("border-control"), color(background)) >= 3);
  }
  assert.ok(contrast(color("focus-on-dark"), color("brand-primary")) >= 3);
  assert.ok(contrast(color("accent-primary"), color("brand-primary")) >= 3);
});

test("Tasarım belgesindeki 21 oran, gerçek sRGB hesabıyla tutarlıdır", () => {
  const rows = [...design.matchAll(/\| `(#[0-9A-F]{6})` \/ `(#[0-9A-F]{6})` \| ([\d,]+):1/g)];
  assert.equal(rows.length, 21);
  for (const [, fg, bg, recorded] of rows) {
    assert.ok(Math.abs(contrast(fg, bg) - Number(recorded.replace(",", "."))) < 0.01);
  }
});
