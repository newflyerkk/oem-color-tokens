(()=>{
const {variables,styles}=window.OPPO_SPEC
const byName=new Map(variables.map(v=>[v.name,v]))
const hex=c=>'#'+[c.r,c.g,c.b].map(n=>Math.round(n*255).toString(16).padStart(2,'0')).join('').toUpperCase()
const pct=n=>Math.round(n*10000)/100+'%'
const rgba=c=>hex(c)+Math.round(c.a*255).toString(16).padStart(2,'0')
const css=c=>'rgb('+[c.r,c.g,c.b].map(n=>Math.round(n*255)).join(' ')+' / '+pct(c.a)+')'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let root,timer
const at=s=>root.querySelector(s)
const action=(label,id)=>'<button type="button" class="os-action" id="'+id+'">'+label+'</button>'
const head=(title,right='')=>'<div class="os-row os-head"><h2>'+title+'</h2>'+right+'</div>'
const desc=['列表标题、主图标','描述、赋值','禁用、弱化图标','实色按钮文字、滑块','设置页底色','叠加在页面底色上','弹窗、面板遮罩','开关、复选框','滑杆进度、选中态','关闭态开关底色','分割线、滑杆底轨','删除、警示文字','底部手势条']
function copyBtn(v,mode){
 const x=v[mode],color=typeof x==='object',bg=mode==='dark'?'#151515':'#f0f1f2'
 const value=color?css(x):String(x)
 return '<button data-copy="'+esc(value)+'" title="点击复制 '+esc(value)+'">'+(color?'<i class="os-swatch" style="background:linear-gradient('+value+','+value+'),'+bg+'"></i><span>'+hex(x)+'　'+pct(x.a)+'</span>':value)+'</button>'
}
function table(list,isColor=false){return '<div class="os-table"><div class="os-tr"><span>名称</span><span>浅色 Light</span><span>深色 Dark</span></div>'+list.map((v,i)=>'<div class="os-tr"><div>'+esc(v.name.split('/').slice(1).join(' / '))+(isColor?'<small>'+desc[i]+'</small>':'')+'</div>'+copyBtn(v,'light')+copyBtn(v,'dark')+'</div>').join('')+'</div>'}
function resolve(layer,mode){let x={...layer};for(let [key,ref] of Object.entries(x.boundVariables||{})){
 let v=byName.get(ref.token)?.[mode];if(v==null)continue
 if(key==='offsetY'||key==='offsetX')x.offset={...x.offset,[key.slice(-1).toLowerCase()]:v}
 else{x[key]=v;if(key==='color'&&x.type==='SOLID')x.opacity=v.a}
}return x}
function surface(paint,effect,mode){
 const fills=(paint?.layers||[]).filter(x=>x.visible).map(x=>resolve(x,mode)).reverse()
 const fx=(effect?.layers||[]).filter(x=>x.visible).map(x=>resolve(x,mode))
 const bg=fills.map(f=>{
 if(f.type==='SOLID'){const x=css({...f.color,a:f.opacity});return 'linear-gradient('+x+','+x+')'}
 const m=f.gradientTransform,deg=90+Math.atan2(m[0][1],m[0][0])*180/Math.PI
 const fn=f.type==='GRADIENT_LINEAR'?'linear-gradient('+deg+'deg,':f.type==='GRADIENT_RADIAL'?'radial-gradient(':'conic-gradient('
 return fn+f.gradientStops.map(s=>css({...s.color,a:s.color.a*f.opacity})+' '+pct(s.position)).join(',')+')'
 })
 let shadows=fx.filter(e=>e.offset&&e.color).reverse().map(e=>(e.type==='INNER_SHADOW'?'inset ':'')+[e.offset.x,e.offset.y,e.radius,e.spread||0].map(n=>n+'px').join(' ')+' '+css(e.color))
 let blur=fx.find(e=>e.type==='BACKGROUND_BLUR')
 return 'background:'+(bg.join(',')||(mode==='dark'?'#ffffff28':'#ffffff99'))+';background-blend-mode:'+(fills.map(x=>(x.blendMode||'NORMAL').toLowerCase().replaceAll('_','-')).join(',')||'normal')+';box-shadow:'+(shadows.join(',')||'none')+';backdrop-filter:blur('+(blur?.radius||0)+'px)'
}
const find=(name,t)=>styles.find(s=>s.name===name&&s.type===t)
function scene(mode){
 const dark=mode==='dark',color=k=>css(byName.get('颜色/'+k)[mode]),q=dark?'暗':'亮'
 const style=(a,b=a)=>surface(find(a,'PAINT'),find(b,'EFFECT'),mode)
 return '<div class="os-scene" style="background:'+color('背景/页面')+';color:'+color('文字与图标/主要')+'"><strong>'+(dark?'深色 DARK':'浅色 LIGHT')+'</strong><div class="os-demo" style="'+style('弹窗/标准 · '+q,'自动亮暗/弹窗/标准')+'"><div style="font-weight:500;font-size:18px">开启纯净模式？</div><p style="margin:6px 0 18px;color:'+color('文字与图标/次要')+'">关闭智慧推荐和 AI 帮写</p><div class="os-btn" style="color:white;'+style('按钮/主题色')+'">开启纯净模式</div><div class="os-btn" style="'+style('自动亮暗/按钮/中性灰')+'">取消</div></div></div>'
}
function typePage(){
 let txt=variables.filter(v=>v.name.startsWith('文字/'))
 return head('文字预览','<small>亮暗同值 · 文字颜色由语义色控制</small>')+'<div class="os-type">'+txt.slice(0,5).map((x,i)=>'<article><small>'+x.name.split('/').pop()+'　'+x.light+' / '+['170%',26,22,20,16][i]+'</small><div style="padding:18px 0;font-size:'+x.light+'px;font-weight:'+[600,500,500,400,500][i]+';line-height:'+['170%','26px','22px','20px','16px'][i]+'">'+['输入法设置','开启纯净模式','智慧推荐','根据输入内容提供建议','语言与输入方式'][i]+'</div><small>OPPO Sans 4.0 · '+[600,500,500,400,500][i]+'</small></article>').join('')+'</div>'+head('文字变量','<small>点击复制数值 · 字号与行高单位为 px</small>')+table(txt)
}
const types={SOLID:'纯色',GRADIENT_LINEAR:'线性渐变',GRADIENT_RADIAL:'径向渐变',GRADIENT_ANGULAR:'角度渐变',BACKGROUND_BLUR:'背景模糊',LAYER_BLUR:'图层模糊',INNER_SHADOW:'内阴影',DROP_SHADOW:'投影',NOISE:'噪点',GLASS:'玻璃'}
function layerLabel(x){return [types[x.type],x.color?hex(x.color):'',x.color?.a!=null?pct(x.color.a):x.opacity!=null?pct(x.opacity):'',x.radius!=null?x.radius+'px':'',x.visible?'':'隐藏'].filter(Boolean).join(' ')}
function library(){
 const categories=[...new Set(styles.map(x=>x.name.split('/')[0]))]
 at('#os-lib').innerHTML=head('质感样式库',action('浅色','os-l')+action('深色','os-d'))+'<div class="os-row"><input type="search" placeholder="搜索名称、色值、内阴影、背景模糊…" aria-label="搜索质感"><select aria-label="分类" id="os-cat"><option value="">全部分类</option>'+categories.map(n=>'<option>'+esc(n)+'</option>').join('')+'</select><select id="os-kind" aria-label="样式类型"><option value="">全部类型</option><option value="PAINT">填充与描边</option><option value="EFFECT">效果</option></select></div><div id="os-count" style="margin:14px 0"></div><div class="os-grid" id="os-results"></div><div style="text-align:center;margin:18px">'+action('加载更多','os-more')+'</div>'
 let mode='light',limit=18
 const search=at('input'),cat=at('#os-cat'),kind=at('#os-kind')
 const render=()=>{
 at('#os-l').setAttribute('aria-pressed',mode==='light');at('#os-d').setAttribute('aria-pressed',mode==='dark')
 const list=styles.filter(x=>(!cat.value||x.name.startsWith(cat.value+'/'))&&(!kind.value||x.type===kind.value)&&[x.name,...x.layers.map(l=>layerLabel(resolve(l,mode)))].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))
 at('#os-count').innerHTML='<small>'+list.length+' 项 · 亮暗开关切换预览底色与已绑定变量，独立样式使用原值。渐变、玻璃和混合效果为网页近似预览。</small>'
 at('#os-results').innerHTML=list.slice(0,limit).map(x=>{
 const fill=x.type==='PAINT',layers=x.layers.map(l=>resolve(l,mode)),name='COUI/质感/'+x.name
 return '<article><small>'+(fill?'填充 / 描边':'效果')+' · '+layers.length+' 层</small><strong>'+esc(name.replaceAll("NOISENaN","噪点"))+'</strong><div class="os-preview '+mode+'"><div class="os-pill" style="'+surface(fill?x:null,fill?null:x,mode)+'"></div></div><small>'+layers.map(layerLabel).join('　/　')+'</small><details style="margin:12px 0"><summary>逐层参数</summary><pre>'+esc(JSON.stringify(layers,null,2))+'</pre></details><div class="os-row"><button class="os-action" data-copy="'+esc(name.replaceAll("NOISENaN","噪点"))+'">复制名称</button><button class="os-action" data-json="'+styles.indexOf(x)+'">复制参数</button></div></article>'
 }).join('')||'没有匹配的样式'
 at('#os-more').hidden=list.length<=limit
 }
 for(let el of [search,cat,kind])el.oninput=()=>{limit=18;render()}
 at('#os-l').onclick=()=>{mode='light';render()};at('#os-d').onclick=()=>{mode='dark';render()}
 at('#os-more').onclick=()=>{limit+=24;render()};render()
}
window.renderOppoSpec=page=>{
 root=document.getElementById('oppoSpec')
 root.innerHTML=head(page==='tokens'?'公共控件 · 亮暗预览':page==='type'?'文字规范':'质感变量',(page==='material'?action('跳到样式库 ↓','os-jump'):'')+action('下载全部 Token 与样式 ↓','os-download'))+(page==='tokens'?'<div class="os-pair">'+scene('light')+scene('dark')+'</div>'+head('语义色','<small>点击复制 CSS 色值 · 色块按对应模式叠底显示</small>')+table(variables.filter(x=>x.name.startsWith('颜色/')),true):page==='type'?typePage():'<small>背景模糊、偏移、扩散和尺寸单位为 px。颜色使用独立的不透明度。</small><div style="margin:16px 0">'+table(variables.filter(x=>x.name.startsWith('质感/')))+'</div><div id="os-lib"></div>')+'<span class="os-tip" role="status"></span>'
 if(page==='material'){library();at('#os-jump').onclick=()=>at('#os-lib').scrollIntoView()}
 at('#os-download').onclick=()=>{let a=document.createElement('a');a.download='OPPO-OS17-tokens.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(window.OPPO_SPEC,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
 root.onclick=async e=>{let b=e.target.closest('[data-copy],[data-json]');if(!b)return;let value=b.dataset.copy||JSON.stringify(styles[b.dataset.json],null,2);try{await navigator.clipboard.writeText(value);let note=at('.os-tip');note.textContent='已复制';clearTimeout(timer);timer=setTimeout(()=>note.textContent='',1600)}catch{prompt('复制',value)}}
}
})()
