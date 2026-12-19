# BEAK SEOL — A Winter Fairytale

A redesigned single-page version of BEAK SEOL. Existing profile, character, friend, pair, fortune and prompt data are kept in `assets/data.js`; the presentation and navigation have been rebuilt around a Snow White winter-forest concept.

## Preview locally

Open `index.html` in a browser. For clipboard support and best results, use a local static server (for example VS Code Live Server).

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder (not the enclosing folder itself).
2. Open **Settings → Pages**.
3. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. GitHub Pages will publish the site. Every commit pushed to the selected branch updates the site.

Cloudflare Pages can also be connected to the same GitHub repository if you prefer to keep using your existing Cloudflare domain.

## Content updates

Edit `assets/data.js`:
- `owner`: profile, social links, fortunes and event text.
- `characters`: character names, image paths, tags and hidden appearance prompts.
- `friends`: friend name, short note, image and link.
- `pairs`: pair image and names.
- `prompts`: title, category, image, description, optional `gallery` array and hidden prompt text.

Character prompts are not printed on the page; the button copies them. Each prompt card opens its own shareable page (`prompt.html?id=prompt-001`). The page has the main image, optional gallery images, a note field, a hidden prompt text with a copy button, and a copy-share-link button. Each prompt has a stable ID in `assets/data.js`; keep that ID unchanged to preserve existing shared links. The note field is stored in the visitor's current browser only; it is not committed back to GitHub.

## BGM

The current saved project did not contain an actual audio file. To add one, put an MP3 in `assets/music/` (for example `assets/music/winter.mp3`) and set `owner.bgm` in `assets/data.js` to that exact path. The player remains mounted on the single page, so it does not restart when navigating between sections. Browsers still require a user click before audio can begin.

## Notes

- Cursor trail: red apples, winter leaves, snowflakes and small sparkles; disabled for touch devices and reduced-motion preferences.
- The prompt records whose original text is empty remain visible, but their copy button is disabled until a prompt is added.
- Missing images display as blank winter-toned placeholders rather than broken-image icons.


## 메인 화면 사진 교체

- 메인 배너 사진: `assets/images/main-banner.jpg` 파일을 같은 이름으로 넣어 주세요. 가로로 넓은 사진(권장 16:9 이상)이 잘 어울립니다.
- 말풍선 옆 캐릭터: 배경이 투명한 PNG 파일을 `assets/images/main-character.png` 이름으로 넣어 주세요.
- 두 파일은 해당 위치에 덮어 넣기만 하면 메인 화면에 반영됩니다. 투명 캐릭터는 이미지의 원래 비율을 유지합니다.
- 백설의 한마디는 말풍선을 클릭할 때마다 `assets/data.js`의 `owner.fortunes` 항목 중 하나가 표시됩니다.


## 개별 프롬프트 공유 링크

각 프롬프트는 `prompt.html?id=prompt-001`처럼 서로 다른 주소를 가집니다. 목록에서 항목을 누르면 독립된 상세 페이지로 이동하며, 상세 페이지의 `COPY SHARE LINK` 버튼으로 해당 프롬프트의 주소를 복사할 수 있습니다. 링크를 받은 사람은 메인 화면을 거치지 않고 해당 프롬프트 상세 페이지로 바로 들어옵니다. 기존 공유 주소를 유지하려면 `assets/data.js`의 각 프롬프트 `id`를 바꾸지 마세요.


## BGM 음악 파일 넣기

- 음악 파일은 `assets/music/` 폴더에 넣어주세요.
- MP3 파일을 넣은 다음 `assets/data.js`에서 `owner.bgm` 값을 아래처럼 지정하세요.
  `bgm: "assets/music/my-song.mp3",`
- 실제 파일명과 경로를 정확히 입력해야 재생됩니다.
- 현재 ZIP에는 음악 플레이어와 폴더만 포함되어 있으며, 저작권이 있는 음원 파일은 포함하지 않았습니다.
