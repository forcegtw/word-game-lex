// LEXICO CHAIN — logic tests (node test.js)
const assert = require('assert');
const L = require('./game.js');
const fs = require('fs');
const src = fs.readFileSync('./words.js', 'utf8');
const WORDS = JSON.parse(src.slice(src.indexOf('=') + 1).replace(/;\s*$/, ''));
const DICT = new Set(WORDS);

// canForm
assert.strictEqual(L.canForm('cat', ['c','a','t']), true);
assert.strictEqual(L.canForm('cat', ['c','a']), false);
assert.strictEqual(L.canForm('aa', ['a','a']), true);
assert.strictEqual(L.canForm('aa', ['a','b']), false);

// chainOk
assert.strictEqual(L.chainOk('', 'anything'), true);
assert.strictEqual(L.chainOk('snakes', 'safe'), true);
assert.strictEqual(L.chainOk('snakes', 'ember'), false);

// validate
assert.deepStrictEqual(L.validate('cat', ['c','a','t'], '', DICT), {ok:true});
assert.strictEqual(L.validate('at', ['a','t'], '', DICT).ok, false);
assert.strictEqual(L.validate('zzqq', ['z','z','q','q'], '', DICT).ok, false);
assert.strictEqual(L.validate('cat', ['c','a','t'], 'die', DICT).ok, false); // die -> E
assert.strictEqual(L.validate('ice', ['i','c','e'], 'die', DICT).ok, false); // ice starts with I
assert.strictEqual(L.validate('empire', ['e','m','p','i','r','e'], 'die', DICT).ok, true); // die -> E

// score / chainMult
assert.strictEqual(L.chainMult(1), 1);
assert.strictEqual(L.chainMult(2), 1.5);
assert.strictEqual(L.chainMult(7), 4);
assert.strictEqual(L.score('ice', 0, 0), 15);        // first word, ×1.0
assert.strictEqual(L.score('ice', 2, 1), 45 + 25);   // third word: ×2.0
assert.strictEqual(L.score('letter', 7, 0), 6*10*4); // chain cap ×4

// consume / pickIndices
const tray = [{ch:'g',gold:false},{ch:'o',gold:true},{ch:'o',gold:false},{ch:'l',gold:false},{ch:'d',gold:false}];
assert.deepStrictEqual(L.pickIndices(tray, 'gold'), [0,1,3,4]);
assert.strictEqual(L.pickIndices(tray, 'goat'), null);
const after = L.consume(tray, 'gold');
assert.strictEqual(after.length, 1);
assert.strictEqual(after[0].gold, false); // plain 'o' consumed, golden kept

// dictionary sanity
assert.ok(WORDS.length > 5000 && WORDS.length < 15000, 'size ' + WORDS.length);
assert.ok(DICT.has('chain') && DICT.has('letter') && DICT.has('empire'));
for (const c of 'abcdefghijklmnopqrstuvwxyz') {
  assert.ok(WORDS.some(w => w[0] === c), 'every letter has a word: ' + c);
}
for (const w of WORDS) assert.ok(/^[a-z]{3,8}$/.test(w), 'bad word ' + w);
// no duplicate words (chain repeat guard relies on the player, but dict should be clean)
assert.strictEqual(new Set(WORDS).size, WORDS.length);

console.log('all logic tests pass —', WORDS.length, 'words');
