// 클리어 페이지 공유 버튼 (X · 인스타그램) — 주소(링크)는 넣지 않고 문구 + 해시태그 + 그림만 공유
// ・휴대폰: 휴대폰 공유 창에 그림을 붙여서 연다. X 버튼은 img/share.jpg(공유 썸네일을 가볍게 줄인 것), 인스타그램 버튼은 클리어 그림
//          → 공유 창에서 X / 인스타그램을 고르면 그림이 붙은 채로 글쓰기 화면이 열림
// ・PC: X 버튼은 X 글쓰기 화면(문구 + 해시태그)을 새 창으로 연다. X는 주소 없이 그림을 붙여 주는 기능이 없어서 그림은 안 붙음
//       인스타그램은 PC 웹에서 공유할 수 없어 안내만 표시
(function(){
  const S=window.SITE;
  const msg=document.getElementById('share-msg');
  const say=t=>{msg.textContent=t;msg.hidden=!t;};
  const caption=S.text+' #'+S.hashtag;
  const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const canFiles=f=>!!(f&&navigator.canShare&&navigator.canShare({files:[f]}));
  const x=document.getElementById('share-x');
  x.href='https://twitter.com/intent/tweet?text='+encodeURIComponent(S.text)+'&hashtags='+encodeURIComponent(S.hashtag);
  // 공유 창은 버튼을 누른 직후에 열어야 하므로 그림을 미리 받아 둔다
  const files={},failed={};
  function grab(key,url){
    fetch(url).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{
      files[key]=new File([b],key+'.'+((b.type.split('/')[1]||'jpg').replace('jpeg','jpg')),{type:b.type||'image/jpeg'});
    }).catch(()=>{failed[key]=true;});
  }
  if(mobile){
    grab('x','img/share.jpg');
    const img=document.querySelector('img.pic');
    if(img){ const go=()=>grab('clear',img.currentSrc||img.src); if(img.complete&&img.naturalWidth) go(); else img.addEventListener('load',go,{once:true}); }
  }
  const WAIT='그림을 불러오는 중이에요. 잠시 후 다시 눌러 주세요.';
  x.addEventListener('click',async e=>{
    say('');
    if(!mobile) return;                         // PC: X 글쓰기 화면(문구만)
    const f=files.x;
    if(!f&&!failed.x){ e.preventDefault(); say(WAIT); return; }
    if(!canFiles(f)) return;                     // 그림을 붙일 수 없는 브라우저: 문구만으로 X 글쓰기 화면
    e.preventDefault();
    try{await navigator.share({files:[f],text:caption});}catch(err){}
  });
  document.getElementById('share-insta').addEventListener('click',async()=>{
    say('');
    if(mobile){
      const f=files.clear;
      if(!f&&!failed.clear){ say(WAIT); return; }
      if(canFiles(f)){ try{await navigator.share({files:[f],text:caption});}catch(err){} return; }
    }
    say('인스타그램 공유는 휴대폰에서 할 수 있어요. 위 클리어 이미지를 길게 눌러 저장한 뒤 인스타그램에 올려 주세요.');
  });
})();
