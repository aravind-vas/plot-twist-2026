const order=[0,2,4,5,8,11,12,13]
const math=[[40,1.5],[65,1.5],[110,1.4],[-70,1.4],[200,1.5],[290,1.4],[-140,1.5],[400,1.4]]
function gate(i,v){
 if(i%2)return deck[order[i>>1]]
 const [a,b]=math[i>>1], loss=a<0
 const options=[(loss?'−':'+')+Math.abs(a)+'M',(loss?'÷':'×')+b]
 const values=[Math.max(1,v+a),Math.max(1,Math.round(loss?v/b:v*b))]
 if([2,6,8,14].includes(i)){options.reverse();values.reverse()}
 return {headline:loss?'Keep the most cash':'Grow your valuation',options,values,loss,correct:+(values[1]>values[0])}
}
function fresh(){return {v:100,i:0,combo:0,history:[]}}
function hit(s,lane){
 const g=gate(s.i,s.v), gold=g.tier==='gold',ok=lane===g.correct||g.values?.[0]===g.values?.[1]&&!!g.values
 const before=s.v
 if(g.values)s.v=g.values[lane]
 else {
 if(ok)s.combo++
 else if(!gold)s.combo=0
 s.v=Math.max(1,Math.round(before*(ok?(gold?1.85:1.3)+.05*Math.min(4,s.combo-1):gold?1:.74)))
 }
 s.history.push({...g,ok,lane,delta:s.v-before,stake:before*(gold?.85:.56+.05*Math.min(4,s.combo))})
 s.i++
}
function money(v){return v>=1000?'$'+(v/1000).toFixed(2)+'B':'$'+v+'M'}
