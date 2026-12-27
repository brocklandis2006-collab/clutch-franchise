addEventListener("resize",()=>{if(DEMO.V)DEMO.V.resize()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&LV.on&&!LV.cfg.demo&&LV.M&&LV.M.phase==="live")lvPause(1)});
Promise.all([document.fonts.load('20px "Jersey 10"'),document.fonts.load('16px "Silkscreen"')]).catch(()=>{}).then(async()=>{await loadRoster();await lkLoad();await plansLoad();showMenu();requestAnimationFrame(demoLoop)});
addEventListener("pagehide",()=>{if(G&&SLOT!=null)saveNow()});
