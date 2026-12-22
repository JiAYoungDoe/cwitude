// 오프라인 규칙 기반 영어 문법 검사기 (게시글 쓰기용).
// 한국인 학습자가 자주 하는 실수 위주. 모든 오류를 잡지는 못한다.
// Grammar.check(text) → [{s, e, type, msg, bad, fix}]  type: gram(문법) spell(철자) word(표현) style(스타일)
(function(){
const R=[];
const add=(type,re,msg,fix,skip)=>R.push({type,re,msg,fix,skip});
const keepCase=(src,rep)=>{if(rep==null)return rep;const c=src[0];return c&&c!==c.toLowerCase()?rep[0].toUpperCase()+rep.slice(1):rep};
const PRI={gram:0,spell:1,word:2,style:3,hint:4};
const prevWord=(t,i)=>{const m=/([A-Za-z']+)[^A-Za-z']*$/.exec(t.slice(Math.max(0,i-30),i));return m?m[1].toLowerCase():''};
const PREP=/^(in|on|at|of|for|with|about|from|to|into|by|than|like|as|under|over|through|without|behind|between|around|near)$/;

// ---- 철자 ----
const SPELL={recieve:'receive',recieved:'received',definately:'definitely',definatly:'definitely',seperate:'separate',untill:'until',wich:'which',becuase:'because',beacuse:'because',becasue:'because',
 tommorow:'tomorrow',tomorow:'tomorrow',tommorrow:'tomorrow',occured:'occurred',accomodate:'accommodate',beleive:'believe',belive:'believe',goverment:'government',enviroment:'environment',embarass:'embarrass',
 wierd:'weird',truely:'truly',arguement:'argument',begining:'beginning',calender:'calendar',existance:'existence',grammer:'grammar',independant:'independent',neccessary:'necessary',necesary:'necessary',
 occassion:'occasion',publically:'publicly',sucess:'success',succes:'success',thier:'their',writting:'writing',alot:'a lot',freind:'friend',freinds:'friends',adress:'address',realy:'really',finaly:'finally',
 bussiness:'business',buisness:'business',wensday:'Wednesday',febuary:'February',libary:'library',probaly:'probably',diffrent:'different',excercise:'exercise',exersize:'exercise',experiance:'experience',
 knowlege:'knowledge',noticable:'noticeable',persue:'pursue',recomend:'recommend',reccomend:'recommend',resturant:'restaurant',restaraunt:'restaurant',shedule:'schedule',studing:'studying',stoped:'stopped',
 comming:'coming',planing:'planning',begginer:'beginner',medecine:'medicine',vaccum:'vacuum',aswell:'as well',infact:'in fact',everytime:'every time',thankyou:'thank you',untill:'until',
 tought:'thought',throught:'through',beautifull:'beautiful',successfull:'successful',wonderfull:'wonderful',carefull:'careful',helpfull:'helpful',usefull:'useful',awsome:'awesome',favorit:'favorite',
 favourit:'favourite',intresting:'interesting',interisting:'interesting',vocabluary:'vocabulary',vocabulery:'vocabulary',pronounciation:'pronunciation',languege:'language',langauge:'language',
 sentense:'sentence',sentance:'sentence',exellent:'excellent',excelent:'excellent',temperture:'temperature',chocolete:'chocolate',sandwitch:'sandwich',delicous:'delicious',delicios:'delicious',
 tomatos:'tomatoes',potatos:'potatoes',hight:'height',lenght:'length',strenght:'strength',wether:'whether',hapen:'happen',happend:'happened',studyed:'studied',tryed:'tried',plaied:'played',
 maried:'married',writed:'wrote',buyed:'bought',thinked:'thought',teached:'taught',catched:'caught',runned:'ran',goed:'went',eated:'ate',drinked:'drank',sleeped:'slept',bringed:'brought',
 speaked:'spoke',knowed:'knew',seed_:'',childs:'children',mans:'men',womans:'women',foots:'feet',tooths:'teeth',mouses:'mice',peoples:'people'};
delete SPELL.seed_;
const IRREG_PAST=new Set(['writed','buyed','thinked','teached','catched','runned','goed','eated','drinked','sleeped','bringed','speaked','knowed']);
add('spell',new RegExp('\\b('+Object.keys(SPELL).join('|')+')\\b','gi'),m=>IRREG_PAST.has(m[1].toLowerCase())?`불규칙 동사예요. 과거형은 ${SPELL[m[1].toLowerCase()]}`:/^(childs|mans|womans|foots|tooths|mouses|peoples)$/i.test(m[1])?`불규칙 복수형이에요`:`철자 확인`,
  m=>keepCase(m[1],SPELL[m[1].toLowerCase()]),(m,t)=>/^peoples$/i.test(m[1])&&/\bthe\s+peoples\b/i.test(t));

// 아포스트로피 빠짐 (SNS에선 흔하지만 격식 글에선 붙임)
const APOS={im:"I'm",ive:"I've",dont:"don't",doesnt:"doesn't",didnt:"didn't",cant:"can't",isnt:"isn't",wasnt:"wasn't",arent:"aren't",werent:"weren't",couldnt:"couldn't",shouldnt:"shouldn't",wouldnt:"wouldn't",
 havent:"haven't",hasnt:"hasn't",thats:"that's",whats:"what's",youre:"you're",theyre:"they're",lets_:"",youve:"you've",theyve:"they've",wouldve:"would've",shouldve:"should've",couldve:"could've"};
delete APOS.lets_;
add('style',new RegExp('\\b('+Object.keys(APOS).join('|')+')\\b','gi'),m=>`축약형에는 아포스트로피(')를 붙여요`,m=>m[1].toLowerCase()==='im'?"I'm":keepCase(m[1],APOS[m[1].toLowerCase()]));

// ---- 대문자·띄어쓰기·구두점 (스타일) ----
add('style',/(^|[^\w'’.\-])(i)(?=$|[\s'’,.!?;:)])/g,()=>'대명사 I는 항상 대문자로 써요',m=>m[1]+'I',(m,t,i)=>/^i\.e\./i.test(t.slice(i+m[1].length)));
add('style',/(^\s*|[.!?]\s+)([a-z])/g,()=>'문장의 첫 글자는 대문자로 써요 (SNS에선 소문자도 괜찮아요)',m=>m[1]+m[2].toUpperCase(),(m,t,i)=>i>0&&/\b(a\.m|p\.m|e\.g|i\.e|etc|vs|Dr|Mr|Mrs|Ms|St|No|approx|min|max)\.$/i.test(t.slice(Math.max(0,i-6),i+1)));
add('style',/(?<=[A-Za-z,.!?'])  +(?=[A-Za-z])/g,()=>'띄어쓰기가 두 번 들어갔어요',()=>' ',(m,t,i)=>/[-.]{1,4}$/.test(t.slice(Math.max(0,i-3),i))&&/[.-]/.test(t.slice(Math.max(0,i-2),i)));
add('style',/\s+([,.!?;:])(?![-.\w])(?!\S*[)\]])/g,()=>'문장 부호 앞에는 띄어 쓰지 않아요',m=>m[1],(m,t,i)=>/[.!?]/.test(m[1])&&/\.\.\.|\?\!|\!\?/.test(t.slice(i,i+m[0].length+2)));
add('style',/([,;])(?=[A-Za-z])/g,()=>'쉼표 뒤에는 한 칸 띄어요',m=>m[1]+' ',(m,t,i)=>/tl;dr/i.test(t.slice(Math.max(0,i-2),i+3))||/\d,\d/.test(t.slice(i-1,i+2)));
add('hint',/([!?]){3,}/g,()=>'느낌표·물음표는 한두 개면 충분해요 (취향 문제라 틀린 건 아니에요)',null);

// ---- 같은 단어 반복 ----
add('gram',/\b(\w+)\s+(\1)\b/gi,m=>`'${m[1]}'가 두 번 들어갔어요`,m=>m[1],(m,t,i)=>/^(that|had|is|very|so|really|no|ha|bye|go|ok|more|many|much|ow|oh|la|lol|yes|hey|wow|bla|blah|knock|tick|chop|bye)$/i.test(m[1])||/^[A-Z0-9]+$/.test(m[1])||(window.ONOMA_DICT&&(m[1].toLowerCase() in window.ONOMA_DICT))||new RegExp('^\\s+'+m[1]+'\\b','i').test(t.slice(i+m[0].length)));

// ---- 관사 a / an ----
const vowelSound=w=>{const l=w.toLowerCase();
  if(/^(hour|honest|honor|honour|heir)/.test(l))return true;
  if(/^(uni(?!n|mp|nh)|use|usu|uti|ura|uro|eu|ewe|one|once|ufo|ubiq|uk$)/.test(l))return false;
  return /^[aeiou]/.test(l)};
add('gram',/\b(a|an)\s+([A-Za-z][\w'-]*)/gi,m=>vowelSound(m[2])?`'${m[2]}'은 모음 소리로 시작해서 an을 써요`:`'${m[2]}'은 자음 소리로 시작해서 a를 써요`,
  m=>keepCase(m[1],vowelSound(m[2])?'an':'a')+' '+m[2],
  (m,t,i)=>{const wantAn=vowelSound(m[2]),isAn=m[1].toLowerCase()==='an';if(wantAn===isAn)return true;
    if(/^[A-Z]\.?$/.test(m[2])||/^[A-Z0-9]{2,}$/.test(m[2]))return true;                       // 'a B' 같은 기호
    const before=t.slice(Math.max(0,i-2),i);if(/[\w.]$/.test(before))return true;  // 'a.m.' 등
    return /^(lot|few|little|bit|couple)$/i.test(m[2])&&!isAn});

// ---- 주어-동사 일치 ----
const third=v=>{const l=v.toLowerCase();return {have:'has',do:'does',are:'is',were:'was',go:'goes'}[l]||(/(s|sh|ch|x|z|o)$/.test(l)?l+'es':/[^aeiou]y$/.test(l)?l.slice(0,-1)+'ies':l+'s')};
const AUXB='(?:does|did|do|can|could|will|would|should|must|may|might|let|make|makes|made|help|helps|helped|to|doesn\'t|didn\'t|don\'t|won\'t|can\'t|cannot|couldn\'t|shouldn\'t|wouldn\'t|that|if|lest|whether)';
add('gram',/\b(he|she|it)\s+(have|do|are|were|go|want|like|need|know|think|say|make|get|take|come|live|work|study|play|watch|love|hate|eat|drink|sleep|run|look|feel|seem|try|use|read|write|speak|teach|wash|miss|fix)\b/gi,
  m=>`주어가 ${m[1]}(3인칭 단수)일 때는 '${third(m[2])}'를 써요`,m=>m[1]+' '+third(m[2]),
  (m,t,i)=>{const pw=prevWord(t,i);if(new RegExp(AUXB+'\\s*$','i').test(t.slice(Math.max(0,i-14),i)))return true;if(/^(is|was|are|were|am|be|been)$/.test(pw)&&/^like$/i.test(m[2]))return true;
    if(/^it$/i.test(m[1])&&pw&&!/^(and|but|so|because|when|if|that|then|now|today|yes|no|oh|well|maybe|sometimes)$/.test(pw)&&!/[.!?,;:]\s*$/.test(t.slice(Math.max(0,i-3),i)))return true;
    if(PREP.test(pw))return true;return /\b(it)\s+(were)\b/i.test(m[0])&&/\bif\b/i.test(t.slice(Math.max(0,i-20),i))});
add('gram',/\b(my|your|his|her|our|their|the|this|that|a|an|every|each)\s+([a-z]+)\s+(have|do|are|were|don't|dont|haven't|aren't|weren't)\b/gi,
  m=>`주어 '${m[1]} ${m[2]}'는 단수라서 '${({have:'has',do:'does',are:'is',were:'was',"don't":"doesn't",dont:"doesn't","haven't":"hasn't","aren't":"isn't","weren't":"wasn't"})[m[3].toLowerCase()]}'를 써요`,
  m=>m[1]+' '+m[2]+' '+({have:'has',do:'does',are:'is',were:'was',"don't":"doesn't",dont:"doesn't","haven't":"hasn't","aren't":"isn't","weren't":"wasn't"})[m[3].toLowerCase()],
  (m,t,i)=>{const n=m[2].toLowerCase();if(/[^s]s$/.test(n)||/^(police|people|children|staff|team|family|government|sheep|fish|deer|data|media|men|women|feet|teeth|mice|class|crew|jury|band|audience|public|majority|rest|most|all|both|few|many|other|others|same|best|first|last|only|kids)$/.test(n))return true;
    if(/(ly|ing|ed|ful|ous|ive|est|er)$/.test(n)&&!/^(teacher|player|brother|sister|mother|father|computer|printer|manager|singer|leader|writer|driver|neighbor|neighbour|partner|daughter|officer|customer|member|user|owner|speaker|reader|worker|designer|engineer|lawyer|doctor|ceo)$/.test(n))return true;
    if(new RegExp(AUXB+'\\s*$','i').test(t.slice(Math.max(0,i-14),i))||PREP.test(prevWord(t,i))||/^(and|or|nor|both)$/.test(prevWord(t,i)))return true;
    if(/^(that|this)$/i.test(m[1])&&/\b(the|a|an)\s+\w+\s*$/i.test(t.slice(Math.max(0,i-20),i)))return true;
    return /^(were)$/i.test(m[3])&&/\b(if|wish)\b/i.test(t.slice(Math.max(0,i-25),i))});
add('gram',/\b(he|she|it)\s+(don't|dont)\b/gi,m=>`주어가 ${m[1]}일 때는 doesn't를 써요`,m=>m[1]+" doesn't");
add('gram',/\b(I|you|we|they)\s+(doesn't|doesnt)\b/g,m=>`주어가 ${m[1]}일 때는 don't를 써요`,m=>m[1]+" don't");
add('gram',/\b(we|they|you)\s+was\b/gi,m=>`주어가 ${m[1]}일 때는 were를 써요`,m=>m[1]+' were');
add('gram',/\bI\s+(is|are)\b/g,()=>'주어가 I일 때는 am을 써요',()=>'I am');
add('gram',/\bI\s+has\b/g,()=>'주어가 I일 때는 have를 써요',()=>'I have');
add('gram',/\b(we|they|you)\s+(is|has)\b/gi,m=>`주어가 ${m[1]}일 때는 ${m[2].toLowerCase()==='is'?'are':'have'}를 써요`,m=>m[1]+' '+(m[2].toLowerCase()==='is'?'are':'have'));
add('gram',/\b(people|children|police)\s+(is|was|has)\b/gi,m=>`${m[1]}는 복수로 취급해요`,m=>m[1]+' '+({is:'are',was:'were',has:'have'})[m[2].toLowerCase()],(m,t,i)=>PREP.test(prevWord(t,i))||/^(being|by)$/.test(prevWord(t,i)));
add('gram',/\b(everyone|everybody|nobody|someone|somebody|anyone|anybody|each)\s+(are|were|have)\b/gi,m=>`${m[1]}는 단수로 취급해요`,m=>m[1]+' '+({are:'is',were:'was',have:'has'})[m[2].toLowerCase()]);
add('gram',/\b(the\s+news)\s+(are)\b/gi,()=>'news는 단수로 취급해요',m=>m[1]+' is');
add('gram',/\b(it)'?s\s+(depend)\b/gi,()=>'depend는 동사라서 It depends on처럼 써요',m=>keepCase(m[1],'it')+' depends');

// ---- 조동사·did 뒤에는 동사원형 ----
const PAST={went:'go',saw:'see',ate:'eat',came:'come',took:'take',made:'make',got:'get',did:'do',wrote:'write',gave:'give',knew:'know',bought:'buy',thought:'think',found:'find',told:'tell',
 felt:'feel',left:'leave',ran:'run',sat:'sit',slept:'sleep',spoke:'speak',broke:'break',drove:'drive',chose:'choose',forgot:'forget',began:'begin',drank:'drink',swam:'swim',sang:'sing',
 understood:'understand',wore:'wear',won:'win',brought:'bring',taught:'teach',caught:'catch',said:'say',paid:'pay',met:'meet',heard:'hear',kept:'keep',sent:'send',spent:'spend',stood:'stand',
 lost:'lose',sold:'sell',was:'be',were:'be',studied:'study',tried:'try',cried:'cry',worried:'worry',carried:'carry',married:'marry',stopped:'stop',planned:'plan',dropped:'drop',shopped:'shop',
 liked:'like',loved:'love',used:'use',lived:'live',moved:'move',hoped:'hope',smiled:'smile',danced:'dance',changed:'change',closed:'close',arrived:'arrive',decided:'decide',hated:'hate',
 watched:'watch',played:'play',worked:'work',wanted:'want',needed_:'',walked:'walk',talked:'talk',called:'call',looked:'look',asked:'ask',helped:'help',started:'start',finished:'finish',
 cooked:'cook',cleaned:'clean',learned:'learn',listened:'listen',opened:'open',passed:'pass',missed:'miss',enjoyed:'enjoy',visited:'visit',stayed:'stay',waited:'wait',answered:'answer',
 checked:'check',jumped:'jump',laughed:'laugh',showed:'show',turned:'turn',rained:'rain',snowed:'snow',failed:'fail',joined:'join',ordered:'order',remembered:'remember',traveled:'travel',
 travelled:'travel',happened:'happen',seemed:'seem',received:'receive',believed:'believe',agreed:'agree',created:'create',explained:'explain',improved:'improve',practiced:'practice',practised:'practise'};
delete PAST.needed_;
const MODAL="(did|didn't|didnt|does|doesn't|doesnt|do|don't|dont|can|can't|cant|cannot|could|couldn't|will|won't|would|wouldn't|should|shouldn't|must|may|might)";
add('gram',new RegExp('\\b'+MODAL+'\\s+(not\\s+)?('+Object.keys(PAST).join('|')+')\\b','gi'),
  m=>`${m[1]} 뒤에는 동사원형을 써요 (${m[3]} → ${PAST[m[3].toLowerCase()]})`,m=>m[1]+' '+(m[2]||'')+keepCase(m[3],PAST[m[3].toLowerCase()]),
  (m)=>/^(do|does|did)$/i.test(m[1])&&/^(was|were)$/i.test(m[3]));
add('gram',/\b(can|could|will|would|should|must|may|might)\s+(not\s+)?(goes|has|does|is|wants|likes|needs|knows|makes|gets|takes|comes|works|studies|plays|watches|loves|says)\b/gi,
  m=>`${m[1]} 뒤에는 동사원형을 써요`,m=>m[1]+' '+(m[2]||'')+({goes:'go',has:'have',does:'do',is:'be',studies:'study',watches:'watch'}[m[3].toLowerCase()]||m[3].replace(/s$/i,'')));
add('gram',/\b(can|could|will|would|should|must|may|might|let|make)\s+(?:me\s+|you\s+|him\s+|her\s+|us\s+|them\s+)?to\s+(\w+)/gi,
  m=>`${m[1]} 뒤에는 to 없이 동사원형을 써요`,m=>m[0].replace(/\s+to\s+/i,' '),(m)=>/^(let|make)$/i.test(m[1])&&!/\s(me|you|him|her|us|them)\s/i.test(m[0]));
add('gram',/\b(can|could)\s+able\s+to\b/gi,m=>`${m[1]}와 able to는 같이 쓰지 않아요`,m=>m[1]);
add('gram',/\b(could|should|would|must|might)\s+of\b/gi,m=>`${m[1]} of가 아니라 ${m[1]} have예요 (발음이 비슷해서 생기는 실수)`,m=>m[1]+' have');

// ---- 비교급·수량 ----
add('gram',/\b(more|most)\s+(better|worse|easier|harder|bigger|smaller|faster|slower|cheaper|older|younger|happier|best|worst|easiest|biggest)\b/gi,
  m=>`${m[2]}는 이미 비교급/최상급이라 ${m[1]}를 빼요`,m=>m[2]);
add('gram',/\b(more|less|rather|other|[a-z]+er)\s+then\b/gi,
  m=>`비교할 때는 then이 아니라 than이에요`,m=>m[1]+' than',(m,t,i)=>t[i-1]==='-'||/^(after|over|ever|never|under|whether|either|neither|however|water|together|later|sooner|earlier|whatever|wherever|whenever|remember|number|summer|winter|dinner|paper|letter|answer|order|enter|offer|consider|deliver|matter|power|other_)$/i.test(m[1]));
const UNC='information|advice|furniture|homework|equipment|luggage|baggage|evidence|knowledge|feedback|software|news|research|traffic|weather|money|water|time';
add('gram',/\b(informations|advices|furnitures|homeworks|equipments|luggages|baggages|evidences|knowledges|feedbacks|softwares)\b/gi,
  m=>`${m[1].replace(/s$/i,'')}는 셀 수 없는 명사라 -s를 붙이지 않아요`,m=>m[1].replace(/s$/i,''));
add('gram',/\b(much)\s+(people|friends|books|things|students|words|questions|cars|times|days|hours|mistakes|problems|ideas)\b/gi,()=>'셀 수 있는 복수 명사 앞에는 many를 써요',m=>keepCase(m[1],'many')+' '+m[2]);
add('gram',new RegExp('\\b(many)\\s+('+UNC+')\\b','gi'),m=>`${m[2]}는 셀 수 없는 명사라 much를 써요 (또는 a lot of)`,m=>keepCase(m[1],'much')+' '+m[2],(m,t,i)=>/^time$/i.test(m[2])&&/many\s+times/i.test(t.slice(i)));

// ---- 헷갈리는 단어 ----
add('word',/\b(your)\s+(welcome|right|wrong|so|very|not|going|the best|amazing|awesome|kidding)\b/gi,m=>`'당신은 ~이다'는 you're예요 (your = 당신의)`,m=>keepCase(m[1],"you're")+' '+m[2]);
add('word',/\b(its)\s+(a|an|the|so|very|not|been|going|raining|snowing|time|okay|ok|fine|true|my|your|really|too|just|hard|easy|cold|hot|late|over)\b/gi,m=>`'it is'의 줄임은 it's예요 (its = 그것의)`,m=>keepCase(m[1],"it's")+' '+m[2]);
add('word',/\b(their)\s+(is|are|was|were)\b/gi,m=>`'~이 있다'는 there is/are예요 (their = 그들의)`,m=>keepCase(m[1],'there')+' '+m[2]);
add('word',/\b(loose)\s+(my|the|your|his|her|weight|it|them|money|time|hope|track|control)\b/gi,()=>'잃어버리다는 lose예요 (loose = 느슨한)',m=>keepCase(m[1],'lose')+' '+m[2]);
add('word',/\b(I|you|we|they|to)\s+(advice)\b/gi,()=>'동사는 advise, 명사는 advice예요',m=>m[1]+' advise');
add('word',/\b(an|some|your|my|good|the)\s+(advise)\b/gi,()=>'명사는 advice예요 (advise는 동사)',m=>m[1]+' advice');
add('word',/\beveryday(?=\s*[.!?,]|\s*$)/gi,()=>"'매일'은 every day로 띄어 써요 (everyday는 '일상적인'이라는 형용사)",m=>keepCase(m[0],'every day'));
add('word',/\b(an|the)\s+(affect)\s+(on|of)\b/gi,()=>'명사 효과는 effect예요 (affect는 주로 동사)',m=>m[1]+' effect '+m[3]);

// ---- 한국인 학습자가 자주 하는 표현 실수 ----
const W=(re,msg,fix,skip)=>add('word',re,msg,fix,skip);
W(/\b(discuss|discussed|discussing|mention|mentioned|mentioning|emphasize|emphasized|emphasizing)\s+(about|on)\b/gi,m=>`${m[1]}는 타동사라서 ${m[2]} 없이 바로 목적어를 써요`,m=>m[1]);
W(/\b(reach|reached|reaching)\s+to\s+(the|my|a|your|our|their|his|her)\b/gi,m=>`reach는 to 없이 바로 목적어를 써요`,m=>m[1]+' '+m[2]);
W(/\b(explain|explained|explaining)\s+(me|us|him|her|them)\b/gi,m=>`explain은 'explain to + 사람'이에요`,m=>m[1]+' to '+m[2]);
W(/\b(I am|I'm|we are|we're|they are|they're|you are|you're)\s+agree\b/gi,()=>'agree는 동사라서 be동사 없이 써요 (I agree)',m=>m[1].replace(/\s*('m|'re|\s+am|\s+are)$/i,'')+' agree');
W(/\b(married)\s+with\b/gi,()=>'~와 결혼하다는 married to예요',()=>'married to');
W(/\b(depend|depends|depending|depended)\s+of\b/gi,()=>'depend는 on과 써요',m=>m[1]+' on');
W(/\b(listen|listens|listening|listened)\s+(music|the|this|that|my|your|a|to\s+to)\b/gi,()=>'listen 뒤에는 to가 필요해요 (listen to music)',m=>m[1]+' to '+m[2],m=>/to\s+to/i.test(m[2]));
W(/\b(go|goes|going|went|come|comes|coming|came|get|got|arrive|arrived|return|returned)\s+to\s+(home|there|here|abroad|downtown|overseas)\b/gi,m=>`${m[2]}는 부사라서 to를 쓰지 않아요`,m=>m[1]+' '+m[2]);
W(/\b(been)\s+to\s+(there|here)\b/gi,m=>`${m[2]}는 부사라서 been ${m[2]}로 써요`,m=>m[1]+' '+m[2]);
W(/\b(return|returned|returning|revert|reverted)\s+back\b/gi,m=>`${m[1]}에 이미 '되돌아가다'가 있어서 back을 빼요`,m=>m[1]);
W(/\b(cope|coped|coping)\s+up\s+with\b/gi,()=>'cope up with가 아니라 cope with예요',m=>m[1]+' with');
W(/\b(contact|contacted|contacting)\s+with\s+(me|us|him|her|them|you)\b/gi,()=>'contact는 with 없이 바로 목적어를 써요',m=>m[1]+' '+m[2]);
W(/\bsince\s+((?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|a few|several)\s+(?:years?|months?|weeks?|days?|hours?|minutes?))\b/gi,()=>'기간 앞에는 since가 아니라 for를 써요 (since는 시작 시점 앞)',m=>keepCase(m[0],'for')+' '+m[1]);
W(/\b(if|when)\s+(I|you|we|they|he|she|it)\s+will\b/gi,m=>`조건·시간을 나타내는 ${m[1]} 절에서는 will 대신 현재형을 써요 (if it rains)`,null);
W(/\bI\s+(very)\s+(like|love|enjoy|want|hate|miss)\b/g,()=>"'very + 동사'는 쓰지 않아요. I really like 또는 I like it very much",m=>'I really '+m[2]);
W(/\b(do|did|doing|does)\s+(a|the|many|some|lots of|a lot of)\s+(mistakes?)\b/gi,m=>`실수하다는 make a mistake예요`,m=>({do:'make',does:'makes',did:'made',doing:'making'})[m[1].toLowerCase()]+' '+m[2]+' '+m[3]);
W(/\b(make|makes|made|making)\s+(my|the|your|his|her|our|their)\s+(homework)\b/gi,()=>'숙제하다는 do my homework예요',m=>({make:'do',makes:'does',made:'did',making:'doing'})[m[1].toLowerCase()]+' '+m[2]+' '+m[3]);
W(/\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|weekends?)\b/gi,m=>`요일 앞에는 on을 써요`,m=>'on '+m[1]);
W(/\bat\s+(morning|afternoon|evening)\b/gi,m=>`'아침에'는 in the ${m[1]}예요`,m=>'in the '+m[1]);
W(/\bin\s+(night)\b/gi,()=>"'밤에'는 at night예요",()=>'at night');
W(/\b(interesting)\s+in\b/gi,()=>"'~에 관심 있다'는 interested in이에요 (interesting은 '흥미로운')",()=>'interested in');
W(/\b(I am|I'm|I was|I feel|I felt)\s+(so\s+|very\s+|really\s+)?(boring)\b/gi,()=>"내가 지루함을 느낄 땐 bored예요 (I'm boring = 나는 지루한 사람이다)",m=>m[1]+' '+(m[2]||'')+'bored');
W(/\b(I am|I'm|I was|I feel|I felt)\s+(so\s+|very\s+|really\s+)?(exciting|tiring|confusing|surprising|interesting)\b/gi,m=>`내가 느끼는 감정은 -ed형이에요 (${m[3].replace(/ing$/,'ed')})`,m=>m[1]+' '+(m[2]||'')+m[3].replace(/ing$/,m[3]==='tiring'?'ed':'ed').replace(/tirined$/,'tired'));
W(/\b(look|looking|looked)\s+forward\s+to\s+(see|meet|hear|work|talk|visit|go)\b/gi,m=>`look forward to 뒤에는 -ing를 써요`,m=>m[1]+' forward to '+m[2].replace(/e$/,'')+'ing'.replace(/^/,'')+'');
W(/\b(suggest|suggested|recommend|recommended)\s+(me|him|her|us|them)\s+to\s+(\w+)/gi,m=>`${m[1]} 뒤에는 '사람 + to부정사'를 쓰지 않아요. ${m[1]} that I ${m[3]}처럼 써요`,null);
W(/\baccording\s+to\s+me\b/gi,()=>"내 의견은 according to me 대신 in my opinion을 써요",m=>keepCase(m[0],'in my opinion'));
W(/\bthe\s+same\s+with\b/gi,()=>"'~와 같은'은 the same as예요",()=>'the same as');
W(/\b(although|though)\b[^.!?]*?,?\s+(but)\b/gi,()=>'although와 but은 한 문장에 같이 쓰지 않아요. 둘 중 하나만 써요',m=>m[0].replace(/,?\s+but\b/i,','));
W(/\b(enter|entered|entering)\s+(into)\s+(the|a|my|our)\s+(room|building|class|classroom|house|office)\b/gi,()=>'장소에 들어갈 때는 enter 뒤에 into를 쓰지 않아요',m=>m[1]+' '+m[3]+' '+m[4]);

// ---- 추가 규칙 (2차) ----
const PP={went:'gone',saw:'seen',ate:'eaten',wrote:'written',did:'done',came:'come',took:'taken',gave:'given',broke:'broken',drank:'drunk',swam:'swum',began:'begun',ran:'run',
 spoke:'spoken',chose:'chosen',forgot:'forgotten',drove:'driven',wore:'worn',knew:'known',grew:'grown',flew:'flown',threw:'thrown',sang:'sung',rode:'ridden',fell:'fallen',hid:'hidden',stole:'stolen',woke:'woken',shook:'shaken'};
add('gram',new RegExp("\\b(have|has|had|haven't|hasn't|hadn't|I've|you've|we've|they've|he's|she's|it's)\\s+(not\\s+|never\\s+|already\\s+|just\\s+|ever\\s+)?("+Object.keys(PP).join('|')+")\\b",'gi'),
  m=>`have/has 뒤(완료형)에는 과거분사를 써요 (${m[3]} → ${PP[m[3].toLowerCase()]})`,m=>m[1]+' '+(m[2]||'')+keepCase(m[3],PP[m[3].toLowerCase()]),
  (m)=>/^(he's|she's|it's)$/i.test(m[1]));
const BASE_S={likes:'like',wants:'want',goes:'go',has:'have',does:'do',needs:'need',loves:'love',thinks:'think',knows:'know',studies:'study',works:'work',plays:'play',watches:'watch',
 lives:'live',says:'say',makes:'make',gets:'get',takes:'take',comes:'come',eats:'eat',drinks:'drink',sleeps:'sleep',reads:'read',writes:'write',speaks:'speak',feels:'feel',hates:'hate',tries:'try',buys:'buy',sees:'see',uses:'use'};
const BS=Object.keys(BASE_S).join('|');
add('gram',new RegExp('\\b(I|you|we|they)\\s+(always\\s+|never\\s+|often\\s+|usually\\s+|really\\s+|also\\s+|sometimes\\s+)?('+BS+')\\b','gi'),
  m=>`주어가 ${m[1]}일 때는 동사에 -s를 붙이지 않아요 (${m[3]} → ${BASE_S[m[3].toLowerCase()]})`,m=>m[1]+' '+(m[2]||'')+BASE_S[m[3].toLowerCase()],
  (m,t,i)=>/^(you|they|we)$/i.test(m[1])&&/\b(than|as|to|for|with|at|of|about|like)\s*$/i.test(t.slice(Math.max(0,i-8),i)));
add('gram',new RegExp("\\b(doesn't|doesnt|don't|dont|didn't|didnt|does not|do not|did not)\\s+(really\\s+|even\\s+|always\\s+)?("+BS+")\\b",'gi'),
  m=>`${m[1]} 뒤에는 동사원형을 써요 (${m[3]} → ${BASE_S[m[3].toLowerCase()]})`,m=>m[1]+' '+(m[2]||'')+BASE_S[m[3].toLowerCase()]);
add('gram',/\b(there)\s+(is|was)\s+(many|several|lots of|a lot of|two|three|four|five|six|seven|eight|nine|ten|some|\d+)\s+([a-z]+s|people|children|men|women)\b/gi,
  m=>`뒤에 오는 명사(${m[4]})가 복수라서 there ${m[2].toLowerCase()==='is'?'are':'were'}를 써요`,m=>m[1]+' '+(m[2].toLowerCase()==='is'?'are':'were')+' '+m[3]+' '+m[4],
  m=>/^(a lot of|lots of|some)$/i.test(m[3])&&/(ss|news|information|water|money|time)$/i.test(m[4]));
const CMP={cheap:'cheaper',big:'bigger',small:'smaller',fast:'faster',tall:'taller',old:'older',young:'younger',hot:'hotter',cold:'colder',nice:'nicer',easy:'easier',happy:'happier',busy:'busier',
 short:'shorter',long:'longer',strong:'stronger',smart:'smarter',hard:'harder',high:'higher',low:'lower',slow:'slower',new:'newer',close:'closer',early:'earlier',late:'later',large:'larger',heavy:'heavier',funny:'funnier',pretty:'prettier'};
add('gram',new RegExp('\\b(more)\\s+('+Object.keys(CMP).join('|')+')\\b','gi'),m=>`${m[2]}는 짧은 형용사라 비교급을 ${CMP[m[2].toLowerCase()]}로 만들어요`,m=>CMP[m[2].toLowerCase()],
  (m,t,i)=>/^\s+(and|or|of|to)\b/i.test(t.slice(i+m[0].length)));
add('style',/\b(me|him|her|them|us)\s+and\s+(I|me|my\s+\w+|him|her|them|us|\w+)\s+(went|go|are|were|have|had|did|will|can|played|met|watched|ate|studied|love|like)\b/gi,
  m=>`주어 자리에는 주격을 써요 (예: My friend and I went). 말할 때는 흔하지만 표준 문법은 아니에요`,null,(m,t,i)=>i>0&&!/^[\s]*$|[.!?]\s*$/.test(t.slice(0,i)));
add('gram',/\bbetween\s+(you|him|her|them)\s+and\s+I\b/gi,()=>'전치사 between 뒤에는 목적격 me를 써요',m=>m[0].replace(/I$/,'me'));
add('gram',/\b(don't|dont|doesn't|didn't|can't|cant|won't|never)\s+(\w+\s+)?(nothing|nobody|nowhere|none)\b/gi,
  m=>`부정어가 두 번 들어갔어요 (${m[1]} + ${m[3]}). ${({nothing:'anything',nobody:'anybody',nowhere:'anywhere',none:'any'})[m[3].toLowerCase()]}를 써요`,
  m=>m[1]+' '+(m[2]||'')+({nothing:'anything',nobody:'anybody',nowhere:'anywhere',none:'any'})[m[3].toLowerCase()]);

const ING={help:'helping',come:'coming',invite:'inviting',share:'sharing',send:'sending',call:'calling',listen:'listening',read:'reading',watch:'watching',wait:'waiting',join:'joining',visit:'visiting',make:'making',give:'giving',reply:'replying',answer:'answering',teach:'teaching',support:'supporting',explain:'explaining',remind:'reminding'};
add('gram',new RegExp('\\b(thank you|thanks|thank u|sorry)\\s+for\\s+('+Object.keys(ING).join('|')+')\\b','gi'),m=>`for 뒤에 동사가 오면 -ing형을 써요 (${m[2]} → ${ING[m[2].toLowerCase()]})`,m=>m[1]+' for '+ING[m[2].toLowerCase()]);
const VERB_BASE=['go','come','eat','study','work','play','watch','read','write','swim','run','sleep','travel','cook','dance','sing','shop','walk','talk','learn','visit','meet','see','buy','get','make','take','wake','leave','stay','live','drive','fly','sit','stop','try','do','have','speak','listen','wait','help','call','finish','start'];
const ingOf=v=>{if(v==='see')return 'seeing';if(v==='lie')return 'lying';if(/^(swim|run|sit|stop|get|shop|plan)$/.test(v))return v+v.slice(-1)+'ing';if(/[^e]e$/.test(v)&&v!=='be')return v.slice(0,-1)+'ing';return v+'ing'};
const VB=VERB_BASE.join('|');
add('gram',new RegExp('\\b(enjoy|enjoys|enjoyed|finish|finished|avoid|avoided|mind|keep|kept|consider|considered|practice|practiced|quit|stop|stopped|miss|missed|imagine)\\s+to\\s+('+VB+')\\b','gi'),
  m=>`${m[1]} 뒤에는 to부정사가 아니라 -ing를 써요 (${ingOf(m[2].toLowerCase())})`,m=>m[1]+' '+ingOf(m[2].toLowerCase()),m=>/^(stop|stopped)$/i.test(m[1]));
add('gram',new RegExp("\\b(am|is|are|was|were|'m|'re|'s|get|gets|got|getting)\\s+used\\s+to\\s+("+VB+')\\b','gi'),
  m=>`'~에 익숙하다'의 be used to 뒤에는 -ing를 써요 (${ingOf(m[2].toLowerCase())})`,m=>m[0].replace(new RegExp(m[2]+'$','i'),ingOf(m[2].toLowerCase())));
const ING2BASE=Object.fromEntries(VERB_BASE.map(v=>[ingOf(v),v]));
add('gram',new RegExp('\\b(want|wants|wanted|decide|decided|plan|planned|hope|hoped|need|needs|needed|promise|promised|agree|agreed|refuse|refused|would like|would love)\\s+('+Object.keys(ING2BASE).join('|')+')\\b','gi'),
  m=>`${m[1]} 뒤에는 -ing가 아니라 to + 동사원형을 써요 (to ${ING2BASE[m[2].toLowerCase()]})`,m=>m[1]+' to '+ING2BASE[m[2].toLowerCase()]);
add('gram',new RegExp("\\b(I am|I'm|you are|you're|we are|we're|they are|they're|he is|he's|she is|she's|it is|it's)\\s+(not\\s+)?("+VB.replace(/\|do\b|\|have\b/g,'')+')\\b','gi'),
  m=>{const sb=m[1].split(/[\s']/)[0],v=m[3].toLowerCase(),pres=/^(he|she|it)$/i.test(sb)?third(v):v;return `be동사와 동사원형을 같이 쓰지 않아요. 현재형(${sb} ${pres}) 또는 진행형(${m[1]} ${ingOf(v)})으로 써요`},
  m=>m[1]+' '+(m[2]||'')+ingOf(m[3].toLowerCase()),
  (m,t,i)=>/^\s*(to|and|or|out|up|off|home|back|over|down|away|on|in)\b/i.test(t.slice(i+m[0].length))&&/^(go|come|get|run|sit|stay|live|walk)$/i.test(m[3])===false||/^(it is|it's)$/i.test(m[1])&&/^(time|okay)$/i.test(m[3]));
add('gram',/\b(tell me|know|wonder|ask|asked|understand|remember|guess)\s+(where|what|why|how|when|who)\s+(is|are|was|were)\s+(the|my|your|his|her|this|that|our|their)\b/gi,
  m=>`문장 속 의문문은 평서문 어순으로 써요 (${m[2]} + 주어 + ${m[3]})`,null,(m,t,i)=>/^(who)$/i.test(m[2])||/^\S+(?:\s+(?:me|us))?\s+(what|where|who|when|why|how|which)\s+(is|are|was|were)\s+(it|this|that|he|she|they|you|we|I|the\s+\w+|my\s+\w+|your\s+\w+|his\s+\w+|her\s+\w+)(?=\s*[.!?,]|\s*$)/i.test(t.slice(i)));
add('gram',/\b(let's|lets)\s+to\s+(\w+)/gi,()=>"let's 뒤에는 to 없이 동사원형을 써요",m=>keepCase(m[1],"let's")+' '+m[2]);
add('gram',/\b(must|should|can|could|will|would|may|might)\s+(not\s+)?(to)\s+(\w+)/gi,m=>`${m[1]} 뒤에는 to 없이 동사원형을 써요`,m=>m[1]+' '+(m[2]||'')+m[4],m=>/^(have|ought|used)$/i.test(m[4]));

// ---- 추가 규칙 (3차) ----
// 공통 명사 목록 (단수형)
const NOUNS='book|cat|dog|friend|car|student|teacher|apple|idea|question|problem|word|day|week|month|year|hour|minute|person|thing|place|city|country|house|room|movie|song|game|phone|computer|bag|pen|test|exam|class|lesson|job|company|team|member|player|child|kid|boy|girl|man|woman|story|picture|photo|letter|email|message|plan|reason|way|time|chance|cup|bottle|ticket|seat|window|door|tree|flower|bird|animal|language|sentence|page|chapter|meeting|customer|user|item|product|store|shop|restaurant|school|university|subject|course|vocabulary_|sister|brother|parent|cousin|neighbor|colleague|coworker|boss|doctor|nurse|singer|idol|fan|episode|season|album|concert|trip|country|street|building|bus|train|plane|egg|banana|orange|cookie|snack|meal|dish|recipe|habit|goal|dream|mistake|example|answer|rule|tip|step|piece|part|point|result|score|grade|level|skill';
const NL=NOUNS.split('|').filter(Boolean);
const plur=n=>/(s|sh|ch|x|z)$/.test(n)?n+'es':/[^aeiou]y$/.test(n)?n.slice(0,-1)+'ies':/^(child)$/.test(n)?'children':/^(man)$/.test(n)?'men':/^(woman)$/.test(n)?'women':/^(person)$/.test(n)?'people':n+'s';
const SING=Object.fromEntries(NL.map(n=>[plur(n),n]));
const PLS=Object.keys(SING).join('|');
// 명사 뒤에 명사가 또 오면 복합 명사(예: book clubs)라서 검사하지 않음
const compound=(t,end)=>{const nx=(t.slice(end).match(/^\s+([A-Za-z']+)/)||[])[1];if(!nx)return false;const l=nx.toLowerCase();if(/^(is|was|has|does|says|its|this|thus|us|as|yes|plus|always|perhaps|sometimes|besides|less|unless|across|whereas)$/.test(l))return false;return NL.includes(l)||(l in SING)||/^[a-z]{3,}s$/.test(l)&&!/(ss|us|is)$/.test(l)};

// 시제·시간 표현
add('gram',/\b(have|has|'ve|'s)\s+(\w+(?:ed|en|ne|wn))\b([^.!?]*?)\b(yesterday|last\s+(?:night|week|month|year|weekend|monday|friday)|\d+\s+(?:days|weeks|months|years|hours|minutes)\s+ago|ago)\b(?!['’])/gi,
  m=>`'${m[4]}'처럼 과거 시점이 분명하면 현재완료 대신 과거형을 써요`,null,(m)=>/^'s$/i.test(m[1]));
const PAST2={go:'went',come:'came',eat:'ate',see:'saw',buy:'bought',meet:'met',watch:'watched',play:'played',study:'studied',visit:'visited',have:'had',make:'made',get:'got',take:'took',
 do:'did',read:'read',write:'wrote',sleep:'slept',walk:'walked',talk:'talked',cook:'cooked',drink:'drank',run:'ran',swim:'swam',work:'worked',call:'called',feel:'felt',think:'thought',find:'found',lose:'lost',win:'won',forget:'forgot'};
add('gram',new RegExp('\\b(yesterday|last\\s+(?:night|week|weekend|month|year))\\b([^.!?]*?)\\b(I|you|we|they|he|she)\\s+('+Object.keys(PAST2).join('|')+')\\b','gi'),
  m=>`'${m[1]}'은 과거라서 ${PAST2[m[4].toLowerCase()]}(과거형)를 써요`,m=>m[1]+m[2]+m[3]+' '+PAST2[m[4].toLowerCase()],(m)=>/\b(will|can|should|must|to|would|could|didn't|did)\b/i.test(m[2]));
add('gram',new RegExp('\\b(I|you|we|they)\\s+('+Object.keys(PAST2).join('|')+')\\b([^.!?]*?)\\b(yesterday|last\\s+(?:night|week|weekend|month|year))\\b','gi'),
  m=>`'${m[4]}'은 과거라서 ${PAST2[m[2].toLowerCase()]}(과거형)를 써요`,m=>m[1]+' '+PAST2[m[2].toLowerCase()]+m[3]+m[4],
  (m,t,i)=>new RegExp(AUXB+"\\s*$",'i').test(t.slice(Math.max(0,i-14),i))||/\b(will|can|should|must|to|would|could)\b/i.test(m[3])||/\b(he|she|it|they|we|you|that|who|which|when|if|because)\b/i.test(m[3]));
add('gram',/\b(I|we|they|you)\s+(live|work|study|know|am|is|are)\s+(here|there|in\s+\w+|at\s+\w+|English|him|her|them|it)?\s*(since\s+(?:\d{4}|last\s+\w+|i\s+was|I\s+was|childhood|then|high school|middle school)|for\s+(?:\d+|a\s+few|several|many|two|three|four|five|ten)\s+(?:years|months|weeks|days))\b/gi,
  m=>`'${m[4]}'처럼 과거부터 지금까지 이어진 일은 현재완료(have + p.p.)로 써요`,null,(m)=>/^for/i.test(m[4])&&/\b(is|am|are)\b/i.test(m[2]));
add('gram',/\b(tomorrow|next\s+(?:week|month|year|weekend))\b([^.!?]*?)\b(I|we|they|you|he|she)\s+(went|came|saw|bought|met|watched|played|studied|visited|had|made|did)\b/gi,
  m=>`'${m[1]}'은 미래라서 과거형 대신 will이나 be going to를 써요`,null);

// 의문문
add('gram',/(?:^|[.!?]\s+|\b(?:what|where|why|how|when|who|which)\s+)\b(do)\s+(he|she|it|my\s+\w+|your\s+\w+|the\s+\w+|this|that)\b(?=[^.!?]*\?)/gi,
  m=>`주어가 3인칭 단수면 do가 아니라 does를 써요`,m=>m[0].slice(0,m[0].length-m[1].length-1-m[2].length)+keepCase(m[1],'does')+' '+m[2],(m)=>/^(my|your|the)\s+\w+s$/i.test(m[2])||/\b(people|children|kids|friends|parents)$/i.test(m[2]));
add('gram',/\b(does)\s+(I|you|we|they)\b/gi,m=>`주어가 ${m[2]}면 does가 아니라 do를 써요`,m=>keepCase(m[1],'do')+' '+m[2]);
add('gram',/\b(are)\s+(he|she|it)\b(?=[^.!?]*\?)/gi,m=>`주어가 ${m[2]}면 is를 써요`,m=>keepCase(m[1],'is')+' '+m[2]);
add('gram',/\b(is)\s+(they|we|you)\b(?=[^.!?]*\?)/gi,m=>`주어가 ${m[2]}면 are를 써요`,m=>keepCase(m[1],'are')+' '+m[2]);
add('gram',/\b(was)\s+(they|we|you)\b(?=[^.!?]*\?)/gi,m=>`주어가 ${m[2]}면 were를 써요`,m=>keepCase(m[1],'were')+' '+m[2]);
add('gram',/(^|[.!?]\s+)(have)\s+(he|she|it)\b/gi,m=>`주어가 ${m[3]}면 has를 써요`,m=>m[1]+keepCase(m[2],'has')+' '+m[3]);
add('gram',/(^|[.!?]\s+)(has)\s+(I|you|we|they)\b/gi,m=>`주어가 ${m[3]}면 have를 써요`,m=>m[1]+keepCase(m[2],'have')+' '+m[3]);
add('gram',/\b(do|does|did)\s+(you|he|she|they|we|I|it)\s+(can|will|could|should|must)\b/gi,m=>`조동사(${m[3]})가 있으면 do 없이 ${m[3]}로 시작해요`,m=>keepCase(m[1],m[3].toLowerCase())+' '+m[2]);
add('gram',/(^|[.!?]\s+)(why|where|what|when|how|who)\s+(you|he|she|they|we|it|I)\s+(are|is|am|were|was|can|will|do|did|have|has)\b(?=[^.!?]*\?)/gi,
  m=>`의문문은 '${m[2]} + ${m[4]} + ${m[3]}' 순서로 써요`,m=>m[1]+m[2]+' '+m[4].toLowerCase()+' '+m[3],(m)=>/^who$/i.test(m[2]));
add('word',/\bhow\s+do\s+you\s+think(\s*\?|\s+about\b)/gi,()=>"'어떻게 생각해?'는 What do you think?예요",m=>keepCase(m[0],'what')+' do you think'+m[1]);

// 단수·복수와 한정사
add('gram',new RegExp('\\b(a|an|one|each|every|another)\\s+('+PLS+')\\b','gi'),m=>`${m[1]} 뒤에는 단수 명사를 써요 (${SING[m[2].toLowerCase()]})`,m=>m[1]+' '+SING[m[2].toLowerCase()],
  (m,t,i)=>compound(t,i+m[0].length)||/^one$/i.test(m[1])&&/^\s+of\b/i.test(t.slice(i+m[0].length))||/^(a|an)$/i.test(m[1])&&/^(news|series|species|class|bus|glass|boss|process|business|address|kiss|dress|lens)$/i.test(m[2])||/^every$/i.test(m[1])&&/^\s*(other|few)/i.test(m[2]));
add('gram',new RegExp('\\b(these|those|many|several|few|both|two|three|four|five|six|seven|eight|nine|ten|[2-9]|\\d{2,})\\s+('+NL.join('|')+')\\b','gi'),
  m=>`${m[1]} 뒤에는 복수 명사를 써요 (${plur(m[2].toLowerCase())})`,m=>m[1]+' '+plur(m[2].toLowerCase()),
  (m,t,i)=>{const after=t.slice(i+m[0].length);if(compound(t,i+m[0].length))return true;if(/^\s*(-|:|%|\.\d|am\b|pm\b|a\.m|p\.m|o'clock)/i.test(after))return true;
    if(/^(hour|minute|day|week|month|year|time|page|step|mile|meter|kilometer|second)$/i.test(m[2])&&/^\s+[a-z]+/i.test(after)&&!/^\s+(is|are|was|were|of|to|and|ago|in|later|left|old|long|before|after|from|for|or|with|at|on|by|now|each)\b/i.test(after))return true;
    if(/^\d+$/.test(m[1])&&/\b(in|at|on|of|by|chapter|page|level|grade|step|room|no\.?|number|#|top|day|week|year|episode|ep|part|season|vol|volume|book)\s*$/i.test(t.slice(Math.max(0,i-10),i)))return true;
    return false});
add('gram',new RegExp('\\b(this|that)\\s+('+PLS+')\\b','gi'),m=>`복수 명사 앞에는 ${m[1].toLowerCase()==='this'?'these':'those'}를 써요`,m=>keepCase(m[1],m[1].toLowerCase()==='this'?'these':'those')+' '+m[2],
  (m,t,i)=>compound(t,i+m[0].length)||/^that$/i.test(m[1])&&!(/(^|[.!?]\s*)$/.test(t.slice(0,i))||/^(like|love|want|need|buy|bought|read|see|saw|have|has|had|take|took|all|of|in|on|at|with|for|about|from|hate|watch|watched)$/.test(prevWord(t,i)))||/\b(so|now|is|was|said|know|think|believe|say|hope|sure|mean|feel|realize|than|such|except|given|seeing)\s*$/i.test(t.slice(Math.max(0,i-10),i))||/^(news|series|class|bus|glass|boss|process|business|address|lens|kiss|dress)$/i.test(m[2]));
add('gram',new RegExp('\\b(one\\s+of\\s+(?:the|my|your|his|her|our|their|these|those)\\s+(?:\\w+\\s+)?)('+NL.join('|')+')\\b','gi'),
  m=>`one of 뒤에는 복수 명사를 써요 (${plur(m[2].toLowerCase())})`,m=>m[1]+plur(m[2].toLowerCase()),(m,t,i)=>/^\s*'s/.test(t.slice(i+m[0].length)));
add('gram',/\b(one\s+of\s+(?:the|my|your|his|her|our|their|these|those)\s+(?:\w+\s+)?\w+s)\s+(are|were|have)\b/gi,m=>`주어는 one(하나)이라서 ${({are:'is',were:'was',have:'has'})[m[2].toLowerCase()]}를 써요`,m=>m[1]+' '+({are:'is',were:'was',have:'has'})[m[2].toLowerCase()]);
add('gram',/\b(mathematics|physics|economics|politics|news|linguistics)\s+(are|were)\b/gi,m=>`${m[1]}는 단수로 취급해요`,m=>m[1]+' '+(m[2].toLowerCase()==='are'?'is':'was'),(m,t,i)=>PREP.test(prevWord(t,i)));
add('gram',/\b(the\s+both|the\s+most\s+of)\b/gi,m=>/both/i.test(m[1])?"both 앞에는 the를 쓰지 않아요":"'대부분의'는 the 없이 most of예요",m=>/both/i.test(m[1])?'both':'most of');
add('word',/\balmost\s+(students|people|kids|children|koreans|everyone|everybody|all\s+of)\b/gi,m=>/everyone|everybody|all of/i.test(m[1])?null:"almost는 명사를 바로 꾸미지 못해요. almost all 또는 most를 써요",m=>/everyone|everybody|all of/i.test(m[1])?null:keepCase(m[0],'almost all')+' '+m[1],(m)=>/everyone|everybody|all of/i.test(m[1]));
add('word',/\bmost\s+of\s+(students|people|kids|children|koreans|teachers|workers|my\s+friends_)\b/gi,()=>"most of 뒤에는 the/my 같은 한정사가 필요해요 (most students 또는 most of the students)",m=>keepCase(m[0],'most')+' '+m[1]);
add('word',/\b(two|three|four|five|six|seven|eight|nine|\d+)\s+(hundreds|thousands|millions)\b(?!\s+of)/gi,m=>`숫자 뒤의 ${m[2].replace(/s$/,'')}에는 -s를 붙이지 않아요`,m=>m[1]+' '+m[2].replace(/s$/i,''));
add('word',/\b(I'm|I am|he's|he is|she's|she is|I was|he was|she was)\s+(\d{1,3})\s+years\b(?!\s+old)/gi,()=>"나이는 '20 years old'처럼 old를 붙여요",m=>m[0]+' old');
add('word',/\bdo\s+you\s+have\s+a\s+time\s*\?/gi,()=>"'시간 있어요?'는 Do you have time?이에요 (have a time은 '경험'이라는 뜻)",m=>m[0].replace(/\s+a\s+time/i,' time'));
add('gram',/\b(womens|mens|childrens|feets|teeths|sheeps|deers|datas|criterias|phenomenas)\b(?!\s+rea\b)(?!['’])/gi,m=>`불규칙 복수형이에요`,m=>({womens:'women',mens:'men',childrens:'children',feets:'feet',teeths:'teeth',sheeps:'sheep',deers:'deer',datas:'data',criterias:'criteria',phenomenas:'phenomena'})[m[1].toLowerCase()]);
add('style',/\b(less)\s+(people|students|cars|books|friends|calories|mistakes|words|items|hours|days)\b/gi,()=>"셀 수 있는 명사에는 less 대신 fewer를 써요",m=>keepCase(m[1],'fewer')+' '+m[2]);

// 관사
add('word',/\b(play|plays|played|playing)\s+(the)\s+(soccer|football|baseball|basketball|tennis|golf|volleyball|badminton|games?)\b/gi,()=>"운동 경기 앞에는 the를 쓰지 않아요 (악기 앞에는 the)",m=>m[1]+' '+m[3]);
add('gram',/\b(a|an)\s+(bread|water|money|music|rice|milk|coffee_|traffic|weather|luggage|sugar|salt)\b(?!\s+(shop|store|bottle|machine|class|teacher|video|festival|lesson|box|bag|report|app|jam|cup|break))/gi,
  m=>`${m[2]}는 셀 수 없는 명사라 a/an을 붙이지 않아요`,m=>keepCase(m[1],'some')+' '+m[2],(m,t,i)=>{const a=t.slice(i+m[0].length);return /^\s*(-|\w+ing)/.test(a)||/^\s+[a-z]+/i.test(a)&&!/^\s+(and|or|to|for|with|please|now|in|on|at|from|every|each|is|was|today|too|again|lol)\b/i.test(a)});

// 전치사
const P2=(re,msg,fix,skip)=>add('word',re,msg,fix,skip);
P2(/\b(arrive|arrived|arrives|arriving)\s+to\s+/gi,()=>"arrive는 to가 아니라 at(장소)이나 in(도시)을 써요",m=>m[1]+' at ');
P2(/\b(good|bad|better|great|terrible)\s+in\s+(math|english|sports|cooking|singing|drawing|swimming|tennis|soccer|games?|coding|writing)\b/gi,m=>`'~을 잘한다'는 good at이에요`,m=>m[1]+' at '+m[2]);
P2(/\b(interested)\s+(about|on|for)\b/gi,()=>"interested 뒤에는 in을 써요",()=>'interested in');
P2(/\b(afraid|scared)\s+(from|about)\b/gi,m=>`${m[1]} 뒤에는 of를 써요`,m=>m[1]+' of');
P2(/\b(consist|consists|consisted)\s+(from|in)\b/gi,()=>"consist 뒤에는 of를 써요 (구성되다)",m=>m[1]+' of');
P2(/\b(comprise|comprises|comprised)\s+of\b/gi,()=>"comprise는 of 없이 써요 (또는 consist of)",m=>m[1]);
P2(/\b(at|on)\s+((?:19|20)\d{2})\b/gi,()=>"연도 앞에는 in을 써요",m=>'in '+m[2],(m,t,i)=>/^\s*[-–:]/.test(t.slice(i+m[0].length))||/\b(page|level|room|number)\s*$/i.test(t.slice(Math.max(0,i-8),i)));
P2(/\b(in|on)\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm|a\.m\.|p\.m\.|o'clock))/gi,()=>"시각 앞에는 at을 써요",m=>'at '+m[2]);
P2(/\bat\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b(?!['’])/gi,()=>"요일 앞에는 on을 써요",m=>'on '+m[1]);
P2(/\bby\s+foot\b/gi,()=>"걸어서는 on foot이에요",()=>'on foot');
P2(/\bin\s+the\s+(internet|web)\b/gi,()=>"인터넷에서는 on the internet이에요",m=>'on the '+m[1]);
P2(/\bin\s+(TV|television|the radio)\b/gi,()=>"TV·라디오에서는 on을 써요",m=>'on '+m[1]);
P2(/\b(wait|waiting|waited|waits)\s+(you|me|him|her|them|us)\b/gi,()=>"'~를 기다리다'는 wait for예요",m=>m[1]+' for '+m[2]);
P2(/\b(ask|asked|asking|call|called|calling|tell|told|telling)\s+to\s+(me|him|her|them|us|you)\b/gi,m=>`${m[1]}는 to 없이 바로 사람을 써요`,m=>m[1]+' '+m[2]);
P2(/\b(attend|attended|attending|attends)\s+to\s+(the|a|my|our|this|class|school|meeting)\b/gi,()=>"'참석하다'의 attend는 to 없이 써요 (attend to는 '처리하다')",m=>m[1]+' '+m[2]);
P2(/\b(join|joined|joining|joins)\s+with\s+(us|me|them|the|our)\b/gi,()=>"join은 with 없이 바로 목적어를 써요",m=>m[1]+' '+m[2]);
P2(/\b(marry|marries|married)\s+(with|to)\s+(him|her|me|you|them)\b/gi,()=>"동사 marry는 전치사 없이 써요 (be married to는 가능)",m=>m[1]+' '+m[3],(m,t,i)=>/\b(be|is|am|are|was|were|get|got|been)\s*$/i.test(t.slice(Math.max(0,i-8),i)));
P2(/\b(lack|lacks|lacked)\s+of\b/gi,()=>"동사 lack은 of 없이 써요 (명사 a lack of는 가능)",m=>m[1],(m,t,i)=>/^lack$/i.test(m[1])&&!/^(i|you|we|they|don't|didn't|still|really|also|often|always|never|students|people|kids)$/.test(prevWord(t,i))||/^lacked$/i.test(m[1])&&/^(a|the|its|his|her|their|our|my|your)$/.test(prevWord(t,i)));
P2(/\b(resemble|resembles|resembled|obey|obeys|obeyed|enter|enters|entered|answer|answers|answered|approach|approached)\s+(to|with)\s+(him|her|them|me|my|his|the|your)\b/gi,m=>`${m[1]}는 전치사 없이 바로 목적어를 써요`,m=>m[1]+' '+m[3]);
P2(/\b(graduate|graduated)\s+(university|college|high school|school)\b/gi,()=>"'졸업하다'는 graduate from이에요",m=>m[1]+' from '+m[2]);
P2(/\b(explain|explained|explaining|explains)\s+about\b/gi,()=>"explain은 about 없이 바로 목적어를 써요",m=>m[1]);
P2(/\b(despite)\s+of\b/gi,()=>"despite 뒤에는 of를 쓰지 않아요 (in spite of는 가능)",()=>'despite');
P2(/\bbecause\s+of\s+(I|you|he|she|it|we|they)\s+(am|is|are|was|were|have|has|do|did|can|will|don't|didn't)\b/gi,()=>"because of 뒤에는 명사, 문장이 오면 because를 써요",m=>'because '+m[1]+' '+m[2]);

// 동사 패턴
P2(/\b(suggest|suggested|suggests|recommend|recommended)\s+to\s+(go|eat|study|try|visit|watch|read|buy|take|use|meet)\b/gi,m=>`${m[1]} 뒤에는 to부정사 대신 -ing를 써요`,m=>m[1]+' '+ingOf(m[2].toLowerCase()));
add('gram',/\b(would rather|had better|'d better|'d rather)\s+(not\s+)?to\s+(\w+)/gi,m=>`${m[1]} 뒤에는 to 없이 동사원형을 써요`,m=>m[1]+' '+(m[2]||'')+m[3]);
add('gram',/\b(need|needs|needn't)\s+not\s+to\b/gi,()=>"need not 뒤에는 to 없이 동사원형을 써요",m=>m[1]+' not');
add('gram',new RegExp('\\b(want|wants|wanted|hope|hoped|plan|planned|decide|decided)\\s+('+VB.replace(/\|do\b|\|have\b|\|work\b|\|help\b|\|call\b|\|finish\b|\|start\b|\|try\b|\|walk\b|\|talk\b|\|play\b|\|swim\b|\|run\b|\|sleep\b|\|stop\b|\|cook\b|\|dance\b|\|shop\b|\|travel\b|\|visit\b|\|wait\b/g,'')+')\\b','gi'),
  m=>`${m[1]} 뒤에 동사가 올 때는 to를 붙여요 (to ${m[2]})`,m=>m[1]+' to '+m[2],(m,t,i)=>/^(plan|planned)$/i.test(m[1]));
add('gram',new RegExp("\\b(want|wants|need|needs|try|tries|have|has|going|decided|hope|plan|like|love)\\s+to\\s+("+BS+'|went|ate|saw|came|studied|watched|played|bought|made|took|got)\\b','gi'),
  m=>`to 뒤에는 동사원형을 써요`,m=>m[1]+' to '+(BASE_S[m[2].toLowerCase()]||PAST[m[2].toLowerCase()]||m[2]),(m)=>/^(have|has)$/i.test(m[1])&&/^(has|does)$/i.test(m[2]));
add('gram',/\b(I|you|we|they)\s+used\s+to\s+(going|eating|living|playing|watching|studying|working|having|being|getting)\b/gi,m=>`과거 습관의 used to 뒤에는 동사원형을 써요 (${m[2].replace(/ing$/,'')})`,
  m=>m[1]+' used to '+({going:'go',eating:'eat',living:'live',playing:'play',watching:'watch',studying:'study',working:'work',having:'have',being:'be',getting:'get'})[m[2].toLowerCase()]);
add('gram',/\b(I|you|we|they|he|she)\s+(use|uses)\s+to\s+(\w+)/gi,m=>`과거 습관은 used to예요`,m=>m[1]+' used to '+m[3],(m,t,i)=>/\b(didn't|did|don't|doesn't)\s*$/i.test(t.slice(Math.max(0,i-8),i)));
add('gram',/\b(am|is|are|was|were|'m|'re|'s)\s+(not\s+)?suppose\s+to\b/gi,()=>"'~하기로 되어 있다'는 supposed to예요",m=>m[0].replace(/suppose/i,'supposed'));
add('gram',/\b(I am|I'm|you are|you're|we are|we're|they are|they're|he is|he's|she is|she's)\s+(not\s+)?(understand|know|believe|remember|mean|prefer|need|want|like|love|hate|think)\b(?!\s*(that|of)?\s*$)/gi,
  m=>`${m[3]}는 동사라서 be동사 없이 써요`,m=>{const sb=m[1].split(/[\s']/)[0];return m[2]?(/^(he|she)$/i.test(sb)?sb+" doesn't ":sb+" don't ")+m[3]:sb+' '+(/^(he|she)$/i.test(sb)?third(m[3]):m[3])},
  (m,t,i)=>/^(like)$/i.test(m[3])||/^\s*(-|ing)/.test(t.slice(i+m[0].length)));
add('gram',/\b(I am|I'm|we are|we're|they are|they're|you are|you're)\s+not\s+agree\b/gi,()=>"agree는 동사라서 don't agree로 써요",m=>m[1].split(/[\s']/)[0]+" don't agree");
const PPART={make:'made',build:'built',write:'written',speak:'spoken',give:'given',take:'taken',use:'used',sell:'sold',show:'shown',teach:'taught',find:'found',know:'known',call:'called',invent:'invented',create:'created',design:'designed',cook:'cooked',wash:'washed',clean:'cleaned',paint:'painted',produce:'produced',grow:'grown',bake:'baked',steal:'stolen',break:'broken'};
add('gram',new RegExp('\\b(is|are|was|were|be|been|being)\\s+('+Object.keys(PPART).join('|')+')\\s+(by|in|from|of|for|with)\\b','gi'),
  m=>`수동태(be + 과거분사)는 ${PPART[m[2].toLowerCase()]}를 써요`,m=>m[1]+' '+PPART[m[2].toLowerCase()]+' '+m[3]);
add('gram',/\b(worth|busy|trouble|about|like)\s+to\s+(\w+)/gi,m=>`${m[1]} 뒤에는 -ing를 써요`,m=>m[1]+' '+ingOf(m[2].toLowerCase()),
  (m,t,i)=>/^(about|like)$/i.test(m[1])&&!/\b(how|what|feel|feels|felt)\s*$/i.test(t.slice(Math.max(0,i-6),i))||!/^[a-z]+$/i.test(m[2])||/^(the|a|an|my|your|be|me|you|him|her|it|us|them|this|that)$/i.test(m[2]));
add('gram',/\b(spend|spends|spent|spending)\s+((?:\w+\s+){0,2}(?:time|hours|minutes|days|money))\s+to\s+(\w+)/gi,()=>"spend + 시간/돈 뒤에는 -ing를 써요",m=>m[1]+' '+m[2]+' '+ingOf(m[3].toLowerCase()));
add('word',/\b(first time)\s+to\s+(visit|go|see|try|eat|come|meet|travel|watch)\b/gi,()=>"'처음 ~하는 것'은 first time + -ing가 자연스러워요",m=>m[1]+' '+ingOf(m[2].toLowerCase()));
add('gram',/\b(stop|stopped|finish|finished|avoid|avoided|keep|kept|mind|enjoy|enjoyed)\s+(go|eat|study|play|watch|smoke|talk|work|read|drink|cry|laugh|run)\b/gi,
  m=>`${m[1]} 뒤에 동사가 오면 -ing를 써요`,m=>m[1]+' '+ingOf(m[2].toLowerCase()),(m,t,i)=>/^(keep|kept)$/i.test(m[1])&&/^(run|play)$/i.test(m[2])===false&&false);
add('gram',/\b(made|make|makes|let|lets)\s+(me|him|her|us|them)\s+(to\s+)?(cried|laughed|felt|went|ate|smiled|thought|did|came)\b/gi,m=>`사역동사(${m[1]}) 뒤에는 동사원형을 써요`,m=>m[1]+' '+m[2]+' '+(PAST[m[4].toLowerCase()]||m[4]));

// 조건문·가정
add('style',/\bif\s+(I|he|she|it)\s+was\s+(you|rich|taller|there|a\s+\w+)\b/gi,()=>"가정법(사실과 반대)에서는 was보다 were가 표준이에요 (If I were you)",m=>m[0].replace(/\bwas\b/i,'were'));
add('gram',/\bif\s+(I|you|he|she|we|they|it)\s+would\s+have\b/gi,()=>"if 절(과거 가정)에는 would have 대신 had를 써요",m=>m[0].replace(/would have/i,'had'));
add('gram',/\b(wish|wished)\s+(I|you|he|she|we|they|it)\s+(will|can)\b/gi,m=>`wish 뒤에는 ${m[3].toLowerCase()==='will'?'would':'could'}를 써요`,m=>m[1]+' '+m[2]+' '+(m[3].toLowerCase()==='will'?'would':'could'));

// 형용사·부사
const ADV={good:'well',careful:'carefully',quick:'quickly',slow:'slowly',bad:'badly',quiet:'quietly',loud:'loudly',easy:'easily',perfect:'perfectly',beautiful:'beautifully',clear:'clearly',terrible:'terribly',fluent:'fluently',correct:'correctly',safe:'safely'};
add('gram',new RegExp('\\b(speak|speaks|spoke|drive|drives|drove|work|works|worked|run|runs|ran|sing|sings|sang|play|plays|played|did|does|write|writes|wrote|cook|cooks|cooked|dance|dances|danced|sleep|slept|explain|explained)\\s+(so\\s+|very\\s+|really\\s+|too\\s+)?('+Object.keys(ADV).join('|')+')(?=\\s*([.!?,]|$|today|yesterday|now|too|again|lol))','gi'),
  m=>`동사를 꾸밀 때는 부사(${ADV[m[3].toLowerCase()]})를 써요`,m=>m[1]+' '+(m[2]||'')+ADV[m[3].toLowerCase()],(m)=>/^(did|does)$/i.test(m[1])&&!/^(good|bad)$/i.test(m[3]));
add('gram',new RegExp('\\b(speak|speaks|spoke|play|plays|played|sing|sings|sang|cook|cooks|cooked|explain|explains|explained|did|do|does)\\s+((?:English|Korean|Japanese|Chinese|it|this|that|them|the\\s+\\w+|my\\s+\\w+)\\s+)(so\\s+|very\\s+|really\\s+)?('+Object.keys(ADV).join('|')+')(?=\\s*([.!?,]|$|today|now|too|lol))','gi'),
  m=>`동사를 꾸밀 때는 부사(${ADV[m[4].toLowerCase()]})를 써요`,m=>m[1]+' '+m[2]+(m[3]||'')+ADV[m[4].toLowerCase()],(m)=>/^(do|does|did)$/i.test(m[1])&&!/^(good|bad)$/i.test(m[4]));
add('word',/\b(study|studied|studies|work|worked|works|try|tried|tries|train|trained)\s+hardly\b/gi,()=>"hardly는 '거의 ~않다'라는 뜻이에요. '열심히'는 hard예요",m=>m[1]+' hard');
add('word',/\b(arrived|came|woke up|got up|started)\s+lately\b/gi,()=>"lately는 '최근에'라는 뜻이에요. '늦게'는 late예요",m=>m[1]+' late');
add('style',/\breal\s+(good|bad|nice|fast|hard|quick|easy|fun|cool|cute)\b/gi,()=>"형용사를 꾸밀 때 표준 영어는 really를 써요 (real good은 구어)",m=>keepCase(m[0],'really')+' '+m[1]);
const ENOUGH='good|big|old|fast|strong|smart|tall|rich|warm|cheap|easy|hard|long|ready|safe';
add('gram',new RegExp('\\benough\\s+('+ENOUGH+')\\b','gi'),m=>`enough는 형용사 뒤에 와요 (${m[1]} enough)`,m=>m[1]+' enough',(m,t,i)=>/^\s+(\w+s|time|money|food|people)\b/i.test(t.slice(i+m[0].length)));
add('gram',/\b(very)\s+(better|worse|bigger|smaller|faster|older|easier|harder|more)\b/gi,()=>"비교급은 very가 아니라 much로 강조해요",m=>keepCase(m[1],'much')+' '+m[2]);
const SUP={big:'biggest',small:'smallest',fast:'fastest',tall:'tallest',old:'oldest',young:'youngest',cheap:'cheapest',nice:'nicest',easy:'easiest',happy:'happiest',hot:'hottest',cold:'coldest',long:'longest',short:'shortest',strong:'strongest',high:'highest',smart:'smartest',funny:'funniest',busy:'busiest',large:'largest',close:'closest',hard:'hardest'};
add('gram',new RegExp('\\b(the\\s+most)\\s+('+Object.keys(SUP).join('|')+')\\b','gi'),m=>`${m[2]}는 짧은 형용사라 최상급을 the ${SUP[m[2].toLowerCase()]}로 만들어요`,m=>keepCase(m[1],'the')+' '+SUP[m[2].toLowerCase()]);
add('gram',/\bas\s+(\w+)\s+than\b/gi,m=>`as ~ as 비교에서는 than이 아니라 as를 써요`,m=>'as '+m[1]+' as',(m)=>/^(well|soon|long|much|many|far)$/i.test(m[1])&&false||/^(such|soon|well)$/i.test(m[1]));
add('gram',/\b(more|less)\s+(\w+)\s+as\b/gi,()=>"비교급 뒤에는 as가 아니라 than을 써요",m=>m[1]+' '+m[2]+' than',(m,t,i)=>/^\s*(well|soon|possible|usual|always|before|expected)\b/i.test(t.slice(i+m[0].length))||/^(or|and|of|the|so|such)$/i.test(m[2])||/\b(no|not)\s*$/i.test(t.slice(Math.max(0,i-5),i)));
add('gram',/\b(elder)\s+than\b/gi,()=>"비교할 때는 elder가 아니라 older than을 써요",()=>'older than');
add('gram',/\bthe\s+same\s+like\b/gi,()=>"'~와 같은'은 the same as예요",()=>'the same as');
add('word',/\b(like|love|enjoy|want)\s+very\s+much\s+(it|this|that|him|her|them|you)\b/gi,m=>`목적어를 먼저 쓰고 very much는 뒤에 와요`,m=>m[1]+' '+m[2]+' very much');
add('word',/\bvery\s+much\s+thank\s+you\b/gi,()=>"Thank you very much 순서로 써요",m=>keepCase(m[0],'thank')+' you very much');
add('word',/\bI\s+(yesterday|today|tomorrow|last night)\s+(\w+)/g,m=>`시간 표현(${m[1]})은 문장 앞이나 뒤에 둬요`,null,(m)=>/^(and|is|was|morning)$/i.test(m[2]));

// 관계대명사
add('gram',/\b(person|man|woman|people|friend|friends|teacher|student|students|boy|girl|guy|someone|anyone|everyone|doctor|kid|kids|child|children|neighbor|singer|boss)\s+which\b/gi,m=>`사람(${m[1]}) 뒤에는 which가 아니라 who를 써요`,m=>m[1]+' who');
add('gram',/\b(book|books|thing|things|car|movie|place|phone|company|house|city|song|app|game|food|restaurant|cafe|store|bag|computer|idea|website|show|drama)\s+who\b(?!\s*'s)/gi,m=>`사물(${m[1]}) 뒤에는 who가 아니라 that이나 which를 써요`,m=>m[1]+' that',(m,t,i)=>/\?/.test(t.slice(i,i+m[0].length+30))&&/^(who)\b/i.test(t.slice(i+m[1].length+1))&&false);

// 헷갈리는 단어 (2)
const C2=(re,msg,fix,skip)=>add('word',re,msg,fix,skip);
C2(/\b(whose)\s+(going|coming|there|here|ready|next|this|that|on|in|at|the|a)\b/gi,()=>"'누가 ~인가'는 who's(who is)예요. whose는 '누구의'",m=>keepCase(m[1],"who's")+' '+m[2]);
C2(/\b(who's)\s+(car|bag|book|phone|pen|idea|turn|house|dog|cat|jacket|umbrella)\b/gi,()=>"'누구의'는 whose예요. who's는 who is",m=>keepCase(m[1],'whose')+' '+m[2]);
C2(/\b(they're)\s+(car|house|friends?|parents|mom|dad|dog|cat|names?|teacher|homework|phones?|own)\b/gi,()=>"'그들의'는 their예요. they're는 they are",m=>keepCase(m[1],'their')+' '+m[2]);
C2(/\b(their)\s+(going|coming|so|very|not|really|always|here|late|ready|happy|right|wrong)\b/gi,()=>"'그들은 ~이다'는 they're(they are)예요",m=>keepCase(m[1],"they're")+' '+m[2]);
C2(/\b(you're)\s+(car|house|friends?|mom|dad|name|phone|bag|dog|cat|turn|own|homework|teacher|English)\b/gi,()=>"'당신의'는 your예요. you're는 you are",m=>keepCase(m[1],'your')+' '+m[2]);
C2(/\b(it's)\s+(own|tail|color|colour|name|size|shape|legs?|eyes?|owner)\b/gi,()=>"'그것의'는 its예요. it's는 it is",m=>keepCase(m[1],'its')+' '+m[2]);
C2(/\b(to)\s+(much|many|late|early|big|small|hot|cold|expensive|difficult|hard|easy|tired|busy|long|short|far)\b(?!\s+(?:a|the|my|your|his|her)\b)/gi,
  ()=>"'너무'는 too예요",m=>keepCase(m[1],'too')+' '+m[2],(m,t,i)=>/^\s+[a-z]+/i.test(t.slice(i+m[0].length))&&!/^\s+(for|to|and|today|now|outside|lol|lately|here|there)\b/i.test(t.slice(i+m[0].length))||/\b(go|going|went|come|came|close|due|back|used|thanks|up|from|according|next|similar|listen|talk|from|move|moved|get|got|similar|refer|turn|lead|led|switch|change|changed)\s*$/i.test(t.slice(Math.max(0,i-12),i))||/^(late|early|far|short|long)$/i.test(m[2])&&!/\b(is|was|are|were|be|it's|i'm|too)\b/i.test(t.slice(Math.max(0,i-10),i)));
C2(/\b(me|you|us)\s+to\s*([.!?]|$)/gi,()=>"'나도'는 me too예요",m=>m[1]+' too'+m[2],(m,t,i)=>/\b(want|wants|asked|told|need|needs|tell|ask|for|like|expect|allow|let|said)\s*$/i.test(t.slice(Math.max(0,i-8),i)));
C2(/\b(quiet)\s+(good|easy|hard|difficult|interesting|nice|big|small|different|sure|a\s+lot|often|well)\b/gi,()=>"'꽤'는 quite예요. quiet는 '조용한'",m=>keepCase(m[1],'quite')+' '+m[2]);
C2(/\b(be|is|was|stay|keep|so)\s+(quite)\s*([.!?]|$)/gi,()=>"'조용한'은 quiet예요. quite는 '꽤'",m=>m[1]+' quiet'+m[3]);
C2(/\b(except|excepted|excepts)\s+(the\s+|your\s+|my\s+|his\s+|her\s+|their\s+|our\s+|this\s+|an?\s+)?(offer|invitation|job|apology|gift|proposal|terms)\b/gi,()=>"'받아들이다'는 accept예요. except는 '~을 제외하고'",m=>m[1].replace(/except/i,'accept')+' '+(m[2]||'')+m[3]);
C2(/\b(everyone|everybody|all)\s+(accept)\s+(me|him|her|you|them|for)\b/gi,()=>"'~을 제외하고'는 except예요",m=>m[1]+' except '+m[3],(m,t,i)=>/\b(will|can|should|must|to)\s*$/i.test(t.slice(Math.max(0,i-8),i)));
C2(/\b(weather)\s+(or not|you|I|he|she|we|they|it)\b/gi,()=>"'~인지 아닌지'는 whether예요. weather는 '날씨'",m=>keepCase(m[1],'whether')+' '+m[2],(m)=>/^(it)$/i.test(m[2]));
C2(/\b(know|wonder|ask|asked|decide|sure|unsure)\s+(weather)\b/gi,()=>"'~인지'는 whether예요",m=>m[1]+' whether');
C2(/\b(take|took|taking|a|deep|short|hold|holding)\s+(a\s+)?breathe\b/gi,()=>"명사 '숨'은 breath예요. breathe는 동사",m=>m[0].replace(/breathe$/i,'breath'));
C2(/\b(can't|cannot|couldn't|to|can)\s+breath\b/gi,()=>"동사 '숨 쉬다'는 breathe예요",m=>m[1]+' breathe');
C2(/\b(lay|laying)\s+(down|in bed|on the (?:bed|sofa|couch|floor|grass))\b/gi,()=>"'눕다'는 lie(lying)예요. lay는 '~을 놓다'",m=>({lay:'lie',laying:'lying'})[m[1].toLowerCase()]+' '+m[2],(m,t,i)=>/\b(I|we|they|you|he|she)\s*$/i.test(t.slice(Math.max(0,i-5),i))&&/^lay$/i.test(m[1]));
C2(/\b(it|that|this|he|she|you|they)\s+(maybe)\s+(true|right|wrong|late|good|bad|a|the|hard|easy|possible)\b/gi,()=>"'~일지도 모른다'는 may be로 띄어 써요 (maybe는 '아마')",m=>m[1]+' may be '+m[3]);
C2(/(^|[.!?]\s+)(may be)\s+(I|you|we|they|he|she|it)\s+(will|can|should|am|is|are|was|have)\b/gi,()=>"'아마'는 붙여서 Maybe예요",m=>m[1]+keepCase(m[2],'maybe')+' '+m[3]+' '+m[4]);
C2(/\birregardless\b/gi,()=>"표준 영어에서는 regardless를 써요",m=>keepCase(m[0],'regardless'));
C2(/\b(it|this|that)\s+(effects)\s+(my|your|his|her|our|their|the|everyone|us|me)\b/gi,()=>"'영향을 미치다'는 동사 affect예요",m=>m[1]+' affects '+m[3]);
C2(/\b(effect)\s+(my|your|his|her|our|their|everyone|us|me)\b/gi,()=>"'영향을 미치다'는 동사 affect예요",m=>keepCase(m[1],'affect')+' '+m[2],(m,t,i)=>/\b(the|an|side|no|any|big|small|positive|negative)\s*$/i.test(t.slice(Math.max(0,i-9),i)));
C2(/\b(say|said|says)\s+(me|him|her|us|them)\b/gi,()=>"'~에게 말하다'는 tell(told) + 사람이에요",m=>({say:'tell',said:'told',says:'tells'})[m[1].toLowerCase()]+' '+m[2]);
C2(/\b(tell|told|tells)\s+(that)\b/gi,()=>"tell 뒤에는 사람이 와요. 'that ~'만 오면 say를 써요",m=>({tell:'say',told:'said',tells:'says'})[m[1].toLowerCase()]+' '+m[2]);
C2(/\b(hisself|theirselves|themself|ourself)\b/gi,m=>`재귀대명사는 ${({hisself:'himself',theirselves:'themselves',themself:'themselves',ourself:'ourselves'})[m[1].toLowerCase()]}예요`,m=>({hisself:'himself',theirselves:'themselves',themself:'themselves',ourself:'ourselves'})[m[1].toLowerCase()],(m)=>/^themself$/i.test(m[1]));
C2(/\b(I'm|I am|I was|I feel|I felt|he's|she's|we're|they're)\s+(so\s+|very\s+|really\s+)?(worry|confuse|surprise|satisfy|tire|bore|interest|excite|disappoint|stress|shock|relax|embarrass|scare|frustrate|exhaust)\b/gi,
  m=>`감정 형용사는 -ed형이에요 (${m[3].toLowerCase()==='worry'?'worried':m[3].toLowerCase()==='satisfy'?'satisfied':m[3].replace(/e$/,'')+'ed'})`,
  m=>m[1]+' '+(m[2]||'')+(m[3].toLowerCase()==='worry'?'worried':m[3].toLowerCase()==='satisfy'?'satisfied':m[3].replace(/e$/,'')+'ed'));

// 콩글리시
const KONG={'fighting':['파이팅! 응원은 You can do it! 또는 Good luck!이 자연스러워요',null],'eye shopping':['아이쇼핑은 window shopping이에요','window shopping'],'handphone':['휴대폰은 cell phone(미국)이나 mobile phone이에요','cell phone'],'hand phone':['휴대폰은 cell phone이에요','cell phone'],
 'skinship':['skinship은 콩글리시예요. physical affection이 자연스러워요','physical affection'],'selca':['셀카는 selfie예요','selfie'],'self camera':['셀카는 selfie예요','selfie'],'after service':['A/S는 customer service 또는 repair service예요','customer service'],
 'hotchkiss':['호치키스는 stapler예요','stapler'],'gagman':['개그맨은 comedian이에요','comedian'],'open car':['오픈카는 convertible이에요','convertible'],'back mirror':['백미러는 rearview mirror예요','rearview mirror'],
 'running machine':['러닝머신은 treadmill이에요','treadmill'],'one piece':['원피스(옷)는 dress예요','dress'],'cunning':['시험 커닝은 cheating이에요 (cunning은 교활한)','cheating'],'officetel':['오피스텔은 studio apartment가 이해하기 쉬워요','studio apartment'],
 'sharp pencil':['샤프는 mechanical pencil이에요','mechanical pencil'],'white shirt_':['',null],'gips':['깁스는 cast예요','cast'],'remocon':['리모컨은 remote (control)이에요','remote'],'sign pen':['사인펜은 marker예요','marker'],
 'fresh man':['신입생은 freshman(붙여 씀)이에요','freshman'],'note book':['공책은 notebook이에요','notebook'],'condition':[null,null]};
for(const [k,[msg,fix]] of Object.entries(KONG)){if(!msg)continue;
  add('word',new RegExp('\\b'+k.replace(/ /g,'\\s+')+'\\b','gi'),()=>'콩글리시 · '+msg,fix?m=>keepCase(m[0],fix):null,
    k==='fighting'?(m,t,i)=>!/^\s*[!~]|^\s*$/.test(t.slice(i+m[0].length))||/\b(the|a|for|are|is|were|was|been|stop|keep|of|about|without)\s*$/i.test(t.slice(Math.max(0,i-8),i)):k==='cunning'?(m,t,i)=>!/\b(do|did|caught|exam|test)\b/i.test(t):null);}

// 대문자 (스타일)
add('style',/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december)\b/g,m=>`요일·달 이름은 대문자로 시작해요`,m=>m[1][0].toUpperCase()+m[1].slice(1));
add('style',/\b(english|korean|japanese|chinese|french|spanish|german|american|british|canadian|australian|korea|japan|china|america|seoul|busan|tokyo|london|paris|christmas|toeic|toefl|gre)\b/g,
  m=>`언어·나라·지명·고유명사는 대문자로 시작해요`,m=>/^(toeic|toefl|gre)$/.test(m[1])?m[1].toUpperCase():m[1][0].toUpperCase()+m[1].slice(1),
  (m,t,i)=>/[@#\/]$/.test(t.slice(Math.max(0,i-1),i))||/^(may_)$/.test(m[1]));

// 구두점 (스타일)
add('style',/([a-z])\.([A-Z][a-z])/g,()=>'마침표 뒤에는 한 칸 띄어요',m=>m[1]+'. '+m[2],(m,t,i)=>/(https?:|www\.|\.com|\.net|\.io)/i.test(t.slice(Math.max(0,i-12),i+12)));
add('style',/(,{2,}|(?<!\.)\.\.(?!\.))/g,()=>'문장 부호가 두 번 들어갔어요',m=>m[0][0]);
add('style',/(^|[.!?]\s+)(however|therefore|moreover|furthermore|also|meanwhile|unfortunately|luckily|honestly|first|second|finally)\s+(?=[a-zA-Z])/gi,m=>`문장 앞 연결어(${m[2]}) 뒤에는 쉼표를 찍어요`,m=>m[1]+m[2]+', ',
  (m)=>/^(also|first|second|finally)$/i.test(m[2]));
add('style',/(^|[.!?]\s+)((?:(?:what|where|why|when|how|who|which)\s+)?(?:do|does|did|can|could|will|would|is|are|was|were|have|has|should|shall)\s+(?:I|you|he|she|it|we|they|this|that|there|your|my|his|her|our|their|the)\b[^.!?]{0,120}?)\.(?=\s|$)/gi,
  ()=>'질문은 물음표(?)로 끝내요',m=>m[1]+m[2]+'?',(m)=>/^(do|does|did)\s+(not|n't)\b/i.test(m[2])||/^(what|how)\s+(a|an)\b/i.test(m[2]));
add('style',/\b(congratulation)\b(?!s)/gi,()=>"축하 인사는 Congratulations(-s)예요",m=>keepCase(m[1],'congratulations'));

// 철자 (2)
const SPELL2={acheive:'achieve',agressive:'aggressive',apparantly:'apparently',basicly:'basically',carrer:'career',colleage:'colleague',collegue:'colleague',comittee:'committee',concious:'conscious',
 convinient:'convenient',critisize:'criticize',dissapoint:'disappoint',dissapointed:'disappointed',embarassed:'embarrassed',familar:'familiar',foriegn:'foreign',fourty:'forty',gaurd:'guard',harrass:'harass',
 immediatly:'immediately',intrested:'interested',jewlery:'jewelry',maintainance:'maintenance',millenium:'millennium',mispelled:'misspelled',neice:'niece',occurrance:'occurrence',posession:'possession',
 prefered:'preferred',privelege:'privilege',questionaire:'questionnaire',relevent:'relevant',rythm:'rhythm',sieze:'seize',speach:'speech',suprise:'surprise',suprised:'surprised',tendancy:'tendency',
 therefor:'therefore',threshhold:'threshold',tounge:'tongue',unforseen:'unforeseen',unfortunatly:'unfortunately',writen:'written',alway:'always',definetly:'definitely',seperated:'separated',accross:'across',
 aquire:'acquire',beggining:'beginning',cemetary:'cemetery',completly:'completely',dilema:'dilemma',disapear:'disappear',embarras:'embarrass',gratefull:'grateful',happyness:'happiness',hieght:'height',
 interupt:'interrupt',liason:'liaison',lisence:'license',managment:'management',oppurtunity:'opportunity',oportunity:'opportunity',paralell:'parallel',persistant:'persistent',possable:'possible',
 preceed:'precede',refered:'referred',religous:'religious',remeber:'remember',rember:'remember',sincerly:'sincerely',succesful:'successful',sucessful:'successful',surprize:'surprise',tatoo:'tattoo',truley:'truly',
 usualy:'usually',vegtable:'vegetable',vegatable:'vegetable',yeild:'yield',enviroment_:'',probelm:'problem',problme:'problem',studdy:'study',teh:'the',adn:'and',taht:'that',wiht:'with',becuz:'because',
 coz_:'',tomorow_:'',thier_:'',excited_:'',grammer_:'',aswell_:'',eachother:'each other',alittle:'a little',incase:'in case',infront:'in front',atleast:'at least',nowdays:'nowadays',everyones:"everyone's"};
for(const k of Object.keys(SPELL2))if(!SPELL2[k])delete SPELL2[k];
add('spell',new RegExp('\\b('+Object.keys(SPELL2).join('|')+')\\b','gi'),()=>'철자 확인',m=>keepCase(m[1],SPELL2[m[1].toLowerCase()]),(m,t,i)=>/^everyones$/i.test(m[1])&&!/^\s+\w/.test(t.slice(i+m[0].length)));

// ---- 문장 단위 규칙 (4차) ----
const BE_ADJ='happy|sad|tired|hungry|thirsty|busy|sick|sleepy|angry|bored|excited|ready|sorry|fine|okay|ok|late|full|nervous|worried|scared|afraid|free|sure|right|wrong|alone|cold|hot|good|great|bad|beautiful|cute|smart|tall|short|kind|lucky|proud|glad|upset|stressed|confused|surprised|interested|hungover|lazy|shy|curious|different|same|important|easy|difficult|hard|expensive|cheap|fun|funny|delicious|amazing|awesome|terrible|boring|interesting';
add('gram',new RegExp('\\b(I|you|we|they|he|she|it)\\s+(so\\s+|very\\s+|really\\s+|too\\s+|not\\s+|always\\s+|still\\s+|also\\s+)?('+BE_ADJ+')\\b','gi'),
  m=>`형용사(${m[3]}) 앞에 be동사가 빠졌어요`,
  m=>{const s=m[1],be=/^I$/i.test(s)?'am':/^(he|she|it)$/i.test(s)?'is':'are';return s+' '+be+' '+(m[2]||'')+m[3]},
  (m,t,i)=>{const pw=prevWord(t,i);if(/^(make|makes|made|making|keep|keeps|kept|want|wants|wanted|see|saw|seen|find|found|get|got|leave|left|let|consider|considered|are|is|am|was|were|be|been|feel|felt|than|as|like|with|for|to|about|thank|tell|told|call|called|help|helped|love|hate|need|needs|bless|miss|missed|prove|proves|proved|proven|doing|do|does|did|done|turn|turned|set|hold|held|push|pushed|drive|drove|driving|drives)$/.test(pw))return true;
    if(/^(I|you|we|they|he|she|it)$/i.test(m[1])&&/^(home|free|right|fine|good|great|bad|alone|late|cold|hot|hard|short|tall|same|single|ok|okay|sure|fun|funny)$/i.test(m[3])&&/^\s+[a-z]+/i.test(t.slice(i+m[0].length))&&!/^\s+(and|today|now|lol|too|again|at|in|tonight)\b/i.test(t.slice(i+m[0].length)))return true;
    if(/^it$/i.test(m[1])&&/^(right|wrong|home|free|good|easy|hard)$/i.test(m[3])&&/\b(do|did|got|get|make|made|keep|take|took|have|had|done|leave|left|play|played)\s*$/i.test(t.slice(Math.max(0,i-8),i)))return true;
    return false});
add('gram',/(^|[.!?]\s+)(is|was)\s+(?!(?:it|this|that|there|he|she|you|they|we|i|the|my|your|his|her|our|their|a|an|anyone|anybody|everyone|everything|something|someone)\b)(?=[^.!?]*(?:[.!]|$))/gi,
  ()=>'주어가 빠졌어요. 영어는 주어를 생략하지 않아요 (It is ...)',m=>m[1]+'It '+m[2].toLowerCase()+' ',(m,t,i)=>/\?/.test(t.slice(i,(t.slice(i).search(/[.!?]/)+i+1)||t.length)));
add('gram',/\b(will|would|should|must|may|might|can|could)\s+(can|could|must|will|may)\b/gi,
  m=>`조동사는 두 개를 연달아 쓰지 않아요${/^can$/i.test(m[2])?` (${m[1]} be able to)`:''}`,m=>/^can$/i.test(m[2])?m[1]+' be able to':null);
const JOBS='student|teacher|doctor|nurse|engineer|developer|designer|programmer|lawyer|singer|actor|actress|writer|cook|chef|farmer|soldier|pilot|scientist|professor|manager|driver|waiter|waitress|person|genius|fan|beginner|freshman|vegetarian|photographer|dancer|artist|accountant|banker|cashier|firefighter|police officer|office worker|housewife|tourist|foreigner|only child';
const NOART_NEXT=/^\s*($|[.!?,;:)]|\b(at|in|of|from|and|but|so|who|for|with|now|too|here|there|lol|today|again|because|since|anymore|yet|though|then)\b)/i;
add('gram',new RegExp("\\b(I am|I'm|he is|he's|she is|she's|you are|you're|it is|it's|is|was|am|became|become|becomes|I was|want to be|wants to be)\\s+((?:very\\s+|really\\s+|good\\s+|great\\s+|new\\s+|bad\\s+|nice\\s+|kind\\s+|big\\s+|huge\\s+|true\\s+|young\\s+|old\\s+|famous\\s+|English\\s+|Korean\\s+|math\\s+|high school\\s+|college\\s+|university\\s+)*)("+JOBS+")\\b(?!s\\b)(?!['’])",'gi'),
  m=>`셀 수 있는 단수 명사(${m[3]}) 앞에는 a/an이 필요해요`,m=>{const w=(m[2]||'')+m[3];return m[1]+' '+(vowelSound(w.trim())?'an ':'a ')+w},
  (m,t,i)=>!NOART_NEXT.test(t.slice(i+m[0].length))||/^(is|was|am|became|become|becomes)$/i.test(m[1])&&/\b(what|who|where|which|how)\s*$/i.test(t.slice(Math.max(0,i-8),i))||/^genius$/i.test(m[3])&&/\b(this|that|it|it's|that's)\s*$/i.test(t.slice(Math.max(0,i-7),i+m[1].length).replace(/\s+(is|was)$/i,'')));
const HAVE_N='car|dog|cat|question|idea|plan|problem|brother|sister|boyfriend|girlfriend|job|computer|laptop|phone|headache|stomachache|toothache|cold|fever|test|exam|meeting|appointment|reservation|bike|house|apartment|pet|interview|date|cough|runny nose';
add('gram',new RegExp('\\b(I|you|we|they|he|she)\\s+(have|has|had|need|needs|want|wants|bought|got|lost|found)\\s+((?:new\\s+|big\\s+|small\\s+|good\\s+|great\\s+|bad\\s+|terrible\\s+|little\\s+|younger\\s+|older\\s+|cute\\s+)*)('+HAVE_N+')\\b(?!s\\b)(?![\'’])','gi'),
  m=>`셀 수 있는 단수 명사(${m[4]}) 앞에는 a/an이 필요해요`,m=>{const w=(m[3]||'')+m[4];return m[1]+' '+m[2]+' '+(vowelSound(w.trim())?'an ':'a ')+w},
  (m,t,i)=>!NOART_NEXT.test(t.slice(i+m[0].length))||/^(cold)$/i.test(m[4])&&/^\s+(hands|feet|water|weather)/i.test(t.slice(i+m[0].length)));
const CONJ=/\b(and|but|so|or|because|when|if|although|though|while|which|who|that|since|after|before|until|unless|whether|as|where|then|yet)\b/i;
add('style',/,\s+(I|you|he|she|it|we|they)\s+(am|is|are|was|were|have|has|had|will|can|do|did|don't|didn't|like|love|want|think|know|went|go|feel|felt)\b/g,
  ()=>'쉼표만으로 두 문장을 이었어요. 마침표를 찍거나 and·but·so로 이어요',m=>'. '+m[1][0].toUpperCase()+m[1].slice(1)+' '+m[2],
  (m,t,i)=>{const st=Math.max(t.lastIndexOf('.',i),t.lastIndexOf('!',i),t.lastIndexOf('?',i))+1,seg=t.slice(st,i).trim();
    if(CONJ.test(seg)||seg.split(/\s+/).length<3)return true;
    if(/^(yes|no|oh|well|ok|okay|so|also|however|honestly|actually|anyway|lol|wow|hey|hi|hello|sorry|thanks|please|today|yesterday|tomorrow|now|then|first|second|finally|btw|tbh|ngl|imo|fr|omg|ugh|ah|oops|yeah|yep|nope|sure|right)\b/i.test(seg))return true;
    if(!/^(I|you|he|she|it|we|they)\s+[a-z']+/i.test(seg)&&!/\b(am|is|are|was|were|have|has|had|will|can|did|went|got|saw|made|\w+ed)\b/i.test(seg))return true;
    return /\b(said|says|asked|think|thought|guess|mean)\s*$/i.test(seg)});
add('style',/(^|[.!?]\s+)(because|although|though)\s+[^,.!?]{3,}[.!](?=\s|$)/gi,
  m=>`'${m[2]}'로 시작하는 절만으로는 완전한 문장이 아니에요. 앞 문장과 이어 써요`,null);

add('word',/\b(am|is|are|was|were|so|very|really|too|be|been|feel|felt|get|got|getting)\s+(exited)\b/gi,()=>"'exited'는 '나갔다'예요. 신난다는 excited",m=>m[1]+' excited');
add('word',/\b(was|were|is|are|so|very|too|really)\s+(crowed)\b/gi,()=>"'crowed'는 '(닭이) 울었다'예요. 붐빈다는 crowded",m=>m[1]+' crowded');
const SHORTTYPO={hav:'have',teh:'the',adn:'and',nad:'and',waht:'what',taht:'that',thta:'that',jsut:'just',yuo:'you',yoru:'your',fro:'for',form:null,ot:null,hte:'the',wnat:'want',thnk:'think',knwo:'know',konw:'know',liek:'like',lik:'like',gud:null,whta:'what',sya:'say',ahve:'have',cna:'can',dont:null,wont:null,becuz:null,coz:null,cuz:null,thier:'their',recieve:'receive',wich:'which',alot:'a lot',untill:'until',occured:'occurred',seperate:'separate',goverment:'government',arguement:'argument',truely:'truly',wierd:'weird',neccessary:'necessary',accomodate:'accommodate',begining:'beginning',beleive:'believe',calender:'calendar',enviroment:'environment',existance:'existence',foriegn:'foreign',grammer:'grammar',independant:'independent',knowlege:'knowledge',libary:'library',noticable:'noticeable',occassion:'occasion',persistant:'persistent',posession:'possession',publically:'publicly',reccomend:'recommend',refered:'referred',succesful:'successful',tommorow:'tomorrow',tounge:'tongue',wether:null};
add('spell',new RegExp('\\b('+Object.keys(SHORTTYPO).filter(k=>SHORTTYPO[k]).join('|')+')\\b','gi'),m=>`철자 오류예요 (${SHORTTYPO[m[1].toLowerCase()]})`,m=>keepCase(m[1],SHORTTYPO[m[1].toLowerCase()]),
  (m,t,i)=>/^(form|ot)$/i.test(m[1]));
// ---- 5차: 시제·어순·자주 틀리는 표현 ----
const AGO='(?:\\d+|a|an|one|two|three|four|five|six|seven|eight|nine|ten|a few|several|many)\\s+(?:days?|weeks?|months?|years?|hours?|minutes?)\\s+ago';
const PASTT='yesterday|last\\s+(?:night|week|weekend|month|year)|'+AGO;
add('gram',new RegExp('\\b('+AGO+')\\b,?\\s*((?:I|you|we|they|he|she)\\s+)('+Object.keys(PAST2).join('|')+')\\b','gi'),
  m=>`'${m[1]}'은 과거라서 ${PAST2[m[3].toLowerCase()]}(과거형)를 써요`,m=>m[0].slice(0,m[0].length-m[3].length)+PAST2[m[3].toLowerCase()]);
add('gram',new RegExp("\\b(will|'ll|am going to|is going to|are going to|gonna)\\s+(\\w+)\\b([^.!?]*?)\\b("+PASTT+")\\b(?!['’])",'gi'),
  m=>`'${m[4]}'은 과거라서 미래 표현(${m[1]})과 같이 쓸 수 없어요`,null);
const BE2HAVE={"i am":"I have been","i'm":"I've been","we are":"we have been","we're":"we've been","they are":"they have been","they're":"they've been","you are":"you have been","you're":"you've been","he is":"he has been","he's":"he's been","she is":"she has been","she's":"she's been","it is":"it has been","it's":"it's been"};
add('gram',/\b(I am|I'm|we are|we're|they are|they're|you are|you're|he is|he's|she is|she's|it is|it's)\s+(living|working|studying|staying|learning|teaching|waiting|playing|using|running|dating|training|practicing|raining|snowing)\b([^.!?]*?)\b(since\s+(?:\d{4}|last\s+\w+|I\s+was|childhood|then|morning|yesterday|high school|middle school|college|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|for\s+(?:the\s+)?(?:past|last)\s+(?:\d+\s+|few\s+|two\s+|three\s+)?(?:years?|months?|weeks?|days?|hours?))\b/gi,
  m=>`'${m[4]}'처럼 과거부터 지금까지 이어진 일은 현재완료진행(have been + -ing)으로 써요`,m=>{const k=m[1].toLowerCase(),r=BE2HAVE[k];return (m[1][0]==='I'||/^[A-Z]/.test(m[1])?r[0].toUpperCase()+r.slice(1):r.replace(/^I/,'I'))+' '+m[2]+m[3]+m[4]});
const PASTQ={went:'go',saw:'see',ate:'eat',came:'come',took:'take',made:'make',got:'get',wrote:'write',gave:'give',bought:'buy',met:'meet',knew:'know',thought:'think',found:'find',told:'tell',said:'say',heard:'hear',left:'leave',felt:'feel',ran:'run',drank:'drink',slept:'sleep',spoke:'speak',broke:'break',forgot:'forget',lost:'lose',won:'win',sang:'sing',swam:'swim',brought:'bring',taught:'teach',caught:'catch',did:'do',had:'have',watched:'watch',played:'play',liked:'like',wanted:'want',studied:'study',tried:'try',finished:'finish',called:'call',visited:'visit',enjoyed:'enjoy',passed:'pass',failed:'fail',understood:'understand',sent:'send',spent:'spend',paid:'pay',sold:'sell'};
add('gram',new RegExp("\\b(did|didn't|does|doesn't|do|don't)\\s+((?:I|you|he|she|it|we|they|not|ever|really|even|never)\\s+)?("+Object.keys(PASTQ).join('|')+")\\b",'gi'),
  m=>`${m[1]} 뒤에는 동사원형을 써요 (${m[3]} → ${PASTQ[m[3].toLowerCase()]})`,m=>m[1]+' '+(m[2]||'')+keepCase(m[3],PASTQ[m[3].toLowerCase()]),
  (m,t,i)=>/^(do|don't|does|doesn't)$/i.test(m[1])&&/^(had|did)$/i.test(m[3])||/^(did|do|does)$/i.test(m[1])&&!m[2]&&/\b(I|you|he|she|we|they|it)\s*$/i.test(t.slice(Math.max(0,i-4),i))===false&&/^(found|left|made|got|had)$/i.test(m[3]));
const MODS={sings:'sing',plays:'play',speaks:'speak',runs:'run',swims:'swim',dances:'dance',cooks:'cook',writes:'write',reads:'read',comes:'come',makes:'make',takes:'take',gets:'get',sees:'see',goes:'go',does:'do',has:'have',likes:'like',wants:'want',needs:'need',helps:'help',works:'work',drives:'drive',eats:'eat',drinks:'drink',buys:'buy',finds:'find',gives:'give',tells:'tell',says:'say',knows:'know',thinks:'think',understands:'understand',uses:'use',tries:'try',studies:'study',becomes:'become',happens:'happen',changes:'change',looks:'look',feels:'feel',sounds:'sound'};
add('gram',new RegExp("\\b(can|could|will|would|should|must|may|might|can't|won't|wouldn't|shouldn't|couldn't|cannot)\\s+(not\\s+|also\\s+|really\\s+|never\\s+|always\\s+|still\\s+)?("+Object.keys(MODS).join('|')+")\\b",'gi'),
  m=>`조동사(${m[1]}) 뒤에는 동사원형을 써요`,m=>m[1]+' '+(m[2]||'')+keepCase(m[3],MODS[m[3].toLowerCase()]));
W(/\b(borrow|borrows|borrowed|borrowing)\s+(me|him|her|us|them)\s+(your|his|her|my|some|a|an|the|their|our)\b/gi,
  ()=>"'빌려주다'는 lend예요 (borrow는 '빌리다')",m=>({borrow:'lend',borrows:'lends',borrowed:'lent',borrowing:'lending'})[m[1].toLowerCase()]+' '+m[2]+' '+m[3]);
W(/\b(listen|listened|listening|listens)\s+(me|him|her|us|them|this|that|it|my|your|the|music|songs?)\b(?!\s*,)/gi,()=>'listen은 to와 함께 써요 (listen to ~)',m=>m[1]+' to '+m[2],(m,t,i)=>/^,/.test(t.slice(i+m[1].length).trim()));
const UNC2='furniture|advice|information|homework|equipment|luggage|baggage|evidence|knowledge|feedback|software|research|music|bread|traffic|weather|news|jewelry|scenery|machinery|clothing|mail|garbage|trash';
add('gram',new RegExp('\\b(a|an)\\s+((?:new|good|great|nice|useful|helpful|big|small|old|bad|important|interesting|strange|terrible|wonderful|free|quick|short|long)\\s+)?('+UNC2+')\\b','gi'),
  m=>`${m[3]}는 셀 수 없는 명사라 a/an을 붙이지 않아요`,m=>m[2]?m[2].replace(/^./,c=>m[1][0]==='A'?c.toUpperCase():c).trimEnd()+' '+m[3]:keepCase(m[1],'some')+' '+m[3],
  (m,t,i)=>!/^\s*($|[.!?,;:)]|\b(and|but|so|for|from|to|about|on|in|at|with|that|which|is|was|are|were|today|now|please|lol)\b)/i.test(t.slice(i+m[0].length)));
add('gram',new RegExp('\\b(there are|there were|there\'re)\\s+(a lot of|lots of|so much|too much|much|some|no|plenty of)\\s+('+UNC2+'|noise|money|water|time|food|snow|rain|work|stuff|pressure|stress|space|room|fun)\\b','gi'),
  m=>`${m[3]}는 셀 수 없는 명사라 there is/was를 써요`,m=>(/were$/i.test(m[1])?keepCase(m[1],'there was'):keepCase(m[1],'there is'))+' '+m[2]+' '+m[3]);
const FREQ='always|usually|often|sometimes|never|rarely|seldom|hardly ever';
add('word',new RegExp('\\b(I|you|we|they|he|she|it)\\s+('+FREQ+')\\s+(am|is|are|was|were)\\b','g'),
  m=>`빈도부사(${m[2]})는 be동사 뒤에 와요`,m=>m[1]+' '+m[3]+' '+m[2]);
add('word',new RegExp('\\b(I|you|we|they|he|she)\\s+(go|goes|went|come|comes|came|eat|eats|ate|get|gets|got|play|plays|played|study|studies|walk|walks|drink|drinks|sleep|sleeps|wake|wakes|work|works|watch|watches|cook|cooks|read|reads)\\s+('+FREQ+')\\b','g'),
  m=>`빈도부사(${m[3]})는 일반동사 앞에 와요`,m=>m[1]+' '+m[3]+' '+m[2]);
add('word',/(^|[.!?]\s+)(Never|Rarely|Seldom)\s+(I|you|we|they|he|she)\s+(have|has|had|did|do|does|was|were|will|can|am|is|are)\b/g,
  m=>`부정 부사(${m[2]})로 문장을 시작하면 어순이 바뀌어요. 보통은 '${m[3]} ${m[4]} ${m[2].toLowerCase()}' 순서로 써요`,m=>m[1]+(m[3]==='I'?'I':m[3][0].toUpperCase()+m[3].slice(1))+' '+m[4]+' '+m[2].toLowerCase());
add('word',/\b(speak|speaks|spoke|speaking|play|plays|played|playing|sing|sings|sang|cook|cooks|cooked|write|writes|wrote)\s+((?:very|really|so|pretty|quite)\s+)?(well|fluently|badly|perfectly|beautifully)\s+(English|Korean|Japanese|Chinese|French|Spanish|German|the piano|the guitar|the violin|soccer|tennis|basketball|baseball|golf|it|them|this|that)\b/gi,
  m=>'목적어를 동사 바로 뒤에 쓰고 부사는 그 뒤에 와요',m=>m[1]+' '+m[4]+' '+(m[2]||'')+m[3]);
W(/\bonly\b([^.!?,;]{1,30}?)\s+only\b/gi,()=>"only가 두 번 들어갔어요",m=>m[0].replace(/\s+only$/i,''));
const EDING={bored:'boring',interested:'interesting',excited:'exciting',tired:'tiring',confused:'confusing',annoyed:'annoying',surprised:'surprising',disappointed:'disappointing',amazed:'amazing',frustrated:'frustrating',embarrassed:'embarrassing',shocked:'shocking',satisfied:'satisfying'};
add('word',new RegExp('\\b(movie|film|class|lecture|book|game|show|story|meeting|trip|weekend|job|video|song|drama|exam|test|news|speech|presentation|party|concert|match|episode|novel|lesson|ending|series)\\s+(was|is|were|are|seems|seemed|looks|looked)\\s+((?:so|very|really|too|kind of|super|pretty|quite|a bit|a little)\\s+)?('+Object.keys(EDING).join('|')+')\\b','gi'),
  m=>`사물이 그런 느낌을 줄 때는 -ing(${EDING[m[4].toLowerCase()]})를 써요. -ed는 사람이 느끼는 감정이에요`,m=>m[1]+' '+m[2]+' '+(m[3]||'')+EDING[m[4].toLowerCase()],
  (m,t,i)=>/^\s+(about|with|by|of|in|that|to)\b/i.test(t.slice(i+m[0].length)));
add('word',/\b(I'm|I am|we're|we are|so|very|really|super|feel|felt|was|were)\s+(exiting)\b/gi,()=>"'exiting'은 '나가는'이에요. 신난다는 excited",m=>m[1]+' excited');
add('gram',/\b(know|knows|knew|tell me|tell us|told me|wonder|wondering|wondered|sure|ask|asked|remember|idea|understand|explain|show me|guess)\s+(what|where|who|when|why|how|which)\s+(is|are|was|were)\s+(it|this|that|he|she|they|you|we|I|the\s+\w+|my\s+\w+|your\s+\w+|his\s+\w+|her\s+\w+)(?=\s*[.!?,]|\s*$)/gi,
  m=>"의문사가 문장 안에 들어가면 '의문사 + 주어 + 동사' 순서예요 (간접의문문)",m=>m[1]+' '+m[2]+' '+m[4]+' '+m[3]);
add('gram',/(^|[.!?]\s+)(What)\s+(means|meant)\s+([^?.!]{1,40})\?/g,
  m=>"'~가 무슨 뜻이야?'는 What does ~ mean? 으로 물어요",m=>m[1]+m[2]+(m[3]==='meant'?' did ':' does ')+m[4]+' mean?');
add('style',/(^|[.!?]\s+)(How|What|Where)\s+to\s+([^?.!]{2,40})\?/g,
  m=>`'${m[2]} to ~?'만으로는 완전한 질문이 아니에요. ${m[2]} do I ~? 로 물어요`,m=>m[1]+m[2]+' do I '+m[3]+'?');
add('word',/\b(\w+)\s+(effects|effected)\s+(my|your|his|her|our|their|the|everyone|us|me|him|them|people|how|what)\b/gi,
  ()=>"'영향을 미치다'는 동사 affect예요 (effect는 주로 명사)",m=>m[1]+' '+(/ed$/i.test(m[2])?'affected':'affects')+' '+m[3],
  (m)=>/^(side|special|visual|sound|the|these|those|its|negative|positive|harmful|term|of|and|have|has|had|their|its|many|other|cause|causes|caused)$/i.test(m[1]));
add('word',/\b(I|you|we|they|he|she)\s+could\s+care\s+less\b/gi,()=>"'전혀 관심 없다'는 원래 couldn't care less예요",m=>m[1]+" couldn't care less");
add('spell',/(^|[.!?]\s+|,\s*|\bso\s+|\bok\s+|\bokay\s+|\bnow\s+|\bthen\s+)(lets)\s+(go|do|eat|start|see|try|get|play|make|talk|meet|be|have|watch|study|hope|just|not|all|keep|move|grab|hang|take|celebrate|find)\b/gi,
  ()=>"'~하자'는 let's예요 (lets는 '허락하다'의 3인칭)",m=>m[1]+keepCase(m[2],"let's")+' '+m[3]);
const IRR3={lended:'lent',spended:'spent',sended:'sent',builded:'built',standed:'stood',understanded:'understood',leaved:'left',feeled:'felt',keeped:'kept',meeted:'met',speaked:'spoke',drived:'drove',fighted:'fought',hurted:'hurt',costed:'cost',falled:'fell',flyed:'flew',growed:'grew',hided:'hid',holded:'held',knowed:'knew',losed:'lost',maked:'made',rided:'rode',ringed:'rang',sayed:'said',seed:null,selled:'sold',shaked:'shook',singed:'sang',sitted:'sat',stealed:'stole',swimmed:'swam',taked:'took',telled:'told',throwed:'threw',weared:'wore',winned:'won',choosed:'chose',forgetted:'forgot',gived:'gave',hitted:'hit',layed:'laid'};
add('spell',new RegExp('\\b('+Object.keys(IRR3).filter(k=>IRR3[k]).join('|')+')\\b','gi'),
  m=>{const k=m[1].toLowerCase();return k==='layed'?"lay(놓다)의 과거는 laid, '눕다'(lie)의 과거는 lay예요":`불규칙 동사예요 (${IRR3[k]})`},
  (m,t)=>{const k=m[1].toLowerCase();return keepCase(m[1],k==='layed'&&/^\s+(down|on|in)\b/i.test(t.slice(m.index+m[0].length))?'lay':IRR3[k])});
add('word',/\b(I|he|she|we|they|you)\s+(laid)\s+(down\s+)?(on|in)\s+(the\s+|my\s+|his\s+|her\s+)?(bed|couch|sofa|floor|grass|beach|sand)\b/gi,
  ()=>"'눕다'(lie)의 과거는 lay예요 (laid는 '놓았다')",m=>m[0].replace(/\blaid\b/i,'lay'));
add('style',/,\s+(I'm|you're|he's|she's|it's|we're|they're|I've|I'll)\s+(\w+)/g,
  ()=>'쉼표만으로 두 문장을 이었어요. 마침표를 찍거나 and·but·so·because로 이어요',m=>'. '+m[1][0].toUpperCase()+m[1].slice(1)+' '+m[2],
  (m,t,i)=>{const st=Math.max(t.lastIndexOf('.',i),t.lastIndexOf('!',i),t.lastIndexOf('?',i))+1,seg=t.slice(st,i).trim();
    if(CONJ.test(seg)||seg.split(/\s+/).length<3)return true;
    if(/^(yes|no|oh|well|ok|okay|so|also|however|honestly|actually|anyway|lol|wow|hey|hi|hello|sorry|thanks|please|today|yesterday|tomorrow|now|then|first|second|finally|btw|tbh|ngl|imo|fr|omg|ugh|ah|oops|yeah|yep|nope|sure|right|trust me|guess what|i mean|you know|in fact)\b/i.test(seg))return true;
    if(!/^(I|you|he|she|it|we|they)('m|'re|'s|'ve|'ll|\s)/i.test(seg))return true;
    if(/\bnot\b|n't\b/i.test(seg)&&/^(I'm|you're|he's|she's|it's|we're|they're)$/i.test(m[1]))return true;
    return /\b(said|says|asked|think|thought|guess|mean|know|sure)\s*$/i.test(seg)||/^(right|though|too|lol|haha|sure|okay|ok)\b/i.test(m[2])});
const CMPV=new Set([...Object.values(CMP),...Object.values(SUP)]);
add('gram',/\b(more|most)\s+([a-z]+(?:er|est))\b/gi,m=>`${m[2]}는 이미 비교급/최상급이라 ${m[1]}를 빼요`,m=>m[2],
  (m)=>!CMPV.has(m[2].toLowerCase()));

add('gram',/\b(know|knows|knew|tell me|tell us|wonder|wondering|wondered|sure|ask|asked|remember|idea|understand|guess)\s+(what|where|when|why|how)\s+(is|are|was|were)\s+(he|she|it|they|you|we|I)\s+(?!(?:doing|going|saying|talking|thinking|looking|trying|coming)\b)(so|very|really|too|always|still|here|there|late|angry|sad|happy|upset|busy|tired|mad|crying|laughing|absent|quiet|late)\b/gi,
  ()=>"의문사가 문장 안에 들어가면 '의문사 + 주어 + 동사' 순서예요 (간접의문문)",m=>m[1]+' '+m[2]+' '+m[4]+' '+m[3]+' '+m[5]);
// look forward to 수정 보정
const fixIng=v=>{const l=v.toLowerCase();if(l==='see')return 'seeing';if(/e$/.test(l)&&!/ee$/.test(l))return l.slice(0,-1)+'ing';if(l==='get'||l==='sit'||l==='run'||l==='swim')return l+l.slice(-1)+'ing';return l+'ing'};
R.find(r=>String(r.re).includes('forward'))&&(R.find(r=>String(r.re).includes('forward')).fix=m=>m[1]+' forward to '+fixIng(m[2]));
const feel=R.find(r=>String(r.re).includes('exciting'));feel.fix=m=>m[1]+' '+(m[2]||'')+m[3].toLowerCase().replace(/ing$/,'').replace(/(tir|confus|surpris)$/,'$1e')+(/(tir|confus|surpris)$/.test(m[3].toLowerCase().replace(/ing$/,''))?'d':'ed');

// ---- 검사 제외 구간: 링크, @멘션, #해시태그, 따옴표 안 짧은 예시 ----
const MASKC='\u00a4';
const mask=t=>{const keep=(m)=>MASKC.repeat(m.length);
  return t.replace(/https?:\/\/\S+|www\.\S+/gi,keep).replace(/(^|\s)([@#][\w.]+)/g,(m,a,b)=>a+keep(b))
    .replace(/(^|[\s(])(['"\u2018\u201c])([^'"\u2018\u2019\u201c\u201d\n]{1,40}?)(['"\u2019\u201d])(?=$|[\s.,!?:;)])/g,(m,a,q1,body,q2)=>body.trim().split(/\s+/).length<=4?a+q1+keep(body)+q2:m)};

// ---- 사전 기반 철자 추천 ----
let LEX=null,PERSONAL=new Set();
const SUGC=new Map();const setLexicon=freq=>{LEX=new Map(freq);SUGC.clear()};
const setPersonal=arr=>{PERSONAL=new Set((arr||[]).map(w=>w.toLowerCase()))};
const knownForm=w=>{if(!LEX)return true;if(LEX.has(w)||PERSONAL.has(w))return true;
  const cands=[w.replace(/(s|es)$/,''),w.replace(/ies$/,'y'),w.replace(/ied$/,'y'),w.replace(/(ed|d)$/,''),w.replace(/ing$/,''),w.replace(/ing$/,'e'),w.replace(/(\w)\1(ed|ing)$/,'$1'),
    w.replace(/(er|est)$/,''),w.replace(/(r|st)$/,''),w.replace(/ier$|iest$/,'y'),w.replace(/ly$/,''),w.replace(/ily$/,'y'),w.replace(/ness$/,''),w.replace(/ful$/,''),w.replace(/less$/,''),w.replace(/^un/,''),w.replace(/^re/,''),w.replace(/'s$/,''),w.replace(/al$/,''),w.replace(/ment$/,''),w.replace(/ees?$/,''),w.replace(/al$/,'e'),w.replace(/s$/,'').replace(/al$/,''),w.replace(/^(pre|post|non|over|under|out|mis|anti|pro|semi|sub|super|multi|inter|co)/,'')];
  for(let k=3;k<=w.length-3;k++){const a=w.slice(0,k),b=w.slice(k);if((LEX.get(a)||0)>=3&&(LEX.has(b)||LEX.has(b.replace(/e?s$/,''))))return 'compound'}
  return cands.some(c=>c&&c!==w&&c.length>=3&&(LEX.has(c)||PERSONAL.has(c)))};
const dist=(a,b,max)=>{const la=a.length,lb=b.length;if(Math.abs(la-lb)>max)return max+1;let pp=null,p=Array.from({length:lb+1},(_,j)=>j);
  for(let i=1;i<=la;i++){const c=[i];let rowMin=i;for(let j=1;j<=lb;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));
    if(pp&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,pp[j-2]+1);c[j]=v;if(v<rowMin)rowMin=v}if(rowMin>max)return max+1;pp=p;p=c}return p[lb]};
const kind1=(w,c)=>{if(w.length===c.length){for(let i=0;i<w.length-1;i++)if(w[i]!==c[i])return w[i]===c[i+1]&&w[i+1]===c[i]&&w.slice(i+2)===c.slice(i+2)?'swap':'sub';return 'sub'}return c.length>w.length?'drop':'extra'};
const suggest=w=>{if(SUGC.has(w))return SUGC.get(w);const r=suggest0(w);if(SUGC.size>500)SUGC.clear();SUGC.set(w,r);return r};
const suggest0=w=>{const max=w.length>=8?2:1;let best=null,bs=-1;
  for(const [c,f] of LEX){if(f<3||c.length<3||Math.abs(c.length-w.length)>max)continue;
    const d=dist(w,c,max);if(d>max)continue;
    let sc=f*(d===1?100:1);if(d===1){const k=kind1(w,c);sc*=k==='swap'?6:k==='drop'?4:k==='extra'?2:1}
    if(c[0]===w[0])sc*=3;if(c[c.length-1]===w[w.length-1])sc*=1.5;
    if(sc>bs){bs=sc;best=c}}
  return best&&(best[0]===w[0]||dist(w,best,max)===1)?best:null};
const lexIssues=(text,taken)=>{const out=[];if(!LEX)return out;const re=/[A-Za-z][A-Za-z']*[A-Za-z]/g;let m;
  while((m=re.exec(text))){const raw=m[0],s=m.index,e=s+raw.length;if(raw.length<4||/'/.test(raw))continue;
    if(taken.some(o=>s<o.e&&o.s<e))continue;
    const sentStart=/^\s*$|[.!?]\s+$/.test(text.slice(Math.max(0,s-3),s))||s===0;
    if(/^[A-Z]/.test(raw)&&!sentStart)continue;if(/^[A-Z]{2,}$/.test(raw)||/[a-z][A-Z]/.test(raw))continue;
    const w=raw.toLowerCase();if(/(\w)\1\1/.test(w))continue;const kf=knownForm(w);
    if(kf==='compound'){const c=suggest(w);if(!(c&&(LEX.get(c)||0)>=30&&dist(w,c,1)===1&&kind1(w,c)!=='sub'))continue}else if(kf)continue;
    if(window.SLANG_DICT&&w in window.SLANG_DICT||window.ONOMA_DICT&&w in window.ONOMA_DICT)continue;
    const sug=suggest(w);if(!sug)continue;
    if(/^[A-Z]/.test(raw)&&(sug[0]!==w[0]||dist(w,sug,1)!==1||kind1(w,sug)==='sub'))continue;
    out.push({s,e,type:'spell',msg:`사전에 없는 단어예요. 혹시 '${sug}'?`,bad:raw,fix:keepCase(raw,sug),lex:1});}
  return out};

function check(text,opt){
  const out=[];if(!text)return out;const T=mask(text);
  for(const r of R){r.re.lastIndex=0;let m;
    while((m=r.re.exec(T))){
      if(m[0]===''){r.re.lastIndex++;continue}
      if(m[0].includes(MASKC))continue;
      if(r.skip&&r.skip(m,T,m.index))continue;
      const fix=r.fix?r.fix(m,T):null;
      if(fix!=null&&fix===m[0])continue;
      out.push({s:m.index,e:m.index+m[0].length,type:r.type,msg:typeof r.msg==='function'?r.msg(m):r.msg,bad:text.slice(m.index,m.index+m[0].length),fix});
    }}
  out.sort((a,b)=>PRI[a.type]-PRI[b.type]||(a.e-a.s)-(b.e-b.s)||a.s-b.s);
  const kept=[];for(const o of out){if(kept.some(k=>o.s<k.e&&k.s<o.e))continue;kept.push(o)}
  kept.push(...lexIssues(T,kept));
  let res=kept.sort((a,b)=>a.s-b.s);
  if(opt&&opt.ignore)res=res.filter(o=>!opt.ignore.has(o.type+'|'+o.bad.toLowerCase()));
  if(opt&&opt.noStyle)res=res.filter(o=>o.type!=='style');
  if(PERSONAL.size)res=res.filter(o=>!(o.type==='spell'&&PERSONAL.has(o.bad.trim().toLowerCase())));
  return res;
}
function applyFix(text,o){return o.fix==null?text:text.slice(0,o.s)+o.fix+text.slice(o.e)}
function fixAll(text,types,opt){let t=text;for(let n=0;n<40;n++){const o=check(t,opt).find(x=>x.fix!=null&&(!types||types.includes(x.type)));if(!o)break;const t2=applyFix(t,o);if(t2===t)break;t=t2}return t}
window.Grammar={check,applyFix,fixAll,setLexicon,setPersonal};
})();
