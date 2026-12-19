// 무선통신: 포네틱 코드, 모스 부호, Q부호, 무선 자격시험 정보 (cert.js 다음에 불러옴)
window.ACCOUNTS.push(
  ["HL Radio Club", "hl_radio_club", "#264653", 1], // 53 국내 아마추어 무선 동호회
  ["Mia on air", "mia_on_air", "#bc6c25", 0],       // 54 미국 햄
  ["Morse Daily", "morse_daily", "#6d597a", 0]      // 55 모스 부호
);
Object.assign(window.BIOS, {
  "hl_radio_club": ["Amateur radio club in Korea. Phonetics, Q-codes, and license tips in English. 73!", 2013, 4],
  "mia_on_air": ["Ham radio operator. Repeaters, field days, and way too many antennas.", 2019, 8],
  "morse_daily": ["One Morse code lesson a day. Dit dah dit.", 2021, 10]
});

window.RADIO_DICT = {
  "phonetic alphabet": ["명", "음성 알파벳, 포네틱 코드 (Alfa, Bravo처럼 글자를 단어로 읽는 표)"],
  "Morse code": ["명", "모스 부호"],
  "call sign": ["명", "호출 부호 (무선국마다 받는 고유 이름)"],
  "frequency": ["명", "주파수"],
  "wavelength": ["명", "파장"],
  "antenna": ["명", "안테나"],
  "transceiver": ["명", "송수신기"],
  "repeater": ["명", "중계기 (신호를 받아 더 멀리 다시 보내는 장치)"],
  "squelch": ["명", "스켈치 (신호가 없을 때 잡음을 막는 기능)"],
  "propagation": ["명", "전파 전달, 전파가 퍼져 나가는 현상"],
  "bandwidth": ["명", "대역폭"],
  "modulation": ["명", "변조 (AM·FM·SSB 등 신호를 실어 보내는 방식)"],
  "amplitude": ["명", "진폭"],
  "interference": ["명", "간섭, 혼신"],
  "mayday": ["감", "메이데이 (생명이 걸린 조난 신호)"],
  "pan-pan": ["감", "팬팬 (긴급하지만 당장 생명이 위협받지는 않는 상황)"],
  "roger": ["감", "로저 (잘 받았음, 수신 확인)"],
  "wilco": ["감", "윌코 (알겠다, 그대로 하겠다)"],
  "over": ["감", "오버 (내 말 끝, 응답하라)"],
  "say again": ["숙어", "다시 말해 달라"],
  "QSL": ["명", "수신 확인; 교신 확인 카드(QSL 카드)"],
  "QTH": ["명", "(무선 용어) 현재 위치"],
  "QRZ": ["명", "누가 나를 불렀습니까?"],
  "QRM": ["명", "인위적 혼신 (다른 신호의 간섭)"],
  "QRN": ["명", "자연 잡음 (번개 등)"],
  "QSY": ["명", "주파수를 옮김"],
  "QRT": ["명", "송신을 멈춤, 방송 종료"],
  "CQ": ["명", "불특정 다수 호출 (누구든 응답해 주세요)"],
  "73": ["명", "무선사들의 끝인사 (best regards)"],
  "signal report": ["명", "신호 보고 (RST: 명료도·강도·음질)"],
  "SWR": ["명", "정재파비 (안테나와 선로가 잘 맞는지 나타내는 값)"],
  "ionosphere": ["명", "전리층"],
  "line of sight": ["명", "가시선 (전파가 직진하는 경로)"],
  "sideband": ["명", "측파대 (SSB: 한쪽 측파대만 쓰는 변조)"],
  "distress": ["명", "조난"]
};

