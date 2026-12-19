// 글·답글 확장: 슬랭 추가, 슬랭 글, 일반 글, 답글 종류, 내 글 키워드별 답글 (crime.js 다음에 불러옴)
Object.assign(window.SLANG_DICT, {
  "say less": ["구", "더 말 안 해도 돼, 바로 콜"],
  "slaps": ["동", "(음악·음식이) 끝내준다"],
  "shook": ["형", "충격받은, 놀란"],
  "extra": ["형", "오버하는, 과한"],
  "bussin": ["형", "(음식이) 진짜 맛있는"],
  "core memory": ["명", "평생 기억에 남을 순간"],
  "big W": ["명", "큰 승리, 대박 (W = win)"],
  "took an L": ["구", "졌다, 망했다 (L = loss)"],
  "boujee": ["형", "고급스러운 척하는, 럭셔리한"],
  "big mood": ["구", "완전 내 기분, 공감 100%"],
  "felt that": ["구", "완전 공감했어"],
  "sending me": ["구", "너무 웃겨서 죽겠다"],
  "bestie": ["명", "절친; (친근한 호칭) 친구야"],
  "era": ["명", "(나의) ~ 시기, ~ 시대 (in my ~ era)"],
  "unhinged": ["형", "제정신 아닌 (웃기게 정신없는)"],
  "goated": ["형", "역대급인 (GOAT에서 나옴)"],
  "sheesh": ["감", "와… 대박 (감탄)"],
  "cap": ["명", "거짓말 (that's cap = 뻥이야)"],
  "periodt": ["감", "이상 끝, 더 할 말 없음 (강조)"],
  "fit": ["명", "옷차림, 코디 (outfit)"],
  "aura": ["명", "분위기, 존재감 (+100 aura = 멋있음 상승)"],
  "brain rot": ["명", "뇌 썩음 (쓸모없는 영상을 너무 봐서 멍해짐)"],
  "yap": ["동", "쉴 새 없이 떠들다"],
  "girl dinner": ["명", "대충 이것저것 차린 간단한 저녁"],
  "it's giving main character": ["구", "주인공 분위기 난다"]
});

