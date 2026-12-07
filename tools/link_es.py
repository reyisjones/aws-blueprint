#!/usr/bin/env python3
# Regenerates the <script> tags for lessons-es/*.js in index.html, in course order.
import os, re
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
html=open(S+'index.html').read()
order=re.findall(r'<script src="lessons/([a-z0-9-]+)\.js"></script>', html)
have=[i for i in order if os.path.exists(S+'lessons-es/'+i+'.js')]
html=re.sub(r'\n  <script src="lessons-es/[a-z0-9-]+\.js"></script>','',html)
block=''.join('\n  <script src="lessons-es/%s.js"></script>'%i for i in have)
last='<script src="lessons/%s.js"></script>'%order[-1]
assert html.count(last)==1
html=html.replace(last, last+block)
open(S+'index.html','w').write(html)
print(len(have),'Spanish lesson files linked')
