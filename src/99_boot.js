Promise.all([document.fonts.load('20px "Jersey 10"'),document.fonts.load('16px "Silkscreen"')]).catch(()=>{}).then(()=>{window.READY=1;typeof showMenu==="function"&&showMenu()});
