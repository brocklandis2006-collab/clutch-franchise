const fs=require("fs"),vm=require("vm"),path=require("path");
module.exports=(names,files)=>{const d=__dirname+"/../src/";const fl=files||fs.readdirSync(d).filter(f=>/^[1-4]\d_.*\.js$/.test(f)).sort();const src=fl.map(f=>fs.readFileSync(d+f,"utf8")).join("\n");return vm.runInThisContext("(()=>{"+src+"\n;return{"+names+"}})()",{filename:"bundle.js"})};
