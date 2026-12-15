/* 정적 백업본용 공유 스크립트: 서버 팝업 없이 SNS 공유가 동작하도록 대체합니다. */
(function () {
  function open(u, w, h) {
    var y = (screen.height - h) / 2, x = (screen.width - w) / 2;
    window.open(u, 'share', 'top=' + y + ',left=' + x + ',width=' + w + ',height=' + h +
      ',toolbar=no,scrollbars=yes,resizable=yes');
  }
  window.sns_share_facebook_pop = function (u) {
    open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u), 600, 500);
  };
  window.sns_share_twitter_pop = function (u, t) {
    open('https://twitter.com/intent/tweet?url=' + encodeURIComponent(u) +
      '&text=' + encodeURIComponent(t || document.title), 600, 500);
  };
  window.sns_share_band_pop = function (u) {
    open('https://band.us/plugin/share?body=' + encodeURIComponent(document.title) +
      '&route=' + encodeURIComponent(u), 500, 600);
  };
  window.sns_share_line_pop = function (u) {
    open('https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(u), 500, 500);
  };
  window.sns_share_copy_pop = function (u) {
    var t = document.createElement('textarea');
    t.value = u || window.location.href;
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); alert('URL이 복사되었습니다.'); }
    catch (e) { prompt('아래 주소를 복사하세요', t.value); }
    document.body.removeChild(t);
  };
})();
