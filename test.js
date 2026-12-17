const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/index.html','utf8').split('/*ENGINE*/')[1].split('/*END*/')[0];
const E=new Function(src+';return E')();
const R=Object.fromEntries(E.STARTER.map(r=>[r.id,r])),h=E.clone(E.HOME0);
// the brief's example week, Mon 21 Dec 2026
const p=E.fresh(h,'2026-12-21');p.end='2026-12-25';
const set=(d,a,b,c)=>p.eve['2026-12-'+d]={a:[a,b],care:c};
set(21,'home','home','auto');set(22,'home','away','auto');set(23,'out','home','auto');set(24,'out','home','auto');set(25,'home','home','sitter');
let P=E.make(p,h,R,{seed:1});
for(const d in P.meals)console.log(E.fmt(d),E.title(P.meals[d],R),E.notes(P,h,R,d).join(' '),'|',P.chores.filter(c=>c.date===d).map(c=>c.name+'/'+c.slot+'/'+c.who).join(', '));
console.log(E.shop(P,h,R).map(i=>i.name+' '+i.q+' ['+i.cat+']').join('; '));
for(const[a,b]of[['400 g pasta',[400,'g','pasta']],['1 1/2 kg potatoes',[1500,'g','potatoes']],['½ onion, diced',[.5,'','onion']],['2 c. à soupe d’huile',[2,'tbsp','huile']],['2-3 carrots',[3,'','carrots']],['salt',[null,'','salt']],['200ml milk',[200,'ml','milk']],['1.5 l stock',[1500,'ml','stock']],['2 large eggs',[2,'','large eggs']],['1 lemon',[1,'','lemon']]]){const x=E.ing(a);assert.deepEqual([x.q,x.u,x.name],b,a)}
for(const[n,c]of[['eggs','Dairy and eggs'],['eggplant','Fruit and veg'],['red pepper','Fruit and veg'],['tomatoes','Fruit and veg'],['coconut milk','Cupboard'],['frozen peas','Frozen'],['chicken breast','Meat and fish'],['vegetable stock','Cupboard'],['strawberries','Other']])if(E.aisle(n,'')!==c)console.log('AISLE',n,E.aisle(n,''));
const im=E.imp('Soupe\nPour 4 personnes\nIngrédients\n- 2 carottes\nPréparation\nCuire.\n---\nMystery dish');assert.equal(im.length,2);assert.equal(im[0].servings,4);assert.equal(im[0].ings.length,1);assert(im[1].incomplete);
const rt=E.imp(E.exp(R['st-dal']))[0];assert.deepEqual([rt.name,rt.servings,rt.effort,rt.batch,rt.ings],['Red lentil dal',4,2,true,R['st-dal'].ings]);
// invariants, randomised
const pick=a=>a[Math.floor(Math.random()*a.length)];
function check(P,tag){const D=E.range(P.params.start,P.params.end);
 for(const d of D){const m=P.meals[d],c=E.ctx(P.params,h,d);assert(m,tag+' gap '+d);if(!c.home.length&&!m.pinned&&!m.chosen)assert(m.type==='none',tag+' meal with nobody home');if(c.home.length&&tag!=='edit')assert(!m.auto,tag+' missing dinner');
  if(m.type==='cook'){assert(E.getR(R,m.id));if(!m.pinned&&!m.chosen)assert(E.getR(R,m.id).effort<=c.cap,tag+' too heavy')}
  if(m.type==='left'){const s=P.meals[m.from];assert(s.type==='cook'&&s.id===m.id&&m.from<d,tag+' orphan leftovers')}}
 for(const x of P.chores){assert(D.includes(x.date),tag+' chore date');const c=E.ctx(P.params,h,x.date);if(!x.fixed&&D.some(d=>{const k=E.ctx(P.params,h,d);return k.home.length||k.off.length}))assert(c.home.length||c.off.length,tag+' chore nobody')}
 assert.equal(P.chores.filter(c=>c.kind==='laundry').length,P.params.loads)}
for(let n=0;n<4000;n++){const q=E.fresh(h,'2026-12-'+(10+n%15));q.end=E.add(q.start,Math.floor(Math.random()*14));E.fit(q,h);
 for(const d in q.eve){q.eve[d]={a:[pick(['home','home','out','away']),pick(['home','home','out','away'])],care:pick(['auto','auto','sitter','elsewhere'])};q.work[d]=[pick([true,false]),pick([true,false])]}
 q.loads=n%5;q.takeaways=n%4;q.tidy=n%2>0;q.pref=pick(['list','mix','simple']);q.priority=pick(['batch','useup','new']);q.useup='spinach';
 const RR=n%7?R:{};const pin=q.start;if(n%7)q.pins[pin]=pick(Object.keys(R));
 let X=E.make(q,h,RR,{seed:n});check(X,'make');if(q.pins[pin])assert.equal(X.meals[pin].id,q.pins[pin]);
 const D=E.range(q.start,q.end);for(let k=0;k<3;k++){const Y=E.clone(X);Y.keepTk=true;const d=pick(D);delete Y.params.pins[d];Y.meals[d]=pick([{type:'none'},{type:'takeaway',chosen:true},{type:'cook',id:'st-bol',chosen:true}]);E.build(Y,h,R);check(Y,'edit');E.diff(X,Y,h,R);assert(Y.meals[d]);X=Y}
 // update keeps ids
 check(E.make(X.params,h,R,{old:X,keep:true,id:X.id}),'update')}
// edit locality: repeated rebuild is stable
const a=E.clone(P);a.keepTk=true;E.build(a,h,R);console.log('stable rebuild diff:',E.diff(P,a,h,R));
const s=E.clone(P);s.keepTk=true;const ck=Object.keys(s.meals).find(d=>E.leftOf(s.meals,d));s.meals[ck]={type:'cook',id:'st-salmon',chosen:true};E.build(s,h,R);console.log('swap batch meal:',E.diff(P,s,h,R));
console.log('ok');
