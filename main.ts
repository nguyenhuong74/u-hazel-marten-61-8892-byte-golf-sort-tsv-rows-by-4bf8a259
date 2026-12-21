import s from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,[f]=s.readdirSync(i),a=(''+s.readFileSync(i+'/'+f)).split('\n'),k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
a.pop(),a.sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y)),s.writeFileSync(o+'/'+f.slice(0,-2)+'out',a.join('\n')+'\n')