Object.assign(window.CASUAL_DICT,{"sloth":["명","나무늘보; 나태"],"fridge":["명","냉장고"],"runny":["형","(달걀이) 반숙인, 묽은; 콧물이 흐르는"],"stressed":["형","스트레스받은"],"queue":["명","줄, 대기열 / 동 줄을 서다"]});
Object.assign(window.DICT,{"etiquette":["명","예절, 에티켓"],"promote":["동","승진시키다; 홍보하다"],"catalog":["명","카탈로그, 목록"],"appreciate":["동","감사하다; 진가를 알아보다"]});
Object.assign(window.GRE_DICT,{"petrichor":["명","마른 땅에 비가 내릴 때 나는 냄새"],"serendipity":["명","뜻밖의 행운, 우연한 발견"]});
if(window.DEV_DICT)Object.assign(window.DEV_DICT,{"git":["명","깃 (코드 변경 이력을 관리하는 도구)"]});
// [종류, 계정, "영문", "한국어"] 종류 n=줄임말(줄임말 필터), c=일상, h=유머, t/f/g/p=시험
window.MORE_POSTS = [
  // ---- 슬랭 글 ----
  ["n",81,"{say less|say less} = 'you don't need to convince me, I'm in'. friend: 'free pizza in the lounge' me: say less 🍕","say less = '설득 안 해도 돼, 콜'. 친구: '라운지에 공짜 피자' 나: 콜 🍕"],
  ["n",81,"{slaps|slaps} = really good, usually music or food. 'this playlist slaps' 🎧","slaps = 진짜 좋다, 주로 음악이나 음식. '이 플레이리스트 끝내준다' 🎧"],
  ["n",81,"{big W|big W} vs {took an L|took an L}: W = win, L = loss. passed the test? big W. forgot my umbrella? took an L ☔","big W vs took an L: W = 승리, L = 패배. 시험 붙음? 대박. 우산 놓고 옴? 망함 ☔"],
  ["n",81,"'in my ___ {era|era}' = a phase of your life. in my early-morning-study era (day 2) 🌅","'in my ___ era' = 인생의 한 시기. 아침형 공부 시기 진입 (2일 차) 🌅"],
  ["n",81,"{cap|cap} = a lie. 'that's cap' = that's not true. 'no cap' = for real 🧢","cap = 거짓말. 'that's cap' = 뻥이야. 'no cap' = 진짜로 🧢"],
  ["n",81,"{sending me|sending me} = making me laugh really hard. 'this cat video is sending me' 😂","sending me = 너무 웃겨 죽겠다. '이 고양이 영상 진짜 웃겨 죽겠어' 😂"],
  ["n",81,"{brain rot|brain rot}: what happens after 3 hours of short videos. symptoms: can't read a paragraph 🧠🫠","brain rot: 짧은 영상 3시간 보고 나면 생기는 것. 증상: 문단 하나를 못 읽음 🧠🫠"],
  ["n",81,"{yap|yap} = talk a lot. 'sorry for yapping' is the most common apology after a voice message 🎙️","yap = 쉴 새 없이 떠들다. '말 많아서 미안'은 음성 메시지 뒤 가장 흔한 사과 🎙️"],
  ["n",81,"{aura|aura}: your vibe points. helping an old man with his bags? +1000 aura. tripping on the stairs? -500 aura 😅","aura: 존재감 점수. 할아버지 짐 들어 드림? +1000. 계단에서 넘어짐? -500 😅"],
  ["n",81,"{goated|goated} comes from GOAT (greatest of all time). 'this teacher is goated' = the best 🐐","goated는 GOAT(역대 최고)에서 왔다. 'this teacher is goated' = 최고 🐐"],
  ["n",81,"{extra|extra} = over the top. bringing a label maker to organize your pencil case? a little extra 🏷️","extra = 오버하는. 필통 정리하려고 라벨기 가져오기? 좀 과함 🏷️"],
  ["n",81,"{valid|valid} = fair, reasonable. 'I need a nap after one email' — valid ✅","valid = 인정, 일리 있음. '메일 하나 쓰고 낮잠 필요해' — 인정 ✅"],
  ["n",81,"{core memory|core memory}: a moment you'll never forget. getting a perfect score on a vocab quiz = core memory unlocked ✨","core memory: 평생 기억할 순간. 단어 퀴즈 만점 = 인생 기억 해금 ✨"],
  ["n",81,"{girl dinner|girl dinner}: crackers, cheese, three grapes, and a pickle. it's not a meal, it's a vibe 🧀","girl dinner: 크래커, 치즈, 포도 세 알, 피클 하나. 식사가 아니라 분위기다 🧀"],
  ["n",81,"slang ages fast ⏳ 'on fleek' was everywhere in 2014. now it's {cringe|cringe}. learn it, but check if it's still alive","슬랭은 빨리 늙는다 ⏳ 'on fleek'은 2014년에 어디서나 쓰였는데 지금은 오글거린다. 배우되 아직 쓰이는지 확인하자"],
  ["n",81,"slang tip 💡 use it with friends, not in your TOEIC essay. '{bussin|bussin}' in a business email = instant L","슬랭 팁 💡 친구랑만 쓰고 토익 에세이엔 쓰지 말자. 비즈니스 메일에 'bussin' = 즉시 패배"],
  ["n",29,"this tteokbokki is {bussin|bussin} 🌶️ {no cap|no cap}","이 떡볶이 진짜 맛있다 🌶️ 진짜로"],
  ["n",29,"the new bakery is a little {boujee|boujee}: $7 croissant, gold flakes, jazz playing 🥐✨","새 빵집이 좀 럭셔리하다: 7달러 크루아상, 금가루, 재즈 🥐✨"],
  ["n",29,"{girl dinner|girl dinner} tonight: leftover rice, one egg, kimchi. {chef's kiss|chef's kiss} 🍳","오늘 저녁 대충 한 끼: 남은 밥, 계란 하나, 김치. 완벽 🍳"],
  ["n",24,"my cat knocked my phone into the bath and then looked proud. I'm {shook|shook} 📱🛁","고양이가 내 폰을 욕조에 빠뜨리고 뿌듯해했다. 충격받음 📱🛁"],
  ["n",24,"cat ignored me all day then slept on my face at 3am. {big mood|big mood} honestly 🐈","고양이가 하루 종일 날 무시하다가 새벽 3시에 내 얼굴 위에서 잤다. 솔직히 완전 공감 🐈"],
  ["n",57,"study cat entered her {unhinged|unhinged} era: zoomies at 2am, on the bookshelf, off the bookshelf 🌀","공부 고양이가 정신없는 시기에 들어섰다: 새벽 2시 우다다, 책장 위로, 책장 아래로 🌀"],
  ["n",30,"Biscuit saw snow for the first time. {core memory|core memory} for both of us ❄️🐕","비스킷이 처음으로 눈을 봤다. 우리 둘 다 평생 기억할 순간 ❄️🐕"],
  ["n",26,"new {fit|fit} for spring: big jacket, white sneakers, zero plans 🧥👟","봄 새 코디: 큰 재킷, 흰 운동화, 계획 0 🧥👟"],
  ["n",26,"me watching the sunset alone with headphones: {it's giving main character|it's giving main character} 🌅🎧","헤드폰 끼고 혼자 노을 보는 나: 주인공 분위기 난다 🌅🎧"],
  ["n",27,"3am thought: why do we say 'heads up' when we actually mean 'look out'? {felt that|felt that}? no? ok 🙃","새벽 3시 생각: 왜 조심하라는 뜻인데 'heads up'이라고 할까? 공감? 아니야? 알겠어 🙃"],
  ["n",27,"me: one short video before bed\n2 hours later: {brain rot|brain rot} 🧟","나: 자기 전에 짧은 영상 하나만\n2시간 뒤: 뇌 썩음 🧟"],
  ["n",25,"carried the whole team with 2% health. {sheesh|sheesh} 😮‍💨🎮","체력 2%로 팀 전체를 캐리했다. 와 대박 😮‍💨🎮"],
  ["n",25,"lost to a level 3 player. {took an L|took an L} and my dignity 💀","레벨 3한테 졌다. 패배했고 자존심도 잃었다 💀"],
  ["n",28,"this boss fight music {slaps|slaps}. I died 30 times just to keep listening 🎵⚔️","이 보스전 음악 끝내준다. 계속 들으려고 30번 죽었다 🎵⚔️"],
  ["n",28,"teammate: 'I'm basically a pro' (it was {cap|cap}) 🧢","팀원: '나 거의 프로야' (뻥이었다) 🧢"],
  ["n",58,"the encore stage was {goated|goated}. Kai's high note? {sheesh|sheesh} 💜🎤","앙코르 무대 역대급. 카이의 고음? 와 대박 💜🎤"],
  ["n",58,"bought the album, the poster, AND the keychain. not {extra|extra}, just supportive 💸💜","앨범, 포스터, 키링까지 샀다. 과한 게 아니라 응원하는 것뿐 💸💜"],
  ["n",59,"this ballad at 1am is {sending me|sending me} into my sad {era|era} 🌙🎶","새벽 1시에 이 발라드 들으니 우울한 시기로 직행 🌙🎶"],
  ["n",60,"ep 24's ending left me {shook|shook}. three days and I'm still not okay 🚀😭","24화 결말에 충격받았다. 사흘째인데 아직 안 괜찮아 🚀😭"],
  ["n",62,"the lead actor's {aura|aura} in the courtroom scene?? +10000 🧑‍⚖️✨","법정 장면에서 주연 배우의 존재감?? +10000 🧑‍⚖️✨"],
  ["n",63,"Aria's tour {fit|fit} tonight: silver jacket, combat boots, pure {aura|aura} 🎤","오늘 밤 아리아 투어 의상: 은색 재킷, 워커, 존재감 그 자체 🎤"],
  ["n",64,"me explaining the whole anime plot to my friend for 40 minutes: sorry for {yap|yap}ping 🍜","친구한테 애니 줄거리 40분 설명하는 나: 말 많아서 미안 🍜"],
  ["n",36,"finished 100 flashcards before 9am. {big W|big W} 🏆","오전 9시 전에 단어 카드 100장 끝. 대박 🏆"],
  ["n",36,"study buddy: 'want to review together at 7am?' me: {say less|say less} ☕📚","스터디 친구: '아침 7시에 같이 복습할래?' 나: 콜 ☕📚"],
  ["n",38,"got 905 on my TOEIC. {periodt|periodt} 🎉","토익 905점 받았다. 이상 끝 🎉"],
  ["n",40,"GRE vocab is {unhinged|unhinged}. why do I need to know 'pusillanimous' 😭","GRE 어휘 정신없다. 내가 왜 pusillanimous를 알아야 해 😭"],
  ["n",41,"in my 편입 {era|era}: library at 8, lunch at 12, panic at 9pm 📚","편입 시기 진입: 8시 도서관, 12시 점심, 밤 9시 멘붕 📚"],
  ["n",56,"me: I'll just check one word\nme, 2 hours later, reading the etymology of 'salary': {valid|valid} use of time? 🧂","나: 단어 하나만 찾아볼게\n2시간 뒤 salary의 어원을 읽는 나: 시간 잘 쓴 건가? 🧂"],
  ["n",22,"coworker replied-all with a meme to 400 people. absolute {aura|aura} loss 📧💀","동료가 400명에게 밈으로 전체 답장했다. 존재감 폭락 📧💀"],
  ["n",22,"boss: 'quick 5-minute meeting'\nme 50 minutes later: that was {cap|cap} 🧢⏰","상사: '5분짜리 짧은 회의'\n50분 뒤의 나: 뻥이었다 🧢⏰"],
  ["n",10,"Friday 5pm. laptop closed. {say less|say less} 🏃‍♀️💨","금요일 오후 5시. 노트북 닫음. 더 말할 필요 없음 🏃‍♀️💨"],
  ["n",42,"deployed on Friday and nothing broke. {sheesh|sheesh}, {big W|big W} 🚀","금요일에 배포했는데 아무것도 안 깨졌다. 와, 대박 🚀"],
  ["n",45,"spent 3 hours centering a div. {took an L|took an L} 💀 CSS wins again","div 가운데 정렬에 3시간. 졌다 💀 CSS가 또 이겼다"],
  ["n",51,"senior dev reviewed my PR and said 'nice'. {core memory|core memory} 🥹","시니어 개발자가 내 PR을 보고 'nice'라고 했다. 평생 기억할 순간 🥹"],
  ["n",21,"teacher: 'this word will be on the test'\nthe word: not on the test\nme: {shook|shook} and betrayed 😤","선생님: '이 단어 시험에 나와'\n그 단어: 안 나옴\n나: 충격과 배신 😤"],
  ["n",21,"{bestie|bestie} texting 'we need to talk' and it's about a sale at the mall 🛍️😮‍💨","절친이 '할 말 있어'라고 보냈는데 쇼핑몰 세일 얘기였다 🛍️😮‍💨"],
  ["n",37,"this book's last chapter {slaps|slaps}. read it in one sitting at 2am 📖","이 책 마지막 장 끝내준다. 새벽 2시에 한 번에 다 읽음 📖"],
  ["n",61,"the author killed my favorite character. I'm {shook|shook}. {periodt|periodt} 🥀","작가가 내 최애를 죽였다. 충격이다. 이상 끝 🥀"],
  ["n",76,"night shift {girl dinner|girl dinner}: vending machine crackers and a banana at 3am 🍌","야간 근무 대충 저녁: 새벽 3시 자판기 크래커와 바나나 🍌"],
  ["n",77,"Bach's Cello Suite No. 1 {slaps|slaps}, and it's 300 years old 🎻","바흐 무반주 첼로 모음곡 1번은 300년이 됐는데도 끝내준다 🎻"],
  ["n",80,"Roman emperors had the most {unhinged|unhinged} job titles. 'Pontifex Maximus' {sheesh|sheesh} 🏛️","로마 황제들은 엄청 거창한 직함을 달았다. '폰티펙스 막시무스' 와 🏛️"],
  ["n",73,"octopuses have 3 hearts and blue blood. nature is {goated|goated} 🐙","문어는 심장이 3개고 피가 파랗다. 자연은 역대급이다 🐙"],
  // ---- 일반 글 ----
  ["c",24,"cat update: she has decided my laptop is her new heated bed 💻🐈","고양이 근황: 내 노트북을 새 온열 침대로 정했다 💻🐈"],
  ["c",26,"tried a new café today. the latte art was a tiny {sloth|sloth} 🦥☕","오늘 새 카페에 가 봤다. 라테 아트가 작은 나무늘보였다 🦥☕"],
  ["c",27,"why does the {fridge|fridge} hum louder when you're trying to sleep 🧊😩","왜 자려고 할 때 냉장고 소리가 더 커질까 🧊😩"],
  ["c",29,"homemade kimchi fried rice with a {runny|runny} egg on top. perfect 🍳","반숙 계란 올린 집밥 김치볶음밥. 완벽 🍳"],
  ["h",22,"office {etiquette|etiquette}: if you heat fish in the microwave, you owe everyone an apology 🐟","사무실 예절: 전자레인지에 생선을 데우면 모두에게 사과해야 한다 🐟"],
  ["h",21,"English: 'read' (present) and 'read' (past) are spelled the same. English, why 😤","영어: 현재형 read와 과거형 read는 철자가 같다. 영어야, 왜 😤"],
  ["h",21,"'{queue|queue}' is just 'q' followed by four silent letters waiting in line 😂","queue는 그냥 q 뒤에 조용한 글자 네 개가 줄 서 있는 거다 😂"],
  ["c",19,"campus is so quiet during exam week. even the pigeons look {stressed|stressed} 🐦📚","시험 주간 캠퍼스는 너무 조용하다. 비둘기도 스트레스받아 보인다 🐦📚"],
  ["t",0,"We are pleased to announce that Ms. Kim has been {promoted|promote} to Senior Manager.","김 씨가 수석 매니저로 승진했음을 알려 드립니다."],
  ["t",3,"Our spring {catalog|catalog} is now available online and in stores 📖","봄 카탈로그를 이제 온라인과 매장에서 보실 수 있습니다 📖"],
  ["t",5,"We {appreciate|appreciate} your patience while we update our system.","시스템을 업데이트하는 동안 기다려 주셔서 감사합니다."],
  ["t",6,"Your flight has been {rescheduled|reschedule} to 3:40 p.m. Please check the new gate.","항공편이 오후 3시 40분으로 변경되었습니다. 새 탑승구를 확인해 주세요."],
  ["f",67,"Many early cities grew near rivers because water made farming and trade easier 🏞️","초기 도시들은 물 덕분에 농사와 교역이 쉬워서 강 근처에서 성장했다 🏞️"],
  ["f",66,"Some trees share nutrients through underground fungal networks 🌳🍄","어떤 나무들은 땅속 균류 연결망을 통해 양분을 나눈다 🌳🍄"],
  ["g",40,"GRE text completion tip: predict the missing word before looking at the choices 🎯","GRE 문장 완성 팁: 선택지를 보기 전에 빈칸에 들어갈 말을 먼저 예측하자 🎯"],
  ["p",35,"편입 reading tip: the main claim often comes right after 'however'. underline it ✍️","편입 독해 팁: 'however' 뒤에 핵심 주장이 오는 경우가 많다. 밑줄 치자 ✍️"],
  ["c",20,"English has words for very specific things. '{petrichor|petrichor}' is the smell of rain on dry ground 🌧️","영어에는 아주 구체적인 것을 가리키는 단어가 있다. petrichor는 마른 땅에 비가 내릴 때 나는 냄새다 🌧️"],
  ["c",20,"'{serendipity|serendipity}': finding something good by accident. like a 1,000 won bill in last winter's coat 💸","serendipity: 우연히 좋은 걸 발견하는 것. 작년 겨울 외투에서 천 원짜리를 찾는 것처럼 💸"]
];

