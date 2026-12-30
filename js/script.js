const f=document.querySelector('form'),st=document.getElementById('st'),to='manojmanoj44445@gmail.com';
f.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),btn=f.querySelector('button');btn.disabled=true;st.textContent='Sending…';
try{const r=await fetch('https://formsubmit.co/ajax/'+to,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,_subject:'Skandha Weeder enquiry'})});
const j=await r.json();if(!r.ok||String(j.success)!=='true')throw 0;st.textContent='Thank you. Your enquiry has been sent.';f.reset()}
catch(x){st.textContent='Your message could not be sent from this page. ';const a=document.createElement('a');a.href='mailto:'+to+'?subject=Skandha%20Weeder%20enquiry&body='+encodeURIComponent(Object.entries(d).map(([k,v])=>k+': '+v).join('\n'));a.textContent='Email it to us instead.';a.style.textDecoration='underline';st.append(a)}
btn.disabled=false}
