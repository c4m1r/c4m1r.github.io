// Public reference media, pinned to immutable revisions and Git object hashes.
// Original Microsoft assets retain their original rights; this is not a license grant.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
const manifest = JSON.parse(await readFile(new URL('./windows-session-assets.json', import.meta.url), 'utf8'));
const dir = new URL('../public/session-assets/', import.meta.url);
await mkdir(dir, { recursive:true });
const root = new URL(dir).pathname;
const valid = (bytes, item) => bytes.length === item.bytes && createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex') === item.gitSha;
await Promise.all(manifest.map(async item => {
  const file = join(root,item.file);
  try { if (valid(await readFile(file),item)) { console.log('Verified cached',item.file); return; } } catch { /* missing */ }
  try {
    const url = 'https://raw.githubusercontent.com/'+item.repository+'/'+item.commit+'/'+item.path.split('/').map(encodeURIComponent).join('/');
    const response = await fetch(url,{signal:AbortSignal.timeout(20000)});
    if(!response.ok)throw Error('HTTP '+response.status);
    const bytes=Buffer.from(await response.arrayBuffer());
    if(!valid(bytes,item))throw Error('size or Git object hash mismatch');
    await writeFile(file+'.tmp',bytes);
    await rename(file+'.tmp',file);
    console.log('Verified',item.file,item.gitSha);
  } catch(error) {
    await rm(file,{force:true});
    await rm(file+'.tmp',{force:true});
    console.warn('Optional Windows reference asset unavailable:',item.file,error.message);
  }
}));
