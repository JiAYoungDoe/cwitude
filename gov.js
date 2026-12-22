// 공무원 시험: 9급·7급 전산직 빈출 개념, 시험 정보, 기출 유형 연습 문제.
// 연습 문제는 빈출 개념을 바탕으로 새로 만든 문제이며, 실제 기출문제를 옮긴 것이 아님.
// 시험 정보는 2026년 말 기준. 정확한 과목·일정은 그해 채용 공고(사이버국가고시센터 등)로 확인.
window.ACCOUNTS.push(
  ["공시 전산 Lab", "gongsi_cs_lab", "#2f6fde", 1],   // 84
  ["Sec Notes 9급", "sec_notes_9", "#0b7a5c", 0],      // 85
  ["Gov Exam Bank", "gov_exam_bank", "#7a3fd1", 1],    // 86
  ["공시 영어 Mail Room", "gongsi_mailroom", "#e8590c", 0], // 87
  ["PSAT 1일 1문", "psat_daily", "#1c7c8c", 0],        // 88
  ["공시생 다이어리", "gongsi_diary", "#c2255c", 0]     // 89
);
Object.assign(window.BIOS, {
  "gongsi_cs_lab": ["9급 컴퓨터일반 · 7급 전산 전공 빈출 개념을 영어 한 줄로. Notes, not legal or official guidance.", 2023, 3],
  "sec_notes_9": ["정보보호론 빈출 개념 정리. CIA, crypto, access control, attacks.", 2024, 1],
  "gov_exam_bank": ["9급·7급 전산직 기출 유형 연습 문제. All questions are original, written from frequently tested topics.", 2024, 6],
  "gongsi_mailroom": ["9급 영어 신유형 대비: emails, notices, and the words that keep showing up in them ✉️", 2025, 1],
  "psat_daily": ["7급 PSAT 언어논리·자료해석·상황판단, one small drill a day 📊", 2024, 9],
  "gongsi_diary": ["공시생의 하루. coffee, 컴일, and pure willpower ☕", 2025, 2]
});

window.GOV_DICT = {
  "civil service": ["명", "공직, 공무원 조직"],
  "civil servant": ["명", "공무원"],
  "aptitude": ["명", "적성, 소질"],
  "proficiency": ["명", "능숙도, 숙련도"],
  "written exam": ["명", "필기시험"],
  "page replacement": ["명", "페이지 교체 (메모리가 꽉 찼을 때 내보낼 페이지를 고르는 것)"],
  "Belady's anomaly": ["명", "벨레이디의 모순 (프레임을 늘렸는데 페이지 부재가 오히려 늘어나는 현상)"],
  "page fault": ["명", "페이지 부재 (필요한 페이지가 메모리에 없는 상황)"],
  "preemptive": ["형", "선점형의 (실행 중인 작업을 빼앗을 수 있는)"],
  "round robin": ["명", "라운드 로빈 (시간 할당량만큼 돌아가며 실행하는 스케줄링)"],
  "time quantum": ["명", "시간 할당량 (라운드 로빈에서 한 번에 주는 실행 시간)"],
  "two's complement": ["명", "2의 보수 (음수를 나타내는 방법)"],
  "absorption": ["명", "흡수 법칙 (A + AB = A); 흡수"],
  "postfix": ["명", "후위 표기법 (연산자를 피연산자 뒤에 쓰는 표기)"],
  "subnet mask": ["명", "서브넷 마스크 (IP 주소에서 네트워크 부분을 구분하는 값)"],
  "broadcast address": ["명", "브로드캐스트 주소 (네트워크 안 모든 호스트에게 보내는 주소)"],
  "fully associative": ["형", "완전 연관 (캐시 블록이 아무 줄에나 들어갈 수 있는 사상 방식)"],
  "pipelining": ["명", "파이프라이닝 (명령어 처리 단계를 겹쳐서 동시에 진행)"],
  "hazard": ["명", "해저드 (파이프라인 진행을 방해하는 충돌); 위험"],
  "stable sort": ["명", "안정 정렬 (값이 같은 원소의 원래 순서를 유지하는 정렬)"],
  "spanning tree": ["명", "신장 트리 (그래프의 모든 정점을 사이클 없이 잇는 트리)"],
  "adjacency matrix": ["명", "인접 행렬 (정점 사이 연결을 표로 나타낸 것)"],
  "B-tree": ["명", "B-트리 (디스크 기반 인덱스에 쓰이는 균형 다진 탐색 트리)"],
  "AVL tree": ["명", "AVL 트리 (왼쪽·오른쪽 높이 차가 1 이하인 균형 이진 탐색 트리)"],
  "two-phase locking": ["명", "2단계 로킹 (확장 단계 후 축소 단계로 잠금을 다루는 규약)"],
  "serializability": ["명", "직렬 가능성 (동시 실행 결과가 어떤 순차 실행과 같음)"],
  "referential integrity": ["명", "참조 무결성 (외래 키 값은 참조하는 기본 키에 있거나 NULL)"],
  "entity integrity": ["명", "개체 무결성 (기본 키는 NULL이나 중복을 가질 수 없음)"],
  "projection": ["명", "프로젝트 연산 (릴레이션에서 원하는 속성(열)만 고르는 연산); 투영"],
  "cyclomatic complexity": ["명", "순환 복잡도 (제어 흐름 그래프의 독립 경로 수, V(G)=E-N+2)"],
  "cost estimation": ["명", "비용 산정"],
  "symmetric-key": ["형", "대칭키의 (암호화와 복호화에 같은 키를 쓰는)"],
  "factoring": ["명", "소인수분해"],
  "confidentiality": ["명", "기밀성 (허가된 사람만 정보를 볼 수 있음)"],
  "integrity": ["명", "무결성 (정보가 허가 없이 바뀌지 않음); 정직함"],
  "availability": ["명", "가용성 (필요할 때 쓸 수 있음); 이용 가능성"],
  "non-repudiation": ["명", "부인 방지 (보내거나 받은 사실을 부인할 수 없게 함)"],
  "digital signature": ["명", "전자 서명"],
  "certificate authority": ["명", "인증 기관 (CA, 인증서를 발급하고 서명하는 기관)"],
  "ticket": ["명", "티켓 (커버로스에서 인증을 증명하는 증표); 표"],
  "tunnel mode": ["명", "터널 모드 (IPsec에서 원래 IP 패킷 전체를 보호하는 방식)"],
  "SYN flooding": ["명", "SYN 플러딩 (SYN만 대량으로 보내 반쯤 열린 연결로 서버를 채우는 공격)"],
  "parameterized query": ["명", "매개변수화 쿼리 (입력을 값으로만 다뤄 SQL 삽입을 막는 방법)"],
  "least privilege": ["명", "최소 권한 (필요한 만큼만 권한을 줌)"],
  "hand in": ["숙어", "제출하다"],
  "mandatory": ["형", "의무적인, 필수의"],
  "eligible": ["형", "자격이 있는"],
  "be subject to": ["숙어", "~의 대상이다, ~을 받아야 한다"],
  "renovation": ["명", "보수 공사, 리모델링"],
  "resident": ["명", "주민, 거주자"],
  "inquiry": ["명", "문의"],
  "in accordance with": ["숙어", "~에 따라"],
  "prior to": ["숙어", "~ 전에"],
  "waive": ["동", "(요금·권리를) 면제하다, 포기하다"],
  "reimburse": ["동", "(비용을) 돌려주다, 상환하다"],
  "notice": ["명", "공지, 안내문; 통지"],
  "respondent": ["명", "응답자"],
  "percentage point": ["명", "퍼센트포인트 (%p, 비율끼리의 차이)"],
  "burnout": ["명", "번아웃, 극도의 피로"]
};

