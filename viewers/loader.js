(function(){
 const en=/^#en($|-)/.test(location.hash)
 const state=document.getElementById('bootText')
 const boot=document.getElementById('boot')
 const home=document.getElementById('returnHome')
 const app=document.querySelector('main'),nav=document.querySelector('header')
 app.inert=nav.inert=true
 document.documentElement.lang=en?'en':'zh-HK'
 home.href=en?'./#en':'./'
 home.textContent=en?'Return to home':'返回首頁'
 const title=en?'Loading model':'正在載入模型'
 state.textContent=title+'…'
 let bytes=0,total=Number(boot.dataset.total)
 const line=boot.querySelector('progress')
 function counted(n){bytes+=n;line.value=Math.min(.99,bytes/total)}
 async function get(file){
   const r=await fetch(file)
   if(!r.ok)throw Error('Model file '+r.status)
   if(!r.body || !r.body.getReader){const b=new Uint8Array(await r.arrayBuffer()); counted(b.length);return b}
   const reader=r.body.getReader(),xs=[]
   let len=0
   while(true){const {done,value}=await reader.read();if(done)break;xs.push(value);len+=value.length;counted(value.length)}
   let u=new Uint8Array(len),i=0
   for(const x of xs){u.set(x,i);i+=x.length}
   return u
 }
 function stop(){
   app.inert=nav.inert=false
   boot.hidden=true
 }
 function error(){
   boot.hidden=false
   state.textContent=en?'The model could not load. Try again or return to the film.':'未能載入模型，請重試或返回首頁觀看短片。'
   line.hidden=true
   const b=boot.querySelector('button')
   b.hidden=false;b.textContent=en?'Retry':'重試';b.onclick=()=>location.reload()
 }
 window.sceneReady=stop
 window.sceneError=error
 function js(file){
   const script=document.createElement('script')
   script.src=file;script.onerror=error;document.body.append(script)
 }
 if(boot.dataset.page==='cell'){
   Promise.all([get('viewers/onion.bin'),get('viewers/red.bin')]).then(([onion,red])=>{
     window.cellAssets={onion,red}
     js('viewers/cell.js')
   }).catch(error)
 }else{
   window.layerFile=get
   js('viewers/layers.js')
 }
})()
