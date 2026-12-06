"""Turn logo animation v3 ("Kolam line", HyperFrames) into live web pages for the home intro.

    python scripts/build_intro.py        (run from website/)

Reads  ../logo/animation_v3/<format>/compositions/logo.html  (+ gsap, DrawSVG, fonts)
Writes public/intro/logo-{landscape,square,vertical}.html, public/intro/js/, public/intro/fonts/ (subset)

Each page plays the GSAP timeline in real time. The 1920x1080 / 1080x1080 / 1080x1920 stage is scaled
to the window and widened to the window's shape (W/H patched), so backgrounds fill the screen with no
bars. When done it posts {type:"logo-intro", state:"ready"|"done"} to the parent (components/LogoIntro.tsx).
"""
import pathlib, re, shutil, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = ROOT.parent / "logo" / "animation_v3"
OUT = ROOT / "public" / "intro"
FORMATS = {"landscape": "landscape-16x9", "square": "square-1x1", "vertical": "vertical-9x16"}

(OUT / "js").mkdir(parents=True, exist_ok=True)
(OUT / "fonts").mkdir(parents=True, exist_ok=True)
assets = SRC / "landscape-16x9" / "assets"
for js in ("gsap.min.js", "DrawSVGPlugin.min.js"):
    shutil.copy(assets / "js" / js, OUT / "js" / js)

# Subset the two fonts to the characters the lockup uses (≈400 KB → a few KB).
chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ()|•·–-.,&'"
for name in ("EBGaramond-700", "OpenSans-600"):
    subprocess.run([sys.executable, "-m", "fontTools.subset", str(assets / "fonts" / f"{name}.ttf"),
                    f"--text={chars}", "--flavor=woff2", f"--output-file={OUT / 'fonts' / (name + '.woff2')}"], check=True)

RUNNER = """
<script>
// Fit: scale the base stage to the window, then widen it to the window's shape.
(function(){
  var BW=%(w)d, BH=%(h)d, vw=innerWidth, vh=innerHeight, s=Math.min(vw/BW, vh/BH);
  window.__W=Math.round(vw/s); window.__H=Math.round(vh/s);
  var st=document.getElementById('stage');
  st.style.width=__W+'px'; st.style.height=__H+'px'; st.style.transform='scale('+s+')';
  window.__timelines={};
  // Later resizes (phone toolbar, rotation): cover the frame with the built stage, centred.
  addEventListener('resize', function(){
    var k=Math.max(innerWidth/__W, innerHeight/__H);
    st.style.transform='translate('+((innerWidth-__W*k)/2)+'px,'+((innerHeight-__H*k)/2)+'px) scale('+k+')';
  });
})();
</script>
"""

PLAY = """
<script>
(function(){
  var post=function(state){ try{ parent.postMessage({type:'logo-intro', state:state}, location.origin); }catch(e){} };
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait=setInterval(function(){
    var tl=window.__timelines.logo; if(!tl) return; clearInterval(wait);
    post('ready');
    if(reduce){ tl.progress(1); post('paper'); post('done'); return; }
    tl.call(function(){ post('paper'); }, null, 2.25); // dawn: the hero's top field turns cream with it
    tl.eventCallback('onComplete', function(){ post('done'); });
    tl.play(0);
  }, 30);
})();
</script>
"""

for key, folder in FORMATS.items():
    comp = (SRC / folder / "compositions" / "logo.html").read_text(encoding="utf-8")
    inner = comp.split("<template>", 1)[1].rsplit("</template>", 1)[0]
    w, h = map(int, re.search(r'data-width="(\d+)" data-height="(\d+)"', inner).groups())
    inner = inner.replace("url('assets/fonts/EBGaramond-700.ttf') format('truetype')", "url('fonts/EBGaramond-700.woff2') format('woff2')")
    inner = inner.replace("url('assets/fonts/OpenSans-600.ttf') format('truetype')", "url('fonts/OpenSans-600.woff2') format('woff2')")
    inner, n = re.subn(r"const W=\d+, H=\d+,", "const W=window.__W, H=window.__H,", inner)
    assert n == 1, key
    # Web: flat fields (no gradients, no grain) so the frame's edges match the hero's flat colours exactly.
    inner, n1 = re.subn(r"#k-earth\{background:radial-gradient\([^}]*\}", "#k-earth{background:#00343B}", inner)
    inner, n2 = re.subn(r"#k-paper\{background:radial-gradient\([^}]*\}", "#k-paper{background:#FBF6E1}", inner)
    inner = inner.replace("#k-grain{opacity:.10;", "#k-grain{display:none;opacity:.10;")
    assert n1 == n2 == 1, key
    # Transparent page and root: if the scaled stage leaves a sub-pixel row uncovered, the hero's own band
    # colour (which flips earth → paper in step) shows there instead of a dark line.
    inner, n3 = re.subn(r"(#root\{[^}]*?)background:#00343B", r"\g<1>background:transparent", inner)
    assert n3 == 1, key
    # Put the composition's <style> in place, then the stage markup, then the fit script before its own script.
    style, rest = inner.split("</style>", 1)
    markup, script = rest.rsplit("<script>", 1)
    page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Hayagriva International School</title>
<style>html,body{{margin:0;height:100%;overflow:hidden;background:transparent}}#stage{{position:absolute;left:0;top:0;transform-origin:0 0}}</style>
{style}</style>
<script src="js/gsap.min.js"></script><script src="js/DrawSVGPlugin.min.js"></script>
</head><body>
<div id="stage">{markup}</div>
{RUNNER % {"w": w, "h": h}}<script>{script}
{PLAY}</body></html>
"""
    (OUT / f"logo-{key}.html").write_text(page, encoding="utf-8")
    print(f"ok logo-{key}.html  ({w}x{h}, {len(page)//1024} KB)")
