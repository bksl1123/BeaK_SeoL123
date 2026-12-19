
/*
  MONO CLUB CONTENT MANAGER
  사이트에 새 캐릭터나 프롬프트를 추가할 때 이 파일만 수정하면 됩니다.
  이미지 경로 예시: "assets/images/my-character.jpg"
  아직 이미지가 없다면 image: "" 로 두세요.
*/
const SITE_DATA = {
  owner: {
    name: "BEAK SEOL",
    introTitle: "안녕하세요, 백설입니다.",
    intro: "캐릭터를 만들고, 프롬프트를 쌓고, 마음에 드는 이미지와 아이디어를 기록합니다. 정리되지 않은 취향까지도 이곳에서는 전부 아카이브의 일부!",
    likes: ["캐릭터 만들기", "예쁜 이미지", "키치한 디자인", "파란색"],
    dislikes: ["너무 뻔한 것", "정리 강박", "과한 노란 색감"],
    dogName: "강아지 오너캐 이름",
    dogDescription: "메인 오너캐의 성격과 소개를 적어주세요.",
    dogImage: "",
    xUrl: "https://x.com/your_id",
    spinUrl: "https://spinspin.net/your_id",
    bannerImage: "assets/images/BKSL1.png",
    bgm: "",
    fortunes: [
      "오늘은 괜히 마음에 드는 걸 골라도 되는 날이에요.",
      "미뤄둔 일을 딱 5분만 해보세요. 의외로 금방 끝날지도요.",
      "너무 많은 생각은 잠깐 내려두세요. 답은 내일의 내가 알 수도 있어요.",
      "오늘의 행운 색은 파랑. 이유는 없습니다. 그냥 예뻐서요.",
      "작은 간식 하나가 하루를 구할 수 있습니다.",
      "하고 싶은 말이 있다면 너무 오래 고민하지 말고 꺼내보세요.",
      "오늘은 조금 뻔뻔해도 괜찮습니다. 자신감은 무료니까요.",
      "운이 안 좋다고 느껴지면 물 한 잔 마시고 다시 시작하세요.",
      "당신이 고른 선택지가 정답이 될 가능성도 꽤 높아요.",
      "오늘은 일찍 쉬는 사람이 승자입니다. 백설 피셜.",
      "괜히 신경 쓰이는 일은 잠깐 창밖에 두고 오세요.",
      "좋은 일이 생기면 백설에게도 알려주세요. 축하는 해드릴게요.",
      "오늘은 작은 행운을 세 개 찾아보세요.",
      "마음에 드는 노래를 반복 재생해도 괜찮은 날이에요.",
      "급하게 결정하지 않아도 괜찮아요. 천천히 골라보세요.",
      "오늘의 백설은 당신 편입니다. 일단 그렇습니다.",
      "좋아하는 것들을 가까이에 두세요. 생각보다 큰 힘이 돼요.",
      "잠깐 쉬어가는 것도 앞으로 나아가는 방법이에요.",
      "오늘은 파란색 물건을 하나 발견해 보세요.",
      "별일 없는 하루도 꽤 괜찮은 하루랍니다."
    ],
    event: "현재 진행 중인 이벤트가 없습니다.\n다음 이벤트를 기대해 주세요!"
  },

  pairs: [
    {names:"이름 X 이름", image:"assets/images/pair.jpg"}
  ],

  friends: [
    {name:"친구 이름 01", note:"친구 소개 한 줄", image:"", url:""},
    {name:"친구 이름 02", note:"친구 소개 한 줄", image:"", url:""},
    {name:"친구 이름 03", note:"친구 소개 한 줄", image:"", url:""}
  ],

  characters: [
    {name:"백설", gender:"male", species:"dog", type:"OWNER CHARACTER", image:"assets/images/BKSL1.png", prompt:"1boy, male, exceptionally beautiful, breathtakingly gorgeous, distinctly feminine facial beauty, long elongated eyes, straight horizontally extended eye shape, long black eyelashes, fair skin with a healthy natural flush, small face, full plump lips, slightly upturned mouth corners, short black hair, front bangs fully covering the forehead, short neatly trimmed side hair, no long side locks, no hair hanging beside the cheeks, only the back hair extending downward to completely cover the nape of the neck, slightly longer back section, clean short sides, soft straight hair texture, multiple thin distinct white streaks naturally interwoven throughout the black hair, scattered white strands, clearly defined individual white highlight strands, irregularly distributed white strands, black hair remains overwhelmingly dominant, no split-color hairstyle, no separate color blocks, vivid bright blue eyes, luminous glowing irises, bright yellow star-shaped pupils, one distinct vertical scar running across the right eye, extending from above the eye to below it, softly defined squared shoulder line, broad shoulders, lean toned muscles, narrow waist, narrow hips, thick black leather collar resembling a belt around the neck, floppy black dog ears on top of the head, ears drooping down naturally on both sides, small yellow tag attached to the tip of the right dog ear, black dog tail subtly mixed with white fur", tags:["오너캐","강아지"]},

    {name:"백설 TS", gender:"female", species:"cat", type:"OWNER CHARACTER", image:"assets/images/BKSLTS1.png", prompt:"1girl, female, exceptionally handsome, breathtakingly beautiful, strikingly masculine facial beauty, handsome androgynous appearance, softly wavy long hair reaching the waist, 5:5 center-parted bangs, exposed forehead, naturally falling wispy loose strands, pure white hair as the dominant base color, distinct black hair streaks scattered throughout the white hair, clearly defined black highlight strands, partial black sections woven into the white hair rather than large solid black areas, sharp upturned eyes, piercing sharp gaze, bright golden yellow irises, vivid green heart-shaped pupils, long white eyelashes, reddish dark circles beneath the eyes, thin lips, soft pale pink lips, visible sharp canine teeth, thick white leather collar resembling a belt around the neck, fluffy white cat ears on top of the head, small yellow tag attached to the tip of the left cat ear, white cat tail subtly mixed with black fur", tags:["오너캐","고양이"]},

    {name:"청현", gender:"male", species:"other", type:"PERSONA", image:"assets/images/CGHN1.png", prompt:"1boy, male, exceptionally beautiful, breathtakingly gorgeous, delicate refined masculine beauty, pale white skin, dark navy-blue hair, medium-length hair reaching the collarbones, loose natural hairstyle, messy tousled hair, naturally loose flyaway strands, right front bangs swept aside and secured with two crossed bobby pins in an X shape, left side bangs flowing down to the collarbone, sharp upturned eyes, elongated eye corners, long elegant eyelashes, heterochromia, right eye with vivid teal iris, left eye with solid black iris and normal white sclera, one beauty mark beneath the left eye, one beauty mark beneath the lower lip, long horizontally extended elf-like ears, ears extending outward to the sides with slightly drooping tips", tags:["오드아이","엘프 귀"]},

    {name:"청현 TS", gender:"female", species:"other", type:"PERSONA", image:"assets/images/CGHNTS1.png", prompt:"1girl, female, exceptionally beautiful, breathtakingly gorgeous, delicate refined feminine beauty, pale white skin, slender slim physique, narrow shoulders, small chest, narrow hips, minimal feminine curves, long dark navy-blue hair reaching the waist, loose natural hairstyle, messy tousled hair, outward-flipped hair ends, naturally loose flyaway strands, right front bangs swept aside and secured with two crossed bobby pins in an X shape, left side bangs flowing down to the collarbone, sharp upturned eyes, elongated eye corners, long elegant eyelashes, heterochromia, right eye with vivid teal iris, left eye with solid black iris and normal white sclera, one beauty mark beneath the left eye, one beauty mark beneath the lower lip, long horizontally extended elf-like ears, ears extending outward to the sides with slightly drooping tips", tags:["오드아이","엘프 귀"]},

    {name:"이령", gender:"male", species:"other", type:"PERSONA", image:"assets/images/IRYG1.png", prompt:"1boy, male, exceptionally beautiful, breathtakingly gorgeous, distinctly feminine facial beauty, large round eyes, rounded eye shape, gently downturned eyes, elongated outer eye corners, long delicate eyelashes, fair skin with a healthy natural flush, small face, soft rounded facial contours, smooth gentle jawline, full plump lips, vivid red lips, long hair, slightly wavy hair, half-up hairstyle with a single braided section, side-swept bangs, exposed forehead, naturally falling wispy loose strands, blue-tinted gray hair, vivid saturated bright blue highlights concentrated at the roots on the crown of the head, golden irises, luminous glowing eyes, vivid orange pupils, heart-shaped pupils, slender neck, gently sloping squared shoulders with a soft shoulder line, hourglass-shaped tattoo on the right shoulder", tags:["장발","미인","모래시계 타투"]},

    {name:"구은하", gender:"female", species:"other", type:"PERSONA", image:"assets/images/GEHA1.png", prompt:"1girl, female, exceptionally beautiful, collarbone-length medium bob, voluminous rounded crown, layered haircut, soft airy layers, naturally feathered hair ends, slightly outward-flipped layered ends, softly curved face-framing side locks, sparse wispy see-through fringe, thin separated individual bangs, uneven delicate fringe strands, visible gaps between bangs, forehead subtly visible through the fringe, a few long loose strands falling naturally over the forehead, left side bangs tucked behind the ear, natural wispy flyaway strands around the face, deep reddish smoky rose hair as the dominant outer hair color, rich muted rose-red tones, mocha brown inner hair layer, clearly visible mocha brown underlayer beneath the reddish outer hair, distinct contrast between outer and inner hair colors, straight elongated eyes, large narrow eyes, long slender eye shape, smoky rose-colored long eyelashes, olive khaki irises, full plump lips, muted deep red lips, slightly upturned mouth corners, fair skin with a healthy natural flush, silver ring piercing at the exact center of the lower lip", tags:["피어싱"]},

    {name:"에이원", gender:"male", species:"other", type:"PERSONA", image:"assets/images/AONE1.png", prompt:"1boy, male, exceptionally handsome, pale ashen skin, messy disheveled black hair, rough unevenly cut hairstyle, spiky outward-flipped hair, back hair long enough to cover the nape of the neck, 5:5 center-parted hair, exposed forehead, naturally falling loose wispy strands, long narrow drooping eyes, elongated eye shape, vivid red eyes, long downward-curving eyelashes, dark red under-eye circles, prominent diagonal stitched scar running from the upper left forehead, across the bridge of the nose, to the lower right jawline, horizontal stitched scar across the neck, one silver hoop earring on each earlobe, black A001 tattoo beneath the left eye, muscular physique, broad shoulders, narrow waist, narrow hips, round snow leopard ears on top of the head, large thick and long snow leopard tail, black fur on both ears and tail, irregular dark golden spots and markings of various sizes across the ears and tail,", tags:["표범","흉터","타투"]},

    {name:"유온", gender:"male", species:"other", type:"PERSONA", image:"assets/images/YYON1.png", prompt:"1boy, male, exceptionally beautiful, platinum blonde hair, medium-length hair covering the nape of the neck, short braid starting from the crown and extending down behind the left ear, pale lime-green eyes, long platinum blonde eyelashes, sharp upturned eyes, red pupils, glasses worn low on the bridge of the nose, silver half-rim glasses, rimless upper frame, rounded silver lower rims, one beauty mark beside the right corner of the mouth", tags:["안경"]},

    {name:"캐릭터 이름 03", gender:"male", species:"other", type:"PERSONA", image:"assets/images/BKSLTS1.png", prompt:"", tags:["태그"]}
  ],

  prompts: [
    {id:"prompt-001", title:"헉...! 💘", description:"", category:"prompt", image:"assets/images/PROMPT1.PNG", text:`duplicated character twice, exactly two versions of the same character, identical appearance, identical hairstyle, identical facial features, identical outfit, normal human proportions,
LEFT SIDE: thighs-up portrait, slightly bent forward, body angled toward the left, both hands gripping and tightly wrinkling the fabric over the chest, clutching the area around the heart, deeply flustered posture,
RIGHT SIDE: upper-body portrait, slightly angled toward the right, face intensely bright red with embarrassment, tiny red heart-shaped pupils, eyes slightly widened, mouth slightly open, lovestruck expression,
both wearing exactly the same outfit: collared dress shirt underneath a soft knit sweater, tailored slacks,
fixed side-by-side composition, left character larger and visible from thighs up, right character shown from the upper body up, clearly separated, no overlapping,
behind the LEFT character, a dramatic romantic arrow piercing through a large graphic heart, as if Cupid's arrow has just struck through the heart, playful symbolic illustration, no gore,
subtle kitschy romantic aesthetic, small floating hearts, gentle heartbeat effects, delicate sparkles, a few comic-style motion accents, soft pastel background with red and pink accents, charming lovestruck atmosphere, stylish editorial illustration, clean balanced layout, horizontal composition,
exactly two characters, same character design, same clothing, consistent appearance, no extra people`, tags:["가로 추천","심쿵"]},

    {id:"prompt-002", title:"얼른 먹어줘, 응?", description:"", category:"prompt", image:"assets/images/PROMPT2.PNG", text:``, tags:["가로 세로 무관","김밥"]},
    {id:"prompt-003", title:"나 힘들어", description:"", category:"prompt", image:"assets/images/PROMPT3.PNG", text:``, tags:["가로 추천","불미"]},
    {id:"prompt-004", title:"아~ 지갑이 배부르네?", description:"", category:"prompt", image:"assets/images/PROMPT4.PNG", text:``, tags:["가로 추천","돈"]},
    {id:"prompt-005", title:"홀로 걷기엔 새벽은 춥구나 ❄️ (MALE ver)", description:"[HANBOK COLOR]부분을 수정하여 한복의 색감을 바꿀 수 있습니다.", category:"prompt", image:"assets/images/PROMPT5.PNG", text:``, tags:["가로 추천","동양풍","산책"]},
    {id:"prompt-006", title:"홀로 걷기엔 새벽은 춥구나 ❄️ (FEMALE ver)", description:"[HANBOK COLOR]부분을 수정하여 한복의 색감을 바꿀 수 있습니다.", category:"prompt", image:"assets/images/PROMPT6.PNG", text:``, tags:["가로 추천","동양풍","산책"]},
    {id:"prompt-007", title:"산타할아버지 소원을 이루어 주세요 🌲", description:"의상 지정되어있으니 편히 수정해주세요.", category:"prompt", image:"assets/images/PROMPT7.PNG", text:``, tags:["가로 추천","소원","크리스마스"]},
    {id:"prompt-008", title:"아.. 섰다", description:"캐릭터1이 얼굴이 붉어지는 쪽입니다.", category:"prompt", image:"assets/images/PROMPT8.PNG", text:``, tags:["세로 추천","3칸 만화"]},
    {id:"prompt-009", title:"전 인형이 아닌데요..? 🧸", description:"[ANIMAL 1/2]를 수정하시면 동물인형의 종류를 바꿀 수 있습니다.", category:"prompt", image:"assets/images/PROMPT9.PNG", text:``, tags:["가로 추천","인형"]},
    {id:"prompt-010", title:"웃으면 그 때처럼 행복하지 않을까?", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT10.png", text:``, tags:["가로 추천","아포칼립스"]},
    {id:"prompt-011", title:"너 앞에선 멋진 모습만 보여줄래. 속은.. 내 의지가 아니잖아.💓", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT11.jpg", text:``, tags:["가로 추천","속마음"]},
    {id:"prompt-012", title:"늦는 건 봐줄테니까 꼭 오기야", description:"의상과 글자가 지정되어 있으니 편히 수정해주세요.", category:"prompt", image:"assets/images/PROMPT12.PNG", text:``, tags:["세로 추천","지각"]},
    {id:"prompt-013", title:"나, 바다가 너무 보고싶어 🌊", description:"의상 지정되어있으니 편히 수정해주세요.", category:"prompt", image:"assets/images/PROMPT13.png", text:``, tags:["가로 추천","욕조","바다","파도"]},
    {id:"prompt-014", title:"마법 소녀/소년님, 팬분들이 굿즈를 내놓으라고 성화를...", description:"", category:"prompt", image:"assets/images/PROMPT14.PNG", text:"", tags:["세로 추천","마법 소녀","마법 소년","스티커"]},
    {id:"prompt-015", title:"이 음율이 들리면 날 기억해줄래? 🎵", description:"", category:"prompt", image:"assets/images/PROMPT15.png", text:``, tags:["가로 추천","동양풍","악기"]},
    {id:"prompt-016", title:"자- 세상에서 자기가 제일 멋있다는 듯이 📷✨", description:"", category:"prompt", image:"assets/images/PROMPT16.png", text:``, tags:["가로 추천","펑키"]},
    {id:"prompt-017", title:"어디까지 알아보고 오셨죠?", description:"프롬포트가 다소 깁니다", category:"prompt", image:"assets/images/PROMPT17.png", text:``, tags:["가로 추천","굿즈"]},
    {id:"prompt-018", title:"알아서 좀 가져가면 안되니", description:"", category:"prompt", image:"assets/images/PROMPT18.PNG", text:``, tags:["가로 추천","불량 산타","담배"]},
    {id:"prompt-019", title:"숨, 쉬고 싶어?", description:"", category:"prompt", image:"assets/images/PROMPT19.png", text:``, tags:["세로 추천","불미","강압"]},
    {id:"prompt-020", title:"무슨 맛이 좋아? (SWEETY ver)", description:"", category:"prompt", image:"assets/images/PROMPT20.png", text:``, tags:["세로 추천","화보","달달"]},
    {id:"prompt-021", title:"무슨 맛이 좋아? (SALTY ver)", description:"", category:"prompt", image:"assets/images/PROMPT21.png", text:``, tags:["세로 추천","화보","짭잘"]},
    {id:"prompt-022", title:"무슨 맛이 좋아? (BITTER ver)", description:"", category:"prompt", image:"assets/images/PROMPT22.png", text:``, tags:["세로 추천","화보","쓴"]},
    {id:"prompt-023", title:"무슨 맛이 좋아? (SOUR ver)", description:"", category:"prompt", image:"assets/images/PROMPT23.png", text:``, tags:["세로 추천","화보","신"]},
    {id:"prompt-024", title:"무슨 맛이 좋아? (SPICY ver)", description:"", category:"prompt", image:"assets/images/PROMPT24.png", text:``, tags:["세로 추천","화보","매운"]},
    {id:"prompt-025", title:"야, 안놔?", description:"", category:"prompt", image:"assets/images/PROMPT25.png", text:``, tags:["세로 추천","묶음","밧줄"]},
    {id:"prompt-026", title:"현재 업데이트 중이니 전원을 꺼주시길 바랍니다 - ⭐", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT26.png", text:``, tags:["가로 추천","컴퓨터","파일"]},
    {id:"prompt-027", title:"책장 속의 작은 마을🏘️", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT27.png", text:``, tags:["가로 추천","소인국","마을","책장"]},
    {id:"prompt-028", title:"프롬프트 이름", description:"", category:"outfit", image:"assets/images/PROMPT12.png", text:``, tags:["캐릭터"]}
  ]
};

window.SITE_DATA = SITE_DATA;
