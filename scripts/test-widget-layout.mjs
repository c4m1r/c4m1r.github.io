import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';
async function load(path) {
 const src = await readFile(new URL(path, import.meta.url), 'utf8');
 const output = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
 return import('data:text/javascript;base64,' + Buffer.from(output).toString('base64'));
}
const { packEdgeWidgets } = await load('../src/system/widgets/edgeLayout.ts');
const { getWidgetAppearance, getSharedWidgetVisibility, getWidgetDesign, WIDGETS_STORAGE_KEY } = await load('../src/system/widgets/types.ts');
const items = [280,420,340,280,420,280,340,280].map((width,i)=>({id:String(i),width,height:140+(i%3)*60,preset:'p'+i}));
function verify(width, side) {
 const packed=packEdgeWidgets(items,width,2,side);
 assert.equal(Object.keys(packed).length,items.length);
 const rects=items.map(item=>({...packed[item.id],width:Math.min(item.width,Math.max(1,width-16)),height:item.height}));
 for(const r of rects){assert.ok(r.x>=0&&r.x+r.width<=width);assert.ok(r.y>=8);}
 for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
 const a=rects[i],b=rects[j];assert.ok(a.x+a.width+10<=b.x||b.x+b.width+10<=a.x||a.y+a.height+10<=b.y||b.y+b.height+10<=a.y);
 }
 if(side==='right')assert.equal(Math.max(...rects.map(r=>r.x+r.width)),width-8);else assert.equal(Math.min(...rects.map(r=>r.x)),8);
 return rects;
}
test('mixed sizes pack against either edge with no overlaps',()=>{for(const width of [1920,1280,900,700,580,360])for(const side of ['left','right'])verify(width,side);});
test('narrow screens use one column, retaining every widget and preset',()=>{for(const side of ['left','right']){const rows=verify(320,side);assert.equal(new Set(rows.map(r=>side==='right'?r.x+r.width:r.x)).size,1);assert.deepEqual(rows.map(r=>r.preset),items.map(i=>i.preset));}});
test('defaults are per OS and Vista alternative selections migrate without changing WebOS',()=>{
 const data=new Map();const oldStorage=globalThis.localStorage;const oldWindow=globalThis.window;
 globalThis.window={};globalThis.localStorage={getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
 try {assert.deepEqual(getWidgetAppearance('vista'),{design:'vista',side:'right',columns:1});assert.deepEqual(getWidgetAppearance('webos'),{design:'glass',side:'right',columns:2});assert.equal(getSharedWidgetVisibility('vista').news,true);assert.equal(getSharedWidgetVisibility('vista').weather,false);data.set('vista-sidebar-skin','alternative');data.set('desktop-apple-widget-visibility-v2',JSON.stringify({calendar:true,weather:true}));assert.equal(getWidgetAppearance('vista').design,'glass');assert.equal(getSharedWidgetVisibility('vista').clock,true);assert.equal(getSharedWidgetVisibility('vista').weather,true);assert.equal(getSharedWidgetVisibility('vista').news,false);assert.ok(data.has(WIDGETS_STORAGE_KEY+'_vista'));assert.equal(getSharedWidgetVisibility('webos').news,true);}
 finally{if(oldStorage===undefined)delete globalThis.localStorage;else globalThis.localStorage=oldStorage;if(oldWindow===undefined)delete globalThis.window;else globalThis.window=oldWindow;}
});

test('individual widget design can override the OS default',()=>{const appearance={design:'vista',side:'right',columns:1,overrides:{clock:'glass'}};assert.equal(getWidgetDesign(appearance,'clock'),'glass');assert.equal(getWidgetDesign(appearance,'news'),'vista');});
