/* ===== 이미지 확장자 자동 인식 =====
   html에 적힌 이미지(예: img/hint/A_2.jpg)가 없으면
   같은 이름의 다른 확장자(png → jpg → jpeg → webp, 대문자 포함)를 차례로 찾아서 보여 줍니다.
   그래서 이미지는 확장자와 상관없이 "같은 이름"으로만 넣으면 됩니다. (예: A_2.png)
   ※ 파일 이름의 대소문자·띄어쓰기는 정확히 같아야 합니다. */
(function () {
  var EXT = ['png', 'jpg', 'jpeg', 'webp', 'PNG', 'JPG', 'JPEG', 'WEBP'];
  function retry(img) {
    var src = img.getAttribute('src') || '';
    var m = src.match(/^(.*)\.([A-Za-z0-9]+)(\?.*)?$/);
    if (!m) return;
    var tried = (img.getAttribute('data-tried') || m[2]).split(',');
    for (var i = 0; i < EXT.length; i++) {
      if (tried.indexOf(EXT[i]) < 0) {
        tried.push(EXT[i]);
        img.setAttribute('data-tried', tried.join(','));
        img.setAttribute('src', m[1] + '.' + EXT[i]);
        return;
      }
    }
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') retry(t);
  }, true);
})();
