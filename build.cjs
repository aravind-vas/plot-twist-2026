const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
const code='const deck='+read('deck.json')+';\n'+read('engine.js')
let seed=72
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const scores=[]
const {hit,fresh,gate}=Function(code+';return {hit,fresh,gate}')()
for(const [name,m,n] of [['Random',.5,.5],['Casual',.68,.62],['Optimizer',.97,.62],['Insider',.87,.92]]){
 const set=[]
 for(let j=0;j<10000;j++){
 const s=fresh()
 while(s.i<16){const g=gate(s.i,s.v);hit(s,rand()<(s.i%2?n:m)?g.correct:1-g.correct);if(!(s.v>=1))throw Error()}
 set.push(s.v);scores.push(s.v)
 }
 set.sort((a,b)=>a-b);console.log(name,set[1000],set[5000],set[9000])
}
scores.sort((a,b)=>a-b)
const cut=Array.from({length:99},(_,i)=>scores[400*(i+1)])
fs.writeFileSync('index.html',read('shell.html').replace('/*GAME*/',()=>code+';const cut='+JSON.stringify(cut)+';\n'+read('game.js')))
