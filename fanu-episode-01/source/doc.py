import json,sys,base64,html
from content import *
tl=json.load(open(sys.argv[1]));h=html.escape;D='../'
img=lambda p,m:f'data:image/{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def copy(t,d='ltr'):return f'<div class=cp><button>نسخ</button><pre dir={d}>{h(t)}</pre></div>'
rows=''
for i,(s,x) in enumerate(zip(tl,SH),1):
    a=s['t0'];z=a+s['d'];tc=lambda v:f'{v//60}:{v%60:02d}'
    p=(PRE0 if i==15 else PRE)+x[4]+POST
    rows+=f'''<section class=shot><img src="{img(D+f'stills/shot_{i:02d}.jpg','jpeg')}" alt="{h(x[0])}"><div><h3>{i}. {h(x[0])}</h3><p class=t>{s['d']} ثانية <span dir=ltr>({tc(a)}–{tc(z)})</span></p><p>{h(x[1])}</p><dl><dt>تعبير فانو</dt><dd>{h(x[2])}</dd><dt>الكاميرا</dt><dd>{h(x[3])}</dd><dt>After Effects</dt><dd>{h(x[5])}</dd><dt>الصوت</dt><dd>{h(x[6])}</dd></dl><details><summary>برومبت Gemini</summary>{copy(p)}</details></div></section>'''
meta=''.join(f'<h3>{n}</h3>{copy(t,d)}{copy(b,d)}' for n,t,b,d in META)
open(D+'production.html','w').write(f'''<!DOCTYPE html><html lang=ar dir=rtl><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>فانو والبذرة الصغيرة: ملف الإنتاج</title><style>
body{{margin:0;background:#FFF9EE;color:#2B2D42;font:17px/1.7 "Segoe UI",Tahoma,"Noto Sans Arabic",sans-serif}}main{{max-width:1000px;margin:auto;padding:28px 18px 60px}}h1{{font-size:2rem;margin:.2em 0}}h2{{margin:2em 0 .5em;color:#1D7F7A}}h3{{margin:0;font-size:1.2rem}}img{{width:100%;border-radius:12px;display:block}}
.shot{{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:22px;padding:22px 0;border-top:1px solid #EADFC8}}.shot p{{margin:.3em 0}}.t{{color:#6A6C80;font-size:.9em}}dl{{display:grid;grid-template-columns:auto 1fr;gap:2px 14px;margin:.6em 0;font-size:.95em}}dt{{font-weight:700}}dd{{margin:0}}summary{{cursor:pointer;color:#1D7F7A;font-weight:700;padding:6px 0}}
.cp{{position:relative;margin:8px 0}}pre{{white-space:pre-wrap;overflow-wrap:anywhere;background:#fff;border:1px solid #EADFC8;border-radius:10px;padding:44px 14px 12px;margin:0;font:14px/1.6 inherit;font-family:inherit}}button{{position:absolute;top:8px;left:8px;font:inherit;font-size:14px;background:#2B2D42;color:#fff;border:0;border-radius:8px;padding:4px 14px;cursor:pointer}}@media(max-width:720px){{.shot{{grid-template-columns:1fr}}}}</style><main>
<h1>فانو والبذرة الصغيرة</h1><p>الحلقة الأولى، 5 دقايق، 23 لقطة، بلا كلام. الأعمار 3 إلى 7.</p>
<h2>البطل</h2><img src="{img(D+'character/reference_sheet.png','png')}" alt="فانو من الأمام والجانب والخلف"><p>ارفق <b>reference_sheet.png</b> مع كل برومبت بـGemini.</p><img src="{img(D+'character/emotions.png','png')}" alt="مشاعر فانو الثمانية"><p>من اليسار، الصف الأول: فرح، حزن، خوف، غضب. الصف التاني: فضول، تفكير، فكرة، نوم.</p>
<h2>القصة</h2><p><b>البداية:</b> فانو بيفاجئنا وبيعطس فراشات، وبعدين بتوقع بذرة على راسه، فبيتخيّلها وردة وبيزرعها تحت الشجرة.<br><b>المشكلة:</b> بيستعجل عليها وبيغرّقها مي. وبيكتشف، بفضل حلزون هادي، إنو الحوض بالضل والورد بالشمس.<br><b>الحل:</b> بينقلها للشمس، بيسقيها ثلاث قطرات بس، وبيصبر. ولما تجي العاصفة بيحميها بمروحته، فبتفتّح وردة بألوانه.<br><b>شو بيتعلّم الطفل:</b> النبتة بدها تراب ومي وشمس ووقت، والغلط بيتصلّح.</p>
<h2>اللقطات وملف الإنتاج</h2>{rows}
<h2>النشر</h2><p>علّم الفيديو بيوتيوب «مخصص للأطفال». يوتيوب بيوقف التعليقات على هالنوع، فالوصف ما بيطلب تعليق.</p>{meta}</main><script>document.querySelectorAll('button').forEach(b=>b.onclick=()=>{{const p=b.nextElementSibling;const ok=()=>{{b.textContent='انتسخ';setTimeout(()=>b.textContent='نسخ',1500)}};const s=getSelection();s.selectAllChildren(p);if(navigator.clipboard)navigator.clipboard.writeText(p.textContent).then(ok,()=>{{document.execCommand('copy');ok()}});else{{document.execCommand('copy');ok()}}}})</script></html>''')
