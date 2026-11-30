// 정답 확인: 공백·대소문자·문장부호를 무시하고, 정답을 소스에 그대로 두지 않도록 해시로 비교
function norm(s){return (s||'').normalize('NFC').toLowerCase().replace(/[\s.,!?·~'"「」『』\-_/]/g,'');}
function hash(str){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<str.length;i++){const ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
 return (4294967296*(2097151&h2)+(h1>>>0)).toString(36);}
function setupCheck(formId, hashes, okUrl, ngUrl){
  const f=document.getElementById(formId);
  f.addEventListener('submit',e=>{e.preventDefault();
    const v=norm(f.querySelector('input').value);
    if(!v) return;
    location.href = hashes.includes(hash(v)) ? okUrl : ngUrl + '?from=' + encodeURIComponent(location.pathname.split('/').pop() || 'index.html');
  });
}
