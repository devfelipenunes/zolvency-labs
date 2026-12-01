"""Compare matched screenshots from the same CI build. Advisory only."""
from pathlib import Path
import json, os
from PIL import Image, ImageChops
root=Path('ci-results')
combined=os.environ.get('CI_VISUAL_COMBINED')=='1'
source=root/('ci-result-visual-390-meshopt' if combined else 'ci-result-visual-390-source')
candidate=root/('ci-result-visual-390-combined' if combined else 'ci-result-visual-390-meshopt')
prefix='cinematic-' if combined else ''
out=Path('artifacts/quality')
out.mkdir(parents=True,exist_ok=True)
a={p.name:p for p in source.glob('chapter-390-*.png')}
b={p.name:p for p in candidate.glob('chapter-390-*.png')}
assert len(a)==7 and a.keys()==b.keys(), 'seven matched chapter screenshots required'
rows=[]
for name in sorted(a):
    with Image.open(a[name]) as left, Image.open(b[name]) as right:
        left=left.convert('RGB');right=right.convert('RGB')
        assert left.size==right.size, name
        diff=ImageChops.difference(left,right)
        pixels=left.width*left.height
        hist=diff.histogram()
        mean=sum((i%256)*n for i,n in enumerate(hist))/(pixels*3)
        channels=diff.split()
        maxdiff=ImageChops.lighter(ImageChops.lighter(channels[0],channels[1]),channels[2])
        changed=sum(maxdiff.histogram()[11:])/pixels*100
        rows.append({'chapter':name,'meanAbsoluteChannelDifference':mean,'pixelsAbove10Percent':changed,'review':changed>1})
        diff.point(lambda n:min(255,n*5)).save(out/(prefix+'difference-'+name))
(out/(prefix+'visual-diff.json')).write_text(json.dumps(rows,indent=2))
md=['','## Matched mobile cinematic pilot differences' if combined else '## Matched mobile visual differences','| Chapter | Mean channel difference | Pixels >10 | Review |','| --- | ---: | ---: | --- |']
for r in rows:
    md.append(f"| {r['chapter']} | {r['meanAbsoluteChannelDifference']:.3f} | {r['pixelsAbove10Percent']:.2f}% | {'Inspect' if r['review'] else 'Low difference'} |")
md+=['','Pixel differences are advisory: timing, rasterization and artistic intent can change captures. They do not establish readability or animation equivalence.','']
with (out/'report.md').open('a') as f:f.write('\n'.join(md))
if os.environ.get('GITHUB_STEP_SUMMARY'):
    with open(os.environ['GITHUB_STEP_SUMMARY'],'a') as f:f.write('\n'.join(md))
