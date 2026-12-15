# 리플렉션3D — 정적 웹사이트 (Reflexion3D static site)

`http://www.reflexion3d.com/` 의 전체 백업을 바탕으로 만든 **정적 호스팅 배포용** 사이트입니다.
서버(PHP·MySQL) 없이 파일만 올리면 그대로 동작합니다.

> **압축 파일 안내**: 사이트 전체가 약 1.13GB라서 압축 파일을 3개로 나누었습니다
> (`reflexion3d-static-site-part1of3.zip` ~ `part3of3.zip`). 세 파일을 **같은 폴더에서 한꺼번에 풀면**
> `reflexion3d-site` 폴더 하나가 됩니다. 압축을 풀지 않고 이 폴더를 그대로 올려도 됩니다.

---

## 1. 폴더 구성

| 경로 | 내용 |
| --- | --- |
| `index.html` | 메인(홈) |
| `page/sub01.html` | ABOUT |
| `page/sub02_01.html` ~ `sub02_08.html` | PRODUCTS 8개 |
| `myboard/reel.html` | WORKS 전체 목록 (1페이지) |
| `shop_contents/myboard_list-reel-p2.html` ~ `p22.html` | WORKS 목록 2~22페이지 |
| `shop_contents/myboard_list-reel-cat*.html` | WORKS 카테고리별 목록 |
| `shop_contents/myboard_read-reel-{번호}.html` | WORKS 상세 253건 |
| `bbs/news.html` | BOARD(뉴스) 목록 1페이지 |
| `bbs_shop/list-news-p2.html` ~ `p7.html` | BOARD 목록 2~7페이지 |
| `bbs_shop/read-news-{번호}.html` | BOARD 게시글 63건 |
| `myreg/sub05.html` | CONTACT |
| `img_up/`, `thum_img/` | 원본 사이트의 이미지·CSS·JS·폰트·PDF·영상 |
| `assets/youtube/` | 유튜브 썸네일 (로컬로 내려받음) |
| `assets/vendor/` | gsap, swiper, LINE/밴드 공유 로더 (CDN → 로컬) |
| `assets/ext/` | 게시글 본문에 포함된 외부 언론사 사진 (로컬로 내려받음) |
| `assets/js/static-share.js` | 정적 사본용 SNS 공유 스크립트 |
| `CNAME` | `www.reflexion3d.com` |
| `404.html` | 없는 주소로 접근했을 때 보여줄 페이지 |
| `.nojekyll` | GitHub Pages에서 Jekyll 처리를 끔 |

---

## 2. 배포 방법

### Cloudflare Pages (권장)

1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Upload assets**
2. `reflexion3d-site` 폴더 전체를 끌어다 놓거나, 압축 파일 3개를 모두 풀어 만든 `reflexion3d-site` 폴더를 업로드
3. 프로젝트 이름 입력 → **Deploy**
4. 도메인 연결: **Custom domains** → `www.reflexion3d.com` 추가 후 DNS 안내대로 레코드 변경

> Cloudflare Pages는 파일 1개당 25MB 제한이 있습니다. 이 패키지는 가장 큰 파일이 약 18.7MB
> (메인 배경 영상)로 제한 안에 들어오도록 맞춰 두었습니다.

### GitHub Pages

```bash
cd reflexion3d-site
git init
git add .
git commit -m "Reflexion3D static site"
git branch -M main
git remote add origin https://github.com/<사용자>/<저장소>.git
git push -u origin main
```

저장소 → **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root)** → Save.
저장소 안에 있는 `CNAME` 파일 때문에 `www.reflexion3d.com` 으로 서비스됩니다.
DNS의 `www` CNAME 레코드를 `<사용자>.github.io` 로 바꾸면 됩니다.

> 참고: GitHub Pages는 게시 사이트 용량을 1GB 이하로 권장합니다. 이 사이트는 약 1.2GB이므로
> 용량 여유가 있는 Cloudflare Pages(또는 Netlify 등)를 권장합니다.

### CNAME / 도메인

`CNAME` 파일에 `www.reflexion3d.com` 이 들어 있습니다. 도메인을 연결하지 않고 임시 주소로만
확인하려면 `CNAME` 파일을 지우고 배포하세요. 루트 도메인(`reflexion3d.com`, www 없이)도 함께
쓰려면 호스팅 쪽에서 리디렉션 규칙을 하나 추가하면 됩니다.

