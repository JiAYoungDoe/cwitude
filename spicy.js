// 공격적인 '핫테이크' 글과, 이를 반박·옹호하는 답글(멘션)과 인용 (dev.js 다음에 불러옴)
// [종류, 계정, "영문", "한국어", 답글 [[계정,"영문","한국어"],...], 인용 [[계정,"영문","한국어"],...]]
window.SPICY_POSTS = [
  ["d",42,"If you can't write a {join|join} without googling it, you're not a backend dev. You're a tourist.","검색 없이 조인 하나 못 쓰면 백엔드 개발자가 아니라 관광객이다.",[
    [51,"@hana_ships I google everything and I still ship. this is gatekeeping.","@hana_ships 저는 다 검색하는데도 배포 잘해요. 이건 텃세예요."],
    [47,"harsh, but she's not wrong. JOINs are day-one stuff.","가혹하지만 틀린 말은 아니야. 조인은 첫날 배우는 거잖아."],
    [45,"seniors google syntax every day. knowing what to search IS the skill.","시니어도 매일 문법을 검색해. 뭘 검색할지 아는 게 실력이지."],
    [42,"googling syntax is fine. not knowing what a JOIN does is not.","문법 검색은 괜찮아. 조인이 뭘 하는지 모르는 게 문제지."],
    [37,"the tone though... we can teach without insulting people","근데 말투가... 모욕하지 않고도 가르칠 수 있잖아"]
  ],[
    [51,"this kind of post is why juniors are scared to ask questions. be better.","이런 글 때문에 주니어들이 질문하기 무서워해요. 좀 더 나아집시다."],
    [47,"blunt but fair. learn your {join|join} types, people.","직설적이지만 맞는 말. 조인 종류 좀 익힙시다."],
    [46,"counterpoint: I've seen 'tourists' fix outages faster than SQL purists.","반론: '관광객'이 SQL 원리주의자보다 장애를 더 빨리 고치는 것도 봤어."]
  ]],
  ["d",45,"Backend devs who say CSS is easy have never centered a div in their lives.","CSS가 쉽다는 백엔드 개발자들은 평생 div 하나 가운데 정렬해 본 적이 없다.",[
    [42,"@leo_frontend display: grid; place-items: center. done. next question.","@leo_frontend display: grid; place-items: center. 끝. 다음 질문."],
    [45,"now make it work in an email client from 2009.","그럼 이제 2009년 이메일 클라이언트에서 돌아가게 해 봐."],
    [42,"...ok you win this one.","...이번엔 네가 이겼다."],
    [39,"frontend is harder than people admit. the browser is a hostile environment","프론트엔드는 사람들이 인정하는 것보다 어려워. 브라우저는 적대적인 환경이야"]
  ],[
    [46,"the CSS vs backend war continues. I'm just here for the {edge case|edge case} stories.","CSS 대 백엔드 전쟁은 계속된다. 난 엣지 케이스 썰 들으러 왔을 뿐."],
    [51,"as someone who learned both: CSS made me cry more","둘 다 배워 본 입장에서: CSS 때문에 더 많이 울었어요"]
  ]],
  ["d",44,"If your company still stores passwords in plaintext in 2026, you deserve the breach.","2026년에도 비밀번호를 평문으로 저장하는 회사라면 유출당해도 싸다.",[
    [43,"@ravi_secops the company maybe. the users definitely don't.","@ravi_secops 회사는 그럴지 몰라도 사용자들은 절대 아니지."],
    [44,"fair. I meant the company. users are the victims here.","맞아. 회사를 말한 거야. 여기서 피해자는 사용자지."],
    [42,"some of those systems are 20-year-old {legacy|legacy} code nobody's allowed to touch.","그런 시스템 중엔 아무도 손대면 안 되는 20년 된 레거시 코드도 있어."],
    [44,"then the {vulnerability|vulnerability} is the org chart, not the code.","그럼 취약점은 코드가 아니라 조직도에 있는 거지."]
  ],[
    [50,"Plaintext passwords still show up in breach reports. The fix is decades old: salted, slow hashes.","평문 비밀번호는 여전히 유출 사고 보고서에 등장합니다. 해결책은 수십 년 전부터 있었죠. 솔트를 친 느린 해시."],
    [46,"'deserve' is strong, but negligence has consequences. hash your passwords.","'당해도 싸다'는 심하지만 부주의엔 대가가 따르지. 비밀번호는 해시하자."]
  ]],
  ["d",43,"Prompt engineers aren't engineers. Change my mind.","프롬프트 엔지니어는 엔지니어가 아니다. 반박해 봐.",[
    [39,"@ml_mina writing good evals and prompts for production takes real skill tho","@ml_mina 근데 운영용 프롬프트랑 평가를 잘 만드는 건 진짜 실력이 필요해"],
    [43,"evals, yes. 'add please and thank you' is not engineering.","평가는 인정. '부탁해요, 고마워요' 붙이는 건 엔지니어링이 아니고."],
    [42,"if it's tested, versioned, and monitored, I'll call it engineering.","테스트하고, 버전 관리하고, 모니터링하면 난 그걸 엔지니어링이라 부를래."],
    [51,"my job title literally has 'prompt' in it. please be kind lol","제 직함에 진짜로 '프롬프트'가 들어가요. 살살 해 주세요 ㅋㅋ"]
  ],[
    [49,"Relevant: papers keep finding that heavy scaffolding helps weak models and hurts strong ones. The skills shift fast.","관련 내용: 정교한 뼈대가 약한 모델엔 도움이 되고 강한 모델엔 해가 된다는 논문이 계속 나와요. 필요한 기술이 빠르게 바뀌죠."],
    [45,"gatekeeping job titles in 2026 is a choice.","2026년에 직함으로 텃세 부리는 건 본인 선택이지."]
  ]],
  ["t",38,"Hot take: a TOEIC 900 means nothing if you freeze in a real meeting. Stop flexing scores.","과감한 의견: 실제 회의에서 얼어붙는다면 토익 900은 아무 의미 없다. 점수 자랑 그만해.",[
    [36,"@toeic_990_or_bust bold take from someone whose handle is literally a score","@toeic_990_or_bust 핸들 자체가 점수인 사람이 하기엔 대담한 말인데"],
    [38,"that's exactly why I'm saying it. I chased the number and still froze on my first client call.","그래서 하는 말이야. 점수만 쫓다가 첫 고객 통화에서 얼어붙었거든."],
    [26,"scores open doors though. you can't get into the meeting without one","근데 점수가 문을 열어 주잖아. 점수 없으면 그 회의에 낄 수도 없어"],
    [35,"both: the score gets you hired, speaking keeps you there.","둘 다예요. 점수로 입사하고, 말하기로 버티는 거죠."]
  ],[
    [0,"From HR: we screen by score, but we hire on interviews. Prepare for both.","인사팀에서: 점수로 서류를 거르지만, 채용은 면접으로 합니다. 둘 다 준비하세요."],
    [37,"reading and listening scores don't measure speaking. that's not a flaw, it's just a different test.","읽기·듣기 점수가 말하기를 재진 않아. 결함이 아니라 그냥 다른 시험일 뿐."]
  ]],
  ["g",40,"GRE verbal is just memorizing words nobody uses. Complete waste of time.","GRE 버벌은 아무도 안 쓰는 단어 외우기일 뿐이다. 완전한 시간 낭비.",[
    [20,"@jae_gre_prep nobody? I used '{ephemeral|ephemeral}' in a text today","@jae_gre_prep 아무도? 나 오늘 문자에 ephemeral 썼는데"],
    [17,"precise words make precise thinking possible. that's the point.","정확한 단어가 정확한 사고를 가능하게 해. 그게 핵심이야."],
    [40,"ok but when will I ever say '{obdurate|obdurate}' out loud","알겠는데 내가 obdurate를 소리 내서 말할 일이 언제 있겠어"],
    [15,"you'll read it, though. in every good book.","읽긴 할 거야. 좋은 책마다 나오니까."]
  ],[
    [20,"Counterpoint: half the 'useless' GRE words show up in headlines every week. {Ubiquitous|ubiquitous}, {pragmatic|pragmatic}, {laconic|laconic}...","반론: '쓸모없다'는 GRE 단어의 절반은 매주 헤드라인에 나와요. ubiquitous, pragmatic, laconic..."],
    [19,"me agreeing with this post the night before my GRE","GRE 전날 밤 이 글에 공감하는 나"]
  ]],
  ["p",37,"Memorizing vocab lists is the dumbest way to learn English. Read real books or quit.","단어장 외우기는 영어를 배우는 가장 멍청한 방법이다. 진짜 책을 읽든지, 아니면 그만둬라.",[
    [41,"@dk_reads some of us have an exam in 60 days. novels won't cover 3,000 words in time.","@dk_reads 우린 60일 뒤에 시험이야. 소설로는 3,000단어를 제때 못 끝내."],
    [37,"fair point. lists for the exam, books for life?","좋은 지적. 시험엔 단어장, 인생엔 책?"],
    [35,"the best method: lists + example sentences + review. {Sporadic|sporadic} cramming is the real enemy.","최고의 방법: 단어장 + 예문 + 복습. 진짜 적은 띄엄띄엄 몰아서 하는 공부예요."],
    [36,"this whole app is literally vocab in sentences, so... both?","이 앱 자체가 문장 속 단어 공부인데... 둘 다 아닌가?"]
  ],[
    [41,"'or quit' is wild. not everyone has time to read novels while working two jobs.","'아니면 그만둬'는 너무하네. 투잡 뛰면서 소설 읽을 시간이 다 있는 건 아니잖아."],
    [39,"reading beats lists for me, but telling people to quit is a choice","나한텐 단어장보다 독서가 맞지만, 사람들한테 그만두라고 하는 건 좀"]
  ]],
  ["d",47,"Excel users calling themselves data analysts is my villain origin story.","엑셀 쓰는 사람들이 스스로를 데이터 분석가라고 부르는 게 내가 악당이 된 계기다.",[
    [1,"@jun_sql our whole forecast runs on Excel and it's been right three years in a row.","@jun_sql 우리 예측 전체가 엑셀로 돌아가는데 3년 연속 맞았어요."],
    [47,"ok but is it {reproducible|reproducible}? can anyone else run it?","좋아, 근데 재현 가능해? 다른 사람도 돌릴 수 있어?"],
    [1,"...Kevin can. when he's not on vacation.","...케빈은 할 수 있어요. 휴가 중이 아닐 때는."],
    [48,"the analysis matters more than the tool. pivot tables have saved companies.","도구보다 분석이 중요해. 피벗 테이블이 회사를 살린 적도 있다고."]
  ],[
    [42,"tool snobbery is the most junior thing a senior can do.","도구로 잘난 척하는 건 시니어가 할 수 있는 가장 주니어스러운 행동이야."],
    [43,"half of ML started in a spreadsheet. respect the spreadsheet.","머신러닝의 절반은 스프레드시트에서 시작했어. 스프레드시트를 존중하자."]
  ]],
  ["d",46,"Devs who've never been on-call shouldn't be allowed to push to prod. Period.","당직 서 본 적 없는 개발자는 운영 서버에 배포하면 안 된다. 끝.",[
    [45,"@dana_oncall so new hires just... never deploy?","@dana_oncall 그럼 신입은 그냥... 배포를 영영 못 해?"],
    [46,"they deploy, then they join the rotation. you build it, you run it.","배포하고, 그다음 당직 순번에 들어가는 거지. 만든 사람이 운영도 하는 거야."],
    [42,"agree with the spirit. the 'period' is doing a lot of work though.","취지엔 동의해. 근데 '끝'이라는 말이 너무 세다."],
    [51,"I'd love to learn on-call, but nobody shows us how","당직을 배우고 싶은데 아무도 방법을 안 알려 줘요"]
  ],[
    [44,"strong agree. nothing teaches {least privilege|least privilege} like a 3am page caused by your own change.","강하게 동의. 내 변경 때문에 새벽 3시에 호출받는 것만큼 최소 권한을 잘 가르쳐 주는 건 없어."],
    [47,"gatekeeping deploys won't fix flaky systems. better {observability|observability} will.","배포를 막는다고 불안정한 시스템이 고쳐지진 않아. 더 나은 관측 가능성이 고쳐 주지."]
  ]],
  ["h",22,"Reply-all people should lose email privileges. Forever.","전체 답장하는 사람들은 이메일 권한을 영구 박탈해야 한다.",[
    [10,"@office_lol what if it's a genuine question for everyone","@office_lol 모두에게 진짜로 물어볼 게 있으면요?"],
    [22,"then it's a meeting. and we hate those too.","그럼 그건 회의지. 우린 그것도 싫어해."],
    [38,"the reply-all 'please remove me from this list' chain is my favorite genre","'이 목록에서 빼 주세요' 전체 답장 릴레이가 내 최애 장르야"]
  ],[
    [12,"Official IT stance: please stop replying all to the 'printer is fixed' email.","IT팀 공식 입장: '프린터 고쳐졌습니다' 메일에 전체 답장 좀 그만해 주세요."],
    [21,"reply-all is chaos and chaos is content","전체 답장은 혼돈이고, 혼돈은 곧 콘텐츠다"]
  ]],
  ["d",51,"Seniors who answer every question with 'read the docs' are the reason juniors quit.","모든 질문에 '문서나 읽어'라고 답하는 시니어들이 주니어가 그만두는 이유다.",[
    [42,"@sam_junior sometimes 'read the docs' is the kindest answer. the docs are good.","@sam_junior 가끔은 '문서 읽어'가 가장 친절한 답이야. 문서가 잘 돼 있거든."],
    [51,"then link the section! 'read the docs' with no link is a door slammed shut","그럼 해당 부분 링크라도 주세요! 링크 없는 '문서 읽어'는 문을 쾅 닫는 거예요"],
    [45,"linking the exact section takes 10 seconds. do it, seniors.","정확한 부분 링크 거는 데 10초면 돼. 시니어들, 그렇게 합시다."],
    [43,"and juniors: say what you already tried. it changes everything.","그리고 주니어들은 이미 뭘 해 봤는지 말해 줘. 그게 다 바꿔 놔."]
  ],[
    [46,"best team I ever worked on had one rule: no question is dumb, but show your {stack trace|stack trace}.","내가 일했던 최고의 팀엔 규칙이 하나 있었어. 바보 같은 질문은 없다, 단 스택 트레이스는 보여 줘."],
    [42,"counter-take: juniors who never open the docs are why seniors say it.","반대 의견: 문서를 전혀 안 여는 주니어 때문에 시니어들이 그 말을 하는 거야."]
  ]]
];
