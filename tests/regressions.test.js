const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const NU = require('../nav-utils.js');

function page(name, navigator = {}) {
  const html = fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
  const elements = new Map();
  for (const [, id] of html.matchAll(/id="([^"]+)"/g)) {
    const classes = new Set();
    elements.set(id, { style: {}, textContent: '', value: '', innerHTML: '',
      classList: { add: x => classes.add(x), remove: x => classes.delete(x), contains: x => classes.has(x),
        toggle(x, on = !classes.has(x)) { on ? classes.add(x) : classes.delete(x); } },
      addEventListener() {}, appendChild() {} });
  }
  elements.get('camBox') && (elements.get('camBox').style.display = 'none');
  const context = vm.createContext({ NavUtils: NU, navigator,
    document: { getElementById: id => elements.get(id), querySelectorAll: () => [],
      body: { classList: { toggle() {} } }, documentElement: {} },
    localStorage: { getItem: () => null, setItem() {} },
    fetch: async () => ({ json: async () => ({}) }),
    setInterval: () => 1, clearInterval() {}, setTimeout: () => 1, clearTimeout() {},
    addEventListener() {}, alert() {}, console });
  context.window = context;
  for (const [, attrs, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/src=|application\/ld\+json/.test(attrs)) vm.runInContext(code, context, { filename: name });
  }
  return { context, elements, eval: code => vm.runInContext(code, context) };
}

test('progress is finite for empty or invalid route totals', () => {
  for (const total of [0, -1, undefined, NaN, Infinity]) assert.equal(NU.routeProgressPct(0, total), 0);
  assert.equal(NU.routeProgressPct(Infinity, 100), 0);
});

test('demo loads without camera or speech; simulated controls and replay work', () => {
  const p = page('demo.html');
  const click = id => p.elements.get(id).onclick();
  click('btnStart');
  p.eval('tick()');
  assert.equal(p.context.state.traveled, 11);
  click('btnStart');
  assert.equal(p.elements.get('speedVal').textContent, 0);
  click('ctlVoice'); click('ctlTemple');
  assert.equal(p.context.state.voiceOn, false);
  assert.equal(p.context.state.nightOn, true);
  click('ctlCamera');
  assert.match(p.elements.get('camStatus').textContent, /unavailable/);
  click('ctlCamera');
  for (let i = 0; i < 5; i++) click('ctlGesture');
  assert.equal(p.context.state.traveled, p.context.TOTAL_DIST);
  assert.equal(p.elements.get('routeProgress').style.width, '100%');
  click('btnStart');
  assert.equal(p.context.state.traveled, 0);
  click('btnReset');
  assert.equal(p.context.state.running, false);
});

test('demo timed route finishes on final step with exact total distance', () => {
  const p = page('demo.html');
  p.elements.get('btnStart').onclick();
  for (let i = 0; i < 200; i++) p.eval('tick()');
  assert.equal(p.context.state.traveled, p.context.TOTAL_DIST);
  assert.equal(p.context.state.stepIndex, p.context.ROUTE.length - 1);
  assert.equal(p.context.state.running, false);
});

test('closing camera during permission prompt stops late camera stream', async () => {
  let resolve, stopped = false;
  const p = page('demo.html', { mediaDevices: { getUserMedia: () => new Promise(r => { resolve = r; }) } });
  p.elements.get('ctlCamera').onclick();
  p.elements.get('ctlCamera').onclick();
  resolve({ getTracks: () => [{ stop() { stopped = true; } }] });
  await Promise.resolve();
  assert.equal(stopped, true);
  assert.equal(p.context.camStream, null);
});

test('navigation advances HUD immediately and completes arrival', () => {
  const p = page('index.html');
  p.eval(`currentPos = {lat: 0, lng: 0}; totalRouteDist = 111; isNavigating = true;
    routeData = {legs: [{steps: [
      {maneuver: {type: 'depart', location: [0, 0]}, distance: 111, duration: 10},
      {maneuver: {type: 'arrive', location: [0.001, 0]}, distance: 0, duration: 0}
    ]}]}; updateNavigation();`);
  assert.equal(p.eval('currentStepIndex'), 1);
  assert.notEqual(p.elements.get('turnDist').textContent, '');
  assert.match(p.elements.get('distVal').textContent, /^111 /);
  assert.equal(p.elements.get('routeProgress').style.width, '0%');
  p.eval('currentPos.lng = 0.001; updateNavigation()');
  assert.equal(p.eval('isNavigating'), false);
  assert.equal(p.eval('routeData'), null);
});

test('development server rejects malformed URLs and sibling traversal', () => {
  const source = fs.readFileSync(path.join(__dirname, '../scripts/serve.mjs'), 'utf8');
  const code = source.slice(source.indexOf('function safeJoin'), source.indexOf('const server ='));
  const context = vm.createContext({ ...path });
  vm.runInContext(code, context);
  const root = path.resolve('dist');
  assert.equal(context.safeJoin(root, '/%zz'), null);
  assert.equal(context.safeJoin(root, '/%00'), null);
  assert.equal(context.safeJoin(root, '/../dist-private/example.txt'), null);
  assert.equal(context.safeJoin(root, '/demo.html?x=1'), path.join(root, 'demo.html'));
});

test('PWA installs relative assets and preserves other apps caches', async () => {
  const source = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8');
  const handlers = {}, deleted = [];
  let assets, pending;
  const context = vm.createContext({ URL,
    self: { registration: { scope: 'https://example.invalid/nested/nav/' },
      addEventListener: (name, fn) => { handlers[name] = fn; }, skipWaiting() {}, clients: { claim() {} } },
    caches: { open: async () => ({ addAll: async list => { assets = list; } }),
      keys: async () => ['other-app-v1', 'glass-nav-driver-v3', 'glass-nav-driver-v4'],
      delete: async key => { deleted.push(key); } }
  });
  vm.runInContext(source, context);
  handlers.install({ waitUntil(p) { pending = p; } }); await pending;
  assert.ok(assets.includes('nav-utils.js'));
  assert.ok(assets.includes('demo.html'));
  for (const asset of assets) {
    assert.ok(!asset.startsWith('/'));
    assert.ok(fs.existsSync(path.join(__dirname, '..', asset)));
    assert.ok(new URL(asset, context.self.registration.scope).pathname.startsWith('/nested/nav/'));
  }
  handlers.activate({ waitUntil(p) { pending = p; } }); await pending;
  assert.deepEqual(deleted, ['glass-nav-driver-v3']);
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '../manifest.json'), 'utf8'));
  assert.equal(manifest.start_url, './');
});
