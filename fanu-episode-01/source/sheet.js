// Reference sheet renderer
function sheet(ctx,w,h){c=ctx;c.fillStyle='#F2F2F2';c.fillRect(0,0,w,h);const s=h/600,o={noshadow:1,noblink:1,t:0};
 [[.2,0],[.5,90],[.8,180]].forEach(([k,tr])=>fanu(w*k,h*.87,s,{open:.95,flut:0},{...o,turn:tr}))}
function emosheet(ctx,w,h){c=ctx;c.fillStyle='#F2F2F2';c.fillRect(0,0,w,h);['joy','sad','fear','angry','curious','think','idea','sleep'].forEach((e,i)=>fanu(w*(.125+.25*(i%4)),h*(i<4?.46:.95),h/1150,{...BASE,...EMO[e],shiver:0},{t:.35,noshadow:1,noblink:1}))}
