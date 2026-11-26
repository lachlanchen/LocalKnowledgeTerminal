import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogs, chooseLocale, locales, matchLocale, schemaKey, translator } from '../src/i18n.mjs';
import { CATEGORIES } from '../src/catalog.mjs';

test('the eleven profile locales cover every interface message, layer and placeholder', () => {
  assert.deepEqual(Object.keys(locales).sort(), ['ar','de','en','es','fr','ja','ko','ru','vi','zh-Hans','zh-Hant']);
  const keys = Object.keys(catalogs.en).sort();
  const slots = text => (text.match(/\{\w+\}/g) || []).sort();
  for (const locale of Object.keys(locales)) {
    assert.deepEqual(Object.keys(catalogs[locale]).sort(), keys);
    for (const key of keys) {
      assert.ok(catalogs[locale][key].trim(), locale + ':' + key);
      assert.deepEqual(slots(catalogs[locale][key]), slots(catalogs.en[key]), locale + ':' + key);
    }
    for (const key of Object.keys(CATEGORIES)) assert.ok(translator(locale).text(key));
  }
});

test('link, saved preference, browser languages and English are tried in order', () => {
  assert.equal(chooseLocale('zh-TW','fr','ru'), 'zh-Hant');
  assert.equal(chooseLocale('xx','ar','ja'), 'ar');
  assert.equal(chooseLocale(null, null,'pt-BR','vi-VN'), 'vi');
  assert.equal(chooseLocale('not valid',null), 'en');
  for (const tag of ['zh-Hant','zh-HK','zh-MO','zh-Hant-CN']) assert.equal(matchLocale(tag),'zh-Hant');
  for (const tag of ['zh','zh-CN','zh-SG','zh-Hans-TW']) assert.equal(matchLocale(tag),'zh-Hans');
});

test('formats translated counts and language names; unknown record codes stay intact', () => {
  assert.equal(translator('zh-Hans').text('linkCount', { n: 1234 }), '关联：1,234');
  assert.equal(translator('zh-Hant').text('evidence'), '書籍依據');
  assert.equal(translator('zh-Hant').text(schemaKey('derived-from')), '源自');
  assert.equal(schemaKey('new-source-relation'), null);
  assert.equal(schemaKey('constructor'), null);
  assert.notEqual(translator('ar').text('links'), catalogs.en.links);
  assert.equal(translator('de').languageName('en'), 'Englisch');
  assert.equal(translator('zh-Hans').languageName('historical:unclear'), 'historical:unclear');
});
