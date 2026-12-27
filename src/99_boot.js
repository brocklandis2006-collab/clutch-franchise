addEventListener("resize",()=>{if(DEMO.V)DEMO.V.resize()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&LV.on&&!LV.cfg.demo&&LV.M&&LV.M.phase==="live")lvPause(1)});
document.fonts.load('20px "Jersey 10"').then(async()=>{await loadRoster();showMenu();requestAnimationFrame(demoLoop)});
addEventListener("pagehide",()=>{if(G&&SLOT!=null)saveNow()});
