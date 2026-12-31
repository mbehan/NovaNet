// Development-only consistency check. The deployed website has no Node dependency.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const reference = JSON.parse(read('docs/configuration-reference.json'));
const starter = JSON.parse(read('site/config.json'));
const script = read('site/script.js');
const css = read('site/style.css');
// Evaluate only the trusted source's literal default object, never a downloaded file.
const match = script.match(/const defaultConfig = (\{[\s\S]*?\n\});/);
assert(match, 'Cannot locate renderer defaults');
const defaults = JSON.parse(JSON.stringify(vm.runInNewContext(`(${match[1]})`)));
const get = (object, dotted) => dotted.split('.').reduce((value, key) => value?.[key], object);
const flatten = (object, prefix = '') => Object.entries(object).flatMap(([key, value]) => {
  const dotted = prefix ? `${prefix}.${key}` : key;
  return value && typeof value === 'object' && !Array.isArray(value)
    ? flatten(value, dotted) : [dotted];
});
assert.equal(reference.formatVersion, 2);
assert.equal(reference.novaNetVersion, read('site/VERSION').trim());
assert(read('CLIENT_APPLICATION_SPEC.md').startsWith(`# NovaNet ${reference.novaNetVersion} Client Application Specification`));
const groups = new Set(reference.groups.map(group => group.id));
assert.equal(groups.size, reference.groups.length, 'Duplicate groups');
const entries = new Map(reference.settings.map(setting => [setting.path, setting]));
assert.equal(entries.size, reference.settings.length, 'Duplicate setting paths');
const formats = new Set(['text', 'nonempty-text', 'inline-markdown', 'public-url', 'link-url', 'asset-url', 'stylesheet-url', 'language-tag', 'unicode-emoji', 'boolean', 'color-scheme', 'css-font-family', 'css-color', 'css-box-shadow', 'css-font-size', 'text-scale', 'scale', 'degrees', 'css-border-radius', 'css-color-list', 'profile-links', 'label-template']);
for (const entry of reference.settings) {
  const message = entry.path;
  assert.match(entry.path, /^(site|profile|assets|features|theme|labels)(\.[A-Za-z][A-Za-z0-9]*)+$/);
  assert(groups.has(entry.group), message + ': missing group');
  assert(entry.label?.trim() && entry.description?.trim(), message + ': missing editor wording');
  assert(['string', 'boolean', 'array', 'number'].includes(entry.type), message + ': type');
  assert(formats.has(entry.format), message + ': format');
  assert(['primary', 'advanced'].includes(entry.level), message + ': level');
  assert.equal(entry.reset, 'remove', message);
  const rule = entry.default;
  assert(['literal', 'scale', 'scaled', 'shadow', 'plural', 'unset'].includes(rule?.kind), message + ': default kind');
  if (['literal', 'scaled'].includes(rule.kind)) {
    assert(Object.hasOwn(rule, 'value'), message + ': missing literal');
    assert.equal(Array.isArray(rule.value) ? 'array' : typeof rule.value, entry.type, message);
  } else assert(!Object.hasOwn(rule, 'value'), message + ': unexpected literal value');
  if (rule.source) {
    assert(entries.has(rule.source), message + ': missing default source');
    assert.equal(entries.get(rule.source).format, entry.format, message + ': incompatible source');
  }
  if (rule.kind === 'scaled') assert.equal(entries.get(rule.by)?.type, 'number', message + ': scale setting');
  if (rule.kind === 'shadow') {
    assert(rule.layers?.length, message + ': shadow layers');
    for (const layer of rule.layers) assert(layer.distance >= 0 && layer.blur >= 0 && layer.strength > 0 && layer.strength <= 1, message + ': shadow layer');
  }
  if (rule.kind === 'scale') assert(Number.isFinite(rule.multiplier) && rule.multiplier > 0, message);
  if (entry.help) assert(fs.existsSync(path.resolve(root, 'docs', entry.help)), message + ': help link');
  const initial = get(starter, entry.path);
  assert.equal(Object.hasOwn(entry, 'starterValue'), initial !== undefined, message + ': starter presence');
  if (initial !== undefined) assert.deepEqual(entry.starterValue, initial, message + ': starter value');
  if (entry.format === 'label-template') {
    assert(Array.isArray(entry.placeholders), message + ': placeholders');
    const template = get(defaults, entry.path);
    if (template !== undefined) {
      const placeholders = [...new Set([...template.matchAll(/\{(\w+)\}/g)].map(m => m[1]))];
      assert.deepEqual(entry.placeholders, placeholders, message + ': placeholder mismatch');
    }
  }
  if (entry.type === 'array') assert(entry.items?.type, message + ': array items');
  if (entry.items?.fields) for (const field of entry.items.fields) {
    assert(field.key && field.label && field.description && formats.has(field.format), message + ': item field');
    assert.equal(typeof field.required, 'boolean', message + ': required item field');
  }
  // Catch cycles, even when a branch currently has an explicit starter value.
  const seen = new Set([entry.path]);
  let dependency = rule.source;
  while (dependency) {
    assert(!seen.has(dependency), message + ': cyclic defaults');
    seen.add(dependency);
    dependency = entries.get(dependency)?.default.source;
  }
}
for (const dotted of flatten(defaults)) {
  const entry = entries.get(dotted);
  assert(entry, dotted + ': missing renderer setting');
  assert.deepEqual(entry.default, {kind: 'literal', value: get(defaults, dotted)}, dotted + ': renderer default mismatch');
}
for (const dotted of flatten(starter)) assert(entries.has(dotted), dotted + ': missing starter setting');
const extraPaths = ['site.url', 'assets.favicon32', 'assets.favicon16', 'assets.appleTouchIcon', 'assets.shortcutIcon', 'theme.fontStylesheet'];
for (const dotted of flatten(starter)) {
  assert.deepEqual(get(defaults, dotted), get(starter, dotted), dotted + ': fixed fallback must match starter');
}
const helper = JSON.parse(execFileSync('python3', ['-c', `
import importlib.util, json, sys
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('updater', sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
print(json.dumps({'defaults': module.OUTPUT_DEFAULTS, 'labels': module.DEFAULT_LABELS}))
`, path.join(root, 'scripts/update-site.py')], {encoding: 'utf8'}));
for (const dotted of flatten(helper.defaults)) {
  assert.deepEqual(get(helper.defaults, dotted), get(starter, dotted), dotted + ': output fallback must match starter');
}
for (const [key, value] of Object.entries(helper.labels)) assert.equal(value, starter.labels[key], key + ': output label fallback');

