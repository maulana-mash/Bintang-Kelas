// Check the same generated question functions used by the application.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const bundled = fs.readFileSync('www/bintang.js', 'utf8');
const section=(a,b)=>bundled.slice(bundled.indexOf(a),bundled.indexOf(b,bundled.indexOf(a)+1));
const env = {ico: () => '<svg></svg>'};
vm.runInNewContext(section('function shuffleCards(', 'function startCoach(') +
 section('function mastery(', 'function coachSummary('),env);
let checks=0;
for (let grade=0;grade<=9;grade++) {
  const ops=grade<3?['plus','minus']:['plus','minus','times','divide'];
  for(const op of ops)for(let level=0;level<3;level++)for(let j=0;j<100;j++){
    const q=env.mathTurn(op,grade,level,j%3);
    const [a,b]=q.tanya.match(/\d+/g).map(Number);
    const expected={plus:a+b,minus:a-b,times:a*b,divide:a/b}[op];
    assert.ok(Number.isInteger(expected)&&expected>=0);
    assert.equal(String(expected),q.kunci);
    assert.equal(new Set(q.opsi).size,3);
    assert.ok(q.opsi.includes(q.kunci));
    assert.ok(q.hint && q.langkah.length===3);
    checks++;
  }
}
assert.equal(env.mastery({recent:'0'}),0);
assert.equal(env.mastery({recent:'00111'}),2);
assert.ok(env.needPractice({recent:'1100',mistakes:2})>env.needPractice({recent:'111',mistakes:1}));
console.log(checks+' jawaban hitung, pilihan unik dan perubahan tingkat latihan OK');

