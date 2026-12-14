/* setHTML(el, html): Inhalt aktualisieren, ohne ihn neu zu bauen (Technik-Team).
   Statt el.innerHTML=… gleicht morphdom den neuen Inhalt mit dem alten ab und ändert nur, was sich wirklich geändert hat.
   So bleiben Knöpfe und Regler unter dem Finger bestehen: kein Springen der Seite (Safari/iPhone), kein Abbruch beim Ziehen,
   Wischleisten behalten ihre Position. Aufgeklappte <details> bleiben offen. */
window.setHTML=function(el,html){
 if(typeof morphdom!=='function'){el.innerHTML=html;return}
 const neu=el.cloneNode(false);neu.innerHTML=html;
 morphdom(el,neu,{childrenOnly:true,onBeforeElUpdated:(von,zu)=>{
  if(von.isEqualNode(zu))return false;
  if(von.tagName==='DETAILS'&&!zu.hasAttribute('data-zu'))zu.open=von.open;
  return true}})};
