"""Structural checks for Inkdrop SVGs. This is not a sanitizer."""
import sys,re
from pathlib import Path
from xml.etree import ElementTree as ET
def check(path):
    root=ET.parse(path).getroot()
    if root.tag!='{http://www.w3.org/2000/svg}svg': raise ValueError('SVG namespace')
    import math
    v=list(map(float,root.get('viewBox','').replace(',',' ').split()))
    if len(v)!=4 or not all(map(math.isfinite,v)) or min(v[2:])<=0: raise ValueError('viewBox')
    ids=set()
    refs=set()
    for e in root.iter():
        if e.tag.split('}')[-1] in ('script','image','foreignObject'): raise ValueError(e.tag)
        if 'id' in e.attrib:
            if e.get('id') in ids: raise ValueError('duplicate id')
            ids.add(e.get('id'))
        for key,val in e.items():
            key=key.split('}')[-1]
            if key.lower().startswith('on'): raise ValueError(key)
            for ref in ([val] if key=='href' else re.findall(r'url\((.*?)\)',val)):
                ref=ref.strip(" \"'")
                if not ref.startswith('#'): raise ValueError('external reference')
                refs.add(ref[1:])
    if refs-ids: raise ValueError('missing references '+str(refs-ids))
files=[f for p in map(Path,sys.argv[1:]) for f in (p.rglob('*.svg') if p.is_dir() else [p])]
if not files: sys.exit('Pass an SVG file or directory containing SVGs')
for f in files:
    try: check(f)
    except Exception as exc: sys.exit(f'{f}: {exc}')
print('OK',len(files))