---

## 3. 원본 사이트와 달라진 점 (정적 보기 전용으로 바꾼 부분)

원본은 고도몰(godo) 기반으로 게시판·문의폼이 서버(PHP·DB)에서 동작합니다. 정적 호스팅에는
서버가 없으므로 아래 기능만 **보기 전용**으로 바꿨습니다. 화면 디자인과 내용은 그대로입니다.

| 원본 기능 | 정적 사본에서 |
| --- | --- |
| 게시판 글쓰기 / 수정 / 삭제 / 비밀번호 확인 | 버튼이 없고, 관련 서버 주소는 호출되지 않습니다. |
| 게시판 검색 | 원본 게시판에도 검색 UI가 없어 그대로입니다. |
| 게시판 댓글 | 원본과 동일하게 화면에 없습니다. |
| 게시글 인쇄 버튼 | 팝업 대신 브라우저 인쇄(`window.print()`)로 동작합니다. |
| CONTACT 문의 폼(SEND) | 접수되지 않습니다. SEND 클릭 시 메일 작성 창이 열리도록 바꾸고, 폼 아래에 안내 문구를 넣었습니다. |
| SNS 공유(라인·밴드·페이스북·X·URL 복사) | `assets/js/static-share.js` 로 실제 공유가 되도록 대체했습니다. |
| 스크랩 | 원본과 동일하게 "로그인 후 이용" 안내만 뜹니다. |
| 게시글 URL 복사 | 접속한 주소를 복사합니다. |

### 외부 의존성

* **유튜브 영상**: `https://www.youtube.com/embed/...` 임베드로 남아 있습니다. 보려면 인터넷이
  필요하고, 영상이 삭제되면 재생되지 않습니다(썸네일은 로컬 파일로 있음).
* **옛 뉴스 게시글의 외부 사진**: 게시글 본문에 붙여넣은 언론사 사진은 가능한 한 로컬로
  내려받았고(`assets/ext/`), 받지 못한 몇 개는 원래 주소(`https://…`)로 남아 있습니다.
* **네이버 블로그 / 유튜브 채널 링크**: 푸터의 외부 링크 그대로입니다.
* 원본에 있던 **추적 스크립트 4종**(foresys `clickPrev.js`, AI-LOG `connect_ai_set.js`,
  toup `mirae_log_chat_common.js`, IE7 `IE9.js`)은 동작·개인정보 보호를 위해 제거했습니다.

### 파일 하나를 최적화했습니다

메인 상단 배경 영상 `img_up/.../main/sec1_main_mov.mp4` 는 원본 32.8MB로 Cloudflare Pages의
파일당 25MB 제한을 넘어서, 화질 차이가 거의 없는(SSIM 0.991) 18.7MB로 다시 인코딩해 넣었습니다.
**원본 파일은 백업 폴더(`reflexion3d-backup/`)에 그대로 있습니다.** 원본을 그대로 올리려면
백업 폴더의 같은 경로 파일을 복사해 덮어쓰면 됩니다(GitHub Pages 등에서는 그대로 동작).

---

## 4. 검증 결과

`reflexion3d-backup/verify.py` 로 사이트 안의 **397개 HTML·CSS 파일, 24,893개 참조**를 전수 검사했습니다.

* 깨진 내부 링크·이미지·CSS·JS 경로: **0건**
* 사이트 밖을 가리키는(루트로 빠져나가는) 경로: `404.html` 의 홈 링크 1건(의도된 것)
* 남아 있는 `http://` 외부 참조: 0건 (모두 `https://` 로 올림)

> 참고: 원본 스킨의 게시판 자바스크립트(`myboard_exec.php`·`myboard_form.htm` 등 글쓰기·
> 로그인·스크랩용 서버 주소)는 화면 어느 버튼에도 연결되어 있지 않은 죽은 함수 안에 문자열로만
> 남아 있습니다. 실제 화면 동작과 무관하며 위 검사(문서 안의 링크·이미지·CSS)에는 잡히지 않습니다.

---

## 5. 다시 만들기 / 고치기

원본 백업 폴더에서 아래 순서로 재생성할 수 있습니다.

```bash
cd reflexion3d-backup
python3 crawl.py 400 --rescan   # 원본에서 내려받기(이미 받은 파일은 건너뜀)
python3 build.py                # reflexion3d-site/ 재생성
python3 verify.py               # 링크 전수 검사
```