window.GOV_POSTS = [
  // 시험 정보 (84)
  [84, "9급 전산직 written exam: 국어, 영어, 한국사 + two majors, 컴퓨터일반 and 정보보호론. Majors decide a lot, so don't leave them for last 💾", "9급 전산직 필기: 국어·영어·한국사 + 전공 두 과목(컴퓨터일반, 정보보호론). 전공에서 갈리니 미루지 말 것 💾"],
  [84, "7급 국가직: round 1 is PSAT, an {aptitude|aptitude} test (언어논리·자료해석·상황판단, 25 questions each, 60 min each). English and 한국사 are replaced by certified scores.", "7급 국가직: 1차는 적성 시험인 PSAT(언어논리·자료해석·상황판단, 영역별 25문항·60분). 영어와 한국사는 검정시험 성적으로 대체된다."],
  [84, "7급 round 2 = four major subjects. For 전산 that's the deep stuff: 자료구조, 데이터베이스, 소프트웨어공학 and friends. Check the year's notice for the exact list.", "7급 2차는 전공 4과목. 전산은 자료구조, 데이터베이스, 소프트웨어공학 같은 깊은 과목들. 정확한 과목은 그해 공고로 확인."],
  [84, "Since 2025, 9급 국어 and 영어 test job skills instead of memorization: emails, notices, reading for meaning. Exam time went from 100 to 110 minutes.", "2025년부터 9급 국어·영어는 암기 대신 직무 능력을 본다: 이메일, 안내문, 뜻을 파악하는 독해. 시험 시간도 100분에서 110분으로 늘었다."],
  [84, "PSAT news: from 2027 it becomes a separate test with 심화 and 기본 levels, and 지방직 7급 swaps 국어 for PSAT. One score, more doors 🚪", "PSAT 소식: 2027년부터 심화·기본으로 나뉜 별도 검정시험이 되고, 지방직 7급은 국어 대신 PSAT를 본다. 성적 하나로 여러 시험에 🚪"],
  [84, "컴퓨터일반 hot zones: OS (scheduling, {page replacement|page replacement}, deadlock), data structures, networks (OSI, subnetting), DB (normal forms, SQL), logic circuits.", "컴퓨터일반 빈출 구역: 운영체제(스케줄링·페이지 교체·교착 상태), 자료구조, 네트워크(OSI·서브네팅), DB(정규형·SQL), 논리 회로."],
  // 9급 컴퓨터일반 개념 (84)
  [84, "{Belady's anomaly|Belady's anomaly}: give FIFO more frames and you can get MORE {page faults|page fault}. LRU and OPT never do this.", "벨레이디의 모순: FIFO는 프레임을 늘려도 페이지 부재가 오히려 늘 수 있다. LRU와 OPT는 이런 일이 없다."],
  [84, "{Preemptive|preemptive} scheduling can take the CPU away mid-task: {round robin|round robin}, SRT. Non-preemptive: FCFS, SJF, HRN.", "선점형 스케줄링은 실행 중에 CPU를 빼앗을 수 있다: 라운드 로빈, SRT. 비선점형: FCFS, SJF, HRN."],
  [84, "HRN priority = (waiting time + service time) ÷ service time. Long waits push your priority up, so nobody starves forever ⏳", "HRN 우선순위 = (대기 시간 + 서비스 시간) ÷ 서비스 시간. 오래 기다릴수록 우선순위가 올라가 기아 상태를 막는다 ⏳"],
  [84, "{Round robin|round robin} tip: make the {time quantum|time quantum} huge and it behaves like FCFS. Make it tiny and context switching eats the CPU.", "라운드 로빈 팁: 시간 할당량을 아주 크게 하면 FCFS처럼 동작하고, 아주 작게 하면 문맥 교환이 CPU를 잡아먹는다."],
  [84, "8-bit {two's complement|two's complement} of -5: write 5 (00000101), flip the bits (11111010), add 1 → 11111011.", "8비트 2의 보수로 -5: 5(00000101)를 쓰고, 비트를 뒤집고(11111010), 1을 더하면 11111011."],
  [84, "Boolean shortcut ({absorption|absorption}): A + AB = A and A(A + B) = A. Saves you a whole K-map sometimes.", "불 대수 지름길(흡수 법칙): A + AB = A, A(A + B) = A. 카르노 맵을 통째로 아낄 때가 있다."],
  [84, "Infix A + B * C → {postfix|postfix} A B C * +. Multiplication binds first, so it gets written first.", "중위식 A + B * C → 후위식 A B C * +. 곱셈이 먼저 묶이니 먼저 적힌다."],
  [84, "/26 {subnet mask|subnet mask} = 255.255.255.192 → 64 addresses per subnet, 62 usable hosts (minus network and {broadcast address|broadcast address}).", "/26 서브넷 마스크 = 255.255.255.192 → 서브넷당 주소 64개, 쓸 수 있는 호스트 62개(네트워크·브로드캐스트 주소 제외)."],
  [84, "Cache mapping: direct = one fixed line, set-associative = any line in one set, {fully associative|fully associative} = anywhere. More freedom, more comparison hardware.", "캐시 사상: 직접 사상은 정해진 한 줄, 집합 연관은 한 집합 안 아무 줄, 완전 연관은 어디든. 자유로울수록 비교 회로가 많이 든다."],
  [84, "{Pipelining|pipelining} {hazards|hazard}: structural (same hardware), data (needs a result not ready yet), control (branches). Forwarding fixes many data hazards.", "파이프라인 해저드: 구조적(같은 하드웨어), 데이터(아직 안 나온 결과 필요), 제어(분기). 데이터 해저드는 포워딩으로 많이 해결한다."],
  [84, "{Stable sort|stable sort} squad: insertion, bubble, merge. Not stable: selection, quick, heap. Exams love this list.", "안정 정렬: 삽입, 버블, 합병. 불안정 정렬: 선택, 퀵, 힙. 시험이 정말 좋아하는 목록."],
  [84, "ARP: IP → MAC. RARP: MAC → IP. ICMP: error and ping messages. DNS: name → IP. Four letters each, four different jobs.", "ARP: IP → MAC. RARP: MAC → IP. ICMP: 오류·핑 메시지. DNS: 이름 → IP. 넉 자씩인데 하는 일은 다 다르다."],
  // 7급 전공 (84)
  [84, "A {spanning tree|spanning tree} of a graph with n vertices always has n − 1 edges. Kruskal adds the cheapest safe edge; Prim grows from one vertex.", "정점이 n개인 그래프의 신장 트리는 항상 간선이 n − 1개. 크루스칼은 가장 싼 안전한 간선을 더하고, 프림은 한 정점에서 키워 나간다."],
  [84, "{B-tree|B-tree} of order m: each node has at most m children and m − 1 keys, and every leaf sits at the same depth. Built for disk-based indexes.", "차수 m인 B-트리: 노드마다 자식은 최대 m개, 키는 최대 m − 1개, 모든 리프는 같은 깊이. 디스크 기반 인덱스를 위해 만든 구조."],
  [84, "{AVL tree|AVL tree}: left and right heights differ by at most 1 at every node. Break the rule → rotate (LL, RR, LR, RL).", "AVL 트리: 모든 노드에서 왼쪽·오른쪽 높이 차가 1 이하. 규칙이 깨지면 회전(LL, RR, LR, RL)."],
  [84, "{Two-phase locking|two-phase locking}: grow (only acquire locks), then shrink (only release). It guarantees conflict {serializability|serializability}, but deadlocks can still happen.", "2단계 로킹: 확장 단계(잠금만 획득) 후 축소 단계(해제만). 충돌 직렬 가능성은 보장하지만 교착 상태는 여전히 생길 수 있다."],
  [84, "{Entity integrity|entity integrity}: primary keys can't be NULL. {Referential integrity|referential integrity}: a foreign key must match an existing primary key or be NULL.", "개체 무결성: 기본 키는 NULL 불가. 참조 무결성: 외래 키는 존재하는 기본 키 값과 같거나 NULL이어야 한다."],
  [84, "Relational algebra: σ (select) picks rows, π ({projection|projection}) picks columns, ⋈ joins. Don't mix up SQL SELECT with σ!", "관계 대수: σ(셀렉트)는 행을, π(프로젝트)는 열을 고르고, ⋈는 조인. SQL의 SELECT와 σ를 헷갈리지 말 것!"],
  [84, "McCabe {cyclomatic complexity|cyclomatic complexity}: V(G) = E − N + 2. Edges 9, nodes 8 → 3 independent paths to test.", "맥케이브 순환 복잡도: V(G) = E − N + 2. 간선 9, 노드 8 → 테스트할 독립 경로 3개."],
  [84, "COCOMO = {cost estimation|cost estimation} from lines of code; function points measure features instead. CMMI is about process maturity, not cost.", "COCOMO는 코드 줄 수로 비용을 산정하고, 기능 점수(FP)는 기능을 센다. CMMI는 비용이 아니라 프로세스 성숙도."],
  // 정보보호론 (85)
  [85, "CIA triad: {confidentiality|confidentiality} (only the right people see it), {integrity|integrity} (no unauthorized changes), {availability|availability} (it works when needed).", "CIA 3요소: 기밀성(허가된 사람만 봄), 무결성(허가 없이 안 바뀜), 가용성(필요할 때 쓸 수 있음)."],
  [85, "DDoS hits {availability|availability}. Sniffing hits {confidentiality|confidentiality}. Tampering hits {integrity|integrity}. Match the attack to the letter 🎯", "DDoS는 가용성, 스니핑은 기밀성, 변조는 무결성을 해친다. 공격과 요소를 짝지어 보자 🎯"],
  [85, "{Symmetric-key|symmetric-key}: DES, 3DES, AES, SEED, ARIA (fast, but key sharing is hard). Public-key: RSA, ECC, ElGamal.", "대칭키: DES, 3DES, AES, SEED, ARIA (빠르지만 키 공유가 어렵다). 공개키: RSA, ECC, ElGamal."],
  [85, "RSA's safety rests on {factoring|factoring} huge numbers being hard. Diffie-Hellman and ElGamal lean on the discrete logarithm problem instead.", "RSA의 안전성은 큰 수의 소인수분해가 어렵다는 데 있다. 디피-헬먼과 엘가말은 이산 대수 문제에 기댄다."],
  [85, "Hash functions are one-way: great for integrity checks, password storage, and signatures. You can't 'decrypt' a hash back to the original.", "해시 함수는 일방향: 무결성 확인, 비밀번호 저장, 서명에 좋다. 해시를 원래 데이터로 '복호화'할 수는 없다."],
  [85, "{Digital signature|digital signature} = sign with your private key, verify with your public key. It gives integrity, authentication, and {non-repudiation|non-repudiation}.", "전자 서명 = 개인키로 서명하고 공개키로 검증. 무결성, 인증, 부인 방지를 제공한다."],
  [85, "Bell-LaPadula protects {confidentiality|confidentiality}: no read up, no write down. Biba protects {integrity|integrity}: no read down, no write up.", "벨-라파둘라는 기밀성: 상위 읽기 금지, 하위 쓰기 금지. 비바는 무결성: 하위 읽기 금지, 상위 쓰기 금지."],
  [85, "PKI: the {certificate authority|certificate authority} issues and signs certificates, the RA checks who you are, and CRL/OCSP tell you which certificates were revoked.", "PKI: 인증 기관(CA)은 인증서를 발급·서명하고, 등록 기관(RA)은 신원을 확인하며, CRL·OCSP는 폐기된 인증서를 알려 준다."],
  [85, "Kerberos: log in once, get a {ticket|ticket} from the KDC, show tickets instead of your password. Time sync matters because tickets expire.", "커버로스: 한 번 로그인해 KDC에서 티켓을 받고, 비밀번호 대신 티켓을 보여 준다. 티켓에 유효 시간이 있어 시간 동기화가 중요하다."],
  [85, "IPsec transport mode protects the payload; {tunnel mode|tunnel mode} wraps the whole original IP packet in a new one (classic site-to-site VPN). AH = integrity, ESP = encryption too.", "IPsec 전송 모드는 페이로드를 보호하고, 터널 모드는 원래 IP 패킷 전체를 새 패킷으로 감싼다(사이트 간 VPN). AH는 무결성, ESP는 암호화까지."],
  [85, "{SYN flooding|SYN flooding} leaves half-open connections until the server's queue is full. SYN cookies are a classic defense 🍪", "SYN 플러딩은 반쯤 열린 연결을 쌓아 서버 대기열을 꽉 채운다. SYN 쿠키가 대표적인 방어 🍪"],
  [85, "SQL injection fix #1: {parameterized queries|parameterized query} (prepared statements). Input is treated as data, never as SQL code.", "SQL 삽입 방어 1순위: 매개변수화 쿼리(프리페어드 스테이트먼트). 입력을 SQL 코드가 아니라 데이터로만 다룬다."],
  [85, "{Least privilege|least privilege}: give each account only the access it needs. Exams pair it with separation of duties and need-to-know.", "최소 권한: 계정마다 필요한 만큼만 권한을 준다. 시험에선 직무 분리, 알 필요 원칙과 함께 나온다."],
  // 9급 영어 신유형 (87)
  [87, "9급 영어 now loves emails and {notices|notice}. Words that keep appearing: {mandatory|mandatory}, {eligible|eligible}, {inquiry|inquiry}, {prior to|prior to} ✉️", "요즘 9급 영어는 이메일과 안내문을 좋아한다. 자주 나오는 단어: mandatory, eligible, inquiry, prior to ✉️"],
  [87, "\"All {residents|resident} must {hand in|hand in} the form {prior to|prior to} May 10.\" → hand in = submit. prior to = before. Two swaps worth memorizing.", "\"모든 주민은 5월 10일 전에 신청서를 제출해야 합니다.\" → hand in = submit, prior to = before. 외워 둘 만한 짝."],
  [87, "\"Applications {are subject to|be subject to} review.\" Not 'subjects' as in school! It means they'll be checked before approval.", "\"신청서는 심사를 받아야 합니다.\" 학교 과목 subject가 아니다! 승인 전에 검토한다는 뜻."],
  [87, "\"Fees will be {waived|waive} for {eligible|eligible} applicants.\" waive = not charge. eligible = meets the conditions. Classic notice combo.", "\"자격을 갖춘 신청자는 수수료를 면제받습니다.\" waive = 청구하지 않다, eligible = 조건을 갖춘. 안내문 단골 조합."],
  [87, "\"Travel costs will be {reimbursed|reimburse} {in accordance with|in accordance with} the guidelines.\" = you get the money back, following the rules 💸", "\"출장비는 지침에 따라 환급됩니다.\" = 규정대로 돈을 돌려받는다는 뜻 💸"],
  [87, "\"The library will be closed for {renovation|renovation} from June 3 to June 7.\" Quick check: that's 5 days, both ends included. Notice questions love counting.", "\"도서관은 6월 3일부터 7일까지 보수 공사로 휴관합니다.\" 확인: 양 끝 포함 5일. 안내문 문제는 날짜 세기를 좋아한다."],
  [87, "Email closer you'll see a lot: \"For further {inquiries|inquiry}, please contact the Civil Affairs Team.\" = 더 궁금하면 여기로 연락하세요.", "자주 보는 이메일 마무리: \"추가 문의는 민원팀으로 연락 바랍니다.\""],
  [87, "\"Attendance is {mandatory|mandatory} for all new {civil servants|civil servant}.\" mandatory = required, not optional. Opposite: voluntary.", "\"모든 신규 공무원은 반드시 참석해야 합니다.\" mandatory = 필수, 선택이 아님. 반대말: voluntary."],
  // PSAT (88)
  [88, "자료해석 warm-up: applicants went from 2,000 to 2,500. Increase rate = 500 ÷ 2,000 = 25%. Always divide by the OLD number.", "자료해석 몸풀기: 지원자가 2,000명에서 2,500명으로. 증가율 = 500 ÷ 2,000 = 25%. 항상 '이전 값'으로 나눈다."],
  [88, "Rate 20% → 25% is +5 {percentage points|percentage point}, but a 25% increase. PSAT traps live in that difference 🪤", "비율 20% → 25%는 5%p 증가지만, 증가율로는 25%. PSAT 함정은 이 차이에 산다 🪤"],
  [88, "언어논리 logic: \"If A then B\" is equivalent to \"If not B then not A\" (contrapositive). \"If B then A\" is NOT guaranteed.", "언어논리: \"A이면 B\"는 \"B가 아니면 A가 아니다\"(대우)와 같다. \"B이면 A\"는 보장되지 않는다."],
  [88, "상황판단 habit: read the rule, then the exceptions (단서·다만), THEN the question. Most wrong answers ignore one exception.", "상황판단 습관: 규칙을 읽고, 예외(단서·다만)를 읽고, 그다음 문제. 오답은 대개 예외 하나를 놓친다."],
  // 공시생 일상 (89)
  [89, "day 112 of 공시: I now dream in {page faults|page fault}. my brain swapped out my weekend plans 😵", "공시 112일째: 이제 꿈에서도 페이지 부재가 난다. 뇌가 주말 계획을 스왑 아웃했다 😵"],
  [89, "study cafe at 7am, 컴일 lecture, 정보보호 flashcards, english {notices|notice}, repeat. avoiding {burnout|burnout} = sleeping 7 hours no matter what 😴", "아침 7시 스터디카페, 컴일 강의, 정보보호 카드, 영어 안내문, 반복. 번아웃 피하는 법 = 무슨 일이 있어도 7시간 자기 😴"],
  [89, "me explaining {Belady's anomaly|Belady's anomaly} to my mom: 'more frames, more problems'. her: 'so like our fridge' 🧊😂", "엄마한테 벨레이디의 모순 설명함: '프레임이 늘수록 문제가 늘어'. 엄마: '우리 냉장고 같네' 🧊😂"],
  [89, "mock exam: 컴일 90, 정보보호 85, 영어... we don't talk about 영어. ok we do, I'm reading one email a day now 📬", "모의고사: 컴일 90, 정보보호 85, 영어는... 말 안 할래. 아니 할게, 이제 하루에 이메일 하나씩 읽는 중 📬"],
  [89, "the {civil service|civil service} dream: stable job, regular hours, and finally a lunch break that's actually an hour 🍱", "공직의 꿈: 안정된 직장, 규칙적인 근무 시간, 그리고 진짜 한 시간짜리 점심시간 🍱"],
  [89, "reminder to every 공시생: one bad mock exam is data, not a verdict. adjust and keep going 💪", "모든 공시생에게: 모의고사 한 번 망친 건 데이터지 판결이 아니다. 고치고 계속 가자 💪"]
];

