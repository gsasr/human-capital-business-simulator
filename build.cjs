'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const out=read('template.html').replace('/* MODEL */',()=>read('model.cjs')).replace('/* APP */',()=>read('app.js'));
fs.writeFileSync(path.join(__dirname,'index.html'),out);
