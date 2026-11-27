import json
L=json.load(open('library.json'))
d=json.dumps([{k:o[k] for k in ('id','title','channel','sections','speaker')} for o in L],ensure_ascii=False).replace('</','<\\/')
open('index.html','w').write(open('src/template.html').read().replace('__DATA__',d))
print(len(L))