const variableMap = new Map([...script.matchAll(/"(--font-size-[^"]+)": (fontSizes|overrides)\.([A-Za-z]+)/g)]
  .map(([, variable, section, key]) => [`theme.fontSizes.${section === 'overrides' ? 'overrides.' : ''}${key}`, variable]));
assert.equal(variableMap.size, 32, 'Expected eleven main and twenty-one detail text sizes');
const shapeMap = new Map([...script.matchAll(/"(--[^"\s]+)": (radii|shadows)\.([A-Za-z]+)/g)]
  .map(([, variable, section, key]) => [`theme.${section}.${key}`, variable]));
assert.equal(shapeMap.size, 11, 'Expected seven corners and four shadows');
const cssDefaults = new Map([...css.slice(0, css.indexOf('\n}\n')).matchAll(/(--[\w-]+): (.+);/g)].map(([, key, value]) => [key, value]));
for (const [, variable, section, key] of script.matchAll(/"(--[^"\s]+)": (colors|theme)\.([A-Za-z]+)/g)) {
  const dotted = section === 'theme' ? `theme.${key}` : `theme.${section}.${key}`;
  assert.equal(cssDefaults.get(variable), entries.get(dotted)?.default.value, dotted + ': CSS fixed fallback mismatch');
}
assert.equal(cssDefaults.get('--post-default-background'), starter.theme.postBackgrounds[0]);
const scaleVariable = rule => `var(${entries.get(rule.by).cssVariable})`;
for (const [dotted, variable] of [...variableMap, ...shapeMap]) {
  const entry = entries.get(dotted);
  assert(entry, dotted + ': missing individual setting');
  assert.equal(entry.cssVariable, variable, dotted);
  const rule = entry.default;
  let expected = rule.value;
  if (rule.kind === 'scaled') expected = rule.pillFrom === 1
    ? `max(${rule.value} * ${scaleVariable(rule)}, (${scaleVariable(rule)} - 0.95) * 99999px)`
    : `calc(${rule.value} * ${scaleVariable(rule)})`;
  if (rule.kind === 'shadow') expected = rule.layers.map(({distance, blur, strength}) =>
    `calc(var(--shadow-x) * ${distance}) calc(var(--shadow-y) * ${distance}) calc(var(--shadow-blur) * ${blur}) color-mix(in srgb, var(--shadow-color) ${+(strength * 100).toFixed(2)}%, transparent)`).join(', ');
  if (rule.kind === 'scale') {
    const sourceVariable = entries.get(rule.source).cssVariable;
    expected = rule.multiplier === 1 ? `var(${sourceVariable})` : `calc(var(${sourceVariable}) * ${rule.multiplier})`;
  }
  assert.equal(cssDefaults.get(variable), expected, dotted + ': automatic CSS mismatch');
  assert.equal(entry.level, 'advanced', dotted);
  assert.equal(entry.automatic, true, dotted);
}
for (const key of ['textScale', 'radiusScale', 'shadowScale', 'shadowColor', 'shadowDirection']) {
  const entry = entries.get(`theme.${key}`);
  const {level, type, default: rule, cssVariable, suggestedRange: range} = entry;
  assert.equal(level, 'primary', key);
  assert.equal(cssDefaults.get(cssVariable), String(rule.value), key + ': CSS fallback');
  if (type === 'number') assert(range.step > 0 && range.minimum < rule.value && range.maximum > rule.value, key + ': range');
}
assert(entries.get('theme.textScale').suggestedRange.minimum > 0);
for (const family of ['postCount', 'daysAgo', 'moreImages']) for (const category of ['zero', 'one', 'two', 'few', 'many', 'other']) {
  const dotted = `labels.${family}${category[0].toUpperCase()}${category.slice(1)}`;
  const entry = entries.get(dotted);
  assert.deepEqual(entry?.plural, {family, category}, dotted);
  assert.deepEqual(entry.placeholders, ['count'], dotted);
  if (!['one', 'other'].includes(category)) {
    assert.deepEqual(entry.default, {kind: 'plural', source: `labels.${family}Other`}, dotted);
    assert.equal(entry.level, 'advanced', dotted);
    assert.equal(get(starter, dotted), undefined, dotted + ': do not materialise extra categories');
  }
}
assert.deepEqual(starter.labels, defaults.labels, 'Starter must expose all fixed base labels');
const supported = new Set([...flatten(defaults), ...extraPaths, ...variableMap.keys(), ...shapeMap.keys(),
  ...['postCount', 'daysAgo', 'moreImages'].flatMap(family => ['Zero', 'Two', 'Few', 'Many'].map(category => `labels.${family}${category}`))]);
assert.deepEqual([...entries.keys()].sort(), [...supported].sort(), 'Reference contains unsupported settings');
for (const key of ['fontSizes', 'radii', 'shadows']) {
  assert.equal(get(starter, `theme.${key}`), undefined, `Starter must leave theme.${key} automatic`);
}
console.log(`Configuration reference ${reference.novaNetVersion}: ${entries.size} settings, ${variableMap.size} text sizes, ${shapeMap.size} corners and shadows, and 48 base labels agree with the renderer, CSS, starter and output helper.`);