// [계정, "영문", "한국어"]
window.RADIO_POSTS = [
  [53,"NATO {phonetic alphabet|phonetic alphabet}: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike.","NATO 포네틱 코드: 알파, 브라보, 찰리, 델타, 에코, 폭스트롯, 골프, 호텔, 인디아, 줄리엣, 킬로, 리마, 마이크."],
  [53,"Part 2: November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.","2부: 노벰버, 오스카, 파파, 퀘벡, 로미오, 시에라, 탱고, 유니폼, 빅터, 위스키, 엑스레이, 양키, 줄루."],
  [53,"Why 'Alfa' and 'Juliett'? The spellings help speakers of other languages pronounce them correctly.","왜 Alfa, Juliett일까? 다른 언어를 쓰는 사람들도 정확히 발음하도록 철자를 그렇게 정했다."],
  [53,"On the radio, 9 is often said 'niner' so it isn't confused with the German 'nein'.","무선에서 9는 독일어 'nein(아니요)'과 헷갈리지 않도록 흔히 '나이너'라고 말한다."],
  [54,"Spelling my {call sign|call sign} on air: Kilo Bravo Seven... and yes, I practiced in the shower.","방송에서 내 호출 부호 읽기: 킬로 브라보 세븐... 그래, 샤워하면서 연습했다."],
  [54,"Tried to spell my name at a coffee shop using the {phonetic alphabet|phonetic alphabet}. The barista was not impressed.","카페에서 포네틱 코드로 내 이름 철자를 불러 줬다. 바리스타는 감명받지 않았다."],
  [55,"{Morse code|Morse code} basics: E is one dot, T is one dash. The most common letters got the shortest codes.","모스 부호 기초: E는 점 하나, T는 선 하나. 가장 자주 쓰는 글자에 가장 짧은 부호가 붙었다."],
  [55,"Timing rule: a dash is 3 dots long. Gap between letters = 3 units, between words = 7 units.","타이밍 규칙: 선은 점 3개 길이. 글자 사이 간격은 3단위, 단어 사이 간격은 7단위."],
  [55,"SOS is ...---... sent as one continuous signal, not three separate letters.","SOS는 ...---...를 세 글자로 나누지 않고 하나의 연속된 신호로 보낸다."],
  [55,"Letter of the day: A = .-   N = -.   They're mirror images. Learn them as a pair.","오늘의 글자: A = .-, N = -. 서로 거울처럼 반대다. 짝으로 외우자."],
  [55,"Learn {Morse code|Morse code} by sound, not by reading dots and dashes. 'dah-dit-dah-dit' is C.","모스 부호는 점과 선을 읽지 말고 소리로 익히자. '다-디-다-디'는 C."],
  [55,"S = ...   O = ---   So SOS sounds like dit-dit-dit dah-dah-dah dit-dit-dit.","S = ..., O = ---. 그래서 SOS는 디디디 다다다 디디디로 들린다."],
  [53,"Q-codes 101: {QTH|QTH} = location, {QSL|QSL} = I confirm receipt, {QRZ|QRZ} = who is calling me?","Q부호 기초: QTH는 위치, QSL은 수신 확인, QRZ는 누가 나를 불렀나?"],
  [53,"{QRM|QRM} is man-made {interference|interference}. {QRN|QRN} is natural noise like lightning. Know the difference.","QRM은 인위적 혼신, QRN은 번개 같은 자연 잡음. 차이를 알아 두자."],
  [53,"{QSY|QSY} means change frequency. {QRT|QRT} means stop sending. Ending a chat? '{73|73}, QRT.'","QSY는 주파수 변경, QRT는 송신 중지. 대화를 끝낼 때는 '73, QRT.'"],
  [54,"Calling '{CQ|CQ} CQ CQ' on a quiet band and hearing someone answer from 1,000 km away never gets old.","조용한 대역에서 'CQ CQ CQ'를 불렀는데 1,000km 밖에서 누가 응답하는 순간은 질리지가 않는다."],
  [54,"Got a 5-9 {signal report|signal report} today. Readability 5, strength 9. New antenna is working!","오늘 5-9 신호 보고를 받았다. 명료도 5, 강도 9. 새 안테나가 제대로 작동한다!"],
  [53,"{Roger|roger} = I received your message. {Wilco|wilco} = I'll comply. 'Roger wilco' is redundant.","로저는 메시지를 받았다는 뜻, 윌코는 그대로 하겠다는 뜻. '로저 윌코'는 중복 표현이다."],
  [53,"'{Over|over}' = your turn to talk. 'Out' = conversation ended. So 'over and out' makes no sense.","'오버'는 네가 말할 차례, '아웃'은 대화 끝. 그래서 '오버 앤 아웃'은 말이 안 된다."],
  [53,"Didn't catch that? Don't say 'repeat'. On many nets the correct phrase is '{say again|say again}'.","잘 못 들었다면 'repeat' 대신 많은 무선망에서는 'say again'이 맞는 표현이다."],
  [53,"{Mayday|mayday} = grave and imminent danger to life. {Pan-pan|pan-pan} = urgent, but no immediate threat to life. Each is said three times.","메이데이는 생명에 대한 심각하고 임박한 위험, 팬팬은 긴급하지만 당장 생명이 위협받지는 않는 상황. 둘 다 세 번 외친다."],
  [53,"A {distress|distress} call starts with MAYDAY x3, then your {call sign|call sign}, location, and the problem.","조난 호출은 메이데이를 세 번 외친 뒤 호출 부호, 위치, 문제 순서로 말한다."],
  [54,"Wavelength shortcut: λ in meters ≈ 300 / {frequency|frequency} in MHz. 146 MHz → about 2 m. That's why it's the '2-meter band'.","파장 계산 지름길: 파장(m) ≈ 300 / 주파수(MHz). 146MHz면 약 2m. 그래서 '2미터 대역'이라 부른다."],
  [54,"A quarter-wave {antenna|antenna} for 146 MHz is about 51 cm. Cut a little long, then trim.","146MHz용 1/4파장 안테나는 약 51cm다. 조금 길게 자른 다음 다듬자."],
  [54,"{SWR|SWR} of 1:1 is a perfect match. Above about 2:1, check your {antenna|antenna} and coax.","SWR 1:1은 완벽한 정합이다. 2:1을 넘으면 안테나와 동축 케이블을 점검하자."],
  [54,"US 2 m {repeaters|repeater} usually use a 600 kHz offset. Forget the access tone and nobody will hear you.","미국 2m 대역 중계기는 보통 600kHz 오프셋을 쓴다. 접속 톤을 잊으면 아무도 내 말을 못 듣는다."],
  [54,"Turn the {squelch|squelch} up just until the hiss stops. Too high and you'll miss weak signals.","스켈치는 쉿 소리가 멈추는 지점까지만 올리자. 너무 높이면 약한 신호를 놓친다."],
  [53,"HF signals bounce off the {ionosphere|ionosphere} and can cross oceans. VHF/UHF mostly travel {line of sight|line of sight}.","단파(HF)는 전리층에 반사되어 바다를 건널 수 있다. VHF/UHF는 대부분 가시선으로 직진한다."],
  [53,"{Propagation|propagation} changes with the sun. Some days HF is dead; other days you can talk around the world.","전파 전달은 태양에 따라 달라진다. 어떤 날은 단파가 먹통이고, 어떤 날은 세계 어디와도 교신된다."],
  [54,"AM varies {amplitude|amplitude}. FM varies frequency. SSB sends only one {sideband|sideband}, so voice fits in a narrower {bandwidth|bandwidth}.","AM은 진폭을, FM은 주파수를 바꾼다. SSB는 측파대 하나만 보내서 음성이 더 좁은 대역폭에 들어간다."],
  [54,"Bought a handheld {transceiver|transceiver}. Day 1: read the manual. Day 2: still reading the manual.","휴대용 송수신기를 샀다. 1일 차: 설명서 읽기. 2일 차: 아직도 설명서 읽는 중."],
  [54,"US ham exams: Technician and General are 35 questions each, and you need 26 correct. Extra is 50 questions, pass with 37.","미국 아마추어 무선 시험: 테크니션과 제너럴은 각 35문항에 26개 이상 맞혀야 하고, 엑스트라는 50문항 중 37개 이상이다."],
  [54,"A new Technician question pool took effect on July 1, 2026, valid through June 30, 2030. Use updated study materials!","새 테크니션 문제은행이 2026년 7월 1일부터 시행되어 2030년 6월 30일까지 쓰인다. 최신 교재로 공부하자!"],
  [54,"Fun fact: US ham licenses haven't required a {Morse code|Morse code} test since 2007. People still learn it for fun.","재미있는 사실: 미국 아마추어 무선 자격은 2007년부터 모스 부호 시험이 없다. 그래도 사람들은 재미로 배운다."],
  [53,"In Korea, the amateur radio license exam is run by KCA (한국방송통신전파진흥원). Study radio law and basic radio engineering.","국내 아마추어무선기사 자격검정은 한국방송통신전파진흥원(KCA)이 시행한다. 전파법규와 기초 무선공학을 공부하자."],
  [53,"무선설비기사 written exam: multiple choice, 20 questions per subject, 40+ in each subject and a 60 average to pass.","무선설비기사 필기: 객관식, 과목당 20문항, 과목당 40점 이상, 평균 60점 이상이면 합격."],
  [55,"Exchanged my first {QSL|QSL} card by mail today. A postcard proving we talked across 2,000 km. Old school and I love it.","오늘 처음으로 우편으로 QSL 카드를 교환했다. 2,000km 넘게 교신했다는 증명 엽서. 옛날 방식이지만 너무 좋다."]
];

