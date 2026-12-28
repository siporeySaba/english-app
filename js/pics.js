/* תמונות במקום אמוג'י: ציורי 3D מהספרייה החינמית Fluent Emoji של Microsoft (רישיון MIT, ראו pics/LICENSE-fluentui-emoji.txt).
   כל אלמנט עם class="emo" שיש לאמוג'י שלו תמונה בתיקייה pics/ מקבל את התמונה. אמוג'י בלי תמונה נשאר כמו שהוא.
   להוספת תמונות: מוסיפים את האמוג'י בתוכן, מורידים את התמונה ל־pics/<קוד>.webp ומוסיפים את הקוד לרשימה כאן. */
(function(){
const S=new Set(["1f34e","26bd","1f431","1f436","1f95a","1f41f","1f410","1f3a9","1f41e","1f9c3","1fa81","1f981","1f319","1faba","1f419","1f437","1f478","1f430","2600","1f333","2602","1f690","231a","1f4e6","1fa80","1f993","1f392","1f5fa","1f41c","1f6cf","1f414","1f51f","1f7e5","1f58a","36-20e3","1f95b","1f9d2","1fa91","1f98a","1f9e6","1f438","1f525","1f68c","2615","1f986","1f41b","1f426","1f404","1f434","1f43b","1f412","1f42d","1f697","2b50","1f4d6","1f3e0","1f338","1f34c","1f370","1f35e","1f4a7","1f45f","270b","1f441","1f443","1f442","1f466","1f467","1f476","1f6b2","1f682","1f6aa","1f524","1f3b5","2728","1f3c3","1f9fa","23f0","2601","1f4f2","1f56f","1f49b","1f381","1f389","25b6","1f3c6","1f984","1f680","1f308","1f366","1f388","1f98b","1f4ca","1f39a","1f48c","1f464","1f4d2","1f4dd","1f4aa"]);
const hex=e=>[...e.replace(/\uFE0F/g,'')].map(c=>c.codePointAt(0).toString(16)).join('-');
function fix(root){if(!root||!root.querySelectorAll)return;const els=root.classList&&root.classList.contains('emo')?[root]:root.querySelectorAll('.emo');
 els.forEach(el=>{if(el.firstElementChild)return;const t=el.textContent.trim();if(!t||t.length>8)return;const h=hex(t);
  if(S.has(h))el.innerHTML='<img class="pic" src="pics/'+h+'.webp" alt="'+t+'" draggable="false">'})}
new MutationObserver(ms=>{for(const m of ms)for(const x of m.addedNodes)if(x.nodeType===1)fix(x)}).observe(document.documentElement,{childList:true,subtree:true});
window.PICS={has:e=>S.has(hex(e)),fix};
})();
