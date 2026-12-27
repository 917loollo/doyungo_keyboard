const PEER_PREFIX='dkeyboard-';
function makeRoom(){return String(Math.floor(100000+Math.random()*900000));}
function getRoom(){return new URLSearchParams(location.search).get('room')||'';}
function setStatus(el,msg,online=false){if(!el)return;el.textContent=msg;el.classList.toggle('online',online);}
