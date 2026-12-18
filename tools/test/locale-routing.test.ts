import assert from "node:assert/strict";
import test from "node:test";
import { routing, withoutUnsupportedLocale } from "../../src/i18n/routing.ts";

test("only the native catalogs are routable; English is the default", () => {
  assert.deepEqual(routing.locales, ["zh", "en"]);
  assert.equal(routing.defaultLocale, "en");
});

test("locale prefixes leave the suffix intact without swallowing unprefixed pages", () => {
  for (const prefix of ["ja", "pt-br", "fil", "zz-ZZ"]) {
    assert.equal(withoutUnsupportedLocale(`/${prefix}`), "/");
    assert.equal(withoutUnsupportedLocale(`/${prefix}/actors/liu-dan`), "/actors/liu-dan");
  }
  for (const path of [
    "/",
    "/en/actors",
    "/zh",
    "/kit/download",
    "/actors",
    "/guide",
    "/robots.txt",
  ]) {
    assert.equal(withoutUnsupportedLocale(path), null, path);
  }
});
