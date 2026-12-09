#!/usr/bin/env python3
"""Set canonical URLs for the static site before deployment. No dependencies."""
import argparse
import html
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
from xml.sax.saxutils import escape

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('homepage', help='Official HTTPS homepage URL (domain root).')
args = parser.parse_args()
url = urlsplit(args.homepage)
if (url.scheme != 'https' or not url.hostname or url.netloc != url.hostname
        or url.path not in ('', '/') or url.query or url.fragment
        or not re.fullmatch(r'(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}', url.hostname)):
    parser.error('Provide the official HTTPS domain root, without credentials, port, query or path.')
base = 'https://' + url.hostname + '/'
root = Path(__file__).resolve().parent
index = root / 'index.html'
source = index.read_text(encoding='utf-8')
marker = '<!-- SEO canonical and absolute social URLs are added by configure-seo.py after the official domain is confirmed. -->'
# Idempotent: replace the canonical block even if already configured.
source = re.sub(r'  <!-- BEGIN CONFIGURED SEO URLS -->.*?  <!-- END CONFIGURED SEO URLS -->', '  '+marker, source, flags=re.S)
assert source.count(marker) == 1, 'SEO marker missing or duplicated.'
source = source.replace(marker, f'<!-- BEGIN CONFIGURED SEO URLS -->\n  <link rel="canonical" href="{html.escape(base, quote=True)}">\n  <meta property="og:url" content="{html.escape(base, quote=True)}">\n  <!-- END CONFIGURED SEO URLS -->')
for key, prop in [('property','og:image'),('name','twitter:image')]:
    source, count = re.subn(r'(<meta '+key+r'="'+re.escape(prop)+r'" content=")[^"]+("\s*>)',lambda m: m[1]+base+'assets/social-share-v2.jpg'+m[2],source)
    assert count == 1, f'Expected one {prop} tag.'
pattern = r'(<script type="application/ld\+json" id="seo-structured-data">\n)(.*?)(\n  </script>)'
match = re.search(pattern,source,re.S)
assert match, 'Structured data not found.'
graph = json.loads(match[2])
def rewrite(value):
    if isinstance(value,list):
        for child in value: rewrite(child)
    elif isinstance(value,dict):
        if '@id' in value:
            fragment = urlsplit(value['@id']).fragment
            if fragment: value['@id'] = base + '#' + fragment
        kind = value.get('@type')
        if kind == 'EducationalOrganization':
            value.update(url=base, logo=base+'assets/favicon-192-v2.png')
        elif kind == 'WebSite': value['url'] = base
        elif kind == 'Course':
            value['url'] = value['@id']
            value['provider']['name'] = 'Olrich Academy'
        for child in value.values(): rewrite(child)
rewrite(graph)
source = source[:match.start()] + match[1]+json.dumps(graph,ensure_ascii=False,indent=2)+match[3]+source[match.end():]
index.write_text(source,encoding='utf-8')
robots = root/'robots.txt'
robots_text = re.sub(r'^Sitemap:.*\n?', '', robots.read_text(encoding='utf-8'), flags=re.M|re.I).rstrip()
robots.write_text(robots_text+'\n\nSitemap: '+base+'sitemap.xml\n',encoding='utf-8')
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>'+escape(base)+'</loc></url>\n</urlset>\n',encoding='utf-8')
print('Configured canonical, absolute share URLs, structured data and sitemap for '+base)