// ---- 답글 종류 확장 ----
window.REPLY_GENERIC.push(
  ["wait this is genius", "잠깐 이거 천재적인데"],
  ["needed this reminder fr", "진짜 이 알림 필요했어"],
  ["this is going in my notes app 📝", "메모 앱에 바로 저장 📝"],
  ["not me reading this instead of studying", "공부 대신 이거 읽고 있는 사람 나야 나"],
  ["the accuracy 😭", "정확도 무엇 😭"],
  ["sending this to my study group chat rn", "지금 바로 스터디 단톡방에 보냄"],
  ["ok I learned something today", "오케이 오늘 하나 배웠다"],
  ["why is this so true tho", "근데 왜 이렇게 맞는 말이야"],
  ["👏👏👏", "👏👏👏"],
  ["this deserves more likes", "이 글 좋아요 더 받아야 함"],
  ["came here from my friend's repost 👋", "친구 리포스트 보고 왔어요 👋"],
  ["bookmarking this for exam week", "시험 주간을 위해 북마크"]
);
window.REPLY_WORD.push(
  ["how do you pronounce '{w}'? 🗣️", "'{w}' 어떻게 발음해요? 🗣️"],
  ["is '{w}' formal or casual?", "'{w}'는 격식체예요 아니면 일상어예요?"],
  ["my textbook has '{w}' in chapter 3!", "내 교재 3장에 '{w}' 나와요!"],
  ["quick check: {w} = {m}, right?", "확인: {w} = {m} 맞죠?"],
  ["{w} is my word of the day now 🌟", "이제 {w}가 오늘의 단어 🌟"],
  ["can you make another example with {w}?", "{w}로 예문 하나 더 만들어 줄 수 있어요?"],
  ["the way '{w}' just unlocked a memory from my mock test", "'{w}' 보니까 모의고사 기억이 떠오름"],
  ["writing {w} on a sticky note and putting it on my mirror", "{w} 포스트잇에 써서 거울에 붙여 둠"]
);
window.REPLY_AUTHOR.push(
  ["haha exactly!", "하하 맞아요!"],
  ["you've got this 💪", "할 수 있어요 💪"],
  ["more coming tomorrow!", "내일 더 올릴게요!"],
  ["love that you're using it already!", "벌써 써먹고 있다니 멋져요!"]
);
// 슬랭 섞인 답글 (일상·유머·줄임말 글에)
window.REPLY_SLANG = [
  ["{no cap|no cap} this is so real", "진짜로 너무 현실적이다"],
  ["{felt that|felt that} 😭", "완전 공감 😭"],
  ["this is {sending me|sending me} 💀", "이거 너무 웃겨 죽겠어 💀"],
  ["{big mood|big mood}", "완전 내 기분"],
  ["{valid|valid} tbh", "솔직히 인정"],
  ["{sheesh|sheesh} 🔥", "와 대박 🔥"],
  ["{say less|say less}", "더 말 안 해도 돼"],
  ["{bestie|bestie} you {ate|ate} with this one", "친구야 이건 완전 찢었다"],
  ["{iykyk|iykyk} 👀", "아는 사람은 안다 👀"],
  ["{lol|lol} the {aura|aura} of this post", "ㅋㅋ 이 글 존재감 무엇"],
  ["{ikr|ikr}!!", "내 말이!!"],
  ["not the {brain rot|brain rot} 😭", "뇌 썩음 그만 😭"]
];
// 글 종류별 답글
window.REPLY_KIND = {
  h:[["I laughed way too hard at this 😂","이거 보고 너무 크게 웃었다 😂"],["my roommate asked why I'm laughing alone","룸메가 왜 혼자 웃냐고 물어봄"],["printing this and putting it on the fridge","출력해서 냉장고에 붙임"]],
  c:[["this is so wholesome 🥹","너무 훈훈하다 🥹"],["same energy as my weekend","내 주말이랑 똑같은 분위기"],["love this for you","너한테 좋은 일이라 기뻐"]],
  t:[["we use this exact phrase at my office","우리 회사에서 딱 이 표현 써요"],["part 5 flashbacks 😵","파트 5 트라우마 😵"],["writing this down for my business English class","비즈니스 영어 수업용으로 적어 둠"]],
  f:[["this was literally in my lecture today","오늘 강의에 진짜로 나왔어"],["TOEFL reading vibes 📚","토플 리딩 느낌 📚"],["nature is so cool honestly","자연은 진짜 신기하다"]],
  g:[["adding this to my GRE deck","GRE 단어장에 추가"],["the GRE really said 'here's a word you'll use once'","GRE: '평생 한 번 쓸 단어 여기 있어'"],["context sentences help so much for GRE words","GRE 단어는 예문이 진짜 도움이 된다"]],
  p:[["편입 기출에서 본 느낌이다","편입 기출에서 본 느낌이다"],["synonym question material for sure","무조건 유의어 문제 감이다"],["memorizing this on the subway tomorrow","내일 지하철에서 외워야지"]],
  d:[["this is why we write tests","이래서 테스트를 쓰는 거다"],["saving this for my next code review","다음 코드 리뷰 때 써먹어야지"],["works on my machine 🤷","제 컴퓨터에선 되는데요 🤷"]],
  crim:[["every true crime fan needs to read this","트루 크라임 팬이라면 꼭 읽어야 함"],["this changed how I watch detective shows","형사 드라마 보는 눈이 바뀌었다"],["the memory research part is wild","기억 연구 부분 진짜 놀랍다"]],
  n:[["I'm stealing this slang","이 슬랭 가져갑니다"],["explaining this to my mom tonight","오늘 밤 엄마한테 설명해 줘야지"],["the slang lesson I didn't know I needed","필요한 줄도 몰랐던 슬랭 수업"]]
};

