/* CA PrepX analysis pages: plain-language helpers */
(function(){
  var emb=document.documentElement.classList.contains("emb");
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function list(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1]}
  document.querySelectorAll("section.paper").forEach(function(p){
    var rows=p.querySelector(".rows");if(!rows)return;
    var top=[];
    [].forEach.call(rows.querySelectorAll(".r"),function(r){var b=r.querySelector(".rb div"),n=r.querySelector(".rn"),v=r.querySelector(".rv");
      if(b&&n&&v&&/F2B10C/i.test(b.getAttribute("style")||"")){top.push(n.textContent.trim())}});
    var st=p.querySelector(".stats");
    if(top.length&&st&&!p.querySelector(".fx-tip")){var d=document.createElement("div");d.className="fx-tip";
      var names=top.slice(0,4).map(function(x){return "<b>"+esc(x)+"</b>"}),more=top.length>4?" and "+(top.length-4)+" more yellow chapter"+(top.length-4>1?"s":""):"";
      d.innerHTML='<span class="fx-e" aria-hidden="true">👉</span><span>Short on time? Start with '+(more?names.join(", ")+more:list(names))+'. These are the <mark>yellow bars</mark> below: they carry the most marks, exam after exam.</span>';
      st.parentNode.insertBefore(d,st)}
    var card=rows.closest(".card"),leg=card&&card.querySelector(".leg");
    if(card&&!card.querySelector(".fx-how")){var h=document.createElement("div");h.className="fx-how";
      h.innerHTML='<div><i aria-hidden="true">📏</i><span><b>Longer bar</b>more marks come from that chapter</span></div><div><i aria-hidden="true">🟡</i><span><b>Yellow first</b>then dark, grey only needs the basics</span></div><div><i aria-hidden="true">⚫</i><span><b>One dot = one exam</b>more dots means it comes almost every time</span></div>';
      card.insertBefore(h,leg||rows)}
  });
  document.querySelectorAll(".gxw").forEach(function(w){if(w.previousElementSibling&&w.previousElementSibling.className==="fx-swipe")return;var s=document.createElement("p");s.className="fx-swipe";s.textContent="👉 Swipe the table sideways to see every exam";w.parentNode.insertBefore(s,w)});
  if(emb){
    var fe=null;try{fe=window.frameElement}catch(e){}
    var off=function(){try{return Math.max(0,-fe.getBoundingClientRect().top)}catch(e){return 0}};
    document.querySelectorAll(".tabs button").forEach(function(b){b.addEventListener("click",function(){try{var t=document.querySelector(".tabs"),y=fe.getBoundingClientRect().top+parent.scrollY+t.offsetTop-70;parent.scrollTo({top:y,behavior:"smooth"})}catch(e){}})});
    var m=document.getElementById("dlm"),t=document.getElementById("dlt");
    document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest("[data-dl]"))return;var o=off();
      if(m){m.style.alignItems="flex-start";m.style.paddingTop=(o+110)+"px"}
      if(t){t.style.bottom="auto";t.style.top=(o+parent.innerHeight-160)+"px"}},true);
  }
})();
