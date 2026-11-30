// 클리어 페이지 공유 버튼 (X · 인스타그램) — 주소(링크)는 넣지 않고 문구 + 해시태그 + 그림만 공유
// ・휴대폰: 휴대폰 공유 창에 그림을 붙여서 연다. X 버튼은 공유 썸네일(img/ogp.png), 인스타그램 버튼은 클리어 그림
//          → 공유 창에서 X / 인스타그램을 고르면 그림이 붙은 채로 글쓰기 화면이 열림
// ・PC: X 버튼은 X 글쓰기 화면(문구 + 해시태그)을 새 창으로 연다. X는 주소 없이 그림을 붙여 주는 기능이 없어서 그림은 안 붙음
//       인스타그램은 PC 웹에서 공유할 수 없어 안내만 표시
(function(){
  const S=window.SITE;
  const msg=document.getElementById('share-msg');
  const say=t=>{msg.textContent=t;msg.hidden=!t;};
  const caption=S.text+' #'+S.hashtag;
  const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const x=document.getElementById('share-x');
  x.href='https://twitter.com/intent/tweet?text='+encodeURIComponent(S.text)+'&hashtags='+encodeURIComponent(S.hashtag);
  // 공유 창은 버튼을 누른 직후에 열어야 하므로 그림을 미리 받아 둔다
  const files={};
  function grab(key,url){
    fetch(url).then(r=>r.ok?r.blob():null).then(b=>{
      if(b) files[key]=new File([b],key+'.'+((b.type.split('/')[1]||'png').replace('jpeg','jpg')),{type:b.type||'image/png'});
    }).catch(()=>{});
  }
  if(mobile){
    grab('ogp','img/ogp.png');
    const img=document.querySelector('img.pic');
    if(img){ const go=()=>grab('clear',img.currentSrc||img.src); if(img.complete&&img.naturalWidth) go(); else img.addEventListener('load',go,{once:true}); }
  }
  async function shareFile(key){
    const f=files[key];
    if(!(mobile&&f&&navigator.canShare&&navigator.canShare({files:[f]}))) return false;
    try{await navigator.share({files:[f],text:caption});}catch(e){}
    return true;
  }
  x.addEventListener('click',async e=>{
    say('');
    if(mobile&&files.ogp){ e.preventDefault(); if(!(await shareFile('ogp'))) window.open(x.href,'_blank','noopener'); }
  });
  document.getElementById('share-insta').addEventListener('click',async()=>{
    say('');
    if(await shareFile('clear')) return;
    say('인스타그램 공유는 휴대폰에서 할 수 있어요. 위 클리어 이미지를 길게 눌러 저장한 뒤 인스타그램에 올려 주세요.');
  });
})();
