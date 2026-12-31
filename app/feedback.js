/* Zapix feedback popup: sends bug reports and requests by email through FormSubmit */
(function(){
var TO="zapixsupport@gmail.com";
var open=document.getElementById("fbopen");if(!open)return;
var css=document.createElement("style");
css.textContent="#fbopen{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line-2);background:var(--surface);color:var(--ink);font:700 14px/1 inherit;cursor:pointer}"
+"#fb{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}"
+"#fb.on{display:flex}#fb .box{width:100%;max-width:420px;max-height:100%;overflow:auto;padding:20px;border-radius:20px;border:1px solid var(--line-2);background:var(--surface);color:var(--ink)}"
+"#fb h2{margin:0 0 12px;font-size:20px}#fb label{display:block;margin:12px 0 6px;font-size:14px;color:var(--muted)}"
+"#fb select,#fb textarea,#fb input{box-sizing:border-box;width:100%;padding:12px;border-radius:12px;border:1px solid var(--line-2);background:var(--bg);color:var(--ink);font:inherit;font-size:16px}"
+"#fb textarea{min-height:110px;resize:vertical}#fb .row2{display:flex;gap:10px;margin-top:16px}"
+"#fb button{flex:1;min-height:46px;border-radius:999px;border:1px solid var(--line-2);background:none;color:var(--ink);font:700 15px inherit;cursor:pointer}"
+"#fb button[type=submit]{background:#2fe08c;border-color:#2fe08c;color:#04140c}#fb button:disabled{opacity:.6}"
+"#fb .st{margin:12px 0 0;font-size:14px;line-height:1.5}#fb .st a{color:#2fe08c}#fb .hp{display:none}";
document.head.appendChild(css);
var w=document.createElement("div");w.id="fb";
w.innerHTML='<form class="box" role="dialog" aria-modal="true" aria-labelledby="fbt" novalidate><h2 id="fbt">Send feedback</h2>'
+'<label for="fbtype">What is it about?</label><select id="fbtype"><option>Bug report</option><option>Feature request</option><option>Channel not working</option><option>Other</option></select>'
+'<label for="fbmsg">Message</label><textarea id="fbmsg" maxlength="3000"></textarea>'
+'<label for="fbmail">Your email (optional, for a reply)</label><input id="fbmail" type="email" autocomplete="email">'
+'<input class="hp" id="fbhp" tabindex="-1" autocomplete="off">'
+'<p class="st" role="status"></p><div class="row2"><button type="button" class="zx-pop-close">Close</button><button type="submit">Send</button></div></form>';
document.body.appendChild(w);
var f=w.firstChild,q=function(s){return w.querySelector(s)},st=q(".st"),send=q("[type=submit]");
function show(){w.className="on zx-pop";st.textContent="";q("#fbtype").focus()}
function hide(){w.className="";open.focus()}
open.addEventListener("click",show);
q(".zx-pop-close").addEventListener("click",hide);
w.addEventListener("click",function(e){if(e.target===w)hide()});
/* keep the TV/player key handlers from reacting while someone is typing */
window.addEventListener("keydown",function(e){
  if(!w.classList.contains("on"))return;
  if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();hide();return}
  var t=e.target.tagName;
  if((t==="TEXTAREA"||t==="INPUT")&&e.key!=="ArrowUp"&&e.key!=="ArrowDown"&&e.keyCode!==4)e.stopImmediatePropagation();
},true);
f.addEventListener("submit",function(e){
  e.preventDefault();
  var type=q("#fbtype").value,msg=q("#fbmsg").value.trim(),mail=q("#fbmail").value.trim();
  if(!msg){st.textContent="Please write a message first.";q("#fbmsg").focus();return}
  if(q("#fbhp").value){hide();return}
  send.disabled=true;st.textContent="Sending\u2026";
  var data={_subject:"Zapix: "+type,_captcha:"false",_template:"table",type:type,message:msg,page:location.pathname,device:navigator.userAgent};
  if(mail)data.email=mail;
  fetch("https://formsubmit.co/ajax/"+TO,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)})
  .then(function(r){return r.json()}).then(function(j){
    if(String(j.success)!=="true")throw new Error(j.message);
    q("#fbmsg").value="";st.textContent="Sent. Thank you!";
  }).catch(function(){
    st.textContent="Could not send. ";
    var a=document.createElement("a");a.textContent="Send it by email instead";
    a.href="mailto:"+TO+"?subject="+encodeURIComponent("Zapix: "+type)+"&body="+encodeURIComponent(msg);st.appendChild(a);
  }).then(function(){send.disabled=false});
});
})();
