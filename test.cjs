const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const el=()=>({innerHTML:'',textContent:'',value:'',hidden:true,style:{},dataset:{},firstElementChild:{},className:'',classList:{add(){},remove(){},contains(){return false},toggle(){}},addEventListener(){},focus(){},setAttribute(){},removeAttribute(){},append(){},showModal(){this.open=true},close(){this.open=false},insertAdjacentHTML(where,data){this.innerHTML+=data},querySelector(){return el()}})
const elements={},document={getElementById:id=>elements[id]??=el(),querySelectorAll:()=>[],querySelector:k=>elements[k]??=el(),addEventListener(){},createElement:()=>el()}
const stored={},location={hash:'#dashboard'}
const context={document,location,navigator:{},localStorage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},console,window:{addEventListener(){},scrollTo(){}},setTimeout:()=>1,clearTimeout(){},Date,confirm:()=>true,Blob,URL,assert}
vm.createContext(context)
for(const file of ['content.js','courses.js','icons.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context)
const js=fs.readFileSync('app.js','utf8')
const test=`
assert.equal(labs.length,52)
assert.equal(paths.length,10)
assert.equal(new Set(labs.map(l=>l.id)).size,52)
assert.equal(paths.flatMap(p=>p.labs).sort().join(),labs.map(l=>l.id).sort().join())
assert.equal(labs.filter(l=>l.ctf).length,5)
for(const l of labs){
 assert(l.notes.length===2)
 if(l.ctf)assert(Object.values(l.files).some(f=>f.includes(l.answer)))
 else assert(l.options[l.answer])
}
function checkRoutes(){
 for(const id of Object.keys(pageTitles)){
 location.hash='#'+id;render();assert($('main').innerHTML.length>60,id)
 assert(!$('main').innerHTML.includes('[object Object]'))
 }
}
checkRoutes()
assert.equal(totalXP(),0)
location.hash='#lab/linux';render()
execute(labBy('linux'),'ls');assert($('terminalOutput').innerHTML.includes('note.txt'))
$('flagInput').value='incorrect';handleAnswer(labBy('linux'));assert.equal(totalXP(),0);assert.equal(due().length,1)
for(const l of labs){
 location.hash='#lab/'+l.id;render()
 selected=l.answer;$('flagInput').value=String(l.answer)
 let before=totalXP()
 handleAnswer(l);handleAnswer(l);assert.equal(totalXP(),before+l.xp)
 assert.equal(completed(l),true)
}
assert.equal(stage(),10);assert.equal(flagCount(),5);assert.equal(totalDone(),52)
assert.equal(due().length,0)
checkRoutes()
for(const mode of ['weekly','interview','flags','duel']){
 location.hash='#arena'
 startRound(mode)
 let steps=0
 while(!round.done){
 if(round.passed)round.passed=false
 score(round.set[round.index].answer)
 advance()
 assert(++steps<=10)
 }
 assert.equal(round.scores[0],5)
 if(mode==='duel')assert.equal(round.scores[1],5)
}
assert.equal(weeklyHigh(),5)
startRound('link',null,{n:'Learner 2',s:60050,v:4})
assert.equal(round.set.map(l=>l.id).join(),seedList(60050).map(l=>l.id).join())
for(let i=0;i<5;i++){score(round.set[i].answer);advance()}
assert(arena().includes('You win'))
assert(arena().includes('Share result'))
const restored=cleanBackup({app:'HackVerse-2',data:state})
assert.equal(Object.keys(restored.completed).length,52)
assert(validProfile(unpack(hashPayload(summary()))))
assert(!validProfile({n:'bad'}))
const check=JSON.parse(localStorage.getItem('hackverse-academy-v1'))
assert.equal(check.duels.length,5)
console.log('PASS — 52 labs, all routes, 10 paths, 5 flags, story, duplicate XP, reviews, quizzes, 1v1, backups and profile snapshots.')
`
vm.runInContext(js.slice(0,js.lastIndexOf('})();'))+test+'\n})();',context)

