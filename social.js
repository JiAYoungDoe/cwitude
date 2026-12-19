// 답글·인용에 등장하는 학습자 계정과 문구 템플릿 (pyeonip.js 다음에 불러옴)
window.ACCOUNTS.push(
  ["minseo 📚", "minseo_studies", "#f28482", 0],      // 36
  ["Daniel K", "dk_reads", "#577590", 0],             // 37
  ["990 or bust", "toeic_990_or_bust", "#43aa8b", 0], // 38
  ["priya", "priya_learns", "#f9844a", 0],            // 39
  ["jae", "jae_gre_prep", "#4d908e", 0],              // 40
  ["sora", "sora_transfer", "#b5838d", 0]             // 41
);
Object.assign(window.BIOS, {
  "minseo_studies": ["vocab every morning before class. slow and steady.", 2021, 3],
  "dk_reads": ["reading one english article a day. books > everything.", 2019, 9],
  "toeic_990_or_bust": ["chasing a perfect TOEIC score. current: 915.", 2022, 5],
  "priya_learns": ["learning english through memes, music, and too much coffee.", 2020, 12],
  "jae_gre_prep": ["GRE prep diary. verbal is my nemesis.", 2023, 2],
  "sora_transfer": ["편입 준비생. idioms on the subway, every single day.", 2022, 8]
});

window.SOCIAL_POSTS = [
  [36,"day 42 of studying vocab every morning. small wins add up {fr|fr}","매일 아침 단어 공부 42일째. 작은 성공이 쌓인다, 진짜로"],
  [36,"my flashcards have flashcards now lol","내 단어 카드에 단어 카드가 생겼어 ㅋㅋ"],
  [36,"{lowkey|lowkey} proud of my 30-day study streak","30일 연속 공부한 거 은근 뿌듯해"],
  [37,"reading one english article a day. today's was about coral reefs","하루에 영어 기사 하나씩 읽는 중. 오늘은 산호초 이야기"],
  [37,"a good book and a quiet café. perfect {vibe|vibe}","좋은 책과 조용한 카페. 완벽한 분위기"],
  [37,"{ngl|ngl} audiobooks at 1.5x speed changed my listening skills","솔직히 오디오북 1.5배속이 내 듣기 실력을 바꿨어"],
  [38,"mock test score: 915. the {grind|grind} continues","모의고사 점수: 915. 노가다는 계속된다"],
  [38,"listening part 4 is my {final boss|final boss}","듣기 파트 4가 내 최종 보스야"],
  [38,"if i see one more 'the meeting has been rescheduled' question...","'회의 일정이 변경되었습니다' 문제 하나만 더 보면..."],
  [39,"learning english words through memes is {underrated|underrated}","밈으로 영어 단어 배우는 거 저평가됐어"],
  [39,"my study group meets at 7am. i am not a morning person","스터디가 아침 7시에 모여. 난 아침형 인간이 아닌데"],
  [39,"{tbh|tbh} the best way to remember a word is to use it in a text","솔직히 단어 외우는 최고의 방법은 문자에서 써 보는 거야"],
  [40,"GRE in 3 weeks. send coffee","GRE 3주 남음. 커피 보내 줘"],
  [40,"the verbal section is humbling me daily","버벌 섹션이 매일 나를 겸손하게 만든다"],
  [40,"made a study playlist. {cozy|cozy} lo-fi only","공부용 플레이리스트 만들었어. 포근한 로파이만"],
  [41,"편입 D-60. still {itching to|be itching to} sleep more","편입 D-60. 아직도 더 자고 싶어서 좀이 쑤신다"],
  [41,"my vocab notebook is now 300 pages","내 단어장이 이제 300쪽이야"],
  [41,"reviewing idioms on the subway every day {fr|fr}","매일 지하철에서 숙어 복습 중, 진짜로"]
];

// 답글·인용 작성자 후보 (학습자 계정 위주 + 일상 계정)
window.REPLY_POOL = [36,37,38,39,40,41,36,37,38,39,40,41,10,19,20,21,24,25,26,28,29,30,35];

// 답글 템플릿: [영어, 한국어]. {w}=단어, {m}=짧은 뜻
window.REPLY_GENERIC = [
  ["lol this is so true", "ㅋㅋ 완전 맞는 말"],
  ["saving this for later", "나중에 보려고 저장"],
  ["needed this today", "오늘 딱 필요했던 글"],
  ["ok but this is actually useful", "근데 이거 진짜 유용하다"],
  ["reading this on the bus to my exam rn", "지금 시험 보러 가는 버스에서 읽는 중"],
  ["the translation helped so much, thank you", "번역 덕분에 이해가 쏙쏙 돼요, 감사해요"],
  ["this account never misses", "이 계정은 실패가 없네"],
  ["screenshotted. thank you!", "캡처했어요. 고마워요!"],
  ["my teacher literally said this today", "우리 선생님이 오늘 딱 이 말 했는데"],
  ["how is this so relatable", "어떻게 이렇게 공감되지"],
  ["sharing this with my study group", "스터디 단톡방에 공유할게"],
  ["more posts like this please!", "이런 글 더 올려 주세요!"]
];
window.REPLY_WORD = [
  ["'{w}' is going straight into my flashcards", "'{w}' 바로 단어 카드에 추가"],
  ["TIL {w} means {m}", "오늘 알았다: {w} = {m}"],
  ["I always mix up {w}. this example makes it click", "{w} 맨날 헷갈렸는데 이 예문으로 확실히 이해됨"],
  ["saw {w} on my mock test yesterday!!", "어제 모의고사에 {w} 나왔어!!"],
  ["using {w} in a sentence today. wish me luck", "오늘 {w} 넣어서 문장 하나 써 볼게. 응원해 줘"],
  ["{w} sounds so fancy lol", "{w} 왠지 엄청 고급져 보임 ㅋㅋ"],
  ["the way I got {w} wrong three times this week", "이번 주에 {w}만 세 번 틀린 나"],
  ["wait, can I use {w} in a formal email?", "잠깐, {w}를 격식 있는 메일에 써도 돼?"]
];
window.REPLY_AUTHOR = [
  ["glad it helped!", "도움이 됐다니 다행이에요!"],
  ["thanks for reading :)", "읽어 줘서 고마워요 :)"],
  ["good luck on your exam!", "시험 잘 보세요!"],
  ["yes, it works well in formal writing too!", "네, 격식 있는 글에서도 잘 어울려요!"]
];
// 인용 템플릿
window.QUOTE_TPL = [
  ["this is exactly what I needed before my exam", "시험 전에 딱 필요했던 글"],
  ["adding '{w}' to today's list", "오늘의 단어 목록에 '{w}' 추가"],
  ["me every single day", "매일의 나"],
  ["tag someone who needs to learn '{w}'", "'{w}' 배워야 하는 사람 태그해"],
  ["the example sentences on this account are elite", "이 계정 예문 수준 미쳤다"],
  ["{w} = {m}. never forgetting this one", "{w} = {m}. 이건 절대 안 잊을 듯"],
  ["this made my commute way more productive", "덕분에 출근길이 훨씬 알차졌다"],
  ["ok this one actually made me laugh", "이건 진짜 웃겼다"]
];