// 기출 유형 연습 문제 (모두 새로 만든 문제). o[0]이 정답.
window.GOV_QUIZ = [
  // 9급 컴퓨터일반
  {k:"gov",c:"9급 컴퓨터일반",q:"Which page replacement algorithm can show {Belady's anomaly|Belady's anomaly}?",ko:"벨레이디의 모순이 나타날 수 있는 페이지 교체 알고리즘은?",o:["FIFO","LRU","OPT (Optimal)"],e:"With FIFO, adding frames can increase page faults. LRU and OPT are stack algorithms, so they never do.",ek:"FIFO는 프레임을 늘려도 페이지 부재가 늘 수 있다. LRU와 OPT는 스택 알고리즘이라 그런 일이 없다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Which CPU scheduling algorithm is {preemptive|preemptive}?",ko:"다음 중 선점형 CPU 스케줄링은?",o:["Round Robin","FCFS","Non-preemptive SJF","HRN"],e:"Round Robin takes the CPU back when the time quantum runs out. FCFS, non-preemptive SJF and HRN are non-preemptive.",ek:"라운드 로빈은 시간 할당량이 끝나면 CPU를 회수한다. FCFS, 비선점 SJF, HRN은 비선점형이다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"How is HRN priority calculated?",ko:"HRN 스케줄링의 우선순위 계산식은?",o:["(waiting time + service time) ÷ service time","service time ÷ waiting time","waiting time − service time","service time × waiting time"],e:"The longer a job waits, the higher its priority becomes, which prevents starvation.",ek:"오래 기다릴수록 우선순위가 높아져 기아 상태를 막는다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"In 8-bit {two's complement|two's complement}, how is −5 written?",ko:"8비트 2의 보수로 −5를 나타내면?",o:["11111011","11111010","10000101","11111100"],e:"5 = 00000101 → flip bits 11111010 → add 1 = 11111011. 11111010 is the one's complement; 10000101 is sign-magnitude.",ek:"5 = 00000101 → 비트 반전 11111010 → 1 더하기 11111011. 11111010은 1의 보수, 10000101은 부호-크기 표현이다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Which is NOT a typical feature of RISC?",ko:"RISC의 일반적인 특징이 아닌 것은?",o:["Many complex, variable-length instructions","Fixed-length instructions","Load/store architecture","Many general-purpose registers"],e:"Complex variable-length instructions describe CISC. RISC keeps instructions simple and uniform.",ek:"복잡한 가변 길이 명령어는 CISC의 특징이다. RISC는 명령어를 단순하고 일정하게 유지한다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Which cache mapping lets a memory block go into ANY cache line?",ko:"메모리 블록이 캐시의 어느 줄에나 들어갈 수 있는 사상 방식은?",o:["Fully associative","Direct mapping","Set-associative","Write-back"],e:"Fully associative allows any line. Direct mapping fixes one line; set-associative allows any line within one set. Write-back is a write policy, not a mapping.",ek:"완전 연관은 어느 줄이든 가능하다. 직접 사상은 한 줄로 고정, 집합 연관은 한 집합 안에서만 자유롭다. 후기입(write-back)은 사상이 아니라 쓰기 정책이다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Push A, B, C onto a stack, pop once, push D, then pop twice. In what order were items popped?",ko:"스택에 A, B, C를 넣고 한 번 꺼낸 뒤 D를 넣고 두 번 꺼냈다. 꺼낸 순서는?",o:["C, D, B","C, B, D","A, B, C","D, C, B"],e:"Pop → C. Push D (stack: A, B, D). Pop → D, pop → B.",ek:"꺼냄 → C. D 넣기(스택: A, B, D). 꺼냄 → D, 꺼냄 → B."},
  {k:"gov",c:"9급 컴퓨터일반",q:"What is the {postfix|postfix} form of A + B * C?",ko:"A + B * C를 후위 표기법으로 바꾸면?",o:["A B C * +","A B + C *","+ A * B C","A B * C +"],e:"B * C is evaluated first, so it becomes B C *, then A is added: A B C * +. '+ A * B C' is prefix.",ek:"B * C를 먼저 계산하므로 B C *, 그다음 A를 더해 A B C * +. '+ A * B C'는 전위 표기법이다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Which sorting algorithm is stable?",ko:"다음 중 안정 정렬은?",o:["Merge sort","Quick sort","Heap sort","Selection sort"],e:"Merge sort keeps equal elements in their original order. Quick, heap and selection sort are not stable in their usual form.",ek:"합병 정렬은 같은 값의 원래 순서를 유지한다. 퀵, 힙, 선택 정렬은 일반적인 구현에서 불안정하다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"What is the worst-case time complexity of quick sort?",ko:"퀵 정렬의 최악 시간 복잡도는?",o:["O(n²)","O(n log n)","O(n)","O(log n)"],e:"If the pivot is always the smallest or largest value, partitions are unbalanced and it degrades to O(n²). Average is O(n log n).",ek:"피벗이 늘 최솟값이나 최댓값이면 분할이 한쪽으로 쏠려 O(n²)이 된다. 평균은 O(n log n)."},
  {k:"gov",c:"9급 컴퓨터일반",q:"With a /26 {subnet mask|subnet mask}, how many hosts can each subnet use?",ko:"/26 서브넷 마스크에서 서브넷당 사용할 수 있는 호스트 수는?",o:["62","64","30","126"],e:"6 host bits → 2⁶ = 64 addresses, minus the network and broadcast addresses = 62.",ek:"호스트 비트 6개 → 2⁶ = 64개 주소에서 네트워크·브로드캐스트 주소를 빼면 62개."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Which protocol finds a MAC address from an IP address?",ko:"IP 주소로 MAC 주소를 알아내는 프로토콜은?",o:["ARP","RARP","ICMP","DNS"],e:"ARP maps IP → MAC. RARP does the reverse, ICMP carries error/control messages, DNS maps names → IPs.",ek:"ARP는 IP → MAC. RARP는 반대, ICMP는 오류·제어 메시지, DNS는 이름 → IP."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Which SQL statement is DDL?",ko:"다음 중 DDL(데이터 정의어)은?",o:["CREATE","SELECT","INSERT","GRANT"],e:"CREATE, ALTER and DROP define structure (DDL). SELECT and INSERT are DML; GRANT is DCL.",ek:"CREATE, ALTER, DROP은 구조를 정의하는 DDL. SELECT, INSERT는 DML, GRANT는 DCL."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Which transaction property means 'all or nothing'?",ko:"트랜잭션의 '전부 아니면 전무' 성질은?",o:["Atomicity","Consistency","Isolation","Durability"],e:"Atomicity: either every operation is applied or none is.",ek:"원자성: 모든 연산이 반영되거나 하나도 반영되지 않는다."},
  {k:"gov",c:"9급 컴퓨터일반",q:"What is the Hamming distance between 1011101 and 1001001?",ko:"1011101과 1001001의 해밍 거리는?",o:["2","1","3","4"],e:"Compare bit by bit: they differ in the 3rd and 5th positions, so the distance is 2.",ek:"비트별로 비교하면 3번째와 5번째가 다르므로 거리는 2."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Simplify A + A·B.",ko:"A + A·B를 간소화하면?",o:["A","B","A·B","A + B"],e:"Absorption law: A + AB = A(1 + B) = A.",ek:"흡수 법칙: A + AB = A(1 + B) = A."},
  {k:"gov",c:"9급 컴퓨터일반",q:"Allowing the OS to take resources away from a process breaks which deadlock condition?",ko:"운영체제가 프로세스의 자원을 빼앗을 수 있게 하면 깨지는 교착 상태 조건은?",o:["No preemption","Mutual exclusion","Hold and wait","Circular wait"],e:"Deadlock needs 'no preemption'. Allowing preemption removes that condition.",ek:"교착 상태에는 '비선점' 조건이 필요하다. 선점을 허용하면 그 조건이 사라진다."},
  // 정보보호론
  {k:"gov",c:"9급 정보보호론",q:"Which is a {symmetric-key|symmetric-key} algorithm?",ko:"다음 중 대칭키 암호 알고리즘은?",o:["AES","RSA","ECC","ElGamal"],e:"AES uses the same key to encrypt and decrypt. RSA, ECC and ElGamal are public-key algorithms.",ek:"AES는 암호화와 복호화에 같은 키를 쓴다. RSA, ECC, ElGamal은 공개키 알고리즘이다."},
  {k:"gov",c:"9급 정보보호론",q:"RSA's security relies mainly on the difficulty of…",ko:"RSA의 안전성은 주로 무엇의 어려움에 기반하는가?",o:["Factoring large integers","The discrete logarithm problem","Finding hash collisions","Guessing the IV"],e:"RSA relies on factoring large composite numbers. Diffie-Hellman and ElGamal rely on the discrete logarithm problem.",ek:"RSA는 큰 합성수의 소인수분해가 어렵다는 데 기반한다. 디피-헬먼과 엘가말은 이산 대수 문제에 기반한다."},
  {k:"gov",c:"9급 정보보호론",q:"Which is NOT something a hash function can do on its own?",ko:"해시 함수만으로 할 수 없는 것은?",o:["Turn the hash back into the original data","Detect that data changed","Store passwords safely (with salt)","Support digital signatures"],e:"Hashes are one-way, so there is no 'decryption' back to the original.",ek:"해시는 일방향이라 원래 데이터로 되돌리는 '복호화'가 없다."},
  {k:"gov",c:"9급 정보보호론",q:"A DDoS attack mainly damages which part of the CIA triad?",ko:"DDoS 공격이 주로 해치는 CIA 요소는?",o:["Availability","Confidentiality","Integrity","Non-repudiation"],e:"DDoS makes the service unusable for real users, so availability suffers.",ek:"DDoS는 실제 사용자가 서비스를 쓸 수 없게 만들어 가용성을 해친다."},
  {k:"gov",c:"9급 정보보호론",q:"'No read up, no write down' belongs to which model, protecting what?",ko:"'상위 읽기 금지, 하위 쓰기 금지'는 어떤 모델이며 무엇을 보호하는가?",o:["Bell-LaPadula, confidentiality","Biba, integrity","Clark-Wilson, availability","Chinese Wall, integrity"],e:"Bell-LaPadula keeps secrets from leaking downward. Biba is the integrity model (no read down, no write up).",ek:"벨-라파둘라는 비밀이 아래로 새지 않게 한다. 비바는 무결성 모델(하위 읽기 금지, 상위 쓰기 금지)."},
  {k:"gov",c:"9급 정보보호론",q:"Which attack fills a server with half-open TCP connections?",ko:"서버를 반쯤 열린 TCP 연결로 가득 채우는 공격은?",o:["SYN flooding","Smurf attack","Land attack","Ping of Death"],e:"SYN flooding sends SYNs without finishing the handshake. Smurf abuses ICMP broadcasts; Land uses identical source and destination; Ping of Death uses oversized packets.",ek:"SYN 플러딩은 핸드셰이크를 끝내지 않고 SYN만 보낸다. 스머프는 ICMP 브로드캐스트, 랜드는 출발지와 목적지가 같은 패킷, 죽음의 핑은 너무 큰 패킷을 쓴다."},
  {k:"gov",c:"9급 정보보호론",q:"In PKI, who issues and signs digital certificates?",ko:"PKI에서 전자 인증서를 발급하고 서명하는 주체는?",o:["Certificate authority (CA)","Registration authority (RA)","VPN gateway","Web application firewall"],e:"The CA issues and signs certificates. The RA verifies identity before the CA issues one.",ek:"CA가 인증서를 발급·서명한다. RA는 발급 전에 신원을 확인한다."},
  {k:"gov",c:"9급 정보보호론",q:"Which provides {non-repudiation|non-repudiation}?",ko:"부인 방지를 제공하는 것은?",o:["Digital signature","Symmetric encryption","A plain hash","A firewall"],e:"Only the private-key holder could have made the signature, so the sender can't deny it.",ek:"개인키 소유자만 서명을 만들 수 있으므로 보낸 사람이 부인할 수 없다."},
  {k:"gov",c:"9급 정보보호론",q:"Which IPsec mode protects the entire original IP packet?",ko:"원래 IP 패킷 전체를 보호하는 IPsec 모드는?",o:["Tunnel mode","Transport mode","Promiscuous mode","Passive mode"],e:"Tunnel mode encapsulates the whole packet inside a new IP header. Transport mode protects only the payload.",ek:"터널 모드는 패킷 전체를 새 IP 헤더로 감싼다. 전송 모드는 페이로드만 보호한다."},
  {k:"gov",c:"9급 정보보호론",q:"Unauthenticated Diffie-Hellman is especially vulnerable to…",ko:"인증 없는 디피-헬먼 키 교환이 특히 취약한 공격은?",o:["Man-in-the-middle attacks","Brute-forcing AES keys","Buffer overflow","Shoulder surfing"],e:"An attacker can run separate exchanges with both sides. Authentication (e.g., signatures or certificates) prevents this.",ek:"공격자가 양쪽과 각각 키 교환을 할 수 있다. 서명이나 인증서로 상대를 인증해 막는다."},
  {k:"gov",c:"9급 정보보호론",q:"What is the most effective basic defense against SQL injection?",ko:"SQL 삽입 공격에 가장 효과적인 기본 대책은?",o:["Parameterized queries (prepared statements)","Hiding error messages only","Using HTTPS","Longer passwords"],e:"Parameterized queries keep user input as data so it can't change the SQL. Hiding errors helps a little but doesn't fix the cause.",ek:"매개변수화 쿼리는 입력을 데이터로만 다뤄 SQL을 바꿀 수 없게 한다. 오류 메시지 숨기기는 보조일 뿐 원인을 고치지 못한다."},
  // 7급 전공
  {k:"gov",c:"7급 자료구조",q:"A {spanning tree|spanning tree} of a connected graph with n vertices has how many edges?",ko:"정점이 n개인 연결 그래프의 신장 트리의 간선 수는?",o:["n − 1","n","n + 1","n(n − 1)/2"],e:"A tree on n vertices always has exactly n − 1 edges.",ek:"정점이 n개인 트리는 항상 간선이 정확히 n − 1개다."},
  {k:"gov",c:"7급 자료구조",q:"Dijkstra's algorithm can give wrong answers when the graph has…",ko:"다익스트라 알고리즘이 틀린 답을 낼 수 있는 경우는?",o:["Negative edge weights","Cycles","More than 100 vertices","Undirected edges"],e:"Dijkstra assumes a finalized distance never gets shorter, which negative edges can break. Bellman-Ford handles them.",ek:"다익스트라는 확정된 거리가 더 짧아지지 않는다고 가정하는데, 음수 간선이 이를 깨뜨린다. 벨만-포드는 음수 간선을 다룰 수 있다."},
  {k:"gov",c:"7급 자료구조",q:"An inorder traversal of a binary search tree outputs keys in…",ko:"이진 탐색 트리를 중위 순회하면 키가 어떤 순서로 나오는가?",o:["Ascending order","Descending order","Level order","Random order"],e:"Left subtree, node, right subtree: smaller keys always come first.",ek:"왼쪽 서브트리 → 노드 → 오른쪽 서브트리 순이라 작은 키가 먼저 나온다."},
  {k:"gov",c:"7급 자료구조",q:"In a {B-tree|B-tree} of order m, the maximum number of children per node is…",ko:"차수가 m인 B-트리에서 노드 하나가 가질 수 있는 최대 자식 수는?",o:["m","m − 1","2m","⌈m/2⌉"],e:"Up to m children and m − 1 keys. ⌈m/2⌉ is the minimum for internal nodes other than the root.",ek:"자식은 최대 m개, 키는 최대 m − 1개. ⌈m/2⌉는 루트를 뺀 내부 노드의 최소 자식 수다."},
  {k:"gov",c:"7급 데이터베이스",q:"Which relational algebra operation chooses columns?",ko:"관계 대수에서 열(속성)을 고르는 연산은?",o:["Projection (π)","Selection (σ)","Join (⋈)","Division (÷)"],e:"π keeps chosen attributes. σ filters rows that meet a condition.",ek:"π는 선택한 속성만 남긴다. σ는 조건에 맞는 행을 고른다."},
  {k:"gov",c:"7급 데이터베이스",q:"What does basic {two-phase locking|two-phase locking} guarantee?",ko:"기본 2단계 로킹 규약이 보장하는 것은?",o:["Conflict serializability","No deadlocks","No waiting at all","Faster commits"],e:"2PL guarantees conflict serializability, but deadlocks can still occur.",ek:"2PL은 충돌 직렬 가능성을 보장하지만, 교착 상태는 여전히 생길 수 있다."},
  {k:"gov",c:"7급 데이터베이스",q:"'A foreign key must match an existing primary key or be NULL' is which constraint?",ko:"'외래 키는 존재하는 기본 키 값과 같거나 NULL이어야 한다'는 어떤 제약인가?",o:["Referential integrity","Entity integrity","Domain integrity","Key uniqueness"],e:"Referential integrity. Entity integrity says a primary key can't be NULL.",ek:"참조 무결성이다. 개체 무결성은 기본 키가 NULL일 수 없다는 제약이다."},
  {k:"gov",c:"7급 소프트웨어공학",q:"A control flow graph has 9 edges and 8 nodes. What is its {cyclomatic complexity|cyclomatic complexity}?",ko:"간선 9개, 노드 8개인 제어 흐름 그래프의 순환 복잡도는?",o:["3","1","2","17"],e:"V(G) = E − N + 2 = 9 − 8 + 2 = 3.",ek:"V(G) = E − N + 2 = 9 − 8 + 2 = 3."},
  {k:"gov",c:"7급 소프트웨어공학",q:"Which is a software {cost estimation|cost estimation} model?",ko:"다음 중 소프트웨어 비용 산정 모델은?",o:["COCOMO","CMMI","UML","ISO/IEC 25010"],e:"COCOMO estimates effort from size. CMMI measures process maturity, UML is a modeling language, ISO/IEC 25010 is a quality model.",ek:"COCOMO는 규모로 노력을 추정한다. CMMI는 프로세스 성숙도, UML은 모델링 언어, ISO/IEC 25010은 품질 모델이다."},
  // 9급 영어 신유형
  {k:"gov",c:"9급 영어",q:"\"Residents must {hand in|hand in} the form by Friday.\" Which word is closest to 'hand in'?",ko:"\"주민은 금요일까지 신청서를 내야 합니다.\" 'hand in'과 뜻이 가장 가까운 것은?",o:["submit","withdraw","postpone","reject"],e:"hand in = submit (give a document to someone in charge).",ek:"hand in = submit(담당자에게 서류를 내다)."},
  {k:"gov",c:"9급 영어",q:"\"Attendance is {mandatory|mandatory}.\" Which is closest in meaning?",ko:"\"참석은 mandatory입니다.\" 뜻이 가장 가까운 것은?",o:["required","optional","temporary","voluntary"],e:"mandatory = required; you must do it. optional and voluntary are the opposite.",ek:"mandatory = 필수. optional과 voluntary는 반대말이다."},
  {k:"gov",c:"9급 영어",q:"\"The center will be closed for {renovation|renovation} from May 2 to May 6.\" Which is true?",ko:"\"센터는 5월 2일부터 6일까지 보수 공사로 휴관합니다.\" 옳은 것은?",o:["It will be closed for five days.","It will be closed for four days.","It closes because of a holiday.","It reopens on May 6."],e:"May 2–6 with both ends included is 5 days, and the reason is renovation. It reopens after May 6.",ek:"5월 2~6일은 양 끝 포함 5일이고, 이유는 보수 공사다. 6일 이후에 다시 문을 연다."},
  {k:"gov",c:"9급 영어",q:"\"Only {eligible|eligible} applicants will be contacted.\" Who will be contacted?",ko:"\"eligible한 지원자만 연락을 받습니다.\" 누가 연락을 받는가?",o:["Applicants who meet the requirements","Every applicant","Applicants who applied first","Applicants who live nearby"],e:"eligible = meeting the conditions or requirements.",ek:"eligible = 자격 조건을 갖춘."},
  {k:"gov",c:"9급 영어",q:"\"Applications {are subject to|be subject to} final review.\" What does this mean?",ko:"\"신청서는 최종 심사의 대상입니다.\" 무슨 뜻인가?",o:["They will be checked before a decision.","They have already been approved.","They are about school subjects.","They can be changed by anyone."],e:"be subject to = must go through (a check, a rule, a fee).",ek:"be subject to = (심사·규정·요금 등을) 거쳐야 한다."},
  // 7급 PSAT
  {k:"gov",c:"7급 PSAT 자료해석",q:"Applicants rose from 2,000 to 2,500. What is the increase rate?",ko:"지원자가 2,000명에서 2,500명으로 늘었다. 증가율은?",o:["25%","20%","50%","500%"],e:"(2,500 − 2,000) ÷ 2,000 = 0.25 = 25%. Divide by the earlier value, not the later one (that would give 20%).",ek:"(2,500 − 2,000) ÷ 2,000 = 25%. 나중 값으로 나누면 20%가 되니 이전 값으로 나눠야 한다."},
  {k:"gov",c:"7급 PSAT 자료해석",q:"A pass rate went from 20% to 25%. Which statement is correct?",ko:"합격률이 20%에서 25%로 올랐다. 옳은 것은?",o:["It rose by 5 percentage points, a 25% increase.","It rose by 5%, a 5-point increase.","It rose by 25 percentage points.","It rose by 20%."],e:"25 − 20 = 5 percentage points; 5 ÷ 20 = 25% relative increase.",ek:"25 − 20 = 5%p, 5 ÷ 20 = 25% 증가."},
  {k:"gov",c:"7급 PSAT 언어논리",q:"'If it rains, the event is canceled' is true. Which must also be true?",ko:"'비가 오면 행사는 취소된다'가 참이다. 반드시 참인 것은?",o:["If the event is not canceled, it did not rain.","If the event is canceled, it rained.","If it does not rain, the event is held.","It will rain."],e:"Only the contrapositive is guaranteed. The other two are the converse and the inverse, which can be false.",ek:"대우만 반드시 참이다. 나머지는 역과 이로, 거짓일 수 있다."}
];

// 공무원 글에 달리는 답글
if (window.REPLY_KIND) window.REPLY_KIND.gov = [
  ["saving this for my 컴일 review 📌","컴일 복습용으로 저장 📌"],
  ["this exact concept was on my mock exam today","오늘 모의고사에 딱 이 개념 나옴"],
  ["공시생 here, thank you for this 🙏","공시생입니다, 감사해요 🙏"],
  ["writing this on a flashcard right now","지금 바로 플래시카드에 적는 중"],
  ["I always mix this up. not anymore!","맨날 헷갈렸는데 이제 안 헷갈림!"],
  ["more 정보보호론 posts please 🔐","정보보호론 글 더 주세요 🔐"],
  ["the new 9급 English format really is all emails now","새 9급 영어는 진짜 다 이메일이더라"],
  ["day 80 of 공시 and this still helps","공시 80일째인데 이거 아직도 도움 됨"]
];
