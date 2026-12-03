import test from 'node:test';
import assert from 'node:assert/strict';
import {validDate,validateBackup} from '../src/validation.ts';
const row=()=>Object.fromEntries(['id','date','time','point','bird','plant','behavior','weather','environment','season','status','observation','guess','next','notes','coffee','duration','count'].map(k=>[k,'']));
const backup=()=>({schema:'kck-garden-v1',records:[{...row(),id:'one',date:'2026-12-01',point:'garden',observation:'seen',photos:[]}],tasks:[]});
test('calendar dates include leap-year rules',()=>{assert.ok(validDate('2028-02-29'));for(const d of ['2026-02-29','2026-04-31','2026-13-01','bad'])assert.equal(validDate(d),false)});
test('accepts existing backup records with unspecified time',()=>assert.doesNotThrow(()=>validateBackup(backup())));
test('rejects corrupt records before saving',()=>{for(const patch of [{date:'2026-02-30'},{count:'1.5'},{duration:'-1'},{time:'25:00'},{photos:['data:image/svg+xml;base64,AAAA']},{id:''}]){const b=backup();Object.assign(b.records[0],patch);assert.throws(()=>validateBackup(b));}});
test('rejects duplicate IDs and invalid tasks',()=>{const b=backup();b.records.push({...b.records[0]});assert.throws(()=>validateBackup(b));const c=backup();c.tasks.push({id:'t',date:'2026-04-31',title:'survey',point:'',status:'',notes:''});assert.throws(()=>validateBackup(c));});
