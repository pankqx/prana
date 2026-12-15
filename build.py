import json,sys,pathlib
R=pathlib.Path(__file__).parent
core_css=(R/'src/core.css').read_text();core_js=(R/'src/core.js').read_text()
stack="new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})"
for t in sys.argv[1:]:
  d=R/'themes'/t;m=json.loads((d/'meta.json').read_text())
  html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{m["title"]}</title>
<meta name="claude:search" content="{m["search"]}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{m["fonts"]}" rel="stylesheet">
<style>
{core_css}
{(d/'theme.css').read_text()}
</style><script>{stack}</script></head>
<body class="t-{t}"><noscript>This demo needs JavaScript turned on.</noscript>
<script>
{(d/'theme.js').read_text()}
</script>
<script>
{core_js}
</script>
</body></html>
'''
  o=R/'dist'/t;o.mkdir(parents=True,exist_ok=True);(o/'index.html').write_text(html);print(o/'index.html',len(html))