// 무선 연습 문제 (CERT_QUIZ 형식, k:"r")
window.CERT_QUIZ.push(
  {k:"r",c:"무선통신",q:"In the NATO {phonetic alphabet|phonetic alphabet}, what word stands for the letter Q?",ko:"NATO 포네틱 코드에서 Q를 나타내는 단어는?",o:["Quebec","Queen","Quiet","Quota"],e:"Q is Quebec. Neighbors: Papa (P) and Romeo (R).",ek:"Q는 퀘벡이다. 앞뒤 글자는 파파(P), 로미오(R)."},
  {k:"r",c:"무선통신",q:"Which phonetic word stands for W?",ko:"W를 나타내는 포네틱 단어는?",o:["Whiskey","Water","Winter","Wolf"],e:"W is Whiskey. Victor (V) comes before it and X-ray (X) after.",ek:"W는 위스키다. 앞은 빅터(V), 뒤는 엑스레이(X)."},
  {k:"r",c:"무선통신",q:"What is the letter S in {Morse code|Morse code}?",ko:"모스 부호에서 S는?",o:["...","---",".-","-..."],e:"S is three dots. O is three dashes, so SOS is ...---...",ek:"S는 점 세 개다. O는 선 세 개라서 SOS는 ...---...이다."},
  {k:"r",c:"무선통신",q:"In Morse timing, a dash is how long compared to a dot?",ko:"모스 부호에서 선(dash)의 길이는 점(dot)의 몇 배인가?",o:["3 times","2 times","5 times","7 times"],e:"Dash = 3 units. The gap between words is 7 units.",ek:"선은 3단위다. 단어 사이 간격은 7단위다."},
  {k:"r",c:"무선통신",q:"What does the Q-code {QTH|QTH} mean?",ko:"Q부호 QTH의 뜻은?",o:["My location","I confirm receipt","Change frequency","Stop sending"],e:"QTH = location. QSL = receipt confirmed, QSY = change frequency, QRT = stop sending.",ek:"QTH는 위치. QSL은 수신 확인, QSY는 주파수 변경, QRT는 송신 중지."},
  {k:"r",c:"무선통신",q:"Which Q-code describes man-made {interference|interference}?",ko:"인위적 혼신을 뜻하는 Q부호는?",o:["QRM","QRN","QRZ","QSL"],e:"QRM = man-made interference. QRN = natural noise such as lightning.",ek:"QRM은 인위적 혼신, QRN은 번개 같은 자연 잡음이다."},
  {k:"r",c:"무선통신",q:"Which call is used for an urgent situation that is NOT an immediate threat to life?",ko:"긴급하지만 생명에 즉각적인 위협은 아닌 상황에서 쓰는 호출은?",o:["Pan-pan","Mayday","Roger","CQ"],e:"Pan-pan is for urgency. Mayday is for grave, imminent danger to life.",ek:"팬팬은 긴급 상황용이다. 메이데이는 생명에 대한 심각하고 임박한 위험에 쓴다."},
  {k:"r",c:"무선통신",q:"What does '{wilco|wilco}' mean on the radio?",ko:"무선에서 wilco의 뜻은?",o:["I will comply","I received your message","Say that again","End of conversation"],e:"Wilco = will comply. Roger only means 'received'.",ek:"윌코는 '그대로 하겠다'는 뜻이다. 로저는 '받았다'는 뜻일 뿐이다."},
  {k:"r",c:"무선통신",q:"Using λ ≈ 300 / f, what is the {wavelength|wavelength} of a 150 MHz signal?",ko:"λ ≈ 300 / f로 계산할 때 150MHz 신호의 파장은?",o:["2 m","0.5 m","20 m","45 m"],e:"300 / 150 = 2 meters.",ek:"300 / 150 = 2미터."},
  {k:"r",c:"무선통신",q:"Which {modulation|modulation} changes the amplitude of the carrier?",ko:"반송파의 진폭을 바꾸는 변조 방식은?",o:["AM","FM","PM","FSK"],e:"AM = amplitude modulation. FM changes frequency; PM changes phase.",ek:"AM은 진폭 변조다. FM은 주파수를, PM은 위상을 바꾼다."},
  {k:"r",c:"무선통신",q:"How do VHF and UHF signals mostly travel?",ko:"VHF와 UHF 신호는 주로 어떻게 전달되는가?",o:["Line of sight","Ionosphere reflection","Ground wave around the globe","Through undersea cables"],e:"VHF/UHF mostly travel in straight lines. HF is the band that bounces off the ionosphere.",ek:"VHF/UHF는 대부분 직진한다. 전리층에 반사되는 것은 단파(HF)다."},
  {k:"r",c:"무선통신",q:"An {SWR|SWR} of 1:1 means…",ko:"SWR이 1:1이라는 것은?",o:["A perfect match between line and antenna","The antenna is broken","Maximum power is reflected","The signal is too weak to hear"],e:"1:1 means almost no power is reflected back. Higher SWR means a worse match.",ek:"1:1은 반사되어 돌아오는 전력이 거의 없다는 뜻이다. SWR이 높을수록 정합이 나쁘다."},
  {k:"r",c:"무선통신",q:"How many questions are on the US Technician class exam, and how many must be correct?",ko:"미국 테크니션 등급 시험의 문항 수와 합격에 필요한 정답 수는?",o:["35 questions, 26 correct","50 questions, 37 correct","35 questions, 30 correct","25 questions, 18 correct"],e:"Technician: 35 questions, pass with 26. The Extra exam is 50 questions, pass with 37.",ek:"테크니션은 35문항 중 26개 이상. 엑스트라는 50문항 중 37개 이상이다."}
);
