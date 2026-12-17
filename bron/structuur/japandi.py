# Zet een pagina in Warm Architectural-stijl om naar Japandi (Cormorant Garamond + Outfit).
import re,sys
FONT="family=Cormorant+Garamond:wght@400;500;600&family=Outfit:wght@400;500;600;700"
for f in sys.argv[1:]:
    s=open(f).read()
    s=re.sub(r"family=Playfair\+Display:[^&]*&family=Inter:wght@[0-9;]*",FONT,s)
    def big(m):
        w,size,rest=m.group(1),m.group(2),m.group(3)
        def sc(x): return str(round(float(x)*1.15))
        size=re.sub(r"(\d+(?:\.\d+)?)px",lambda n:sc(n.group(1))+"px",size)
        size=re.sub(r"(\d+(?:\.\d+)?)vw",lambda n:str(round(float(n.group(1))*1.15,1))+"vw",size)
        return f"font:{'500' if w in ('600','700') else w} {size}{rest}'Cormorant Garamond',Georgia,serif"
    s=re.sub(r"font:(\d{3}) ((?:clamp\([^)]*\)|[\d.]+px))(/[\d.]+ )'Playfair Display',Georgia,serif",big,s)
    s=s.replace("'Playfair Display',Georgia,serif","'Cormorant Garamond',Georgia,serif")
    s=s.replace("Inter,system-ui,sans-serif","Outfit,system-ui,sans-serif")
    s=s.replace("--bg:light-dark(#F8F7F4,#1C1D1B)","--bg:light-dark(#EEEAE3,#1C1B19)")
    s=s.replace("--card:light-dark(#FFFFFF,#262725)","--card:light-dark(#FAF8F4,#262522)")
    s=s.replace("--line:light-dark(#E6E4DD,#383936)","--line:light-dark(#DDD7CC,#3A3834)")
    s=s.replace("--terra:light-dark(#C86D51,#E39A80)","--terra:light-dark(#C86D51,#E39A80);--onterra:light-dark(#FFFFFF,#1C1B19)")
    # primaire knop: terracotta pil, 19px vet voor contrast (groot-tekstnorm)
    s=s.replace("button.go{background:var(--acc);border-color:var(--acc);color:var(--on)}",
                "button.go{background:var(--terra);border-color:var(--terra);color:var(--onterra);border-radius:999px;font-size:19px;font-weight:700;padding:0 28px}")
    if "/*japandi*/.sum{background:color-mix(in srgb,var(--acc) 16%,var(--card));color:var(--ink)}" not in s:
        s=s.replace("</style>","/*japandi*/.sum{background:color-mix(in srgb,var(--acc) 16%,var(--card));color:var(--ink)}header .wrap>p.sub:first-child,.top p.sub{text-transform:uppercase;letter-spacing:.07em;font-size:13px;font-weight:500}h1{font-weight:400;letter-spacing:-.01em}h2,h3{font-weight:500}.eyebrow,.kicker{text-transform:uppercase;letter-spacing:.06em;font-size:13px}\n</style>",1)
    open(f,'w').write(s)
    print(f, s.count("Cormorant"), s.count("Playfair"))
