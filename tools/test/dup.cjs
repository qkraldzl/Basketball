// 함수 하나 안에 이어 붙은 파일들 사이에서 이름이 겹치는지
const fs=require('fs'),D=require('path').join(__dirname,'../../src');let seen={},bad=0;
for(const f of fs.readdirSync(D).filter(f=>/^\d\d.*\.js$/.test(f)).sort()){
 const s=fs.readFileSync(D+'/'+f,'utf8'); let m; const add=(n,k)=>{if(seen[n]&&!(seen[n][1]==='01-three.js'&&f==='01-three.js')){console.log('DUP',n,seen[n].join(' '),'/',k,f);bad++}seen[n]=[k,f]};
 const re=/^  (function\*?|async function|class|var|let|const)\s+([\w$]+)/gm; while(m=re.exec(s)){add(m[2],m[1]); if(/var|let|const/.test(m[1])){let i=m.index+m[0].length,d=0,q=null; for(;i<s.length;i++){const c=s[i]; if(q){if(c==='\\')i++;else if(c===q)q=null;continue} if(c==='"'||c==="'"||c==='`'){q=c;continue} if(c==='/'&&s[i+1]==='/'){i=s.indexOf('\n',i);continue} if('([{'.includes(c))d++;else if(')]}'.includes(c))d--;else if(c===';'&&d===0)break;else if(c===','&&d===0){const r=/^\s*([\w$]+)/.exec(s.slice(i+1,i+60)); if(r)add(r[1],'var')}}}}
} console.log('names',Object.keys(seen).length,'dups',bad)