// ---- 내 글 키워드 → 관련 계정이 더 많이 답글 ----
// re: 영어·한국어 키워드 정규식, a: 답글 다는 계정, r: [영어, 한국어] 답글
window.REPLY_TOPICS = [
  {re:"\\b(cats?|kitten|kitty|meow|purr)\\b|고양이|냥", a:[24,57,24,57], r:[["cat tax? 🐈 we need a photo","고양이 세금 내세요 🐈 사진 필요해요"],["cats really own us, we just pay rent","고양이가 집주인이고 우린 월세 내는 거야"],["my cat would approve of this post","우리 고양이도 이 글 인정할 듯"],["is it a {chonky|chonky} cat? asking for science","혹시 통통한 고양이예요? 과학적 이유로 궁금"]]},
  {re:"\\b(dogs?|puppy|doggo|walk)\\b|강아지|산책", a:[30,30], r:[["Biscuit says hi 🐕","비스킷이 인사해요 🐕"],["every dog deserves a long walk today","모든 강아지는 오늘 긴 산책을 할 자격이 있어"],["{doggo|doggo} content is always welcome","강아지 이야기는 언제나 환영"]]},
  {re:"\\b(coffee|latte|café|cafe|espresso)\\b|커피|카페", a:[29,22,10], r:[["coffee is my love language ☕","커피가 나의 사랑의 언어 ☕"],["how many cups today? be honest","오늘 몇 잔째예요? 솔직하게"],["iced or hot? this matters","아이스? 뜨거운 거? 이거 중요해요"]]},
  {re:"\\b(food|eat|ate|lunch|dinner|breakfast|ramen|pizza|chicken|delicious|yummy)\\b|밥|라면|치킨|먹|맛있", a:[29,29,76], r:[["ok now I'm {craving|craving} this","아 이제 이거 너무 당긴다"],["recipe please 🙏","레시피 알려 주세요 🙏"],["this sounds {bussin|bussin}","완전 맛있겠다"],["{hangry|hangry} me reading this at 11pm 😩","밤 11시에 이거 읽는 배고파서 화난 나 😩"]]},
  {re:"\\b(toeic|test|exam|study|studying|score|vocab|vocabulary|flashcards?)\\b|토익|시험|공부|점수|단어", a:[36,38,39,40,41,35,56], r:[["you got this! one word at a time 💪","할 수 있어! 한 단어씩 💪"],["same, my exam is in 2 weeks 😭","나도 2주 뒤 시험이야 😭"],["what's your study routine? asking for me","공부 루틴 뭐예요? 저를 위해 묻는 거예요"],["drink water and sleep before the test, trust me","시험 전엔 물 마시고 자, 진짜야"],["study buddy energy 📚","스터디 메이트 에너지 📚"]]},
  {re:"\\b(gre|toefl|transfer)\\b|편입|토플", a:[40,39,41,68,35], r:[["fellow test taker 🫡","동지여 🫡"],["practice tests saved me, do at least 3","모의고사가 날 살렸어, 최소 3회는 풀어"],["vocab first, then reading. that's my order","단어 먼저, 그다음 독해. 그게 내 순서"]]},
  {re:"\\b(code|coding|bug|deploy|server|python|javascript|sql|programming|developer|git)\\b|코딩|개발|버그|서버", a:[42,43,44,45,46,47,51], r:[["have you tried turning it off and on again? 🔌","껐다 켜 봤어요? 🔌"],["write a test first, thank me later","테스트부터 짜, 나중에 고마워할 거야"],["it's always DNS 🌐","항상 DNS 탓이야 🌐"],["{git|git} commit -m 'fixed it (hopefully)'","git commit -m '고쳤음 (아마도)'"]]},
  {re:"\\b(games?|gaming|boss|level|ranked|steam|console)\\b|게임|보스|랭크", a:[25,28], r:[["{GG|GG} 🎮","수고했어 🎮"],["what game? need recommendations","무슨 게임이에요? 추천 필요해요"],["one more round turns into 4 hours, every time","한 판만이 매번 4시간이 됨"],["{skill issue|skill issue} 😏 jk","실력 문제지 😏 농담이야"]]},
  {re:"\\b(concert|idol|album|stan|fan|anime|drama|episode|k-?pop|bias)\\b|콘서트|아이돌|앨범|덕질|애니|드라마|최애", a:[58,59,60,62,63,64], r:[["who's your bias? 👀","최애 누구예요? 👀"],["the fandom is so supportive here 💜","여기 팬덤 너무 따뜻해 💜"],["{stan|stan} talent 🎤","재능 있는 사람을 덕질하자 🎤"],["episode recommendations please!!","추천 회차 알려 주세요!!"]]},
  {re:"\\b(book|novel|read|reading|chapter|author)\\b|책|소설|독서", a:[37,61,15], r:[["adding this to my reading list 📚","읽을 목록에 추가 📚"],["what are you reading now?","지금 뭐 읽어요?"],["book club pick?? 👀","독서 모임 선정작 각?? 👀"]]},
  {re:"\\b(history|ancient|king|queen|empire|war|museum)\\b|역사|조선|박물관", a:[80,16,79], r:[["history nerd here 🏺 love this","역사 덕후 등장 🏺 좋아요"],["fun fact: there's always a weirder story behind it","재밌는 사실: 항상 더 이상한 뒷이야기가 있다"],["museums on a rainy day are the best","비 오는 날 박물관이 최고"]]},
  {re:"\\b(music|song|piano|violin|guitar|playlist|concerto|symphony)\\b|음악|노래|피아노|기타", a:[77,78], r:[["what's playing? need it 🎧","뭐 듣고 있어요? 저도 들을래요 🎧"],["music + studying = focus mode 🎻","음악 + 공부 = 집중 모드 🎻"],["this needs a soundtrack","이 글엔 배경 음악이 필요해"]]},
  {re:"\\b(art|painting|drawing|draw|sketch)\\b|그림|미술|전시", a:[79,18], r:[["post the sketch!! 🎨","스케치 올려 줘요!! 🎨"],["art is just practice + patience","미술은 연습 + 인내"]]},
  {re:"\\b(space|stars?|planet|moon|science|experiment|biology|physics)\\b|우주|별|과학|실험", a:[73,65,66,14], r:[["science fact incoming: there are more trees on Earth than stars in our galaxy 🌳","과학 상식: 지구의 나무 수가 우리 은하의 별보다 많다는 추정이 있다 🌳"],["space is so big it makes my problems feel small 🌌","우주가 너무 커서 내 고민이 작게 느껴짐 🌌"],["love a curious mind 🔬","호기심 많은 사람 좋아요 🔬"]]},
  {re:"\\b(rain|snow|weather|sunny|cold|hot|winter|summer)\\b|비가|눈이|날씨|추워|더워", a:[26,65,27], r:[["the weather has been so {unreal|unreal} lately","요즘 날씨 진짜 말도 안 된다"],["perfect day for tea and a blanket ☕","차와 담요가 필요한 날 ☕"],["stay warm (or cool) out there!","따뜻하게(혹은 시원하게) 지내요!"]]},
  {re:"\\b(tired|sleep|sleepy|insomnia|sick|cold|headache|health)\\b|피곤|잠|아파|건강|감기", a:[75,76,27], r:[["rest is productive too 🛌","쉬는 것도 생산적인 거예요 🛌"],["drink water and get some sleep 💧","물 마시고 좀 자요 💧"],["if it lasts, please see a doctor 🩺","오래가면 꼭 병원 가 보세요 🩺"]]},
  {re:"\\b(work|job|boss|meeting|office|email|deadline|overtime)\\b|회사|출근|상사|회의|야근|마감", a:[22,10,8,0], r:[["meetings that could've been emails 📧","메일로 끝낼 수 있었던 회의 📧"],["{Sunday scaries|Sunday scaries} are real","일요일 저녁 우울은 진짜다"],["you deserve a raise for this","이걸로 연봉 올라야 한다"],["hang in there, Friday is coming 🏃","조금만 버텨요, 금요일이 온다 🏃"]]},
  {re:"\\b(money|save|saving|budget|price|expensive|invest)\\b|돈|저축|월급|비싸", a:[71,1], r:[["small savings add up 💰","작은 저축이 쌓인다 💰"],["inflation said hi 📈","인플레이션이 인사합니다 📈"],["budget app gang 📊","가계부 앱 모임 📊"]]},
  {re:"\\b(stress|stressed|anxious|nervous|mood|feelings?|motivation)\\b|스트레스|불안|긴장|기분|의욕", a:[69,31,83,75], r:[["naming the feeling is the first step 💙","감정에 이름을 붙이는 게 첫걸음이에요 💙"],["be kind to yourself today","오늘은 스스로에게 다정하게"],["deep breath. one thing at a time 🌿","심호흡. 하나씩 해요 🌿"]]},
  {re:"\\b(lol|lmao|ngl|tbh|fr|slay|vibe|vibes|bestie|lowkey)\\b|ㅋㅋ", a:[81,21,56], r:[["the slang usage here 👌","슬랭 사용 완벽 👌"],["{iykyk|iykyk}","아는 사람은 안다"],["{no cap|no cap} you're fluent in internet now","진짜로 이제 인터넷 언어 능통자네"]]},
  {re:"\\b(radio|morse|antenna|ham)\\b|무선|모스|안테나", a:[53,54,55], r:[["73 from the radio club 📻","무선 동호회에서 73 보냅니다 📻"],["what's your call sign? 📡","호출 부호가 뭐예요? 📡"]]},
  {re:"\\b(travel|trip|flight|airport|hotel|vacation)\\b|여행|비행기|공항|휴가", a:[6,26], r:[["where to? ✈️","어디 가요? ✈️"],["don't forget your passport 🛂","여권 잊지 마요 🛂"],["vacation mode activated 🏖️","휴가 모드 켜짐 🏖️"]]},
  {re:"\\b(english|grammar|word|words|spelling|pronunciation)\\b|영어|문법|발음|철자", a:[20,35,23,81], r:[["English is weird and that's why we love it","영어는 이상해서 좋아"],["your English is getting so good!","영어 실력 진짜 늘고 있어요!"],["tip: read it out loud once 🗣️","팁: 한 번 소리 내서 읽어 봐요 🗣️"]]}
];
