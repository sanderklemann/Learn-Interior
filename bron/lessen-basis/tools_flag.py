import re,sys
for p in sys.argv[1:]:
    s=open(p).read()
    def fix(m):
        blk=m.group(0)
        f=re.search(r'\n<span class="flag">([^<]*)</span>',blk)
        if not f: return blk
        blk=blk.replace(f.group(0),'')
        return re.sub(r'(<h3>[^<]*)</h3>',lambda h:h.group(1)+f' <span class="flag">{f.group(1)}</span></h3>',blk,1)
    s=re.sub(r'<article class="blk">.*?</article>',fix,s,flags=re.S)
    open(p,'w').write(s)
