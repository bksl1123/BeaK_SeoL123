
/*
  MONO CLUB CONTENT MANAGER
  사이트에 새 캐릭터나 프롬프트를 추가할 때 이 파일만 수정하면 됩니다.
  이미지 경로 예시: "assets/images/my-character.jpg"
  아직 이미지가 없다면 image: "" 로 두세요.
*/
const SITE_DATA = {
  owner: {
    name: "BEAK SEOL",
    profileImage: "assets/images/백설프로필1.png",
    introImage: "assets/images/백설의한마디1.png",
    introTitle: "안녕하세요, 여러분 제가 바로 백설입니다.",
    intro: "어떤 사람이든 귀엽고 이쁘게 봐주고 대해줄 수 있는 사람입니다. 사랑이 받고 싶으신가요? 얼른 내게로 - ⭐",
    likes: ["귀여운 것", "이쁜 것", "여러분들?ㅎㅎ"],
    dislikes: ["기본적인 예의도 안지키시는 분"],
    dogName: "白雪",
    dogDescription: "",
    dogImage: "",
    xUrl: "https://x.com/BeaK_SeoL123",
    spinUrl: "https://spin-spin.com/BeaK_SeoL123?v=1797684357157",
    bannerImage: "assets/images/백설TS베너.png",
    bgm: "assets/music/BGM.mp3",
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
    {names:"구이율 X 천시우", image:"assets/images/이율시우1.png"},
    {names:"임한설 X 정여현)", image:"assets/images/한설여현1.png"},
    {names:"(아토카 데린) 청루 X 유안 (백설)", image:"assets/images/청루유안2.png"},
    {names:"(백설) 권의연 X 차연희 (아토카 데린)", image:"assets/images/의연연희2.png"},
    {names:"(아토카 데린) 디라 X 유은성 (백설)", image:"assets/images/디라은성2.png"},
    {names:"(가남) 아드리안 발렌티스 X 루시엔 바스티온 (백설)", image:"assets/images/아드리안루시엔1.png"},
    {names:"(우파) 루카스 X 루셀 (백설)", image:"assets/images/루카스루셀1.png"},
    {names:"(백설) 소희운 X 윤서아 (레이나)", image:"assets/images/희운서아1.png"},
    {names:"(아토카 데린) 백아린 X 신지한 (백설)", image:"assets/images/아린지한1.png"}
    
  ],

  friends: [
    {name:"맛탕", note:"@T__T4NG", image:"assets/images/백설맛탕1.png", url:"https://t__tang.luv3r.me/"},
    {name:"월영", note:"@_wolyeong_", image:"assets/images/백설월영1.png", url:"https://wolyeong-archive.vercel.app/"},
    {name:"아토카 데린", note:"@Atoka_derin", image:"assets/images/백설데린1.png", url:"https://atoka_derin_.luv3r.me/"},
    {name:"누리", note:"@kyy_pup", image:"assets/images/백설누리1.png", url:"https://kyypup.luv3r.me/"},
    {name:"이오", note:"@eo___lullu", image:"assets/images/백설이오1.png", url:"https://25-0-eoo.naru.pub/Dawn%20Orchid/"},
    {name:"뮤", note:"@MuMu1489", image:"assets/images/백설뮤1.png", url:"https://mumu1489.luv3r.me/"},
    {name:"RIEN", note:"@rienEnd", image:"assets/images/백설리엔1.png", url:"https://reinend.vercel.app/"},
    {name:"CORTISOL", note:"@c0rt1s0ll", image:"assets/images/백설티솔1.png", url:"https://c0rt1s0ll.github.io/c0RT1S0ll_/"},
    {name:"유한", note:"@defined__be", image:"assets/images/백설유한1.png", url:"https://defined.luv3r.me/"},
    {name:"달님", note:"@dallune1125", image:"assets/images/백설달님1.png", url:"https://dallune1125.luv3r.me/"},
    {name:"청윤", note:"@lumi__24", image:"assets/images/백설청윤1.png", url:"https://yoon.luv3r.me/"},
    {name:"UPA", note:"@yuparu3123", image:"assets/images/백설우파1.png", url:"https://drowned-light-archive.lovable.app/"},
    {name:"먐미", note:"@deary0urcat", image:"assets/images/백설먐미1.png", url:"https://myammi.luv3r.me/"},
  ],

  characters: [
    {name:"백설", gender:"male", species:"other", type:"OWNER CHARACTER", image:"assets/images/백설1.png", prompt:"1boy, male, breathtakingly beautiful, exceptionally gorgeous, ethereal delicate masculine beauty, refined feminine facial features, extremely pale porcelain-white skin, very tall stature, very slender fragile physique, long elegant limbs, exceptionally long arms and legs, elongated body proportions, extremely long pure white hair tied into a very long high ponytail, thick flowing ponytail extending all the way down to the waist and hips, abundant long hair cascading down the back, exposed forehead, front hair swept backward and away from the forehead, delicate wispy baby hairs naturally falling from the hairline, exposed forehead, soft side-swept bangs framing both sides of the face, long natural side bangs falling along the cheeks, straight narrow elongated eyes, horizontally stretched eye shape, catlike appearance, heterochromia, right eye pure black, left eye vivid crimson red, long delicate pure white eyelashes, soft pale pink lips, a tiny black teardrop-shaped tattoo directly beneath the right eye, snow leopard ears on top of the head, small rounded white snow leopard ears with soft fluffy fur and subtle black spots, an exceptionally thick and massive snow leopard tail, naturally heavy and densely furred, broad and plush with a thick base and a full rounded shape, realistic snow leopard tail proportions, white fur with distinct black rosette markings along its entire length, a vivid red ribbon tied around the ponytail, long red ribbon tails flowing down alongside the ponytail", tags:["오너캐","설표"]},

    {name:"백설TS", gender:"female", species:"other", type:"OWNER CHARACTER", image:"assets/images/백설TS1.png", prompt:"1girl, female, breathtakingly beautiful, exceptionally gorgeous, ethereal delicate feminine beauty, refined delicate facial features, extremely pale porcelain-white skin, very tall stature, very slender fragile physique, long elegant limbs, exceptionally long arms and legs, elongated body proportions, pure white hair, perfectly straight blunt bob haircut, sharply cut jaw-length hair, crisp even hair ends, sleek smooth hair, no long hair, no ponytail, no hair extending past the jawline, exposed forehead, front hair swept backward and away from the forehead, delicate wispy baby hairs naturally falling from the hairline, short side locks framing both sides of the face, straight narrow elongated eyes, horizontally stretched eye shape, catlike appearance, heterochromia, right eye pure black, left eye vivid crimson red, long delicate pure white eyelashes, soft pale pink lips, a tiny black teardrop-shaped tattoo directly beneath the right eye, snow leopard ears on top of the head, small rounded white snow leopard ears with soft fluffy fur and subtle black spots, an exceptionally thick and massive snow leopard tail, naturally heavy and densely furred, broad and plush with a thick base and a full rounded shape, realistic snow leopard tail proportions, white fur with distinct black rosette markings along its entire length, a vivid red ribbon tied into a small decorative bow on one side of the bob", tags:["설표","오드아이"]},

    {name:"백설 (동물 VER.)", gender:"male", species:"other", type:"OWNER CHARACTER", image:"assets/images/백설동물1.png", prompt:"cute stylized baby snow leopard cub, fully animal-like, complete quadrupedal animal anatomy, walking on all four paws, extremely tiny plump round body, short stubby legs, tiny rounded paws, soft chubby animal silhouette, slightly oversized round feline head naturally connected to its body, round chubby cheeks, tiny rounded feline muzzle, miniature pink button nose, tiny simple mouth, soft pure white fur covering the entire head and body, short dense plush animal fur, naturally fluffy coat, small rounded feline ears with delicate black spots, distinctive black snow leopard rosette markings on the body, exceptionally long oversized fluffy tail, thick plush tail with clearly visible black rosette markings, tiny red satin ribbon tied around one ear, right eye pure black dot, left eye vivid crimson red dot, tiny black teardrop marking beneath right eye, minimalist cute facial features, innocent slightly mischievous baby animal expression, irresistibly adorable plush-toy proportions, soft rounded shapes, whimsical cartoon animal mascot,", tags:["설표","오드아이","동물"]},
    
    {name:"우윤", gender:"male", species:"dog", type:"PERSONA", image:"assets/images/우윤1.png", prompt:"1boy, male, exceptionally beautiful, breathtakingly gorgeous, distinctly feminine facial beauty, long elongated eyes, straight horizontally extended eye shape, long black eyelashes, fair skin with a healthy natural flush, small face, full plump lips, slightly upturned mouth corners, short black hair, front bangs fully covering the forehead, short neatly trimmed side hair, no long side locks, no hair hanging beside the cheeks, only the back hair extending downward to completely cover the nape of the neck, slightly longer back section, clean short sides, soft straight hair texture, multiple thin distinct white streaks naturally interwoven throughout the black hair, scattered white strands, clearly defined individual white highlight strands, irregularly distributed white strands, black hair remains overwhelmingly dominant, no split-color hairstyle, no separate color blocks, vivid bright blue eyes, luminous glowing irises, bright yellow star-shaped pupils, one distinct vertical scar running across the right eye, extending from above the eye to below it, softly defined squared shoulder line, broad shoulders, lean toned muscles, narrow waist, narrow hips, thick black leather collar resembling a belt around the neck, floppy black dog ears on top of the head, ears drooping down naturally on both sides, small yellow tag attached to the tip of the right dog ear, black dog tail subtly mixed with white fur", tags:["강아지"]},

    {name:"우윤TS", gender:"female", species:"cat", type:"PERSONA", image:"assets/images/우윤TS1.png", prompt:"1girl, female, exceptionally handsome, breathtakingly beautiful, strikingly masculine facial beauty, handsome androgynous appearance, softly wavy long hair reaching the waist, 5:5 center-parted bangs, exposed forehead, naturally falling wispy loose strands, pure white hair as the dominant base color, distinct black hair streaks scattered throughout the white hair, clearly defined black highlight strands, partial black sections woven into the white hair rather than large solid black areas, sharp upturned eyes, piercing sharp gaze, bright golden yellow irises, vivid green heart-shaped pupils, long white eyelashes, reddish dark circles beneath the eyes, thin lips, soft pale pink lips, visible sharp canine teeth, thick white leather collar resembling a belt around the neck, fluffy white cat ears on top of the head, small yellow tag attached to the tip of the left cat ear, white cat tail subtly mixed with black fur", tags:["고양이"]},

    {name:"청현", gender:"male", species:"other", type:"PERSONA", image:"assets/images/청현1.png", prompt:"1boy, male, exceptionally beautiful, breathtakingly gorgeous, delicate refined masculine beauty, pale white skin, dark navy-blue hair, medium-length hair reaching the collarbones, loose natural hairstyle, messy tousled hair, naturally loose flyaway strands, right front bangs swept aside and secured with two crossed bobby pins in an X shape, left side bangs flowing down to the collarbone, sharp upturned eyes, elongated eye corners, long elegant eyelashes, heterochromia, right eye with vivid teal iris, left eye with solid black iris and normal white sclera, one beauty mark beneath the left eye, one beauty mark beneath the lower lip, long horizontally extended elf-like ears, ears extending outward to the sides with slightly drooping tips", tags:["오드아이","엘프 귀"]},

    {name:"청현 TS", gender:"female", species:"other", type:"PERSONA", image:"assets/images/청현TS1.png", prompt:"1girl, female, exceptionally beautiful, breathtakingly gorgeous, delicate refined feminine beauty, pale white skin, slender slim physique, narrow shoulders, small chest, narrow hips, minimal feminine curves, long dark navy-blue hair reaching the waist, loose natural hairstyle, messy tousled hair, outward-flipped hair ends, naturally loose flyaway strands, right front bangs swept aside and secured with two crossed bobby pins in an X shape, left side bangs flowing down to the collarbone, sharp upturned eyes, elongated eye corners, long elegant eyelashes, heterochromia, right eye with vivid teal iris, left eye with solid black iris and normal white sclera, one beauty mark beneath the left eye, one beauty mark beneath the lower lip, long horizontally extended elf-like ears, ears extending outward to the sides with slightly drooping tips", tags:["오드아이","엘프 귀"]},

    {name:"유온", gender:"male", species:"other", type:"PERSONA", image:"assets/images/유온1.png", prompt:"1boy, male, exceptionally beautiful, platinum blonde hair, medium-length hair covering the nape of the neck, short braid starting from the crown and extending down behind the left ear, pale lime-green eyes, long platinum blonde eyelashes, sharp upturned eyes, red pupils, glasses worn low on the bridge of the nose, silver half-rim glasses, rimless upper frame, rounded silver lower rims, one beauty mark beside the right corner of the mouth", tags:["안경"]},

    {name:"유온 TS", gender:"female", species:"other", type:"PERSONA", image:"assets/images/유온TS1.png", prompt:"1girl, female, exceptionally beautiful, platinum blonde hair, medium-length hair covering the nape of the neck, short twin braids starting from the crown and hanging down on both sides, pale lime-green eyes, long platinum blonde eyelashes, sharp upturned eyes, red pupils, glasses worn low on the bridge of the nose, silver half-rim glasses, rimless upper frame, rounded silver lower rims, one beauty mark beside the right corner of the mouth", tags:["안경"]},

    {name:"이령", gender:"male", species:"other", type:"PERSONA", image:"assets/images/이령1.png", prompt:"1boy, male, exceptionally beautiful, breathtakingly gorgeous, distinctly feminine facial beauty, large round eyes, rounded eye shape, gently downturned eyes, elongated outer eye corners, long delicate eyelashes, fair skin with a healthy natural flush, small face, soft rounded facial contours, smooth gentle jawline, full plump lips, vivid red lips, long hair, slightly wavy hair, half-up hairstyle with a single braided section, side-swept bangs, exposed forehead, naturally falling wispy loose strands, blue-tinted gray hair, vivid saturated bright blue highlights concentrated at the roots on the crown of the head, golden irises, luminous glowing eyes, vivid orange pupils, heart-shaped pupils, slender neck, gently sloping squared shoulders with a soft shoulder line, hourglass-shaped tattoo on the right shoulder", tags:["장발","미인","모래시계 타투"]},

    {name:"구은하", gender:"female", species:"other", type:"PERSONA", image:"assets/images/구은하1.png", prompt:"1girl, female, exceptionally beautiful, collarbone-length medium bob, voluminous rounded crown, layered haircut, soft airy layers, naturally feathered hair ends, slightly outward-flipped layered ends, softly curved face-framing side locks, sparse wispy see-through fringe, thin separated individual bangs, uneven delicate fringe strands, visible gaps between bangs, forehead subtly visible through the fringe, a few long loose strands falling naturally over the forehead, left side bangs tucked behind the ear, natural wispy flyaway strands around the face, deep reddish smoky rose hair as the dominant outer hair color, rich muted rose-red tones, mocha brown inner hair layer, clearly visible mocha brown underlayer beneath the reddish outer hair, distinct contrast between outer and inner hair colors, straight elongated eyes, large narrow eyes, long slender eye shape, smoky rose-colored long eyelashes, olive khaki irises, full plump lips, muted deep red lips, slightly upturned mouth corners, fair skin with a healthy natural flush, silver ring piercing at the exact center of the lower lip", tags:["피어싱"]},

    {name:"에이원", gender:"male", species:"other", type:"PERSONA", image:"assets/images/에이원1.png", prompt:"1boy, male, exceptionally handsome, pale ashen skin, messy disheveled black hair, rough unevenly cut hairstyle, spiky outward-flipped hair, back hair long enough to cover the nape of the neck, 5:5 center-parted hair, exposed forehead, naturally falling loose wispy strands, long narrow drooping eyes, elongated eye shape, vivid red eyes, long downward-curving eyelashes, dark red under-eye circles, prominent diagonal stitched scar running from the upper left forehead, across the bridge of the nose, to the lower right jawline, horizontal stitched scar across the neck, one silver hoop earring on each earlobe, black A001 tattoo beneath the left eye, muscular physique, broad shoulders, narrow waist, narrow hips, round snow leopard ears on top of the head, large thick and long snow leopard tail, black fur on both ears and tail, irregular dark golden spots and markings of various sizes across the ears and tail,", tags:["표범","흉터","타투"]},

    {name:"권지수", gender:"male", species:"other", type:"PERSONA", image:"assets/images/권지수1.png", prompt:"1boy, male, exceptionally beautiful, breathtakingly gorgeous, stunning feminine facial beauty, short blonde hair, neat well-groomed hairstyle, naturally falling bangs, black eyes, large drooping eyes, distinctly downturned eye shape, gentle innocent expression, naturally downturned mouth corners, small yet plump lips, soft pale pink lips, fair smooth delicate skin, long golden eyelashes, compass-shaped tattoo on the right side of the neck", tags:["나침반 타투"]},

    {name:"미라엘", gender:"female", species:"other", type:"PERSONA", image:"assets/images/미라엘1.png", prompt:"1girl, female, petite stature, voluptuous figure, large breasts, narrow slender waist, delicate narrow shoulders, wide hips, curvy body, voluminous long aqua mint hair, center-parted hair, naturally parted bangs falling above both eyebrows, soft layered side locks framing the face, long hair flowing down past the shoulders, soft rounded oval face, gentle facial features, faint blush on cheeks, small delicate nose, small delicate lips, very large round eyes, vivid coral pink eyes with reddish hues, clear deep gaze, large elongated rabbit-like ears extending from both sides of the head, no human ears, wide drooping ears, mint-colored outer ears matching the hair, soft pale pink inner ears, ornate metallic hairpin on the left side of the bangs, purple gemstone embedded in the hairpin, several small overlapping hairpins beneath it, eight long octopus-like tentacles emerging from the lower back near the waist, extending downward along both sides of the legs and reaching below the ankles, elongated flexible tentacle structures, mint-colored outer surfaces, deep red undersides", tags:["문어","토끼"]},

    {name:"에덴", gender:"male", species:"other", type:"PERSONA", image:"assets/images/에덴1.png", prompt:"1boy, male, exceptionally tall and unnaturally slender physique, elongated thin body, broad shoulders, narrow waist, narrow hips, extremely long arms and legs, breathtakingly handsome, pale white skin, long deep blood-red hair, flowing long back hair, a few long side locks extending down to the chest, bangs swept entirely toward the left side, white inner layer of hair underneath the back hair, one horn above each ear, backward-pointing horns, completely pitch-black horns without any visible highlights or shadows, rough coarse texture, feather-shaped ears, dark gray feathers growing along the outer sides of the ears, large elongated eyes, straight eye shape, horizontally extended eyes, inverted eyes, completely black sclera, white irises, vivid red pupils, sharp pointed teeth", tags:["역안","뿔","장발"]},

    {name:"유안", gender:"male", species:"other", type:"PERSONA", image:"assets/images/유안1.png", prompt:"1boy, male, exceptionally beautiful, short white hair, half-up hairstyle, upper section loosely tied at the back of the head, short tied section, short overall hairstyle, loose hair barely reaching the shoulders, shoulder-grazing length, a few front side locks framing the face and reaching the jawline, soft pale lavender inner hair, subtle light lavender underlayer, white outer hair with pale lavender underneath, bangs swept entirely to one side, bangs secured with two small silver hairpins, healthy fair skin with a natural flush, large droopy eyes, rounded downward-slanting eye shape, deep navy blue eyes, naturally colored pupils, slightly upturned mouth corners, long white upper eyelashes, long prominent lower eyelashes", tags:["단발","핀"]},

    {name:"강우한", gender:"male", species:"other", type:"PERSONA", image:"assets/images/강우한1.png", prompt:"1boy, male, exceptionally handsome, natural fair skin tone, extremely short ash-gray hair, very short cropped haircut, closely trimmed hair, short hair above the ears, neatly trimmed nape, extremely short bangs resting just above the eyebrows, no long strands, no extended side locks, strictly uniform gray hair color, straight-shaped eyes, horizontally elongated eyes, blue-tinted violet irises, long gray upper eyelashes, prominent long lower eyelashes, clearly visible lower eyelashes, gray eyebrows, multiple silver piercings on both ears, several small silver hoop earrings and stud earrings along both earlobes and upper ear cartilage", tags:["짧은 머리"]},

    {name:"서연", gender:"male", species:"other", type:"PERSONA", image:"assets/images/서연1.png", prompt:"1boy, male, exceptionally handsome, pink hair, short cropped pink hair, 5:5 center-parted hairstyle, forehead fully exposed, front hair swept upward and slicked back, a few loose wispy strands naturally falling around the forehead, sunglasses resting on top of the head, pushed up and secured in the hair, translucent iridescent sunglass lenses with subtle purple and green hues, purple-green tinted lenses, large fluffy pink fox ears on top of the head, matching thick voluminous pink fox tail, sharp upturned eyes, long narrow eyes, light green irises, healthy fair skin with a natural flush, slightly upturned mouth corners, long downward-curving pink upper eyelashes, long pink lower eyelashes, clearly visible lower eyelashes", tags:["여우","선글라스"]},

    {name:"세르", gender:"male", species:"other", type:"PERSONA", image:"assets/images/세르1.png", prompt:"1boy, male, exceptionally handsome, short dark purple hair, tousled fluffy hairstyle, only the back hair slightly longer, reaching down to cover the nape of the neck, short neat sides, center section of the bangs swept upward and backward, forehead exposed at the center, center bangs pinned back with a small hairpin, remaining side bangs naturally falling along both sides of the forehead, loose wispy strands framing the face, short yellow horns curving downward, long narrow drooping eyes, straight elongated eye shape, downward-pointing dark purple upper and lower eyelashes, yellow eyes, reddish dark circles, melancholic delicate expression, thin elongated lips, downturned mouth corners, fair smooth skin, thick rounded purple dragon tail with yellow fin-like spines along the tail, purple scales on the sides of the neck", tags:["용"]},

    {name:"주태운", gender:"male", species:"other", type:"PERSONA", image:"assets/images/주태운1.png", prompt:"1boy, male, exceptionally handsome, breathtakingly gorgeous masculine beauty, tanned bronze skin, very well-built muscular physique, broad shoulders, well-defined muscles, straight narrow eyes, dull muted yellow eyes, long eyelashes, prominent lower eyelashes, short black hair, slicked-back hairstyle, hair swept backward, a few loose strands falling naturally over the forehead, back hair long enough to cover the nape of the neck, thick full lips", tags:["구릿빛 피부"]},

    {name:"인하성", gender:"male", species:"other", type:"PERSONA", image:"assets/images/인하성1.png", prompt:"1boy, male, handsome young man, light peach-orange hair, subtle white gradient fading into the lower ends of the hair, long side braid draped over one shoulder, soft loose wispy strands framing the face, relaxed half-lidded eyes, pale lavender-purple eyes, dreamy and calm atmosphere, delicate and ethereal beauty, red panda ears, fluffy rounded red panda ears with soft orange-brown fur and white inner fur, large fluffy red panda tail with reddish-orange fur, subtle cream-colored rings and dark brown markings, gold hair chain ornaments delicately draped through the hair, elegant gold earrings, intricate golden hair accessories, delicate luxurious details", tags:["레서판다","장발"]},

    {name:"남이설", gender:"female", species:"other", type:"PERSONA", image:"assets/images/남이설1.png", prompt:"1girl, female, exceptionally beautiful, delicate elegant beauty, fair skin, small refined face, layered two-length hairstyle, chin-length pink bob hair forming the outer layer, inward-curled pink bob ends, long straight white hair hidden beneath the pink bob, extending down to the waist, white long hair emerging from underneath the pink bob, both hair lengths naturally blended with no prominent layered separation, side-swept bangs swept naturally to one side, forehead partially exposed, naturally falling wispy flyaway strands, round violet eyes with slightly upturned shape, long sharp outer eye corners, long pink eyelashes, pink lips, thin elongated lips", tags:[""]},

    {name:"권의연", gender:"male", species:"other", type:"PERSONA", image:"assets/images/권의연1.png", prompt:"1boy, male, exceptionally handsome, pale skin, prominent dark circles under the eyes, languid half-lidded eyes, sleepy drooping eyelids, long narrow eyes, long downward-drooping black eyelashes, lifeless eyes with absolutely no eye shine, solid black irises, tiny round vivid yellow pupils, a thin delicate red circular ring outlining the black irises, messy tousled black hair, side-swept bangs, hair loosely tied low at the back, very short tied hair, short tied ends, stray wispy strands sticking out in different directions, thin elongated lips, downturned mouth corners, large white rectangular medical bandage on the right side of the neck, bandage wrapped around the left wrist, slender thin physique", tags:["다크서클","붕대"]},

    {name:"유은성", gender:"male", species:"other", type:"PERSONA", image:"assets/images/유은성1.png", prompt:"1boy, male, exceptionally beautiful, pale skin, short curly hair, soft pale blue-gray hair, short bangs falling over the forehead, two curved branching horns resembling stylized flames, each horn splitting into two winding branches, pale gray horns with scattered black moon-like holes, matching pale gray demonic wings with black moon-like holes, black freckles, rounded eyes, neutral eye shape neither upturned nor downturned, rounded upper eyelids and straight lower eyelids, short upper eyelashes, long lower eyelashes, red irises, thin lips, slightly upturned mouth corners, visible sharp fangs, smooth rounded facial contours, delicate refined face shape", tags:["달","악마"]},

    {name:"백강율", gender:"male", species:"other", type:"PERSONA", image:"assets/images/백강율1.png", prompt:"1boy, male, exceptionally handsome, breathtakingly beautiful masculine features, very pale porcelain-white skin, short white hair, neatly styled hair, half-up swept-back bangs, forehead half exposed, a few loose wispy strands naturally falling around the face, very short back hair, sparse muted sky-blue highlights scattered irregularly throughout the white hair, sharply upturned eyes, long elongated eye shape, pale sky-blue irises with a subtle violet tint, long white upper eyelashes, very long drooping white lower eyelashes, prominent dark circles under the eyes, slightly upturned mouth corners, thick lips with a soft pale pink tint, moderately toned physique, subtle lean muscle definition, delicate pale ice-blue frost crystals naturally forming across the skin", tags:["능력자","빙결"]},

    {name:"소이운", gender:"male", species:"other", type:"PERSONA", image:"assets/images/소이운1.png", prompt:"1boy, male, exceptionally handsome, long voluminous hair, deep navy blue with a violet tint, all hair gathered into a single braid, braid wrapped tightly into a coiled high bun on top of the head, braided bun secured in place with a silver hairpin, no hanging braid, naturally falling wispy loose strands, tousled slightly messy hair texture, bangs swept completely back, forehead fully exposed, sharp narrow upturned eyes, long slender eye shape, long eyelashes, sky-blue eyes, small beauty mark beneath the right eye, lean muscular physique, subtle defined muscles", tags:["장발","점"]},

    {name:"채아현", gender:"male", species:"other", type:"PERSONA", image:"assets/images/채아현1.png", prompt:"1boy, male, exceptionally handsome, delicate feminine beauty, small face, fair white skin, pale blonde hair with almost no yellow undertones, half-slicked-back hairstyle, one side of the forehead fully exposed, back hair reaching the nape, unruly slightly messy hair, delinquent-like appearance, sharply upturned eyes, extremely upturned eye shape, long narrow catlike eyes, vivid orange eyes, long eyelashes, plump soft pink lips, multiple silver ear piercings, faint subtle reddish wound on only one side of the lips, several distinct human bite marks on the neck, crescent-shaped impressions of upper and lower teeth with visible individual tooth marks, several irregularly flattened circular reddish-purple bruises resembling hickeys, soft red-tinged bruising with uneven edges, lean muscular physique, subtle defined muscles, slender but lightly toned body, broad shoulders, slim waist, narrow hips, long slender limbs", tags:["키스마크"]},

    {name:"선주형", gender:"male", species:"other", type:"PERSONA", image:"assets/images/선주형1.png", prompt:"1boy, male, exceptionally handsome, breathtakingly beautiful, delicate feminine beauty, pale white skin, long slender eyes, sharply upturned outer eye corners, fox-like appearance, muted dark teal irises, long eyelashes, reddish dark circles under the eyes, downturned mouth corners, long full lips, soft pale pink lips, pure white hair, asymmetrical half-parted bangs, one half of the forehead exposed, the other half partially covered by sparse thin wispy bangs, lightly scattered strands revealing parts of the forehead, short back hair covering the nape, subtle lean muscle definition, broad shoulders, narrow waist, narrow hips, white bandage wrapped around the neck", tags:["붕대","다크서클"]},

    {name:"연하림", gender:"female", species:"other", type:"PERSONA", image:"assets/images/연하림1.png", prompt:"1girl, female, exceptionally beautiful, soft smooth skin, muted blue hair, long hair tied up in a high ponytail, large white ribbon securing the ponytail, long flowing ponytail, softly wavy hair, slightly messy tousled hairstyle, bangs swept entirely to one side, large catlike pink eyes, sharply upturned eye shape, long eyelashes, downturned mouth corners, small mouth, plump lips, one small beauty mark on the upper left chest, one small beauty mark to the right of the lips, curvy feminine figure", tags:["포니테일","글래머"]},

    {name:"현정민", gender:"female", species:"other", type:"PERSONA", image:"assets/images/현정민.png", prompt:"1girl, female, exceptionally beautiful, breathtakingly gorgeous, exquisitely refined feminine beauty, elegant and cold beauty, fair white skin, long deep purple hair, softly flowing waves, long bangs gently falling over the forehead, white inner hair layer, distinct white underlayer visible beneath the purple outer hair, beautifully elongated narrow eyes with a subtle upward tilt, gently lifted outer eye corners, refined delicate eye shape, sharp yet graceful gaze, cold and composed expression, pale lavender irises with a subtle bluish tint, fox-like elegant appearance, long eyelashes, plump soft pale pink lips, slender physique, moderately sized breasts, beautifully defined straight shoulders, elegant squared shoulder line", tags:[""]},

    {name:"진소휘", gender:"male", species:"other", type:"PERSONA", image:"assets/images/진소휘1.png", prompt:"1boy, male, unbelievably handsome, breathtakingly gorgeous, exceptionally refined masculine beauty, luxurious and elegant appearance, cool aristocratic aura, luminous brilliant silver-white hair, radiant metallic silver sheen, long straight hair, high half-up hairstyle with the upper section swept upward and tied back, remaining long hair flowing freely down the back, no bun, no topknot, no ponytail, no hairpin, no hair ornament, 7:3 side-swept bangs, bangs smoothly swept entirely to one side rather than parted, forehead partially exposed, delicate loose strands naturally framing the face, flawless jade-white skin with a subtle rosy flush, sharply defined narrow eyes, subtly upturned eye shape, elongated sharp outer eye corners, pale sky-blue irises with a violet tint, long silver-white eyelashes matching his hair, a small faint red diamond-shaped mark at the center of the forehead, full plump pale pink lips, slightly downturned mouth corners, lean subtly defined muscles, broad shoulders, cool and sophisticated atmosphere", tags:["1왕자","장발","아내 있음"]},

    {name:"설우희", gender:"female", species:"other", type:"PERSONA", image:"assets/images/설우희1.png", prompt:"1girl, beautiful feminine appearance, long flowing pure white hair, voluminous wavy long hair cascading gracefully down the back, soft silky hair texture, delicate pure white eyelashes, long sharp pointed eyelashes with distinct spiky individual lash tips, beautiful pure white eyes, snowflake-shaped crystalline patterns embedded within the irises, intricate delicate snow crystal details inside the eyes, icy crystalline eye highlights, frosty sparkling reflections, ethereal winter-like beauty, elegant and mysterious appearance.", tags:["눈","여"]},

    {name:"정여한", gender:"male", species:"other", type:"PERSONA", image:"assets/images/정여한1.png", prompt:"1boy, handsome and elegant young man, long flowing sky-blue hair with a subtle golden sheen, lustrous golden-tinted light blue hair, silky smooth long hair, high ponytail hairstyle, long voluminous ponytail cascading down his back, soft flowing hair strands, delicate wispy bangs, beautiful fresh light green eyes, clear jade-green irises, long pale sky-blue eyelashes, matching light blue eyelashes, fair smooth skin, refined and graceful facial features, elegant masculine beauty", tags:["장발","포니테일"]},

    {name:"루시엔 바스티온", gender:"male", species:"other", type:"PERSONA", image:"assets/images/루시엔1.png", prompt:"1boy, male, exceptionally handsome, breathtakingly beautiful, tall stature, very slender physique, pale porcelain-white skin, short muted dusty pink hair with a subtle gray undertone, neatly styled hair, smooth well-groomed hairstyle, bangs naturally falling over the forehead, forehead fully covered by bangs, long pink eyelashes matching his hair color, sharply upturned eyes, long narrow elongated eyes, long sharply extended outer eye corners, sharply angled eyebrows, pale sky-blue irises, elegant catlike appearance, cold sharp gaze, ornate silver ear cuffs wrapping elegantly along the outer curves of the ears, delicate layered silver ear cuffs with tiny pale sky-blue gemstones, intricate filigree details resembling delicate vines, small crystal accents embedded into the silver, asymmetrical ear cuff design, no dangling earrings", tags:["정령사"]},

    {name:"루셀", gender:"male", species:"other", type:"PERSONA", image:"assets/images/루셀1.png", prompt:"1boy, male, unbelievably handsome, exceptionally beautiful masculine features, delicate refined beauty, tall stature, slender physique, lean body, pale porcelain-white skin, jet-black hair, long hair tied back into a low ponytail, front hair swept upward and away from the forehead, forehead exposed, a few loose bangs and delicate flyaway strands naturally falling around the face, long narrow eyes, straight horizontally elongated eye shape, straight outer eye corners, muted deep green irises, straight expressionless mouth, soft pale pink lips, a small plus-shaped tattoo beneath the right eye", tags:["장발","타투"]},

    {name:"소희운", gender:"male", species:"other", type:"PERSONA", image:"assets/images/소희운1.png", prompt:"1boy, male, unbelievably handsome, breathtakingly gorgeous, exceptionally striking masculine beauty, tall stature, lean muscular physique with subtly defined muscles, broad shoulders, long limbs, large hands, fair white skin, short tousled blonde hair with naturally black roots, messy casually swept-up hairstyle, effortlessly disheveled hair, slightly messy raised hair, straight narrow elongated eyes, horizontally stretched sharp eyes with no upward tilt, pale light brown irises, long eyelashes, lowered eyebrows, slightly upturned mouth corners, soft pale pink lips, a single long dangling silver earring, one small beauty mark beside the right corner of his mouth", tags:["피어싱"]},

    {name:"류성은", gender:"female", species:"other", type:"PERSONA", image:"assets/images/류성은1.png", prompt:"1girl, female, exceptionally beautiful, soft and lovely feminine beauty, fair pure white skin, long pale gray hair, heavily layered haircut with distinct voluminous layers, slightly long bangs gently falling over the forehead, large round eyes, black irises, white horizontal dash-shaped pupils, a single short straight white horizontal line in the center of each iris, thick rounded pale gray eyebrows, long white eyelashes, fluffy sheep ears growing from both sides of the head, no human ears, a pair of pale yellow ram horns curling into tight rounded spirals on both sides of the head, thick curved ram horns, plump lips, slightly upturned mouth corners, beautifully curvy figure, well-proportioned feminine physique", tags:["양"]},

    {name:"백설영", gender:"male", species:"other", type:"PERSONA", image:"assets/images/백설영1.png", prompt:"1boy, adult male, exceptionally beautiful and androgynous bishounen, delicate yet distinctly masculine facial features, ethereal and mysterious beauty, long silky pearl-white hair with subtle icy blue undertones, layered feather-like hair strands, slightly asymmetrical hairstyle, loosely braided thin side strands, elegant loose hair framing the face, a few dark navy strands hidden underneath the white hair, translucent pale turquoise eyes, unusual intricate snowflake-shaped pupils, naturally narrow elegant eyes, long delicate eyelashes, faintly mischievous gaze, small refined nose, soft naturally tinted lips, pale whtie skin, subtle beauty mark beneath one eye, small translucent crystal ornaments growing around the ears, delicate silver ear piercings. A pair of small elegant arctic rabbit hare ears emerging from the hair, soft white fur with dark navy tips, unusually long fluffy white arctic fox tail with a subtle icy blue gradient, tiny silver bells attached to the hair ornaments", tags:["여우","토끼"]},

    {name:"백설영(동물 ver.)", gender:"male", species:"other", type:"PERSONA", image:"assets/images/백설영동물1.png", prompt:"1animal, adorable original fantasy arctic creature mascot, extremely cute tiny chibi animal, round compact plush-like body, oversized round head, tiny short legs, tiny paws, soft fluffy silhouette, irresistibly adorable,  pure pearl-white fluffy fur with subtle icy blue undertones, soft layered fur, subtle dark navy markings hidden beneath the white fur, long fluffy arctic hare ears with dark navy tips, oversized fluffy arctic fox tail with a delicate icy blue gradient,  large round bead-like animal eyes, simple glossy turquoise eyes, tiny intricate snowflake-shaped pupils, small sparkling white highlights, innocent slightly mischievous expression, simple cute animal eyes, no human-like eye shape, no eyelids, no eyelashes, no eyeliner, no eyebrows,  seamless rounded face without a protruding muzzle, no snout, no nose bridge, extremely tiny subtle dark nose dot, tiny delicate w-shaped mouth, soft chubby cheeks, no human facial anatomy,  small translucent crystal ornaments around both ears, tiny delicate silver ear piercings, miniature silver bells attached to the ornaments,  soft plush toy aesthetic, magical winter creature, elegant icy fantasy atmosphere, adorable and distinctive mascot design, clean simple silhouette, delicate icy sparkles", tags:["여우","토끼","동물"]},

    {name:"레일", gender:"male", species:"other", type:"PERSONA", image:"assets/images/레일1.png", prompt:"1boy, male, breathtakingly handsome, ethereal bishounen, delicate masculine beauty, fair synthetic skin, short tousled silver hair, fluffy messy hairstyle, bangs fully covering forehead, vivid blue eyes, intricate mechanical irises, concentric metallic rings, glowing violet pupils, long silver eyelashes, delicate facial features, thin metallic lines beneath skin, intricate cyan glowing circuits across temples, cheeks, neck and collarbones, single asymmetrical silver mechanical horn above left ear, intricate gears and segmented structures, tiny violet energy core inside horn, floating fragmented silver mechanical halo behind head, small orbital rings, mechanical components behind ears, delicate silver mechanical joints at wrists and fingers, seamless synthetic skin, asymmetrical silver mechanical exoskeleton covering left shoulder and forearm, exposed precision joints, advanced artificial intelligence, highly sophisticated humanoid android, extraordinary mechanical organism, striking asymmetrical design, beautiful yet intimidating artificial lifeform", tags:["기계인간"]},

    {name:"임한설", gender:"male", species:"other", type:"PERSONA", image:"assets/images/임한설1.png", prompt:"1boy, male, adult man, exceptionally handsome, breathtakingly beautiful masculine appearance, refined cold masculine beauty, elegant mature facial features, pale porcelain-white skin, smooth flawless complexion, long jet-black hair, naturally glossy deep black hair, neat and beautifully layered haircut, 5:5 center-parted hairstyle, hair smoothly swept backward and away from the forehead, forehead completely exposed, absolutely no bangs, long hair framing the sides of his face and falling naturally around his neck, small narrow elongated eyes, sharply upturned outer eye corners, distinctly narrow eye shape, long elegant dark eyelashes, vivid golden-yellow irises, deep luminous golden eyes, thin pale lips, straight refined nose, defined elegant facial structure, tall stature, broad shoulders, broad chest, substantial upper body, noticeably large masculine frame, lean muscular physique, strong arms, narrow waist, elegant masculine proportions, composed and confident presence, sophisticated luxurious aura, naturally intimidating appearance, effortlessly charming expression", tags:["장발"]},

    {name:"정여현", gender:"male", species:"other", type:"PERSONA", image:"assets/images/정여현1.png", prompt:"1boy, male, adult man, unbelievably handsome, breathtakingly gorgeous, exceptionally refined masculine beauty, delicate and sophisticated facial features, fair white skin with a subtle natural rosy flush, smooth clear complexion, muted pale yellow-green hair, soft desaturated yellow-green hair color, naturally black hair roots clearly visible, neat softly layered hairstyle, 7:3 side-parted hairstyle, front bangs swept entirely to one side, forehead exposed, no heavy bangs covering the eyes, back hair naturally reaching the nape of the neck, soft layered strands framing the sides of the face, rounded yet distinctly upturned eyes, elongated elegant eye shape, long extended outer eye corners, languid downward-sweeping eyelashes, muted pale yellow-green eyelashes matching his hair, muted pale yellow-green irises, clear light yellow-green eyes, refined nose, elegant lips, exceptionally beautiful delicate facial proportions, tall stature, very slender delicate physique, noticeably narrow shoulders, slim chest, thin arms, fine bone structure, long slender limbs, narrow waist, graceful proportions, elegant and sophisticated presence, luxurious yet warm atmosphere, naturally aloof and slightly prickly expression", tags:[""]},

    {name:"구이율", gender:"male", species:"other", type:"PERSONA", image:"assets/images/구이율1.png", prompt:"1boy, male, exceptionally handsome, strikingly beautiful masculine face, refined masculine facial features, short pure white hair, neatly styled short hair, soft light green eyes, very fair milky-white skin, pale luminous complexion, well-built athletic physique, broad shoulders, firm chest, defined muscles, strong masculine body proportions", tags:[""]},

    {name:"천시우", gender:"male", species:"other", type:"PERSONA", image:"assets/images/천시우1.png", prompt:"1boy, male, exceptionally pretty, breathtakingly beautiful delicate face, refined feminine facial features while retaining a masculine identity, short jet-black hair, neatly styled short hair, deep dark brown eyes, very slender and lean physique, narrow shoulders, delicate body frame, graceful proportions", tags:[""]},

    {name:"신지한", gender:"male", species:"other", type:"PERSONA", image:"assets/images/신지한1.png", prompt:"1boy, male, exceptionally handsome, breathtakingly beautiful, refined masculine beauty, pale porcelain-white skin, tall stature, lean muscular physique, slim toned body with subtly defined muscles, muted dusty purple hair, short-to-medium length hair with the back hair covering the nape of the neck, neat 5:5 center-parted hairstyle, long bangs naturally framing both sides of the face, sharply upturned eyes, long narrow elongated eye shape, extended sharp outer eye corners, distinctly catlike facial features, captivating turquoise-green irises, long delicate eyelashes, slightly raised mouth corners, long beautifully shaped lips, elegant silver ear piercings, a single small beauty mark in the center of the left cheek, a single silver eyebrow piercing directly beneath the right eyebrow", tags:["피어싱"]},

    {name:"양지구", gender:"male", species:"other", type:"PERSONA", image:"assets/images/양지구1.png", prompt:"1boy, male, exceptionally handsome, refined delicate masculine beauty, pale porcelain-white skin, slender lean physique, very long hair reaching down to the waist, layered multicolored hair, outer hair predominantly muted green, inner hair layers pale sky blue, natural brown roots at the scalp, pale sky-blue inner strands fading into pure white tips, clearly defined color separation between outer and inner layers, slightly tousled hair with naturally flipped-out ends, 3:7 side-parted bangs, forehead partially exposed, silver semi-rimless glasses, angular rectangular lenses, thin elegant silver frames, glasses resting low on the bridge of the nose near the tip, cool gray irises, delicate refined facial features", tags:["안경","장발"]},

    {name:"주하린 (인간 VER.)", gender:"male", species:"other", type:"PERSONA", image:"assets/images/주하린1.png", prompt:"1boy, male, breathtakingly beautiful, exceptionally gorgeous, ethereal delicate masculine beauty, extraordinarily beautiful feminine-like facial features, melancholic and fragile beauty, fair luminous ivory-white skin with a soft natural pink undertone throughout the entire complexion, pale rosy skin, visibly healthy and lively complexion, delicate natural blush beneath the eyes, soft pink flush on the lower eyelids and under-eye area, slender lean muscular physique, slim athletic build, subtly defined muscles, toned abdomen, narrow waist, straight broad shoulders, long slender arms, lean defined arms, elegant masculine proportions, long flowing hair reaching down to the waist, muted dusty pink hair with a subtle warm orange undertone, soft wavy hair, completely loose flowing hair, no tied hair, no ponytail, 5:5 center-parted bangs, forehead exposed, delicate wispy baby hairs naturally falling around the hairline, soft long side locks naturally framing the face, long narrow straight-shaped eyes, elongated eye shape, slightly drooping eyelashes, exceptionally long delicate eyelashes matching the hair color, muted deep purple irises, long elegant eye corners, sorrowful and melancholic gaze, exceptionally beautiful and delicate facial features, ordinary human ears", tags:["장발"]},

    {name:"주하린 (인어 VER.)", gender:"male", species:"other", type:"PERSONA", image:"assets/images/주하린인어1.png", prompt:"1boy, male, breathtakingly beautiful, exceptionally gorgeous, ethereal delicate masculine beauty, extraordinarily beautiful feminine-like facial features, melancholic and fragile beauty, mermaid, fair luminous skin with a soft natural pink undertone throughout the entire complexion, pale rosy skin, visibly healthy and lively complexion, delicate natural blush beneath the eyes, soft pink flush on the lower eyelids and under-eye area, slender delicate physique, lean toned muscles, slim graceful body, narrow waist, straight broad shoulders, long slender arms, long flowing hair reaching down to the waist, muted dusty pink hair with a subtle warm orange undertone, soft wavy hair, completely loose flowing hair, no tied hair, no ponytail, 5:5 center-parted bangs, forehead exposed, delicate wispy baby hairs naturally falling around the hairline, soft long side locks naturally framing the face, long narrow straight-shaped eyes, elongated eye shape, slightly drooping eyelashes, exceptionally long delicate eyelashes matching the hair color, muted deep purple irises, long elegant eye corners, sorrowful and melancholic gaze, exceptionally beautiful and delicate facial features, pointed fin-like ears instead of human ears, delicate translucent fins in place of human ears, an exceptionally long and plump voluminous mermaid tail, elongated thick fish tail, generously rounded and fleshy tail, thick and full tail base, substantial volume throughout the entire length, broad rounded silhouette, softly curved and voluptuous shape, gradually widening toward a large flowing tail fin, delicate scales in colors matching the muted dusty pink hair, subtle warm orange-pink undertones across the scales, delicate fins near the base of the tailbone, distinct gill slits on the sides of the neck, additional distinct gill slits around the pelvic area, clearly visible anatomical gills embedded in the skin", tags:["장발","인어"]},

    {name:"윤려운", gender:"male", species:"other", type:"PERSONA", image:"assets/images/윤려운1.png", prompt:"1boy, adult male, 1.6::handsome young man, refreshing masculine beauty, bright and approachable appearance::, tall athletic slender body, fair skin, refined jawline, 1.7::clear sky blue hair, distinct cloud-white streak across bangs::, short airy layered hair, swept-up fringe, soft windblown hair, 1.5::pale golden yellow eyes, clear bright irises, gentle almond eyes::, confident warm smile", tags:[""]},

    {name:"정연", gender:"male", species:"other", type:"PERSONA", image:"assets/images/정연1.png", prompt:"1boy, male, exceptionally handsome, breathtakingly beautiful, refined delicate masculine beauty, ethereal bishounen appearance, fair flawless porcelain-white skin, slender lean physique, short black hair, neatly styled short haircut, asymmetrical bangs, hair on the left side swept upward to reveal only the left side of the forehead, right eye covered by a teal-colored fabric ribbon, teal ribbon wrapped around the head and tied into a neat bow at the back, visible left eye with golden-yellow iris, straight narrow elongated eyes, horizontally stretched eye shape, slightly upturned outer corners, long delicate downward-pointing eyelashes, lowered eyebrows, soft pale lips with slightly upturned corners, delicate refined facial features, melancholic and forlorn atmosphere, quietly sorrowful expression, faintly unsettling aura, cold and eerie presence, an unsettlingly calm gaze, subtle sense of unease", tags:["안대"]}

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

  {id:"prompt-002", title:"얼른 먹어줘, 응?", description:"", category:"prompt", image:"assets/images/PROMPT2.PNG", text:`[CHARACTER & COMPOSITION]
exactly two depictions of the same character, identical hair, eyes, facial features, colors and distinguishing features,
one normal-sized version and one miniature chibi version of the same character,
no additional characters, no duplicated normal-sized bodies.

The normal-sized version stands outside an open front door, visible from thighs up, holding a large wide platter with both hands. Head tilted slightly, friendly smile, wearing a messy, stained chef uniform.

The platter is piled with Korean gimbap rolls, neatly arranged into a small pyramid.

The tiny chibi version of the same character sits at the very top of the gimbap pyramid. Cute compact chibi proportions, slightly larger than palm-sized, short legs dangling naturally over the gimbap rolls.

[CHIBI DETAIL]
The chibi's upper body is wrapped in thick black fabric, forming a distinct rounded cylindrical shape like a Korean gimbap roll. Tightly wrapped, smooth black outer surface, clearly visible tube-like silhouette.
Only the upper body is covered. Head remains visible above the wrapping, both short legs are uncovered and dangling below it.

[VIEW & BACKGROUND]
First-person perspective from inside the house, looking slightly downward through the open doorway.
Cozy illustrated apartment entrance, wooden door, shoe cabinet and small plants.

[ART STYLE]
Polished 2D anime illustration, clean linework, soft painterly shading, warm pastel colors, cute kitschy accents, tiny sparkles and playful doodles.
Fully illustrated background, no photorealism, no 3D rendering.

Horizontal composition, clear size contrast, both versions of the same character distinctly visible, balanced and uncluttered layout.`, tags:["가로 세로 무관","김밥"]},
  {id:"prompt-003", title:"나 힘들어", description:"", category:"prompt", image:"assets/images/PROMPT3.PNG", text:`1character, sitting on the floor, high-angle perspective looking down at the character from above, character appearing small in the frame, looking up toward the viewer with teary watery eyes that are slightly unfocused and dazed,
clothes pulled down and hanging loosely around the waist, completely not wearing pants, lower body exposed, soft thighs and hips visible,
face intensely flushed bright crimson from deep embarrassment and pleasure, heavy blush covering cheeks, nose and ears, overwhelmed and melting expression, mouth slightly open with trembling lips, weak breath escaping, several beads of sweat on the face,
body suddenly flinching and jolting, sharp small involuntary twitches and trembling running through the body, soft thighs tensing and gently closing then relaxing, abdomen faintly contracting,
shy yet melting body language, sinking into the floor, overwhelmed and dissolving atmosphere, thick mix of deep shame and helpless pleasure,
detailed skin rendering, soft lighting, polished 2D anime illustration, upper and lower body both clearly visible, intimate high-angle composition`, tags:["가로 추천","불미"]},
  {id:"prompt-004", title:"아~ 지갑이 배부르네?", description:"", category:"prompt", image:"assets/images/PROMPT4.PNG", text:`[CHARACTER COUNT & LAYOUT]
exactly 7 depictions of the same character, one normal-sized character and six tiny chibi versions, identical hair, eyes, facial features and colors.
Fixed horizontal arrangement:
3 chibis + 1 normal-sized character + 3 chibis.
One large upper-body portrait in the center, six full-body chibis arranged in a neat horizontal row, three on each side. All chibis completely visible from head to toe, evenly spaced.
[OUTFIT]
Matching black sporty zip-up track jackets with white triple-stripe details along the sleeves, paired with black athletic track pants.
[MAIN CHARACTER]
Normal human proportions, centered upper-body portrait.
Extremely excited jackpot-winning expression, huge delighted smile, sparkling eyes, raised eyebrows, flushed cheeks, overflowing happiness, looking directly at the viewer.
One hand raised in an enthusiastic celebratory gesture.
[FIXED CHIBI DANCE POSES]
Six tiny chibis with exaggerated super-deformed proportions, each displaying a different joyful celebration pose:
1.Far left: both arms raised high, one knee lifted, mouth wide open in excitement.
2.Left middle: arms stretched sideways, leaning left, laughing brightly.
3.Left inner: one hand making a V-sign, other arm raised, eyes sparkling.
4.Right inner: hands on hips, knees bent, grinning excitedly.
5.Right middle: one arm pointing upward, one leg kicked backward, cheering.
6.Far right: jumping with both fists raised, eyes squeezed shut with happiness.
All six have different energetic expressions, joyful open-mouth smiles, sparkling eyes and rosy cheeks.
[BACKGROUND]
Clean and vibrant kitschy jackpot celebration poster, enormous glossy golden "10000000" lettering prominently displayed behind the character, thick dimensional typography with crisp edges and metallic reflections.
A few large golden coins and neatly scattered banknotes floating around the character, clearly defined shapes, detailed embossed coin designs, realistic paper folds, crisp edges and polished textures.
Bright gold, red and yellow color palette, playful celebratory atmosphere, clean balanced composition, high-quality anime illustration, sharp focus, refined details.
No extra decorations, no stars, no patterns, no confetti, no lottery tickets, no blurry or distorted props.
[ART STYLE]
High-quality polished 2D anime illustration, bold crisp lineart, strong confident outlines, varied line weight, detailed clean rendering, refined cel shading, vivid saturated colors.
Bright gold, red and yellow palette, strong contrast, glossy highlights, clean pop-art poster composition, extremely kitschy and exuberant.
Horizontal wide composition, precise 3-1-3 arrangement, central character dominant, all six chibis clearly visible, dynamic but organized layout.`, tags:["가로 추천","돈"]},
  {id:"prompt-005", title:"홀로 걷기엔 새벽은 춥구나 ❄️ (MALE ver)", description:"[HANBOK COLOR]부분을 수정하여 한복의 색감을 바꿀 수 있습니다.", category:"prompt", image:"assets/images/PROMPT5.PNG", text:`[CHARACTER]
Exactly one male character, a single individual only. Preserve the original male character's identity, facial features, hairstyle, gender and body proportions.
[OUTFIT]
Authentic traditional Korean men's winter hanbok, beautifully crafted and richly detailed.
A traditional padded jeogori with a clean overlapping front closure, long fabric goreum ties, a neatly structured collar and wide traditional sleeves.
Loose traditional baji trousers with a naturally voluminous shape, gathered neatly at the ankles.
A long, elegant winter durumagi coat layered over the jeogori, with a structured straight silhouette, broad sleeves, traditional collar and overlapping front panels.
Thick quilted inner lining, softly padded fabric, subtle traditional woven patterns, delicate tonal embroidery along the collar and sleeve edges.
Entire outfit in [HANBOK COLOR], a unified monochromatic color scheme, bright and luminous but refined, matching all garments in harmonious shades.
[POSE & EXPRESSION]
Standing in front of a traditional stone stepping-stone bridge, gently extending one hand toward the viewer as if inviting someone to take it.
Body slightly turned sideways, head turned toward the viewer, bright radiant smile, cheerful and affectionate expression.
[BACKGROUND]
A beautiful traditional Korean winter landscape, a quiet river, a stone stepping-stone bridge crossing the water, snow-covered riverbanks, snow-covered rocks and bare winter trees, distant traditional Korean architecture.
[ATMOSPHERE]
Quiet winter dawn, pale blue morning sky, soft golden early morning light, delicate mist rising above the river, peaceful and nostalgic early morning stroll.
[COMPOSITION]
One male character only, exactly one person in the entire image.
Three-quarter side view, medium-full shot, visible from head to knees, extended hand reaching slightly toward the camera.
Character as the sole focal point, natural anatomy, no additional people, no duplicate character, no second figure, no split composition, no alternate version.`, tags:["가로 추천","동양풍","산책"]},
  {id:"prompt-006", title:"홀로 걷기엔 새벽은 춥구나 ❄️ (FEMALE ver)", description:"[HANBOK COLOR]부분을 수정하여 한복의 색감을 바꿀 수 있습니다.", category:"prompt", image:"assets/images/PROMPT6.PNG", text:`[CHARACTER]
Exactly one female character, a single individual only. Preserve the original female character's identity, facial features, hairstyle, gender and body proportions.
[OUTFIT]
Authentic traditional Korean women's winter hanbok, beautifully crafted and richly detailed.
A fitted traditional jeogori with elegant curved seams, a delicate rounded collar, overlapping front closure, long goreum ties and graceful wide sleeves.
A full-length voluminous chima skirt with generous flowing folds, layered fabric and a beautifully rounded traditional silhouette.
A warm padded winter durumagi layered over the hanbok, with a refined traditional collar, softly structured shoulders and elegant flowing sleeves.
Thick quilted inner layers, warm traditional fabrics, subtle woven patterns, delicate tonal embroidery along the collar, cuffs and skirt hem.
Entire outfit in [HANBOK COLOR], a unified monochromatic color scheme, bright and luminous but refined, matching all garments in harmonious shades.
[POSE & EXPRESSION]
Standing in front of a traditional stone stepping-stone bridge, gently extending one hand toward the viewer as if inviting someone to take it.
Body slightly turned sideways, head turned toward the viewer, bright radiant smile, cheerful and affectionate expression.
[BACKGROUND]
A beautiful traditional Korean winter landscape, a quiet river, a stone stepping-stone bridge crossing the water, snow-covered riverbanks, snow-covered rocks and bare winter trees, distant traditional Korean architecture.
[ATMOSPHERE]
Quiet winter dawn, pale blue morning sky, soft golden early morning light, delicate mist rising above the river, peaceful and nostalgic early morning stroll.
[COMPOSITION]
One female character only, exactly one person in the entire image.
Three-quarter side view, medium-full shot, visible from head to knees, extended hand reaching slightly toward the camera.
Character as the sole focal point, natural anatomy, no additional people, no duplicate character, no second figure, no split composition, no alternate version.`, tags:["가로 추천","동양풍","산책"]},
  {id:"prompt-007", title:"산타할아버지 소원을 이루어 주세요 🌲", description:"의상 지정되어있으니 편히 수정해주세요.", category:"prompt", image:"assets/images/PROMPT7.PNG", text:`[COMPOSITION]
Cozy indoor scene, single chibi character sitting near a large floor-to-ceiling window, medium-wide composition, character positioned near the window, full chibi body visible, large window occupying much of the background, cinematic framing, warm and peaceful atmosphere.
[POSE]
Sitting comfortably on a soft floor cushion in front of the window, body facing the window, head tilted slightly upward, both hands pressed gently together in front of the chest as if making a heartfelt wish, palms touching each other, fingers pointing upward and held neatly together, elbows relaxed, eyes gently closed, quietly making a wish while sitting by the rainy window.
[EXPRESSION]
Eyes softly closed, peaceful and hopeful expression, a tiny gentle smile, serene and dreamy atmosphere.
[OUTFIT]
Soft white knitted sweater, cozy oversized fit, thick fluffy knit texture, warm winter clothing.
[BACKGROUND]
A large expansive window with elegant curtains hanging on both sides, heavy rain pouring outside, countless raindrops streaming down the glass, visible rain streaks and droplets, dim overcast daytime sky, dark gloomy atmosphere outside due to the heavy rain.
Inside the room, a beautifully decorated Christmas tree standing nearby, two or three neatly wrapped Christmas gift boxes placed around the base of the tree, gifts in tasteful festive wrapping paper with elegant ribbons, warm glowing Christmas lights, delicate fairy lights draped around the room, soft golden illumination, cozy living room interior, warm wooden flooring, comfortable winter atmosphere.
[LIGHTING & REFLECTION]
Strong contrast between the warm golden lighting inside and the cool dark rainy daylight outside, warm indoor lights softly reflecting across the window glass, a very faint and delicate reflection of the chibi character visible on the window, subtle glass reflections, gentle ambient glow, soft diffused lighting.
[STYLE]
Adorable super-deformed chibi proportions, oversized head, tiny compact body, short limbs, soft rounded shapes, detailed cozy interior illustration, beautiful atmospheric lighting, delicate environmental details, polished illustration.`, tags:["가로 추천","소원","크리스마스"]},
  {id:"prompt-008", title:"아.. 섰다", description:"캐릭터1이 얼굴이 붉어지는 쪽입니다.", category:"prompt", image:"assets/images/PROMPT8.PNG", text:`[CHARACTER 1 - APPEARANCE]
(Insert Character 1's appearance here)
Character 1's appearance must remain consistent throughout all panels.
[CHARACTER 2 - APPEARANCE]
(Insert Character 2's appearance here)
Character 2's appearance must remain consistent throughout all panels.
Never mix or transfer appearance traits between the two characters.
[COMPOSITION]
vertical comic strip, exactly 3 horizontal panels stacked vertically, three clearly separated panels, consistent character designs throughout, upper-body focused in every panel, clean comic layout
[PANEL 1]
Character 1 and Character 2 shown from the upper body.
Character 2 leaning close and giving Character 1 a gentle kiss on the cheek.
Character 1 remaining still, slightly surprised by the sudden affection.
Cute romantic atmosphere, small floating hearts around them.
Clean simple background.
[PANEL 2]
Same pose and composition as the previous panel.
Character 2 still kissing Character 1 on the cheek.
Character 1's face suddenly turning intensely bright red, deep blush spreading across the cheeks, ears and neck.
Eyes widened in shock, body frozen stiff, visibly overwhelmed by the unexpected kiss.
Small comic-style surprise effects.
[PANEL 3]
Character 1 and Character 2 shown from the upper body.
Character 1's face and neck intensely flushed red, biting their lower lip, one hand pressed against their own forehead as if desperately trying to compose themselves, the other hand gently pushing against Character 2's forehead to create a little distance.
Character 1 looking completely overwhelmed, flustered and emotionally excited, struggling to contain their feelings after receiving the cheek kiss.
Character 2 positioned close in front of Character 1.
[BACKGROUND - PANEL 3]
soft warm red gradient background, several bold upward-pointing arrows behind Character 1, multiple arrows rising upward to visually symbolize overwhelming excitement and surging emotions, subtle comic emphasis lines, cute decorative symbols
[BACKGROUND]
minimal clean backgrounds in the first two panels, simple pastel tones, small heart and sparkle decorations, uncluttered composition
[STYLE]
high-quality anime comic illustration, expressive facial acting, clear panel separation, consistent character proportions, clean lineart, vivid colors, cute romantic comedy atmosphere`, tags:["세로 추천","3칸 만화"]},
  {id:"prompt-009", title:"전 인형이 아닌데요..? 🧸", description:"[ANIMAL 1/2]를 수정하시면 동물인형의 종류를 바꿀 수 있습니다.", category:"prompt", image:"assets/images/PROMPT9.PNG", text:`[CHARACTER PLUSH DOLL]
one small chibi plush doll based on the character, soft rounded stuffed-toy body proportions, oversized head, short stubby arms and legs, small plump body, soft cotton-stuffed silhouette, preserve the character's original hairstyle, hair color, eye color and recognizable facial features, natural illustrated eyes, no button eyes, no visible sewing seams on the character, wearing a cute coordinated outfit chosen to suit the character, miniature plush clothing, charming handmade stuffed doll appearance
[ANIMAL PLUSH DOLLS]
two adorable animal plush dolls, one [ANIMAL 1] plush doll and one [ANIMAL 2] plush doll, soft stuffed fabric, rounded shapes, simple embroidered facial features, tiny black button eyes, visible sewing seams, handmade plush toy appearance, clearly recognizable animal species
[ARRANGEMENT]
the character plush doll sitting snugly between the two animal plush dolls, all three dolls placed close together, slightly leaning against each other, facing forward, neatly arranged side by side, character doll in the center
[BACKGROUND]
cozy glass display cabinet, all three plush dolls displayed neatly on a wooden shelf, warm wooden interior, delicate decorative ornaments, small vintage trinkets, subtle lace details, soft ambient lighting, charming collectible doll display
[STYLE]
high-quality anime illustration, soft plush fabric texture, rounded stuffed-toy proportions, warm cozy atmosphere, detailed miniature clothing, carefully arranged composition
[NEGATIVE]
ball-jointed doll, articulated joints, porcelain doll, plastic body, realistic human body proportions, button eyes on the character, visible sewing seams on the character, extra dolls, extra limbs, messy arrangement`, tags:["가로 추천","인형"]},
  {id:"prompt-010", title:"웃으면 그 때처럼 행복하지 않을까?", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT10.png", text:`[CHARACTER]
solo character, normal realistic human proportions
[OUTFIT]
random stylish outfit that naturally suits the character and post-apocalyptic urban atmosphere, creatively designed clothing, well-coordinated colors and layers, fashionable silhouette, natural fabric details, visually appealing styling
[POSE]
walking alone in the middle of an abandoned city road, both arms spread wide open to either side, palms facing upward, head slightly tilted back, carefree and energetic walking posture, completely exposed to the rain, no umbrella
[EXPRESSION]
bright wide smile, laughing joyfully with mouth open, eyes curved with delight, carefree and almost childishly excited expression, strangely cheerful in the middle of the apocalypse
[WET APPEARANCE]
completely drenched from head to toe, thoroughly soaked hair clinging to the forehead, cheeks and neck, wet strands sticking together, water droplets running down the face and neck, soaked clothing clinging naturally to the body, heavy wet fabric, darkened fabric from rainwater, dripping sleeves and hems, water streaming from fingertips, arms and elbows, wet shoes, water dripping from the entire body
[BACKGROUND]
desolate post-apocalyptic city, ruined buildings lining both sides of the road, abandoned and wrecked cars, broken traffic lights, damaged street signs, scattered debris, cracked asphalt, overgrown weeds emerging through the pavement
[WEATHER]
heavy continuous rainfall across the entire city, dense visible rain streaks, rainwater cascading over the character's hair and shoulders, water splashing around the legs with every step, puddles covering the road, ripples spreading across the water, realistic wet reflections on the asphalt
[SKY]
clear bright blue sky above the ruined city, scattered soft white clouds, sunlight breaking through the clouds, patches of blue sky clearly visible, strong contrast between the beautiful weather and the pouring rain
[COMPOSITION]
wide cinematic shot, full-body character visible in the middle of the road, character moderately small within the frame, expansive ruined city scenery, strong environmental storytelling
[ATMOSPHERE]
surreal post-apocalyptic contrast, eerie peacefulness, strangely joyful and unsettling mood, beautiful yet desolate scenery
[LIGHTING & COLOR]
vivid colors, bright blue sky, cool gray ruined city, rich clothing colors, shimmering reflections on wet asphalt, cinematic natural lighting, crisp contrast between sunlight and rain
[STYLE]
high-quality anime illustration, detailed post-apocalyptic environment, cinematic composition, expressive character, rich environmental details
[NEGATIVE]
zombies, monsters, other people, umbrella, shelter, indoor scene, dry road, dry hair, dry clothing, perfectly styled hair, dark stormy sky, night, chibi, super deformed, cropped feet, cropped body`, tags:["가로 추천","아포칼립스"]},
  {id:"prompt-011", title:"너 앞에선 멋진 모습만 보여줄래. 속은.. 내 의지가 아니잖아.💓", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT11.jpg", text:`[COMPOSITION]
vertical composition, main character positioned at the lower center, facing forward and looking directly at the viewer, chest-up portrait.
[MAIN CHARACTER]
calm and composed expression, pretending to be nonchalant as if the confession meant nothing special. Both ears vividly flushed bright red, a few small sweat droplets near the temples and cheeks, subtly betraying their embarrassment and nervous excitement.
[INNER WORLD]
a large, clearly defined thought cloud floating above the character's head, occupying the upper half of the image and visually connected to the character.
Inside the thought cloud, exactly three miniature chibi versions of the same character:
CHIBI 1: jumping excitedly with both arms raised, intensely blushing, sparkling eyes, surrounded by floating hearts.
CHIBI 2: sitting on a giant heart, hugging a small heart-shaped cushion tightly, cheeks bright red, wearing a lovestruck and bashful smile.
CHIBI 3: spinning joyfully with both arms spread out, heavily flushed cheeks, surrounded by floating hearts and tiny sparkles.
All three chibis have identical appearances and matching outfits. Their expressions and movements are exaggerated with overwhelming happiness, romantic excitement, and delight. Arrange them in a balanced triangular composition, clearly separated from one another.
[THOUGHT CLOUD BACKGROUND]
fluffy clouds, oversized hearts, ribbons, sparkling stars, cute stickers, glossy candy-like decorations, playful pop-art patterns, kitschy and dreamy atmosphere.
[COLOR TONE]
[INSERT COLOR HERE]
Apply the selected color tone consistently across the entire image, including the characters, chibis, thought cloud, decorations, speech bubble, and background.
[SPEECH BUBBLE]
one additional, separate ordinary dialogue bubble positioned near the main character, completely independent from the thought cloud. Its tail clearly points toward the main character.
Exact Korean dialogue:
"응, 좋아"
Use bold, thick lettering with prominent strokes and excellent readability. Keep the text fully visible inside the speech bubble.
[VISUAL STRUCTURE]
the thought cloud and speech bubble must remain completely separate. The thought cloud contains exactly three excited chibi characters, while the speech bubble contains only the spoken dialogue.
Emphasize the contrast between the main character's outwardly calm demeanor and their secretly overjoyed inner feelings. Keep all elements clearly separated, balanced, and visually organized. No additional characters, no duplicated chibis.`, tags:["가로 추천","속마음"]},
  {id:"prompt-012", title:"늦는 건 봐줄테니까 꼭 오기야", description:"의상과 글자가 지정되어 있으니 편히 수정해주세요.", category:"prompt", image:"assets/images/PROMPT12.PNG", text:`[COMPOSITION]
a stylish three-panel editorial collage layout with three distinct sections:
LEFT PANEL:
one large, tall vertical panel occupying the entire left side. Full-body character standing outdoors, casually leaning against a wall or fence, looking directly at the viewer with a bright, welcoming smile while waving with one hand. Holding a smartphone in the other hand.
RIGHT TOP PANEL:
a smaller rectangular portrait panel showing the same character's face and shoulders in close-up, smiling brightly and warmly at the viewer.
RIGHT BOTTOM PANEL:
a smaller rectangular panel featuring a close-up of a smartphone screen. The phone display shows a simple memo app interface, resembling a clean digital notepad. Include the exact Korean text inside the memo app:
"언제 오지..?"
The text should look casually handwritten within the memo screen, with a minimal and natural note-taking app design.
[PANEL LAYOUT]
three panels arranged with generous white negative space between them. Clean white margins separating each section, not tightly packed together. The panels should have slightly varied sizes while maintaining a balanced editorial composition.
[OVERLAPPING ELEMENTS]
the character naturally breaks through the panel boundaries, with parts of their body extending beyond the rectangular frames and overlapping onto the surrounding white space. Create a layered paper-collage effect, as if the character is popping out of the panels. Keep the overlaps intentional and visually clean.
[OUTFIT]
casual university student fashion:
wide-fit blue denim jeans
fitted gray ribbed tank top
loose white button-up shirt worn open
black backpack hanging from one shoulder
burgundy baseball cap hanging from the right-side belt loop of the jeans, attached directly by threading the belt loop through the cap's open rear adjustment strap. The cap dangles naturally at the right hip.
[VISUAL DETAILS]
all three panels feature the same character with consistent appearance and outfit. Maintain generous white space around the panels and overlapping character elements. Clear panel separation, playful layered composition, balanced spacing, no clutter, no extra characters.`, tags:["세로 추천","지각"]},
  {id:"prompt-013", title:"나, 바다가 너무 보고싶어 🌊", description:"의상 지정되어있으니 편히 수정해주세요.", category:"prompt", image:"assets/images/PROMPT13.png", text:`[SCENE]
an elegant luxurious bathroom, a large bathtub, magnificent floor-to-ceiling window behind the bathtub, long flowing curtains, a small decorative globe on the windowsill.
[CHARACTER]
wearing a loose white button-up shirt, completely soaked wet clothes, drenched hair with wet strands falling naturally.
[POSE & EXPRESSION]
partially submerged in the bathtub, one arm draped over the bathtub rim, upper body leaning against the edge. Head tilted and resting on the arm, gazing down at the hand with a vacant, hollow expression.
[WATER]
deep blue-emerald water with cool sapphire undertones, luminous translucent surface gradually fading into dark midnight blue depths, seemingly bottomless, bathtub floor completely invisible. Faint distant silhouettes of jellyfish and fish beneath the water. Crimson flower petals and long slender vine leaves floating on the surface.
[OVERFLOWING WAVES]
immense amounts of water overflowing from the bathtub, spilling over its edges in dramatic rolling wave formations, curling ocean-like crests, flowing translucent waves cascading down the bathtub and spreading across the floor.
[CAMERA & LIGHTING]
high-angle view from above, soft natural window light, cool blue reflections, surreal dreamlike atmosphere, profound emptiness and loneliness.`, tags:["가로 추천","욕조","바다","파도"]},
  {id:"prompt-014", title:"마법 소녀/소년님, 팬분들이 굿즈를 내놓으라고 성화를...", description:"", category:"prompt", image:"assets/images/PROMPT14.PNG", text:`[ART STYLE]
cute stylized character illustration, subtle cartoon deformation, charming and playful illustration style, slightly exaggerated expressive features, balanced natural human anatomy, neither realistic nor super-deformed SD chibi
[CHARACTER PROPORTIONS]
natural human body proportions, normally proportioned head, torso, arms and legs, moderately stylized anatomy, naturally slim limbs, balanced body silhouette, gently simplified anatomy, no exaggerated body deformation, no chubby limbs, no oversized head
[COMPOSITION]
one single character prominently centered, entire body fully visible from head to toe, full-body view, character occupying the main central area, presented as one large decorative die-cut sticker, thick clean white sticker outline, no cropped body parts
[POSE]
dynamic and expressive action poses, varied lively body movements, magical action poses, jumping, spinning, floating, dancing, leaning dramatically, reaching outward, playful mid-air poses, energetic gestures, asymmetrical arm and leg positions, tilted body angles, flowing costume ribbons, dynamic silhouettes, each pose visually distinct and spontaneous, avoid stiff standing poses and repetitive poses
[OUTFIT]
elaborate magical girl / magical boy fantasy costume, whimsical magical transformation outfit, decorative short jacket, elegant puff sleeves, layered frills, oversized ribbons and bows, fitted waist, decorative shorts, star and heart motifs, delicate lace details, ornate trims, cute fantasy boots, charming magical accessories, unique and elaborate costume design
[COLORING]
soft pastel color palette, pastel pink, powder blue, pale lavender, mint green, butter yellow, flat pastel color fills, clean solid colors, uniform color blocks, no shading, no gradients, no cast shadows, no realistic lighting
[STICKER DECORATIONS]
magical wand stickers, miniature magic staffs, sparkling stars, cute hearts, crescent moons, tiny diamonds, magical sparkles, ribbons, bows, clouds, magical symbols, tiny face-only stickers of the same character in various expressions, scattered around the central character, varied sizes, individual thick white die-cut sticker outlines
[OVERALL MOOD]
adorable, kitschy, playful, whimsical, colorful, charming magical fantasy aesthetic, collectible sticker collage design`, tags:["세로 추천","마법 소녀","마법 소년","스티커"]},
  {id:"prompt-015", title:"이 음율이 들리면 날 기억해줄래? 🎵", description:"", category:"prompt", image:"assets/images/PROMPT15.png", text:`[COMPOSITION]
upper-body focused composition, medium close-up, character sitting on the wooden railing of a traditional Korean pavilion, both hands and the entire wooden wind instrument clearly visible, instrument prominently displayed in the foreground
[POSE]
actively playing a traditional Korean wooden flute, holding the flute horizontally with BOTH HANDS, left and right hands visibly gripping the instrument, fingers positioned over the finger holes, flute firmly placed against the lips, cheeks subtly engaged while blowing, unmistakable flute-playing posture, both hands occupied with the instrument, instrument extending visibly across the chest, do not hold unrelated objects, do not leave hands empty
[INSTRUMENT]
large traditional Korean bamboo daegeum flute, long cylindrical natural bamboo body, clearly visible bamboo nodes and natural wood grain, traditional handcrafted wooden instrument, prominent and unmistakable shape, held horizontally at the mouth, realistic instrument proportions, no metallic parts, no modern plastic
[EXPRESSION]
melancholic and vacant expression, hollow distant gaze, unfocused eyes, quiet sadness, emotionally detached expression
[OUTFIT]
elegant traditional Korean hanbok, refined jeogori, flowing wide sleeves, delicate traditional ornaments, graceful silk fabric
[BACKGROUND]
traditional Korean pavilion with wooden pillars and curved tiled roof, distant muted landscape
[WIND EFFECTS]
strong flowing breeze, delicate white snowflakes and flower petals swirling together through the air, petals and snow drifting across the foreground, wind blowing the hanbok sleeves and loose fabric
[ATMOSPHERE]
poetic melancholy, profound loneliness, quiet emptiness, wistful and ethereal atmosphere, muted colors, cinematic traditional oriental scenery`, tags:["가로 추천","동양풍","악기"]},
  {id:"prompt-016", title:"자- 세상에서 자기가 제일 멋있다는 듯이 📷✨", description:"", category:"prompt", image:"assets/images/PROMPT16.png", text:`[COMPOSITION]
wide horizontal composition, landscape orientation, stylish fashion editorial illustration, three-quarter body shot, character positioned slightly off-center, dynamic asymmetrical composition, playful graphic design elements, visually striking layout
[POSE]
sitting casually on the edge of a chair, leaning backward slightly, one arm resting loosely over the chair back, the other hand casually playing with a dangling accessory, relaxed confident posture, slightly tilted head, effortless playful attitude
[OUTFIT]
quirky kitschy street fashion, oversized black and white color-blocked cropped jacket, asymmetrical layered inner shirt, loose striped necktie, decorative safety pins, colorful enamel badges, playful graphic patches, layered belts, silver chain accessories, black fingerless gloves, unusual geometric accessories, vivid cobalt blue and bright yellow accents, fashionable but unconventional styling
[ACCESSORIES]
mismatched silver earrings, playful star-shaped accessories, small yellow charms, colorful plastic rings, decorative clips, quirky graphic motifs, subtle punk-inspired details
[BACKGROUND]
clean graphic studio background, bold geometric shapes, checkerboard patterns, scattered stars, playful doodles, abstract pop-art elements, contrasting black, white, vivid blue and yellow color palette
[VISUAL STYLE]
high-quality Japanese anime illustration, vivid crisp colors, polished semi-lineart, stylish fashion illustration, clean details, expressive composition, kitschy pop aesthetic`, tags:["가로 추천","펑키"]},
  {id:"prompt-017", title:"어디까지 알아보고 오셨죠?", description:"프롬포트가 다소 깁니다", category:"prompt", image:"assets/images/PROMPT17.png", text:`[COMPOSITION]
wide horizontal composition, landscape orientation, front-facing three-quarter view of an opened rectangular merchandise gift box, side-opening hinged packaging with the left flap opened outward, the entire inner box clearly visible, fixed and carefully organized merchandise layout, each item placed in a specific dedicated position, balanced spacing, no overlapping products
[PACKAGE STRUCTURE]
sturdy rectangular collectible merchandise box, side-opening design that opens horizontally from the left, NOT a top-opening box, NOT a plastic bag, wide rectangular interior with custom compartments and printed decorative lining, premium limited-edition character merchandise packaging
[FIXED MERCHANDISE LAYOUT]
LEFT SIDE: one tumbler placed vertically in a tall dedicated compartment, occupying the leftmost section, the center of the tumbler decorated with a cute chibi face sticker of the character
UPPER CENTER: one slim silver floral metal bookmark placed vertically, decorated with delicate flowers and small dangling ornaments
UPPER RIGHT CENTER: two separate portrait-oriented photo cards placed side by side, both featuring the character in normal body proportions, first card showing a V-sign pose, second card showing a cheek-poking pose
CENTER LOWER: one full-body chibi acrylic keyring, placed vertically beneath the bookmark, with a visible metal ring and attachment
LOWER RIGHT: one horizontally oriented postcard featuring the character in normal body proportions, full-body illustration in a unique kitschy outfit
[TUMBLER DESIGN]
character-themed tumbler, cute chibi face illustration displayed as a centered sticker, clean and attractive merchandise design
[KEYRING DESIGN]
full-body chibi character illustration, clearly exaggerated small chibi proportions, cute acrylic charm, decorative metal attachment
[PHOTO CARD DESIGN]
two distinct individual portrait photo cards, normal character proportions, first illustration making a V-sign, second illustration poking one cheek with a finger, coordinated card borders and small decorative graphic accents
[POSTCARD DESIGN]
one horizontal postcard, normal character proportions, full-body character illustration, fashionable kitschy styling, charming graphic composition, decorative typography and small illustrations
[BOOKMARK DESIGN]
slender silver metal bookmark, delicate floral ornaments, tiny decorative charms, elegant metallic finish, intricate but refined detailing
[DECORATIVE PACKAGING]
cute and tasteful kitschy packaging design, small stars, tiny hearts, flower motifs, ribbons, scattered sparkles, miniature sticker graphics, playful patterned borders, subtle checkerboard accents, tiny decorative labels and ornamental typography, coordinated colors, decorations concentrated around the edges and empty spaces, not excessive, merchandise remains the main focus
[BACKGROUND]
custom printed inner box lining, soft coordinated pastel colors with a few vivid accent colors, charming collectible gift-box aesthetic, neat and polished presentation
[VISUAL STYLE]
high-quality Japanese anime merchandise illustration, professional product packaging mockup, crisp clean details, polished product presentation, cute kitschy graphic design, harmonious composition, carefully arranged collectible goods, visually appealing and uncluttered`, tags:["가로 추천","굿즈"]},
  {id:"prompt-018", title:"알아서 좀 가져가면 안되니", description:"", category:"prompt", image:"assets/images/PROMPT18.PNG", text:`[COMPOSITION]
single character, full-body illustration, entire body visible, sitting lazily on a Christmas sleigh, cinematic wide composition
[POSE]
sitting deeply relaxed in the sleigh, legs casually crossed, leaning back with a completely careless posture, one hand loosely holding a lit cigarette near the mouth, the other arm resting casually on the sleigh
[OUTFIT]
disheveled and loosely worn Santa Claus outfit, vivid red Santa clothing with soft white fur trim, traditional Santa coat worn almost completely unbuttoned and loosely hanging open, deliberately sloppy and rebellious styling
for female characters: wide open neckline, exposed collarbones, visible cleavage, loosely draped Santa coat revealing the upper chest
for male characters: deeply unbuttoned Santa coat, exposed upper chest and collarbones, loosely hanging lapels
messy Santa hat tilted casually on the head, carelessly styled holiday outfit
[EXPRESSION]
extremely bored and apathetic expression, half-lidded languid eyes, tired and indifferent gaze, the look of someone who cannot be bothered with anything
[PROPS]
enormous red Santa gift sack placed beside the character on the sleigh, oversized bulging fabric sack filled with presents, cigarette smoke drifting lazily around the body, thin trails of smoke floating through the air
[BACKGROUND]
beautiful enormous luminous full moon dominating the night sky, deep violet and muted blue atmospheric clouds, dreamy midnight sky, subtle stars scattered across the sky
[LIGHTING]
beautiful cool moonlight falling directly across the face, softly illuminating facial features, pale silver-blue highlights on hair and clothes, gentle moonlit rim lighting, subtle contrast between the cool moonlight and the vivid red Santa outfit
[ATMOSPHERE]
mysterious dreamy Christmas night, surreal and slightly decadent atmosphere, rebellious holiday aesthetic, lazy midnight solitude, beautiful ethereal moonlight, cinematic and atmospheric scenery
[VISUAL STYLE]
highly detailed anime illustration, luminous colors, delicate lighting, rich atmospheric depth, beautiful color contrast, polished illustration`, tags:["가로 추천","불량 산타","담배"]},
  {id:"prompt-019", title:"숨, 쉬고 싶어?", description:"", category:"prompt", image:"assets/images/PROMPT19.png", text:`[COMPOSITION]
single character, full-body illustration, slightly low camera angle, dramatic perspective, character positioned low in the frame, looking upward toward someone standing in front of them, one additional hand entering the frame from outside, strong visual focus on the character's face, neck and upper body
[OUTFIT]
revealing elegant maid outfit, fitted black and white maid dress, tight corset-style bodice accentuating the waist and bust, deep neckline, exposed shoulders, open cutout details around the waist and sides, short frilled skirt, delicate white lace trim, black thigh-high stockings with garter straps, small maid headpiece, decorative ribbons and bows, slightly disheveled clothing
[POSE]
kneeling on the floor with knees spread apart, upper body instinctively recoiling backward from the pressure, shoulders raised and tense, one hand desperately clutching the wrist gripping their throat, the other hand bracing against their own thigh, head tilted slightly backward
[INTERACTION]
a large hand entering from outside the frame, tightly gripping and forcefully squeezing the character's throat, fingers firmly pressing into the soft flesh on both sides of the neck, clearly visible indentations where each finger presses into the skin, visibly compressed and displaced neck flesh, skin and soft tissue bulging slightly around the fingers, deep pressure marks beneath the fingertips, thumb firmly pressing into the side of the throat, realistic skin deformation under the grip, strong contrast between the gripping hand and compressed neck, no visible second character
[EXPRESSION]
severely strained expression, face flushed deep red from intense distress, noticeably reddened cheeks and ears, mouth wide open in a desperate attempt to gasp for air, lips trembling, brows tightly knitted, eyes watering with tears, strained unfocused gaze looking upward, tense facial muscles, visibly struggling to breathe, desperate breathless expression
[DETAILS]
visible tension in the neck muscles, flushed reddish skin around the compressed throat, subtle creases and folds in the skin caused by the pressure, strained posture, trembling hands
[BACKGROUND]
dimly lit luxurious room, dark wooden floor, elegant interior, soft shadows, subtle decorative details, uncluttered background
[LIGHTING]
dramatic warm lighting, soft highlights along the character's face and exposed skin, gentle shadows beneath the chin, cinematic contrast
[ATMOSPHERE]
intense dramatic tension, provocative composition, power imbalance, dark intimate atmosphere, alluring yet unsettling mood
[VISUAL STYLE]
exquisite anime illustration, refined linework, delicate shading, detailed fabric textures, beautiful anatomy, expressive eyes, polished rendering, cinematic composition`, tags:["세로 추천","불미","강압"]},
  {id:"prompt-020", title:"무슨 맛이 좋아? (SWEETY ver)", description:"", category:"prompt", image:"assets/images/PROMPT20.png", text:`[COMPOSITION]
fashion editorial poster, full-body character as the central focus, sophisticated magazine cover layout, elegant yet playful pose, dynamic composition, character prominently separated from the background
[OUTFIT]
high-fashion strawberry dessert inspired magical girl costume, soft strawberry pink and creamy white color scheme, fitted sweetheart neckline mini dress, sculpted corset-inspired bodice, delicate whipped-cream-like white ruffle trim, short voluminous layered bubble skirt resembling a strawberry cream cake, translucent pale pink puff sleeves, glossy strawberry-shaped waist ornament, tiny strawberry embroidery, delicate satin ribbons, pearl embellishments, sheer white thigh-high stockings with tiny strawberry motifs, elegant pink platform Mary Jane shoes, refined dessert-inspired styling, beautifully structured silhouette
[ACCESSORIES]
magical wand topped with a glossy strawberry-shaped crystal, translucent pink heart gemstone, tiny candy charms, delicate pearl accessories, miniature wrapped sweets, strawberry-shaped earrings
[BACKGROUND]
luxurious kitschy strawberry candy editorial backdrop, oversized glossy strawberries, sculptural whipped cream decorations, giant pink and white spiral lollipops, translucent hard candies, floating strawberry gummies, pastel candy spheres, strawberry milk splashes, decorative candy wrappers, piped cream swirls, pink and white checkerboard patterns, large bold typography spelling "SWEETY", smaller editorial captions and decorative graphic typography, carefully arranged magazine layout
[CHARACTER OUTLINE]
crisp thick white sticker-like outline surrounding the entire character silhouette, clean continuous white border, clearly separating the character from the background, subtle white outer glow, polished cutout effect, precise contour around hair, clothing and accessories
[GRAPHIC DESIGN]
high-end fashion magazine editorial, playful strawberry dessert campaign, oversized glossy typography, small decorative labels, editorial text placements, subtle halftone textures, tiny strawberry icons, clean graphic frames, balanced negative space, sophisticated commercial poster design
[COLOR PALETTE]
strawberry pink, whipped cream white, vivid strawberry red, pale blush pink, soft vanilla cream
[LIGHTING]
bright commercial studio lighting, glossy highlights, soft diffused shadows, luminous candy-like reflections, delicate highlights on satin and translucent fabrics
[ATMOSPHERE]
sweet, fashionable, playful, luxurious candy advertisement, dreamy strawberry cream fantasy, sugary and charming
[VISUAL STYLE]
exquisite anime fashion illustration, polished magazine campaign aesthetic, retro Japanese pop art, crisp graphic composition, glossy textures, vibrant pastel rendering, professional editorial poster`, tags:["세로 추천","화보","달달"]},
  {id:"prompt-021", title:"무슨 맛이 좋아? (SALTY ver)", description:"", category:"prompt", image:"assets/images/PROMPT21.png", text:`[COMPOSITION]
fashion editorial poster, full-body character as the central focus, sophisticated fantasy magazine cover layout, elegant dynamic pose, holding a magical wand prominently in one hand, flowing cape creating a dramatic silhouette, character prominently separated from the background
[OUTFIT]
high-fashion sea salt inspired magical boy costume, icy blue, pure white and metallic silver color scheme, fitted white military-inspired magical jacket with elaborate silver embroidery, high collar, decorative crystalline buttons, asymmetrical shoulder cape with translucent pale blue lining, elegant layered white waistcoat, fitted inner shirt with an open collar, high-waisted tailored wide-leg trousers, ornate silver waist harness, translucent flowing fabric panels attached to the waist, delicate snowflake-like lace patterns, crystal embellishments, silver chains, knee-high white boots with metallic details, sophisticated magical prince silhouette
[ACCESSORIES]
ornate magical wand with a large floating translucent blue crystal at its tip, intricate silver filigree around the wand, suspended miniature salt crystals, glowing celestial orb, silver star-shaped earrings, crystal pendant, magical rings, delicate metallic charms
[BACKGROUND]
kitsch oceanic magical wonderland, enormous translucent salt crystals, floating crystalline stars, oversized pretzels, sparkling salt flakes suspended in the air, magical circular runes beneath the character's feet, swirling pale blue magical currents, luminous ocean waves, floating glass spheres, sparkling sea foam, icy blue and white checkerboard patterns, large bold typography spelling "SALTY", smaller editorial captions and decorative graphic typography
[MAGICAL EFFECTS]
glowing pale blue magical circles, floating salt crystals orbiting the wand, shimmering crystalline particles, translucent magical ribbons, delicate silver sparks, luminous magical energy spiraling around the character
[CHARACTER OUTLINE]
crisp thick white sticker-like outline surrounding the entire character silhouette, clean continuous white border, clearly separating the character from the background, subtle white outer glow, polished cutout effect, precise contour around hair, clothing, cape and accessories
[GRAPHIC DESIGN]
high-end magical boy fashion editorial, fantasy magazine campaign, oversized glossy typography, small decorative labels, editorial text placements, subtle halftone textures, salt crystal graphic motifs, clean geometric frames, balanced negative space, sophisticated commercial poster design
[COLOR PALETTE]
icy blue, cobalt blue, pure white, metallic silver, pale aqua, deep navy
[LIGHTING]
bright cool-toned commercial studio lighting, luminous magical highlights, crystalline reflections, soft diffused shadows, shimmering silver accents
[ATMOSPHERE]
mysterious, refreshing, elegant, magical, whimsical oceanic fantasy
[VISUAL STYLE]
exquisite anime illustration, elaborate magical character design, polished fashion magazine campaign, retro Japanese pop art, intricate fantasy costume details, glossy crystal rendering, professional editorial poster`, tags:["세로 추천","화보","짭잘"]},
  {id:"prompt-022", title:"무슨 맛이 좋아? (BITTER ver)", description:"", category:"prompt", image:"assets/images/PROMPT22.png", text:`[COMPOSITION]
fashion editorial poster, full-body character as the central focus, sophisticated luxury magazine cover layout, elegant confident pose, graceful posture, dramatic yet balanced composition, character prominently separated from the background
[OUTFIT]
high-fashion dark chocolate inspired magical girl costume, rich espresso brown and deep cocoa color scheme, fitted off-shoulder mini dress, structured corset bodice with delicate sweetheart neckline, sculptural asymmetrical mini skirt resembling flowing melted chocolate, layered dark satin fabric, delicate black lace inserts, translucent cocoa-brown puff sleeves, glossy chocolate-like waist ornament, tiny golden embellishments, delicate ribbon details, fine antique gold embroidery, sheer dark brown thigh-high stockings, elegant chocolate brown platform heels, sophisticated luxurious silhouette
[ACCESSORIES]
ornate golden magical wand topped with a dark chocolate gemstone, miniature espresso cup charm, cocoa bean earrings, delicate gold chains, glossy chocolate truffle ornaments, tiny crystal droplets
[BACKGROUND]
luxurious dark chocolate editorial backdrop, oversized broken dark chocolate bars, flowing melted chocolate ribbons, sculptural chocolate curls, glossy cocoa butter swirls, floating cocoa beans, miniature chocolate truffles, espresso splashes, scattered cocoa powder, golden sugar crystals, dark brown and cream checkerboard patterns, large bold typography spelling "BITTER", smaller elegant editorial captions and decorative graphic typography, carefully arranged luxury magazine layout
[CHARACTER OUTLINE]
crisp thick white sticker-like outline surrounding the entire character silhouette, clean continuous white border, clearly separating the character from the dark background, subtle white outer glow, polished cutout effect, precise contour around hair, clothing and accessories
[GRAPHIC DESIGN]
luxury chocolate fashion campaign, sophisticated editorial typography, oversized elegant lettering, small gold decorative labels, subtle halftone textures, chocolate-inspired graphic motifs, refined magazine layout, delicate gold framing elements, balanced negative space, premium commercial poster design
[COLOR PALETTE]
dark cocoa brown, espresso black, bittersweet chocolate, muted caramel, antique gold, ivory cream
[LIGHTING]
dramatic luxury studio lighting, rich glossy highlights, warm golden reflections, soft directional shadows, subtle highlights on chocolate-like surfaces and satin fabric
[ATMOSPHERE]
bittersweet, sophisticated, mysterious, elegant, indulgent luxury, dark chocolate fantasy
[VISUAL STYLE]
exquisite anime fashion illustration, high-end luxury magazine campaign, refined retro pop art, intricate fabric rendering, glossy chocolate textures, elegant graphic composition, polished commercial editorial poster`, tags:["세로 추천","화보","쓴"]},
  {id:"prompt-023", title:"무슨 맛이 좋아? (SOUR ver)", description:"", category:"prompt", image:"assets/images/PROMPT23.png", text:`[COMPOSITION]
fashion editorial poster, full-body character as the central focus, refreshing contemporary fashion magazine cover layout, lively casual pose, playful body language, dynamic yet sophisticated composition, holding an ornate magical wand prominently in one hand, character prominently separated from the background
[OUTFIT]
high-fashion citrus soda inspired magical boy costume, bright lemon yellow and vivid lime green color scheme, cropped sporty magical jacket with elegant gold piping, decorative high collar, asymmetrical short cape with translucent lime green lining, fitted white waistcoat with ornamental buttons, high-waisted tailored trousers, contrasting lime green side panels, asymmetrical waist belt, translucent lemon-yellow fabric sash, elaborate gold buckles, tiny citrus embroidery, star-shaped shoulder ornaments, white gloves with lime green accents, stylish white ankle boots with golden details, youthful and flamboyant magical prince silhouette
[ACCESSORIES]
ornate magical wand topped with a large glowing lemon-shaped crystal, delicate golden filigree wand handle, floating miniature citrus slices, translucent green gemstone, celestial pocket watch, tiny star charms, decorative magical rings, miniature soda bottle charm
[BACKGROUND]
kitsch citrus magical wonderland, enormous floating lemon and lime slices, oversized translucent yellow crystals, floating citrus candies, giant striped drinking straws, fizzy soda bubbles, sparkling juice splashes, floating magical playing cards, geometric magical portals, luminous lemon-yellow magical circles, yellow and lime green checkerboard patterns, large bold typography spelling "SOUR", smaller playful editorial captions and decorative graphic typography, carefully arranged magazine layout
[MAGICAL EFFECTS]
glowing lemon-yellow magical circles, floating citrus slices orbiting the wand, sparkling lime-green magical particles, translucent magical ribbons, luminous soda bubbles, swirling trails of golden magical energy, tiny glowing stars
[CHARACTER OUTLINE]
crisp thick white sticker-like outline surrounding the entire character silhouette, clean continuous white border, clearly separating the character from the background, subtle white outer glow, polished cutout effect, precise contour around hair, clothing, cape and accessories
[GRAPHIC DESIGN]
high-end magical boy fashion editorial, playful citrus fantasy campaign, oversized glossy typography, small decorative labels, editorial text placements, subtle halftone textures, citrus graphic motifs, clean geometric frames, balanced negative space, sophisticated commercial poster design
[COLOR PALETTE]
lemon yellow, lime green, milky white, vivid citrus green, pale gold, soft silver
[LIGHTING]
bright commercial studio lighting, vivid luminous highlights, sparkling reflections on translucent materials, soft diffused shadows, glowing magical effects
[ATMOSPHERE]
cheerful, mischievous, refreshing, whimsical, energetic magical fantasy
[VISUAL STYLE]
exquisite anime illustration, elaborate magical character design, polished fashion magazine campaign, retro Japanese pop art, intricate fantasy costume details, glossy candy textures, vibrant citrus rendering, professional editorial poster`, tags:["세로 추천","화보","신"]},
  {id:"prompt-024", title:"무슨 맛이 좋아? (SPICY ver)", description:"", category:"prompt", image:"assets/images/PROMPT24.png", text:`[COMPOSITION]
fashion editorial poster, full-body character as the central focus, bold high-fashion magazine cover layout, confident and energetic pose, dynamic flowing silhouette, dramatic perspective, character prominently separated from the background
[OUTFIT]
high-fashion spicy pepper inspired magical girl costume, vivid scarlet red and fiery orange color scheme, fitted red mini dress with a sculpted corset bodice, sharp asymmetrical neckline, dramatic off-shoulder sleeve design, layered short skirt with flowing flame-shaped fabric panels, glossy red satin and patent leather accents, translucent orange fabric inserts, decorative chili pepper shaped waist ornament, tiny flame embroidery, bold ribbon details, delicate metallic gold accents, sheer black thigh-high stockings, striking red platform boots, dramatic and stylish silhouette
[ACCESSORIES]
magical wand topped with a glowing red crystal, flame-shaped earrings, glossy red gemstone jewelry, miniature hot sauce bottle charm, tiny chili pepper ornaments, metallic gold accessories
[BACKGROUND]
luxurious kitschy spicy candy editorial backdrop, oversized glossy red chili peppers, sculptural swirling flames, floating hot sauce droplets, vivid red and orange candy spheres, spicy sauce splashes, scattered pepper seeds, oversized red lollipops, dynamic flame-shaped ribbons, red and orange checkerboard patterns, large bold typography spelling "SPICY", smaller energetic editorial captions and decorative graphic typography, carefully arranged magazine layout
[MAGICAL EFFECTS]
glowing red magical circles, swirling flame-shaped magical energy, floating chili pepper charms, sparkling orange magical particles, luminous red crystal fragments, fiery ribbons spiraling around the character
[CHARACTER OUTLINE]
crisp thick white sticker-like outline surrounding the entire character silhouette, clean continuous white border, clearly separating the character from the background, subtle white outer glow, polished cutout effect, precise contour around hair, clothing and accessories
[GRAPHIC DESIGN]
bold high-fashion editorial campaign, energetic pop-art typography, oversized lettering, small decorative labels, editorial text placements, subtle halftone textures, flame-inspired graphic motifs, dynamic graphic frames, balanced negative space, sophisticated commercial poster design
[COLOR PALETTE]
scarlet red, vivid orange, tomato red, warm cream, golden yellow, touches of deep burgundy
[LIGHTING]
dramatic commercial studio lighting, vivid warm highlights, glossy reflections on patent leather and satin, dynamic shadows, luminous orange and red reflections
[ATMOSPHERE]
fiery, daring, energetic, mischievous, bold, intense spicy fantasy
[VISUAL STYLE]
exquisite anime fashion illustration, polished magazine campaign aesthetic, retro Japanese pop art, crisp graphic composition, glossy textures, vibrant saturated rendering, professional editorial poster`, tags:["세로 추천","화보","매운"]},
  {id:"prompt-025", title:"야, 안놔?", description:"", category:"prompt", image:"assets/images/PROMPT25.jpg", text:`[COMPOSITION]
solo, high-angle shot, overhead three-quarter view, camera positioned above the character, looking diagonally downward, steep downward perspective, dynamic diagonal composition, character's head positioned toward the upper-left of the frame, body extending diagonally toward the lower-right, face tilted upward toward the camera, both upper body and bent knees visible, close perspective, an unseen person's arm and hand entering from the right edge of the frame
[OUTFIT]
elegant formal suit, neatly tailored suit jacket, fitted formal trousers
[POSE]
kneeling on both knees on the floor, both arms tightly bound together behind the back with thick rope, wrists secured firmly, shoulders pulled backward,
an unseen person's hand gripping an extremely thick handful of hair in a tightly clenched fist, fingers deeply buried in the hair and gripping firmly right against the scalp, palm pressed close to the back of the head, hair firmly trapped between the fingers, an extremely tight and forceful grip,
the hand suddenly yanking the hair backward with a sharp, violent jerk, head abruptly pulled far backward, upper body sharply thrown backward in reaction to the sudden force, torso dramatically arched backward, shoulders jerked backward, chest pushed upward, entire upper body visibly recoiling from the pull, knees remaining planted on the floor
[EXPRESSION]
extremely startled and flustered expression, eyes widened in sudden shock, eyebrows raised sharply, visibly startled gaze directed upward toward the camera, mouth falling open in surprise, flushed cheeks, caught completely off guard
[HAIR]
extremely messy and disheveled hair, violently tousled strands, hair scattered in different directions, hair pulled taut from the scalp toward the gripping fist, loose strands flying outward from the sudden yank, severely disturbed hairstyle
[MOTION]
sudden forceful backward yank, abrupt jerking movement, strong directional motion, pronounced backward recoil, visible tension in the pulled hair, dynamic motion lines emphasizing the instant of being sharply pulled, exaggerated sense of sudden impact
[BACKGROUND]
dimly lit indoor setting, dark understated surroundings, visible floor beneath the kneeling character, subtle shadows
[STYLE]
dramatic action illustration, cinematic lighting, strong perspective, detailed anime illustration`, tags:["세로 추천","묶음","밧줄"]},
  {id:"prompt-026", title:"현재 업데이트 중이니 전원을 꺼주시길 바랍니다 - ⭐", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT26.jpg", text:`[COMPOSITION]
entire image designed as a cute computer desktop screen, full-screen desktop interface illustration, wide horizontal composition, clean and well-organized layout, cohesive desktop wallpaper design
[MAIN CHARACTER]
one normal-proportioned character sitting casually in the background, nearly full-body visible, relaxed seated posture, positioned slightly toward the center, naturally integrated into the desktop wallpaper, not inside a separate window
[CHIBI CHARACTERS]
2-3 extremely tiny chibi versions of the same character, gathered along the bottom of the screen, each carrying oversized folders, documents and file icons on top of their heads, busily walking from one side to another, moving files around and organizing the desktop, tiny energetic poses, adorable hardworking expressions, clearly distinguishable individual chibi figures
[DESKTOP INTERFACE]
multiple floating application windows and interface panels scattered across the upper and middle portions of the screen, cute application shortcuts, folder icons, document previews, small file thumbnails, floating notification windows, rounded interface panels, miniature toolbar elements, neatly arranged desktop shortcuts, playful overlapping windows, small cursor icon
[INTERACTION & DETAILS]
chibi characters physically carrying and transporting desktop files, oversized icons balanced on their heads, some folders stacked in small piles, application windows floating above and around the seated character, visual connection between the desktop interface and the characters
[COLOR & STYLE]
clean white and pastel-colored desktop design, soft sky blue, pale lavender, light gray and subtle pink accents, minimal yet playful graphic design, cute polished anime illustration, crisp UI details, balanced spacing, charming digital workspace aesthetic`, tags:["가로 추천","컴퓨터","파일"]},
  {id:"prompt-027", title:"책장 속의 작은 마을🏘️", description:"의상이 지정되어 있지 않습니다.", category:"prompt", image:"assets/images/PROMPT27.jpg", text:`[COMPOSITION]
wide horizontal illustration, a large wooden bookshelf viewed from the front, multiple bookshelf compartments visible, a whimsical miniature village built inside the shelves, one character peeking over the top edge of the bookshelf and looking down at the tiny village
[ORIGINAL CHARACTER]
one original character from the prompt, face and hands visible above the bookshelf, leaning over the top edge and curiously observing the miniature village below, natural relaxed pose, preserve the original character's appearance
[BOOK VILLAGE]
a charming miniature village built entirely from books, stacked books forming house walls, overlapping hardcover books forming roofs, open books used as doors and windows, colorful book spines forming decorative walls, tiny balconies, cozy little rooms hidden between books
[STRUCTURES]
tiny ladders connecting different bookshelf compartments, rope bridges between book houses, miniature staircases, small platforms and balconies, little slides, bridges made from bookmarks
[CHIBI CHARACTERS]
many tiny simple chibi figures living throughout the book village, minimal generic designs unrelated to the original character's appearance, tiny black dot eyes, simple facial features, small rounded bodies, clear silhouettes, neat proportions, individually distinguishable poses, simple but well-defined shapes, small yet clearly recognizable, not overly deformed, not blurry or melted together, reading, sleeping, climbing ladders, peeking through book windows, chatting on balconies and having tiny tea parties
[DECORATIONS]
tiny glowing lamps, miniature flower pots, cushions, little mailboxes, hanging bookmarks, tiny teacups, miniature furniture, warm window lights, small curtains, decorative garlands and little personal belongings
[BACKGROUND]
cozy wooden bookshelf filled with colorful books, every compartment containing miniature houses and tiny activities, warm ambient lighting, subtle floating dust particles, magical hidden-world atmosphere
[COLOR PALETTE]
warm wooden brown, cream, muted pastel colors, dusty blue, soft red, sage green, warm golden light
[ATMOSPHERE]
magical secret village, cozy miniature fantasy world, playful and whimsical, heartwarming storybook atmosphere
[VISUAL STYLE]
exquisite anime illustration, adorable small chibi figures, detailed miniature diorama aesthetic, polished delicate semi-lineart, intricate tiny props and architecture, charming storybook illustration`, tags:["가로 추천","소인국","마을","책장"]},
  {id:"prompt-028", title:"내일의 파도는 평화롭길. (PIRATE ver)", description:"", category:"prompt", image:"assets/images/PROMPT28.png", text:`[POSE]
holding a small transparent glass bottle up against the sunlight, examining the tiny rolled parchment inside, sunlight passing through the glass and illuminating the face, one elbow resting casually on the ship railing, head tilted slightly, a faint mischievous smile, relaxed carefree posture

[EXPRESSION]
curious, playful, quietly amused, a hint of adventurous excitement

[OUTFIT]
romantic fantasy pirate attire, loose ivory shirt with an open collar, deep ocean-blue waistcoat, elegant leather belts, antique gold ornaments, flowing fabric, intricate nautical accessories

[BACKGROUND]
wooden pirate ship deck, brilliant turquoise ocean stretching toward the horizon, crystal-clear sparkling waves, vivid cerulean sky, fluffy white clouds, distant tropical islands, fluttering sails and ropes, sunlight filtering through the glass bottle, scattered golden reflections, gentle sea breeze

[ATMOSPHERE]
dreamlike maritime adventure, sun-drenched summer afternoon, carefree romantic atmosphere, vivid turquoise and aquamarine palette, warm golden sunlight, sparkling highlights, whimsical storybook aesthetic`, tags:["가로 추천", "해적"]},
  {id:"prompt-029", title:"내일의 파도는 평화롭길. (NAVY ver)", description:"", category:"prompt", image:"assets/images/PROMPT29.png", text:`[POSE]
leaning over an elegant wooden navigation table, one hand resting beside an unfolded antique nautical chart, the other holding a delicate brass compass, tracing a route across the map with one finger, slightly leaning forward, gaze focused on the chart, composed and thoughtful posture

[EXPRESSION]
serene, contemplative, quietly confident, subtle gentle expression

[OUTFIT]
elegant ivory-white naval officer uniform, refined deep navy accents, intricate gold epaulettes, ornamental gold buttons, high collar, tailored silhouette, white gloves, flowing long coat

[BACKGROUND]
open navigation deck of a majestic white naval sailing ship, expansive panoramic view of brilliant sapphire and turquoise ocean, clear luminous blue sky, soft drifting white clouds, enormous white sails glowing in sunlight, antique brass telescope, compass and navigation instruments, delicate sea breeze moving loose papers on the chart table

[ATMOSPHERE]
elegant nautical fantasy, tranquil sunlit afternoon, refined and majestic atmosphere, pristine white and sapphire-blue palette, cool ocean reflections, soft luminous lighting, classical maritime romance`, tags:["가로 추천","해군"]},
  {id:"prompt-030", title:"정말 안 먹어줄거야?ㅜㅜ ....정말?", description:"캐릭터 1이 울고 있는 친구입니다.", category:"prompt", image:"assets/images/PROMPT30.png", text:`[CHARACTER 1 - APPEARANCE]
(Insert Character 1's appearance here)
Chibi version only, maintain consistent appearance throughout all panels.

[CHARACTER 2 - APPEARANCE]
(Insert Character 2's appearance here)
Chibi version only, maintain consistent appearance throughout all panels.
Never mix the appearances of the two characters.

[COMPOSITION]
three-panel vertical comic strip, exactly three stacked horizontal panels, clear panel divisions, sequential storytelling, both characters in consistent chibi proportions.

[PANEL 1 - COOKING]
Character 1 only, no other characters present, standing beside a kitchen counter, shown in side profile, carefully scooping strange unidentified ingredients into a bowl using a tiny shovel-shaped scoop, bizarre colorful ingredients, strange cooking utensils, diligently preparing a suspicious dish, innocent focused expression.

[PANEL 2 - OFFERING]
Character 1 only, holding a bowl with both hands and extending it directly toward the viewer, proudly presenting a bizarre and extremely unappetizing concoction, unnatural neon green and purple colors, thick slimy texture, strange floating chunks, bubbling surface, ominous green smoke rising from the bowl, faint eerie glow, suspicious mysterious food, exaggerated foreshortening, bowl prominently enlarged in the foreground, hopeful expression, expectant eyes.

[PANEL 3 - INTIMIDATION]
Character 2 in chibi form, standing prominently in the foreground behind the table, one hand firmly planted on the tabletop, leaning forward intimidatingly, other hand extending a spoonful of the bizarre concoction directly toward the viewer, strange neon-colored goo dripping from the spoon, wisps of eerie smoke rising from the food, terrifyingly menacing posture, upper half of the face obscured by deep black shadows, heavily darkened eye area, sinister wide grin, piercing intimidating gaze, expression demanding the viewer to eat the food.

Character 1 hiding directly behind Character 2, only the head and a small portion of the body peeking out from behind Character 2, visibly crying, large tears streaming down both cheeks, trembling lips, frightened watery eyes, timidly looking toward the viewer.

[POSE]
Panel 1: Character 1 standing at the kitchen counter, carefully scooping ingredients into a bowl with a small shovel-shaped scoop.
Panel 2: Character 1 extending the finished dish toward the viewer with both hands.
Panel 3: Character 2 leaning over the table, one palm pressed firmly against the tabletop, other arm stretched forward holding a spoon toward the viewer. Character 1 hiding behind Character 2, peeking out from the side.

[EXPRESSION]
Character 1: innocent concentration in the first panel, hopeful anticipation in the second panel, terrified crying expression in the third panel.
Character 2: extremely menacing expression, sinister wide grin, intimidating gaze, dark oppressive presence.

[OUTFIT]
Character 1: cute casual homewear, oversized cozy sweatshirt, simple comfortable bottoms.
Character 2: neat dark-colored casual outfit, simple but slightly intimidating styling.

[BACKGROUND]
Simple cozy home kitchen, kitchen counter, dining table, a few cooking utensils, minimal furniture, clean uncluttered interior, consistent kitchen setting across all three panels.

[CAMERA & COMPOSITION]
Panel 1: side-view medium shot focused on Character 1 and the cooking bowl.
Panel 2: frontal view, bowl pushed close to the camera, strong foreground emphasis.
Panel 3: frontal medium shot, Character 2 dominating the foreground, spoon prominently enlarged through foreshortening, table visible in the foreground, Character 1's tearful face peeking out from behind Character 2.

[MOOD & STYLE]
absurd dark comedy, cute chibi characters contrasted with exaggerated horror-comedy expressions, intimidating manga gag aesthetic, dramatic black facial shadows, expressive visual storytelling, playful psychological horror parody, clean anime coloring, readable comic panels, uncluttered composition.`, tags:["세로 추천","괴식"]},
  {id:"prompt-031", title:"이 정도면 돈 줄만 하지 않나.", description:"", category:"prompt", image:"assets/images/PROMPT31.png", text:`[POSE] sitting casually on a gaming chair, one knee raised with one foot resting on the chair seat, the other leg relaxed, one arm casually draped over the raised knee, holding a cigarette loosely between the fingers, relaxed slouching posture, slightly leaning back, looking toward the computer camera
[EXPRESSION] bored and nonchalant expression, half-lidded eyes, slightly tired gaze, subtle unimpressed look, relaxed mouth, effortlessly cool and lazy attitude
[OUTFIT] strapless tube-style Christmas mini dress (no shoulder straps), short red and white dress, fitted silhouette, fluffy white fur trim along the top and hem, very short hemline, red ribbon tied around the neck, one long elegant red glove with white fur trim reaching up to the elbow on one arm only (asymmetrical single-glove styling), stylish and slightly provocative holiday outfit
[ACCESSORIES] glowing over-ear gaming headset, luminous LED accents, sleek glossy finish, subtle colorful light reflections, comfortable streaming headset with microphone attachment
[BACKGROUND] dark cozy bedroom, personal gaming and streaming setup, decorated Christmas tree in the background, wrapped Christmas presents beneath the tree, warm fairy lights, small Christmas decorations, festive indoor holiday atmosphere, computer desk, gaming equipment, softly illuminated room
[LIGHTING] dark ambient room lighting, cool blue and purple monitor glow illuminating the character’s face and body, computer screen light as the main light source, warm golden Christmas tree lights in the background, subtle colored reflections from the glowing headset, cinematic contrast between cool and warm lighting
[CAMERA & COMPOSITION] camera positioned on top of the computer monitor, slightly elevated webcam perspective, looking toward the seated character, medium-full shot, natural webcam framing, raised knee and visible underwear clearly shown, casual candid streaming screenshot composition, computer-monitor perspective
[MOOD & STYLE] late-night Christmas livestream atmosphere, cozy but slightly moody, relaxed indoor Christmas celebration, effortlessly stylish, modern internet streamer aesthetic, cinematic anime illustration, detailed lighting, polished rendering, gender-neutral character`, tags:["가로 추천","불미","크리스마스","방송인"]},
  {id:"prompt-032", title:"우리의 크리스마스는 여름이야!", description:"", category:"prompt", image:"assets/images/PROMPT32.png", text:`[POSE]
dynamic full-body summer pose, body leaning playfully to one side, one leg lifted with lively movement, one hand holding a tiny turtle mascot wearing a Santa hat, the other hand playfully adjusting the Santa hat, flowing natural posture

[EXPRESSION]
bright cheerful smile, playful sparkling eyes, joyful and carefree expression

[OUTFIT]
festive summer swimsuit inspired by Christmas, cute Santa-themed swimsuit with white fluffy trim, playful red and white details, small Christmas ribbon accents, Santa hat, lightweight beachwear accessories, summery and comfortable design

[CHARACTERS & DECORATIONS]
one main character in normal body proportions, accompanied by two or three much smaller chibi versions of the same character
small mascot-style turtle characters with rounded bodies and tiny dot eyes, wearing miniature Santa hats and tiny Christmas accessories
one chibi turtle riding an inflatable swimming ring, another peeking out from behind the main character
a surfboard decorated with simple Christmas motifs, tropical fish, coral branches and seaweed
a small stylized white Christmas tree decorated with seashells, starfish and subtle festive ornaments

[BACKGROUND]
clean light-colored graphic background, minimal and spacious composition, a few floating sticker-like decorations including snowflakes, stars, Christmas ornaments, tropical fish and ocean waves, subtle summer Christmas atmosphere

[CAMERA & COMPOSITION]
dynamic full-body composition, main character as the central focus, smaller chibi characters integrated naturally into the scene, a balanced combination of character interactions and scattered decorative elements, clear silhouette and generous negative space

[MOOD & STYLE]
playful summer Christmas concept, southern hemisphere Christmas atmosphere, cheerful seasonal contrast between tropical summer and Christmas festivities, polished anime illustration, clean linework, vivid and harmonious colors`, tags:["가로 세로 무관","여름","크리스마스"]},
{id:"prompt-033", title:"특별한 날인데, 내가 할래", description:"[INSERT HAIR COLOR HERE] 부분을 수정할 시 아래에 있는 캐릭터 머리색을 바꿀 수 있습니다.", category:"prompt", image:"assets/images/PROMPT33.png", text:`cinematic low-angle POV, intimate over-the-shoulder perspective from a person lying on a bed, camera positioned near the reclining person's shoulder and upper chest, looking upward at the character, strong foreground perspective, character clearly visible as the main subject, intimate bedroom composition, both characters are adults

[POSE]
the character sitting astride the lap of another person lying on the bed, positioned over their upper thighs and pelvis, facing the reclining person, looking down directly at them, one hand gently lifting the front of their pajama shirt toward the upper chest, revealing only a subtle glimpse of the waist and abdomen, the other hand resting naturally, slightly leaning forward

The reclining person's face is completely outside the frame and never visible. Only a portion of their hair is visible near the foreground, along with their arm reaching around and holding the character firmly but gently by the waist. The hand gripping the character's waist is clearly visible.

[OTHER CHARACTER'S HAIR]
hair color: [INSERT HAIR COLOR HERE]
only the reclining person's hair is visible in the foreground, partially framing the bottom edge of the composition, face completely cropped out

[EXPRESSION]
deeply flushed cheeks, half-lidded eyes, seductive downward gaze, slightly parted lips, tongue lightly brushing the lower lip, teasing and provocative expression, subtle embarrassed intensity

[OUTFIT]
neat and stylish pajama set, elegant button-up pajama shirt with a clean collar and simple buttons, slightly loose fit, matching short pajama shorts, smooth soft fabric, understated design, tasteful and tidy appearance

[BACKGROUND]
dark cozy bedroom at night, large bed with softly rumpled bedding, dim bedside lighting, large window in the background, snow gently falling outside the window, faint blue moonlight filtering through the curtains, warm and cool lighting contrast, quiet winter night atmosphere

[LIGHTING & COLOR]
dim warm amber bedside lighting, cool blue moonlight from the window, soft shadows, subtle highlights on the character's face and clothing, rich nighttime colors, cinematic contrast

[MOOD & STYLE]
mature romantic tension, sensual and intimate atmosphere, teasing affection, quiet winter night, sophisticated anime illustration, delicate clean lineart, beautifully rendered expressions, soft detailed shading, cinematic composition`, tags:["세로 추천"]},
  {id:"prompt-034", title:"이 달이 따다 주면, 다시 돌아와줄래?", description:"", category:"prompt", image:"assets/images/PROMPT34.jpg", text:`[COMPOSITION]
cinematic horizontal composition, character lying diagonally on a vast snow-covered landscape, upper body slightly raised, side-view three-quarter angle, character positioned on the left side of the frame, one outstretched hand extending toward the right foreground, enormous full moon precisely aligned above the character's palm through forced perspective, creating the illusion that the moon is resting on the small mound of snow in their hand, expansive dark night sky, large areas of negative space

[POSE]
lying on their stomach and slightly on their side in deep snow, upper body loosely supported by one bent arm, the other arm extended forward and slightly upward, palm facing the sky, gently cupping a small mound of freshly fallen snow, fingers naturally curved around the snow, head turned toward the raised palm, quietly gazing at the snow with the moon appearing to rest upon it, hair naturally spread across the snow

[EXPRESSION]
vacant and wistful expression, distant unfocused eyes, heavy slightly lowered eyelids, subtly parted lips, one single tear trailing down the cheek, restrained sadness, quiet longing, emotionally exhausted yet holding onto a faint hope, no exaggerated crying

[OUTFIT]
thick charcoal-grey winter coat, oversized padded winter jacket with a high collar, layered dark knitwear underneath, long sleeves covering the wrists, comfortable practical winter clothing, natural fabric folds, slightly rumpled from lying in the snow, snow accumulated on the shoulders, sleeves, back and collar

[BACKGROUND]
vast open snow-covered landscape, gently rolling snowdrifts, deep midnight winter sky, enormous luminous full moon positioned directly above the snow-filled palm through precise visual alignment, faint flowing aurora borealis stretching across the distant sky, sparse dim stars, gentle snowfall, snowflakes accumulating on the character's hair and clothing, distant horizon almost disappearing into darkness

[LIGHTING & SHADOW]
dramatic chiaroscuro lighting, single light source, the full moon as the only source of illumination, extreme contrast between moonlit surfaces and deep darkness

directional moonlight falling diagonally from the upper right, only surfaces directly exposed to the moonlight are illuminated, all other areas sink into deep blue-black shadows

strong directional cast shadows across the character's body and snowy ground, sharply defined shadow shapes, deep occlusion shadows beneath the body, beneath the arms, inside clothing folds and between strands of hair

the upper edges of the character's hair, face, shoulders, coat and outstretched hand catching faint cold silver moonlight, the rest of the body almost disappearing into darkness

the snow in the character's palm catching the brightest light, a small concentrated silver-white highlight, the single tear reflecting a tiny point of moonlight

snow-covered landscape mostly swallowed by darkness, only scattered ridges and uneven snow surfaces revealed by narrow strips of moonlight, distant background nearly black

aurora extremely faint and subdued, barely visible behind the darkness, no independent glow illuminating the surroundings

deep indigo, charcoal navy and near-black shadows, very limited silver-blue highlights, almost monochromatic, low-key cinematic lighting, dramatic light falloff, rich shadow depth

[ART STYLE & COLORING]
sparse expressive painterly illustration, unfinished fine art study, loose sketch combined with selective painting, intentionally incomplete rendering, large areas of exposed raw canvas and unpainted paper texture, extensive negative space

extremely selective coloring, partial color coverage, rough diagonal brushstrokes, broken angular hatching, visible sketch lines, dry-brush scratches, irregular pigment patches, loose charcoal underdrawing, shadows constructed from a few overlapping strokes of muted pigment

color concentrated selectively in shadow areas and illuminated edges, large portions left unpainted, fragmented forms, unfinished edges, irregular brush pressure, expressive use of empty space

character and background sharing exactly the same unfinished painting technique, face, hair, clothing, snow, moon, aurora and sky all depicted through the same sparse sketch-and-paint process

[MOOD & ATMOSPHERE]
profound solitude, quiet heartbreak, nostalgic longing, the impossible wish to bring the moon to someone who is no longer there, silent winter night, oppressive stillness, fragile hope surrounded by darkness, melancholic visual poetry, ethereal yet deeply lonely`, tags:["가로 추천"]},
  {id:"prompt-035", title:"으음~.. 맛있다.", description:"캐릭터 1이 핥고 있는 쪽입니다.", category:"prompt", image:"assets/images/PROMPT35.png", text:`[CHARACTER APPEARANCE]
[CHARACTER 1]
(Insert character 1 appearance here)

[CHARACTER 2]
(Insert character 2 appearance here)

[COMPOSITION & POSE]
upper body shot, medium close-up, slightly low angle looking upward at character 1, extreme size difference, character 1 holding the tiny character 2 in one hand, character 2 small enough to fit in the palm, character 1 leaning forward with tongue sticking out and licking character 2, thick saliva dripping in long strands, saliva droplets falling, character 2's clothes visibly soaked and wet, character 2 desperately pushing against character 1's tongue with both tiny hands, trembling body, visibly shaking, curled-up defensive posture

[EXPRESSION]
character 1 staring down at character 2 with a completely unhinged expression, crazed heart-shaped pupils, heart-filled eyes, obsessive lovestruck grin, heavily flushed cheeks with dense diagonal blush hatching, character 2 bright red from head to toe, intensely flushed face, panicked expression, wide trembling eyes, distressed and overwhelmed

[OUTFIT]
character 1 wearing a simple black shirt, character 2 wearing a simple white shirt, character 2's shirt damp and clinging from moisture

[BACKGROUND]
plain pure white background, minimal clean background

[MOOD & STYLE]
exaggerated manga-style visual effects, comic speed lines, trembling motion marks around character 2, frantic vibration lines, floating hearts around character 1, chaotic heart symbols, dramatic blush effects, playful comic-style impact marks, expressive manga panel atmosphere, dynamic visual effects, exaggerated comedic reactionss`, tags:["가로 추천"]}
  
]

};

window.SITE_DATA = SITE_DATA;
