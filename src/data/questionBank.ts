import type { FourOptions, Question } from '../types/quiz';
import { signImage } from '../lib/signs';

const RAW: Question[] = [

  // ───────── Road signs ─────────
  {
    id: 'q001',
    category: 'road_signs',
    image: signImage('stop'),
    question: {
      en: 'What does this sign mean?',
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      en: ['Stop', 'Give way', 'No entry', 'Speed limit'],
      si: ['නවතින්න', 'මඟ දෙන්න', 'ඇතුළුවීම තහනම්', 'වේග සීමාව'],
      ta: ['நிறுத்து', 'வழி விடு', 'நுழைய அனுமதியில்லை', 'வேக வரம்பு'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A red octagon always means stop completely.',
      si: 'රතු අෂ්ටාස්‍රය සැමවිටම සම්පූර්ණයෙන් නැවතීම පෙන්වයි.',
      ta: 'சிவப்பு எண்கோணம் எப்போதும் முழுமையாக நிறுத்துவதைக் குறிக்கும்.',
    },
  },
  {
    id: 'q002',
    category: 'road_signs',
    image: signImage('no-entry'),
    question: {
      en: 'What does this sign mean?',
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      en: ['No entry', 'Stop', 'One-way street', 'Parking'],
      si: ['ඇතුළුවීම තහනම්', 'නවතින්න', 'එක් දිශා මාර්ගය', 'වාහන නැවැත්වීම'],
      ta: ['நுழைய அனுமதியில்லை', 'நிறுத்து', 'ஒருவழிப் பாதை', 'வாகன நிறுத்தம்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A white bar on a red circle: vehicles may not enter.',
      si: 'රතු රවුමක සුදු තීරුවක්: වාහනවලට ඇතුළු විය නොහැක.',
      ta: 'சிவப்பு வட்டத்தில் வெள்ளைக் கோடு: வாகனங்கள் நுழையக் கூடாது.',
    },
  },
  {
    id: 'q003',
    category: 'road_signs',
    image: signImage('speed-limit-50'),
    question: {
      en: 'What is shown by this sign?',
      si: 'මෙම සංඥාවෙන් පෙන්වන්නේ?',
      ta: 'இந்த சைகை எதைக் காட்டுகிறது?',
    },
    options: {
      en: ['Maximum 50 km/h', 'Minimum 50 km/h', 'Advised 50 km/h', '50 m ahead'],
      si: ['උපරිම 50 කි.මී./පැ.', 'අවම 50 කි.මී./පැ.', 'උපදෙස් 50 කි.මී./පැ.', 'මීටර් 50ක් ඉදිරියෙන්'],
      ta: ['அதிகபட்சம் 50 கி.மீ/ம', 'குறைந்தபட்சம் 50 கி.மீ/ம', 'பரிந்துரை 50 கி.மீ/ம', '50 மீ முன்னால்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A red ring sign is a limit. This one is a maximum speed.',
      si: 'රතු වළල්ලක් ඇති සංඥා සීමා දක්වයි. මෙය උපරිම වේගයයි.',
      ta: 'சிவப்பு வளையச் சைகை கட்டுப்பாட்டைக் குறிக்கும். இது அதிகபட்ச வேகம்.',
    },
  },
  {
    id: 'q004',
    category: 'road_signs',
    image: signImage('road-narrows'),
    question: {
      en: 'What does this warning sign mean?',
      si: 'මෙම අනතුරු ඇඟවීමේ සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த எச்சரிக்கைச் சைகை உணர்த்துவது?',
    },
    options: {
      en: ['Road narrows ahead', 'Road works', 'Two-way traffic', 'Hospital'],
      si: ['ඉදිරියෙන් මාර්ගය පටුයි', 'මාර්ග වැඩ', 'දිශා දෙකට ගමනාගමනය', 'රෝහල'],
      ta: ['முன்னால் வீதி குறுகுகிறது', 'வீதிப் பணிகள்', 'இருவழிப் போக்குவரத்து', 'மருத்துவமனை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A red triangle warns of a hazard; the arrows squeeze inwards.',
      si: 'රතු ත්‍රිකෝණය අනතුරක් ගැන අවවාද කරයි; ඊතල ඇතුළට හකුළයි.',
      ta: 'சிவப்பு முக்கோணம் ஆபத்தை எச்சரிக்கும்; அம்புகள் உள்நோக்கிச் செல்கின்றன.',
    },
  },

  // ───────── Road rules ─────────
  {
    id: 'q005',
    category: 'rules_regulations',
    question: {
      en: 'What must you do at a red traffic light?',
      si: 'රතු ආලෝකයේදී කළ යුත්තේ?',
      ta: 'சிவப்பு சமிக்ஞை விளக்கில் செய்ய வேண்டியது?',
    },
    options: {
      en: ['Stop behind the line', 'Slow down and go', 'Go if the road is clear', 'Honk and pass'],
      si: ['රේඛාවට පිටුපසින් නවතින්න', 'වේගය අඩුකර ඉදිරියට යන්න', 'පාර හිස් නම් යන්න', 'හෝන් ගසා යන්න'],
      ta: ['கோட்டுக்குப் பின் நிறுத்து', 'வேகத்தைக் குறைத்து செல்', 'வீதி காலியெனில் செல்', 'ஒலியெழுப்பி முந்து'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Red means stop behind the stop line until the light changes.',
      si: 'රතු යනු ආලෝකය වෙනස් වන තෙක් නවතා රේඛාවට පිටුපසින් සිටීමයි.',
      ta: 'சிவப்பு என்றால் விளக்கு மாறும் வரை கோட்டுக்குப் பின் நிற்க வேண்டும்.',
    },
  },
  {
    id: 'q006',
    category: 'rules_regulations',
    question: {
      en: 'Which side of the road do vehicles keep to in Sri Lanka?',
      si: 'ශ්‍රී ලංකාවේ වාහන ධාවනය කළ යුත්තේ මාර්ගයේ කුමන පැත්තෙන්ද?',
      ta: 'இலங்கையில் வாகனங்கள் வீதியின் எந்தப் பக்கம் செல்ல வேண்டும்?',
    },
    options: {
      en: ['Left', 'Right', 'Either side', 'Middle'],
      si: ['වම', 'දකුණ', 'ඕනෑම පැත්තක්', 'මැද'],
      ta: ['இடது', 'வலது', 'எந்தப் பக்கமும்', 'நடு'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Traffic in Sri Lanka drives on the left.',
      si: 'ශ්‍රී ලංකාවේ ගමනාගමනය වම් පසින් ධාවනය වේ.',
      ta: 'இலங்கையில் இடதுபுறமாக வாகனங்கள் செல்ல வேண்டும்.',
    },
  },
  {
    id: 'q007',
    category: 'rules_regulations',
    question: {
      en: 'When may you overtake?',
      si: 'ඉදිරියෙන් යන වාහනයක් පසුකළ හැක්කේ කවදාද?',
      ta: 'எப்போது முந்திச் செல்லலாம்?',
    },
    options: {
      en: ['Only when the road ahead is clear and safe', 'On a bend', 'Near a pedestrian crossing', 'At a junction'],
      si: ['ඉදිරියෙන් මාර්ගය පැහැදිලි හා ආරක්ෂිත නම් පමණි', 'වංගුවක දී', 'පදික ගමන් මංතීරුව අසල', 'හන්දියක දී'],
      ta: ['முன்னால் வீதி தெளிவாகவும் பாதுகாப்பாகவும் இருந்தால் மட்டும்', 'வளைவில்', 'பாதசாரி கடவை அருகில்', 'சந்தியில்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Never overtake where you cannot see far enough ahead.',
      si: 'ඉදිරිය හොඳින් නොපෙනෙන තැන්වල කිසිවිටක පසුකර නොයන්න.',
      ta: 'முன்னால் தெளிவாகத் தெரியாத இடங்களில் ஒருபோதும் முந்த வேண்டாம்.',
    },
  },
  {
    id: 'q008',
    category: 'rules_regulations',
    question: {
      en: 'A pedestrian is on a crossing. You should:',
      si: 'පදිකයෙක් ගමන් මංතීරුවේ සිටී. ඔබ කළ යුත්තේ?',
      ta: 'பாதசாரி கடவையில் இருக்கிறார். நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      en: ['Stop and give way', 'Honk', 'Speed up', 'Flash lights and pass'],
      si: ['නවතා මඟ දෙන්න', 'හෝන් ගසන්න', 'වේගය වැඩි කරන්න', 'ලයිට් දල්වා ඉදිරියට යන්න'],
      ta: ['நிறுத்தி வழி விடு', 'ஒலி எழுப்பு', 'வேகத்தை அதிகரி', 'விளக்கொளிர்த்து முந்து'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Pedestrians on a crossing have priority.',
      si: 'ගමන් මංතීරුවේ ඇති පදිකයන්ට ප්‍රමුඛතාව ඇත.',
      ta: 'கடவையில் உள்ள பாதசாரிகளுக்கு முன்னுரிமை உண்டு.',
    },
  },

  // ───────── Safety & general knowledge ─────────
  {
    id: 'q009',
    category: 'general_knowledge',
    question: {
      en: 'Who must wear a seat belt?',
      si: 'ආසන පටි පැළඳිය යුත්තේ කවුද?',
      ta: 'இருக்கைப் பட்டி அணிய வேண்டியவர் யார்?',
    },
    options: {
      en: ['Driver and passengers', 'Driver only', 'Only on highways', 'Only at night'],
      si: ['රියදුරු සහ මගීන්', 'රියදුරු පමණි', 'අධිවේගී මාර්ගයේ පමණි', 'රාත්‍රියේ පමණි'],
      ta: ['ஓட்டுநரும் பயணிகளும்', 'ஓட்டுநர் மட்டும்', 'அதிவேகப் பாதையில் மட்டும்', 'இரவில் மட்டும்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Belts save lives on every trip, for everyone fitted with one.',
      si: 'සෑම ගමනකදීම, පටි ඇති සියලු දෙනාගේ ජීවිත ආරක්ෂා කරයි.',
      ta: 'ஒவ்வொரு பயணத்திலும், பட்டி உள்ள அனைவரின் உயிரையும் காக்கும்.',
    },
  },
  {
    id: 'q010',
    category: 'general_knowledge',
    question: {
      en: 'After drinking alcohol you should:',
      si: 'මත්පැන් පානය කළ පසු ඔබ කළ යුත්තේ?',
      ta: 'மது அருந்திய பிறகு நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      en: ['Not drive', 'Drive slowly', 'Drive a short distance', 'Drive with windows down'],
      si: ['රිය නොයැවිය යුතුයි', 'සෙමින් ධාවනය කරන්න', 'කෙටි දුරක් ධාවනය කරන්න', 'ජනෙල් විවෘත කර ධාවනය කරන්න'],
      ta: ['வாகனம் ஓட்டக் கூடாது', 'மெதுவாக ஓட்டு', 'குறுகிய தூரம் ஓட்டு', 'ஜன்னல் திறந்து ஓட்டு'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Any alcohol slows reactions. Do not drive.',
      si: 'මත්පැන් ප්‍රතික්‍රියා වේගය අඩු කරයි. රිය නොයවන්න.',
      ta: 'மது எதிர்வினை வேகத்தைக் குறைக்கும். வாகனம் ஓட்டாதீர்கள்.',
    },
  },
  {
    id: 'q011',
    category: 'general_knowledge',
    question: {
      en: 'What is a safe following distance?',
      si: 'ආරක්ෂිත පසුපස් දුර යනු?',
      ta: 'பாதுகாப்பான பின்தொடர் தூரம் என்பது?',
    },
    options: {
      en: ['Enough space to stop safely', 'Bumper to bumper', 'One car length at any speed', 'No gap in traffic'],
      si: ['ආරක්ෂිතව නැවතීමට ප්‍රමාණවත් ඉඩක්', 'ඉතා ලඟින් යාම', 'ඕනෑම වේගයක රථ දිගක්', 'තදබදයේදී ඉඩ අවශ්‍ය නැත'],
      ta: ['பாதுகாப்பாக நிறுத்தப் போதுமான இடைவெளி', 'ஒட்டி ஓட்டுதல்', 'எந்த வேகத்திலும் ஒரு வாகன நீளம்', 'நெரிசலில் இடைவெளி தேவையில்லை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Higher speed needs a bigger gap to stop in time.',
      si: 'වේගය වැඩි වන විට නැවතීමට වැඩි ඉඩක් අවශ්‍යයි.',
      ta: 'வேகம் அதிகமாக இருந்தால் நிறுத்த அதிக இடைவெளி தேவை.',
    },
  },
  {
    id: 'q012',
    category: 'general_knowledge',
    question: {
      en: 'How often should tyre pressure be checked?',
      si: 'ටයර් පීඩනය පරීක්ෂා කළ යුත්තේ කොපමණ වාරයකට?',
      ta: 'டயர் அழுத்தத்தை எத்தனை முறை சரிபார்க்க வேண்டும்?',
    },
    options: {
      en: ['Regularly', 'Only when flat', 'Once a year', 'Never'],
      si: ['නිතර', 'පැතලි වූ විට පමණි', 'වසරකට වරක්', 'කිසිවිටෙක නැත'],
      ta: ['அடிக்கடி', 'காற்றிறங்கிய பின் மட்டும்', 'வருடத்திற்கு ஒருமுறை', 'ஒருபோதும் இல்லை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Wrong pressure hurts braking, fuel use and tyre life.',
      si: 'වැරදි පීඩනය තිරිංග, ඉන්ධන සහ ටයර් ආයු කාලයට හානිකරයි.',
      ta: 'தவறான அழுத்தம் பிரேக், எரிபொருள், டயர் ஆயுளைப் பாதிக்கும்.',
    },
  },
  // ───────── Batch 1: more road signs ─────────
  {
    id: 'q013',
    category: 'road_signs',
    image: signImage('give-way'),
    question: {
      en: 'What does this sign mean?',
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      en: ['Give way', 'Stop', 'No entry', 'Slow down'],
      si: ['මඟ දෙන්න', 'නවතින්න', 'ඇතුළුවීම තහනම්', 'වේගය අඩු කරන්න'],
      ta: ['வழி விடு', 'நிறுத்து', 'நுழைய அனுமதியில்லை', 'வேகத்தைக் குறை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'An inverted triangle with a red border means give way to traffic on the main road.',
      si: 'පහළට හැරවූ රතු දාරයක් ඇති ත්‍රිකෝණයෙන් ප්‍රධාන මාර්ගයේ ගමනාගමනයට මඟ දිය යුතු බව කියයි.',
      ta: 'கீழ்நோக்கிய சிவப்பு விளிம்பு முக்கோணம் பிரதான வீதிப் போக்குவரத்துக்கு வழி விட வேண்டும் எனக் காட்டும்.',
    },
  },
  {
    id: 'q014',
    category: 'road_signs',
    image: signImage('turn-left'),
    question: {
      en: 'What does this sign mean?',
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      en: ['Vehicles must turn left', 'Left turn prohibited', 'Road bends left ahead', 'Keep right'],
      si: ['වමට හැරිය යුතුය', 'වමට හැරීම තහනම්', 'ඉදිරියෙන් වමට වංගුවකි', 'දකුණෙන් යන්න'],
      ta: ['இடப்பக்கம் திரும்ப வேண்டும்', 'இடப்பக்கம் திரும்பத் தடை', 'முன்னால் இடது வளைவு', 'வலப்பக்கம் செல்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A blue circle gives an order. You must follow the direction of the arrow.',
      si: 'නිල් රවුමක් නියෝගයක් දෙයි. ඊතලය පෙන්වන දිශාවට යා යුතුයි.',
      ta: 'நீல வட்டம் கட்டளையைக் குறிக்கும். அம்புக்குறி காட்டும் திசையில் செல்ல வேண்டும்.',
    },
  },
  {
    id: 'q015',
    category: 'road_signs',
    question: {
      en: 'What does a blue circular sign usually tell you?',
      si: 'නිල් පැහැති රවුම් සංඥාවකින් සාමාන්‍යයෙන් කියවෙන්නේ?',
      ta: 'நீல வட்டச் சைகை பொதுவாக எதைக் குறிக்கும்?',
    },
    options: {
      en: ['A mandatory instruction to follow', 'A warning of danger ahead', 'A prohibition', 'Information about services'],
      si: ['අනිවාර්යයෙන් පිළිපැදිය යුතු උපදෙසක්', 'ඉදිරියෙන් අනතුරක් ගැන අවවාදයක්', 'තහනමක්', 'සේවා පිළිබඳ තොරතුරක්'],
      ta: ['கட்டாயம் பின்பற்ற வேண்டிய அறிவுறுத்தல்', 'முன்னால் ஆபத்து பற்றிய எச்சரிக்கை', 'தடை', 'சேவைகள் பற்றிய தகவல்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Blue circles give mandatory orders, red circles prohibit, red triangles warn.',
      si: 'නිල් රවුම් අනිවාර්ය නියෝග දෙයි, රතු රවුම් තහනම් කරයි, රතු ත්‍රිකෝණ අවවාද කරයි.',
      ta: 'நீல வட்டம் கட்டாயக் கட்டளை, சிவப்பு வட்டம் தடை, சிவப்பு முக்கோணம் எச்சரிக்கை.',
    },
  },
  {
    id: 'q016',
    category: 'road_signs',
    question: {
      en: 'An upright triangular sign with a red border usually means:',
      si: 'රතු දාරයක් සහිත සිරස් ත්‍රිකෝණාකාර සංඥාවකින් සාමාන්‍යයෙන් කියවෙන්නේ?',
      ta: 'சிவப்பு விளிம்புடைய நிமிர்ந்த முக்கோணச் சைகை பொதுவாக எதைக் குறிக்கும்?',
    },
    options: {
      en: ['A warning of a hazard ahead', 'A mandatory instruction', 'A parking place', 'A speed limit'],
      si: ['ඉදිරියෙන් අනතුරක් ගැන අවවාදයක්', 'අනිවාර්ය උපදෙසක්', 'වාහන නැවැත්වීමේ ස්ථානයක්', 'වේග සීමාවක්'],
      ta: ['முன்னால் ஆபத்து பற்றிய எச்சரிக்கை', 'கட்டாய அறிவுறுத்தல்', 'வாகன நிறுத்துமிடம்', 'வேக வரம்பு'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Warning signs prepare you for a hazard such as a bend, junction or narrow road.',
      si: 'අවවාද සංඥා වංගු, හන්දි, පටු මාර්ග වැනි අනතුරු ගැන ඔබව සූදානම් කරයි.',
      ta: 'எச்சரிக்கைச் சைகைகள் வளைவு, சந்தி, குறுகிய வீதி போன்ற ஆபத்துகளுக்குத் தயார்படுத்தும்.',
    },
  },

  // ───────── Road markings ─────────
  {
    id: 'q017',
    category: 'road_markings',
    question: {
      en: 'Two continuous white lines along the centre of the road mean:',
      si: 'මාර්ගයේ මැද ඇති අඛණ්ඩ සුදු රේඛා දෙකකින් කියවෙන්නේ?',
      ta: 'வீதியின் நடுவில் உள்ள இரு தொடர்ச்சியான வெள்ளைக் கோடுகள் உணர்த்துவது?',
    },
    options: {
      en: ['Do not cross or overtake', 'You may overtake if clear', 'Parking is allowed', 'Slow down'],
      si: ['රේඛාව තරණය කිරීම හෝ පසුකිරීම නොකළ යුතුයි', 'පැහැදිලි නම් පසුකළ හැක', 'වාහන නැවැත්වීමට අවසර ඇත', 'වේගය අඩු කරන්න'],
      ta: ['கடக்கவோ முந்தவோ கூடாது', 'தெளிவாக இருந்தால் முந்தலாம்', 'வாகனம் நிறுத்த அனுமதி', 'வேகத்தைக் குறை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Continuous centre lines are used where overtaking is dangerous.',
      si: 'පසුකිරීම අනතුරුදායක තැන්වල අඛණ්ඩ මධ්‍ය රේඛා භාවිතා වේ.',
      ta: 'முந்துவது ஆபத்தான இடங்களில் தொடர்ச்சியான நடுக்கோடுகள் இடப்படும்.',
    },
  },
  {
    id: 'q018',
    category: 'road_markings',
    question: {
      en: 'A white line across your lane at a junction shows:',
      si: 'හන්දියක ඔබේ මංතීරුව හරහා ඇති සුදු රේඛාවෙන් පෙන්වන්නේ?',
      ta: 'சந்தியில் உங்கள் பாதையின் குறுக்கே உள்ள வெள்ளைக் கோடு காட்டுவது?',
    },
    options: {
      en: ['Where you must stop or give way', 'A parking bay', 'A bus lane', 'The start of a speed limit'],
      si: ['නවතිය යුතු හෝ මඟ දිය යුතු ස්ථානය', 'වාහන නැවැත්වීමේ ස්ථානයක්', 'බස් මංතීරුවක්', 'වේග සීමාවක ආරම්භය'],
      ta: ['நிறுத்த அல்லது வழி விட வேண்டிய இடம்', 'வாகன நிறுத்தும் இடம்', 'பேருந்துப் பாதை', 'வேக வரம்பின் தொடக்கம்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Keep your vehicle behind the line until it is safe to go.',
      si: 'ඉදිරියට යාම ආරක්ෂිත වන තුරු රේඛාවට පිටුපසින් රැඳී සිටින්න.',
      ta: 'செல்வது பாதுகாப்பாகும் வரை கோட்டுக்குப் பின் காத்திருங்கள்.',
    },
  },
  {
    id: 'q019',
    category: 'road_markings',
    question: {
      en: 'A broken white line along the centre of the road means:',
      si: 'මාර්ගයේ මැද ඇති කඩ කඩ සුදු රේඛාවකින් කියවෙන්නේ?',
      ta: 'வீதியின் நடுவில் உள்ள இடைவெளியுடைய வெள்ளைக் கோடு உணர்த்துவது?',
    },
    options: {
      en: ['You may cross it or overtake when it is safe', 'Never cross it', 'No parking', 'Stop'],
      si: ['ආරක්ෂිත නම් එය තරණය කිරීමට හෝ පසුකිරීමට හැක', 'කිසිවිටෙක තරණය නොකරන්න', 'වාහන නැවැත්වීම තහනම්', 'නවතින්න'],
      ta: ['பாதுகாப்பாக இருந்தால் கடக்கலாம் அல்லது முந்தலாம்', 'ஒருபோதும் கடக்கக் கூடாது', 'வாகனம் நிறுத்தத் தடை', 'நிறுத்து'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Broken lines are only a guide. Cross them only when the road is clear and safe.',
      si: 'කඩ කඩ රේඛා මඟ පෙන්වීමක් පමණි. මාර්ගය පැහැදිලි හා ආරක්ෂිත නම් පමණක් තරණය කරන්න.',
      ta: 'இடைவெளிக் கோடுகள் வழிகாட்டி மட்டுமே. வீதி தெளிவாகவும் பாதுகாப்பாகவும் இருந்தால் மட்டும் கடக்கவும்.',
    },
  },
  {
    id: 'q020',
    category: 'road_markings',
    question: {
      en: 'Parallel white stripes (zebra) across the road mark:',
      si: 'මාර්ගය හරහා ඇති සමාන්තර සුදු තීරු (සීබ්‍රා) සලකුණු කරන්නේ?',
      ta: 'வீதியின் குறுக்கே உள்ள இணையான வெள்ளைக் கோடுகள் (வரிக்குதிரைக் கடவை) குறிப்பது?',
    },
    options: {
      en: ['A pedestrian crossing', 'A parking bay', 'A bus lane', 'A speed limit zone'],
      si: ['පදික ගමන් මංතීරුවක්', 'වාහන නැවැත්වීමේ ස්ථානයක්', 'බස් මංතීරුවක්', 'වේග සීමා කලාපයක්'],
      ta: ['பாதசாரிக் கடவை', 'வாகன நிறுத்தும் இடம்', 'பேருந்துப் பாதை', 'வேக வரம்பு மண்டலம்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Slow down and be ready to stop for pedestrians.',
      si: 'වේගය අඩුකර පදිකයන් සඳහා නැවතීමට සූදානම් වන්න.',
      ta: 'வேகத்தைக் குறைத்து, பாதசாரிகளுக்காக நிறுத்தத் தயாராக இருங்கள்.',
    },
  },

  // ───────── Hand signals ─────────
  {
    id: 'q021',
    category: 'hand_signals',
    question: {
      en: 'A driver holds the right arm straight out, level with the shoulder. This means:',
      si: 'රියදුරෙක් දකුණු අත උරහිස මට්ටමින් කෙළින්ම දිගු කරයි. මෙයින් අදහස් වන්නේ?',
      ta: 'ஓட்டுநர் வலது கையைத் தோள் மட்டத்தில் நேராக நீட்டுகிறார். இது உணர்த்துவது?',
    },
    options: {
      en: ['He intends to turn right', 'He intends to turn left', 'He is stopping', 'He is speeding up'],
      si: ['දකුණට හැරීමට අදහස් කරයි', 'වමට හැරීමට අදහස් කරයි', 'නවතිමින් සිටී', 'වේගය වැඩි කරයි'],
      ta: ['வலப்பக்கம் திரும்ப எண்ணுகிறார்', 'இடப்பக்கம் திரும்ப எண்ணுகிறார்', 'நிறுத்துகிறார்', 'வேகத்தை அதிகரிக்கிறார்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'An arm held out horizontally on the right side signals a right turn.',
      si: 'දකුණු පස අත තිරස්ව දිගු කිරීමෙන් දකුණට හැරීම පෙන්වයි.',
      ta: 'வலது கையை நேராக நீட்டுவது வலப்பக்கத் திருப்பத்தைக் குறிக்கும்.',
    },
  },
  {
    id: 'q022',
    category: 'hand_signals',
    question: {
      en: 'A driver moves the right arm in a slow anticlockwise circle. This means:',
      si: 'රියදුරෙක් දකුණු අත වාමාවර්තව සෙමින් කරකවයි. මෙයින් අදහස් වන්නේ?',
      ta: 'ஓட்டுநர் வலது கையை இடஞ்சுழியாக மெதுவாகச் சுழற்றுகிறார். இது உணர்த்துவது?',
    },
    options: {
      en: ['He intends to turn left', 'He intends to turn right', 'He wants you to overtake', 'He is stopping'],
      si: ['වමට හැරීමට අදහස් කරයි', 'දකුණට හැරීමට අදහස් කරයි', 'ඔබට පසුකර යන්නැයි කියයි', 'නවතිමින් සිටී'],
      ta: ['இடப்பக்கம் திரும்ப எண்ணுகிறார்', 'வலப்பக்கம் திரும்ப எண்ணுகிறார்', 'உங்களை முந்தச் சொல்கிறார்', 'நிறுத்துகிறார்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A circular anticlockwise motion of the right arm signals a left turn.',
      si: 'දකුණු අත වාමාවර්තව කරකැවීමෙන් වමට හැරීම පෙන්වයි.',
      ta: 'வலது கையை இடஞ்சுழியாகச் சுழற்றுவது இடப்பக்கத் திருப்பத்தைக் குறிக்கும்.',
    },
  },
  {
    id: 'q023',
    category: 'hand_signals',
    question: {
      en: 'A driver moves the right arm slowly up and down. This means:',
      si: 'රියදුරෙක් දකුණු අත සෙමින් උඩට පහළට සොලවයි. මෙයින් අදහස් වන්නේ?',
      ta: 'ஓட்டுநர் வலது கையை மெதுவாக மேலும் கீழுமாக அசைக்கிறார். இது உணர்த்துவது?',
    },
    options: {
      en: ['He is slowing down or stopping', 'He is turning right', 'He is turning left', 'He is speeding up'],
      si: ['වේගය අඩු කරයි හෝ නවතියි', 'දකුණට හැරේ', 'වමට හැරේ', 'වේගය වැඩි කරයි'],
      ta: ['வேகத்தைக் குறைக்கிறார் அல்லது நிறுத்துகிறார்', 'வலப்பக்கம் திரும்புகிறார்', 'இடப்பக்கம் திரும்புகிறார்', 'வேகத்தை அதிகரிக்கிறார்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Be ready to slow down or stop, and keep a safe distance behind him.',
      si: 'වේගය අඩුකිරීමට හෝ නැවතීමට සූදානම් වී, ඔහුට පිටුපසින් ආරක්ෂිත දුරක් තබාගන්න.',
      ta: 'வேகத்தைக் குறைக்க அல்லது நிறுத்தத் தயாராகி, பின்னால் பாதுகாப்பான இடைவெளி வையுங்கள்.',
    },
  },

  // ───────── Rules & regulations ─────────
  {
    id: 'q024',
    category: 'rules_regulations',
    question: {
      en: 'At a roundabout in Sri Lanka you should give way to traffic coming from:',
      si: 'ශ්‍රී ලංකාවේ වටරවුමකදී ඔබ මඟ දිය යුත්තේ කවර දිශාවෙන් එන වාහනවලටද?',
      ta: 'இலங்கையில் வட்டச் சந்தியில் எந்தப் பக்கத்திலிருந்து வரும் வாகனங்களுக்கு வழி விட வேண்டும்?',
    },
    options: {
      en: ['The right', 'The left', 'Behind you', 'Nobody'],
      si: ['දකුණෙන්', 'වමෙන්', 'පිටුපසින්', 'කිසිවෙකුටත් නැත'],
      ta: ['வலப்பக்கத்திலிருந்து', 'இடப்பக்கத்திலிருந்து', 'பின்னாலிருந்து', 'யாருக்கும் இல்லை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Traffic circulates clockwise, so vehicles already on the roundabout come from your right.',
      si: 'ගමනාගමනය දක්ෂිණාවර්තව ගමන් කරයි, එබැවින් වටරවුමේ සිටින වාහන ඔබේ දකුණෙන් එයි.',
      ta: 'போக்குவரத்து வலஞ்சுழியாகச் செல்வதால், வட்டத்தில் உள்ள வாகனங்கள் உங்கள் வலப்பக்கத்திலிருந்து வரும்.',
    },
  },
  {
    id: 'q025',
    category: 'rules_regulations',
    question: {
      en: 'On which side should you normally overtake another vehicle?',
      si: 'වෙනත් වාහනයක් සාමාන්‍යයෙන් පසුකළ යුත්තේ කුමන පැත්තෙන්ද?',
      ta: 'மற்றொரு வாகனத்தை வழக்கமாக எந்தப் பக்கத்தால் முந்த வேண்டும்?',
    },
    options: {
      en: ['The right side', 'The right or left, as you like', 'The left side', 'The road shoulder'],
      si: ['දකුණු පැත්තෙන්', 'කැමති පැත්තකින්', 'වම් පැත්තෙන්', 'මාර්ගයේ අද්දරින්'],
      ta: ['வலப்பக்கத்தால்', 'விரும்பிய பக்கத்தால்', 'இடப்பக்கத்தால்', 'வீதியோரத்தால்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Traffic keeps left, so you pass on the right of the vehicle in front.',
      si: 'ගමනාගමනය වම් පසින් යන බැවින් ඉදිරියේ වාහනය පසුකළ යුත්තේ දකුණු පසිනි.',
      ta: 'போக்குவரத்து இடதுபுறம் செல்வதால், முன்னால் உள்ள வாகனத்தை வலப்பக்கத்தால் முந்த வேண்டும்.',
    },
  },

  // ───────── Safety & general knowledge ─────────
  {
    id: 'q026',
    category: 'general_knowledge',
    question: {
      en: 'Before changing lanes you should:',
      si: 'මංතීරුව මාරු කිරීමට පෙර ඔබ කළ යුත්තේ?',
      ta: 'பாதை மாறுவதற்கு முன் நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      en: ['Check mirrors, signal, and look over your shoulder', 'Only signal', 'Sound the horn and move', 'Speed up first'],
      si: ['කණ්නාඩි බලා, සංඥා දී, උරහිස උඩින් බලන්න', 'සංඥා දීම පමණි', 'හෝන් ගසා මාරු වන්න', 'මුලින් වේගය වැඩි කරන්න'],
      ta: ['கண்ணாடிகளைப் பார்த்து, சமிக்ஞை செய்து, தோளுக்கு மேல் பாருங்கள்', 'சமிக்ஞை மட்டும் செய்யுங்கள்', 'ஒலியெழுப்பி மாறுங்கள்', 'முதலில் வேகத்தை அதிகரியுங்கள்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Mirrors do not show every area. A quick look over your shoulder covers the blind spot.',
      si: 'කණ්ණාඩි වලින් සියලු ප්‍රදේශ නොපෙනේ. උරහිස උඩින් බැලීමෙන් අන්ධ ප්‍රදේශය පරීක්ෂා වේ.',
      ta: 'கண்ணாடிகளில் எல்லாப் பகுதிகளும் தெரியாது. தோளுக்கு மேல் பார்த்தால் குருட்டுப் பகுதி சரிபார்க்கப்படும்.',
    },
  },
  {
    id: 'q027',
    category: 'general_knowledge',
    question: {
      en: 'When should you use hazard warning lights?',
      si: 'අනතුරු ඇඟවීමේ ලයිට් (හසාඩ්) භාවිතා කළ යුත්තේ කවදාද?',
      ta: 'அபாய எச்சரிக்கை விளக்குகளை எப்போது பயன்படுத்த வேண்டும்?',
    },
    options: {
      en: ['When your vehicle is broken down or a temporary danger', 'When overtaking', 'To park anywhere you like', 'When driving normally'],
      si: ['ඔබේ වාහනය නරක් වූ විට හෝ තාවකාලික අනතුරක් ඇති විට', 'පසුකරන විට', 'කැමති තැනක නවතා තබන්න', 'සාමාන්‍ය ධාවනයේදී'],
      ta: ['வாகனம் பழுதடைந்தால் அல்லது தற்காலிக ஆபத்து இருந்தால்', 'முந்தும்போது', 'விரும்பிய இடத்தில் நிறுத்த', 'சாதாரணமாக ஓட்டும்போது'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'They warn others of a stopped or hazardous vehicle. They do not excuse illegal parking.',
      si: 'නැවතී ඇති හෝ අනතුරුදායක වාහනයක් ගැන අන් අයට අවවාද කරයි. නීතිවිරෝධී නැවැත්වීමට ඉඩ නොදේ.',
      ta: 'நின்றுள்ள அல்லது ஆபத்தான வாகனம் பற்றி மற்றவர்களை எச்சரிக்கும். சட்டவிரோத நிறுத்தத்துக்கு இது காரணமல்ல.',
    },
  },

  // ───────── Batch 2: more road signs (local images) ─────────
  {
    id: 'q028',
    category: 'road_signs',
    image: signImage('curve-left'),
    question: {
      en: 'What does this warning sign indicate?',
      si: 'මෙම අනතුරු ඇඟවීමේ සංඥාවෙන් පෙන්වන්නේ?',
      ta: 'இந்த எச்சரிக்கைச் சைகை எதைக் குறிக்கிறது?',
    },
    options: {
      en: ['Bend to the left ahead', 'Bend to the right ahead', 'Road narrows ahead', 'Roundabout ahead'],
      si: ['ඉදිරියෙන් වමට වංගුවකි', 'ඉදිරියෙන් දකුණට වංගුවකි', 'ඉදිරියෙන් මාර්ගය පටුයි', 'ඉදිරියෙන් වටරවුමකි'],
      ta: ['முன்னால் இடது வளைவு', 'முன்னால் வலது வளைவு', 'முன்னால் வீதி குறுகுகிறது', 'முன்னால் வட்டச் சந்தி'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'The arrow shows the direction of the bend. Slow down before the bend.',
      si: 'ඊතලය වංගුවේ දිශාව පෙන්වයි. වංගුවට පෙර වේගය අඩු කරන්න.',
      ta: 'அம்புக்குறி வளைவின் திசையைக் காட்டும். வளைவுக்கு முன் வேகத்தைக் குறையுங்கள்.',
    },
  },
  {
    id: 'q029',
    category: 'road_signs',
    image: signImage('curve-right'),
    question: {
      en: 'What does this warning sign indicate?',
      si: 'මෙම අනතුරු ඇඟවීමේ සංඥාවෙන් පෙන්වන්නේ?',
      ta: 'இந்த எச்சரிக்கைச் சைகை எதைக் குறிக்கிறது?',
    },
    options: {
      en: ['Bend to the right ahead', 'Bend to the left ahead', 'Turn right only', 'Keep right'],
      si: ['ඉදිරියෙන් දකුණට වංගුවකි', 'ඉදිරියෙන් වමට වංගුවකි', 'දකුණට පමණක් හැරෙන්න', 'දකුණෙන් යන්න'],
      ta: ['முன்னால் வலது வளைவு', 'முன்னால் இடது வளைவு', 'வலப்பக்கம் மட்டும் திரும்பு', 'வலப்பக்கம் செல்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A red triangle warns of danger. Here the road bends to the right.',
      si: 'රතු ත්‍රිකෝණය අනතුරක් ගැන අවවාද කරයි. මෙහිදී මාර්ගය දකුණට වංගු වේ.',
      ta: 'சிவப்பு முக்கோணம் ஆபத்தை எச்சரிக்கும். இங்கு வீதி வலப்பக்கம் வளைகிறது.',
    },
  },
  {
    id: 'q030',
    category: 'road_signs',
    image: signImage('pedestrian-crossing'),
    question: {
      en: 'What does this warning sign indicate?',
      si: 'මෙම අනතුරු ඇඟවීමේ සංඥාවෙන් පෙන්වන්නේ?',
      ta: 'இந்த எச்சரிக்கைச் சைகை எதைக் குறிக்கிறது?',
    },
    options: {
      en: ['Pedestrian crossing ahead', 'Road works ahead', 'Level crossing ahead', 'Cycle track ahead'],
      si: ['ඉදිරියෙන් පදික ගමන් මංතීරුවකි', 'ඉදිරියෙන් මාර්ග වැඩ', 'ඉදිරියෙන් දුම්රිය හරස් මාර්ගයකි', 'ඉදිරියෙන් බයිසිකල් මාර්ගයකි'],
      ta: ['முன்னால் பாதசாரிக் கடவை', 'முன்னால் வீதிப் பணிகள்', 'முன்னால் ரயில் கடவை', 'முன்னால் சைக்கிள் பாதை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Slow down and be ready to stop for people crossing.',
      si: 'වේගය අඩුකර මාර්ගය හරහා යන අයට නැවතීමට සූදානම් වන්න.',
      ta: 'வேகத்தைக் குறைத்து, கடப்பவர்களுக்காக நிறுத்தத் தயாராக இருங்கள்.',
    },
  },
  {
    id: 'q031',
    category: 'road_signs',
    image: signImage('no-parking'),
    question: {
      en: 'What does this sign mean?',
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      en: ['No parking', 'No entry', 'Parking allowed', 'Bus stop'],
      si: ['වාහන නැවැත්වීම තහනම්', 'ඇතුළුවීම තහනම්', 'වාහන නැවැත්වීමට අවසර ඇත', 'බස් නැවතුම'],
      ta: ['வாகனம் நிறுத்தத் தடை', 'நுழைய அனுமதியில்லை', 'வாகனம் நிறுத்த அனுமதி', 'பேருந்து நிறுத்தம்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A red diagonal slash over a blue disc means you may not park here.',
      si: 'නිල් තැටියක් හරහා රතු ඇල ඉරක් ඇති විට මෙහි වාහන නතර කිරීම තහනම්.',
      ta: 'நீல வட்டத்தின் மேல் சிவப்புச் சாய்கோடு இங்கு வாகனம் நிறுத்தத் தடை என்பதைக் குறிக்கும்.',
    },
  },
  {
    id: 'q032',
    category: 'road_signs',
    image: signImage('one-way'),
    question: {
      en: 'What does this sign mean?',
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      en: ['One-way street', 'No entry', 'Dual carriageway ahead', 'Overtaking allowed'],
      si: ['එක් දිශා මාර්ගයකි', 'ඇතුළුවීම තහනම්', 'ඉදිරියෙන් ද්වි මාර්ගයකි', 'පසුකිරීමට අවසර ඇත'],
      ta: ['ஒருவழிப் பாதை', 'நுழைய அனுமதியில்லை', 'முன்னால் இரட்டைப் பாதை', 'முந்த அனுமதி'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Traffic may travel only in the direction of the arrow.',
      si: 'ඊතලය පෙන්වන දිශාවට පමණක් ගමන් කළ හැක.',
      ta: 'அம்புக்குறி காட்டும் திசையில் மட்டுமே செல்லலாம்.',
    },
  },
  {
    id: 'q033',
    category: 'road_signs',
    image: signImage('hospital'),
    question: {
      en: 'What does this sign mean?',
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      en: ['Hospital nearby', 'Police station', 'Petrol station', 'Rest area'],
      si: ['අසල රෝහලක් ඇත', 'පොලිස් ස්ථානයක්', 'ඉන්ධන පිරවුම්හලක්', 'විවේක ස්ථානයක්'],
      ta: ['அருகில் மருத்துவமனை', 'காவல் நிலையம்', 'எரிபொருள் நிலையம்', 'ஓய்வு இடம்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Keep noise low and watch for ambulances.',
      si: 'ශබ්දය අඩු කර ගිලන් රථ ගැන සැලකිලිමත් වන්න.',
      ta: 'ஒலியைக் குறைத்து ஆம்புலன்ஸ்களைக் கவனியுங்கள்.',
    },
  },

  // ───────── Road markings ─────────
  {
    id: 'q034',
    category: 'road_markings',
    question: {
      en: 'Arrows painted on the road surface show:',
      si: 'මාර්ග පෘෂ්ඨයේ ඇඳ ඇති ඊතලවලින් පෙන්වන්නේ?',
      ta: 'வீதி மேற்பரப்பில் வரையப்பட்ட அம்புக்குறிகள் காட்டுவது?',
    },
    options: {
      en: ['The direction vehicles in that lane must or may take', 'The speed limit', 'A parking space', 'A bus-only lane'],
      si: ['එම මංතීරුවේ වාහන ගමන් කළ යුතු හෝ හැකි දිශාව', 'වේග සීමාව', 'වාහන නැවැත්වීමේ ස්ථානයක්', 'බස් පමණක් යන මංතීරුවක්'],
      ta: ['அந்தப் பாதையில் வாகனங்கள் செல்ல வேண்டிய அல்லது செல்லக்கூடிய திசை', 'வேக வரம்பு', 'வாகன நிறுத்தும் இடம்', 'பேருந்துகளுக்கான பாதை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Get into the correct lane early.',
      si: 'නිවැරදි මංතීරුවට කල්තබා පිවිසෙන්න.',
      ta: 'சரியான பாதைக்கு முன்கூட்டியே வாருங்கள்.',
    },
  },
  {
    id: 'q035',
    category: 'road_markings',
    question: {
      en: 'A solid white line along the centre on your side of the road means:',
      si: 'ඔබේ පැත්තේ මැද ඇති අඛණ්ඩ සුදු රේඛාවකින් කියවෙන්නේ?',
      ta: 'உங்கள் பக்கத்தில் நடுவில் உள்ள தொடர்ச்சியான வெள்ளைக் கோடு உணர்த்துவது?',
    },
    options: {
      en: ['Do not cross it to overtake', 'You may cross it freely', 'Parking is allowed', 'The speed limit ends'],
      si: ['පසුකිරීමට එය තරණය නොකළ යුතුයි', 'නිදහසේ තරණය කළ හැක', 'වාහන නැවැත්වීමට අවසර ඇත', 'වේග සීමාව අවසන්'],
      ta: ['முந்துவதற்காக அதைக் கடக்கக் கூடாது', 'சுதந்திரமாகக் கடக்கலாம்', 'வாகனம் நிறுத்த அனுமதி', 'வேக வரம்பு முடிவு'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Do not cross a continuous line to overtake.',
      si: 'පසුකිරීමට අඛණ්ඩ රේඛාවක් තරණය නොකරන්න.',
      ta: 'முந்துவதற்காகத் தொடர்ச்சியான கோட்டைக் கடக்காதீர்கள்.',
    },
  },

  // ───────── Rules & regulations ─────────
  {
    id: 'q036',
    category: 'rules_regulations',
    question: {
      en: 'Overtaking is not allowed:',
      si: 'පසුකිරීම අවසර නැත්තේ?',
      ta: 'முந்துவது அனுமதிக்கப்படாத இடம்:',
    },
    options: {
      en: ['On the approach to a pedestrian crossing', 'On a long straight clear road', 'On a wide empty road', 'When the vehicle ahead is slow'],
      si: ['පදික ගමන් මංතීරුවකට ළඟා වන විට', 'දිගු කෙළින් පැහැදිලි මාර්ගයක', 'පුළුල් හිස් මාර්ගයක', 'ඉදිරියේ වාහනය සෙමින් යන විට'],
      ta: ['பாதசாரிக் கடவையை நெருங்கும்போது', 'நீண்ட நேரான தெளிவான வீதியில்', 'அகலமான வெறுமையான வீதியில்', 'முன்னால் வாகனம் மெதுவாகச் செல்லும்போது'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Pedestrians may be hidden by the vehicle ahead.',
      si: 'ඉදිරියේ වාහනය නිසා පදිකයන් වැසී තිබිය හැක.',
      ta: 'முன்னால் உள்ள வாகனத்தால் பாதசாரிகள் மறைக்கப்படலாம்.',
    },
  },
  {
    id: 'q037',
    category: 'rules_regulations',
    question: {
      en: 'A vehicle behind you wants to overtake. You should:',
      si: 'ඔබට පිටුපසින් එන වාහනයකට පසුකර යාමට අවශ්‍යයි. ඔබ කළ යුත්තේ?',
      ta: 'பின்னால் வரும் வாகனம் முந்த விரும்புகிறது. நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      en: ['Keep left and do not speed up', 'Speed up', 'Move to the middle', 'Honk at him'],
      si: ['වමට රැඳී වේගය වැඩි නොකරන්න', 'වේගය වැඩි කරන්න', 'මැදට යන්න', 'හෝන් ගසන්න'],
      ta: ['இடப்பக்கமாக இருந்து வேகத்தை அதிகரிக்காதீர்கள்', 'வேகத்தை அதிகரி', 'நடுவுக்குச் செல்', 'ஒலி எழுப்பு'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Help him pass safely.',
      si: 'ඔහුට ආරක්ෂිතව පසුකර යාමට උදව් වන්න.',
      ta: 'அவர் பாதுகாப்பாக முந்த உதவுங்கள்.',
    },
  },
  {
    id: 'q038',
    category: 'rules_regulations',
    question: {
      en: 'A police officer signals you to stop. You should:',
      si: 'පොලිස් නිලධාරියෙක් නැවතීමට සංඥා කරයි. ඔබ කළ යුත්තේ?',
      ta: 'காவல் அதிகாரி நிறுத்தச் சமிக்ஞை செய்கிறார். நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      en: ['Stop and follow the signal', 'Slow down and continue', 'Ignore it if in a hurry', 'Speed up'],
      si: ['නවතා සංඥාව පිළිපදින්න', 'වේගය අඩුකර ඉදිරියට යන්න', 'ඉක්මන් නම් නොසලකන්න', 'වේගය වැඩි කරන්න'],
      ta: ['நிறுத்தி சமிக்ஞையைப் பின்பற்று', 'வேகத்தைக் குறைத்துத் தொடர்', 'அவசரமெனில் புறக்கணி', 'வேகத்தை அதிகரி'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'A police officer’s signals override traffic lights and signs.',
      si: 'පොලිස් සංඥා ආලෝක සහ සංඥා ඉක්මවා ක්‍රියාත්මක වේ.',
      ta: 'காவல் சமிக்ஞைகள் விளக்குகளையும் சைகைகளையும் விட மேலானவை.',
    },
  },
  {
    id: 'q039',
    category: 'rules_regulations',
    question: {
      en: 'When should dipped headlights be used?',
      si: 'පහළ ආලෝකය (ඩිප්) භාවිතා කළ යුත්තේ කවදාද?',
      ta: 'தாழ் ஒளி விளக்குகளை எப்போது பயன்படுத்த வேண்டும்?',
    },
    options: {
      en: ['At night and in poor visibility', 'Only on highways', 'Never in rain', 'Only when parking'],
      si: ['රාත්‍රියේ සහ පැහැදිලි නොපෙනෙන විට', 'අධිවේගී මාර්ගයේ පමණි', 'වැසි වලදී කිසිවිටක නැත', 'නවතා තබන විට පමණි'],
      ta: ['இரவிலும் பார்வை குறைவாக இருக்கும்போதும்', 'அதிவேகப் பாதையில் மட்டும்', 'மழையில் ஒருபோதும் இல்லை', 'நிறுத்தும்போது மட்டும்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Lights help you see and be seen.',
      si: 'ආලෝකය ඔබට බලන්නත් අන් අයට ඔබව දකින්නත් උදව් වේ.',
      ta: 'விளக்குகள் நீங்கள் பார்க்கவும் பிறர் உங்களைப் பார்க்கவும் உதவும்.',
    },
  },
  {
    id: 'q040',
    category: 'rules_regulations',
    question: {
      en: 'You are turning left into a side road. You must give way to:',
      si: 'ඔබ පැති මාර්ගයකට වමට හැරේ. ඔබ මඟ දිය යුත්තේ?',
      ta: 'நீங்கள் பக்க வீதியில் இடப்பக்கம் திரும்புகிறீர்கள். நீங்கள் வழி விட வேண்டியவர்கள்:',
    },
    options: {
      en: ['Pedestrians crossing that road', 'Nobody', 'Only cyclists', 'Only buses'],
      si: ['එම මාර්ගය හරහා යන පදිකයන්ට', 'කිසිවෙකුටත් නැත', 'බයිසිකල් පමණට', 'බස් පමණට'],
      ta: ['அந்த வீதியைக் கடக்கும் பாதசாரிகள்', 'யாருக்கும் இல்லை', 'சைக்கிள் ஓட்டுநர்கள் மட்டும்', 'பேருந்துகள் மட்டும்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Pedestrians already crossing have priority.',
      si: 'දැනටමත් හරහා යන පදිකයන්ට ප්‍රමුඛතාව ඇත.',
      ta: 'ஏற்கனவே கடக்கும் பாதசாரிகளுக்கு முன்னுரிமை உண்டு.',
    },
  },

  // ───────── Safety & general knowledge ─────────
  {
    id: 'q041',
    category: 'general_knowledge',
    question: {
      en: 'Using a hand-held phone while driving is:',
      si: 'රිය පදවමින් අතින් දුරකථනයක් භාවිතා කිරීම?',
      ta: 'வாகனம் ஓட்டும்போது கையில் தொலைபேசியைப் பயன்படுத்துவது?',
    },
    options: {
      en: ['Dangerous. Park safely before using it', 'Fine if you drive slowly', 'Fine on straight roads', 'Fine at traffic lights'],
      si: ['අනතුරුදායකයි. ආරක්ෂිතව නවතා භාවිතා කරන්න', 'සෙමින් ධාවනය කරන්නේ නම් කමක් නැත', 'කෙළින් මාර්ගවල කමක් නැත', 'ආලෝක සංඥා ළඟ කමක් නැත'],
      ta: ['ஆபத்தானது. பாதுகாப்பாக நிறுத்திய பின் பயன்படுத்துங்கள்', 'மெதுவாக ஓட்டினால் பரவாயில்லை', 'நேரான வீதிகளில் பரவாயில்லை', 'சமிக்ஞை விளக்கில் பரவாயில்லை'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Taking your attention off the road even for seconds can cause a crash.',
      si: 'තත්පර කිහිපයක් වුවද අවධානය මාර්ගයෙන් ඉවත් වීම අනතුරක් ඇති කළ හැක.',
      ta: 'சில விநாடிகள் கவனம் சிதறினாலும் விபத்து ஏற்படலாம்.',
    },
  },
  {
    id: 'q042',
    category: 'general_knowledge',
    question: {
      en: 'If you feel sleepy while driving, you should:',
      si: 'රිය පදවන විට නිදිමත ඇති වුවහොත් ඔබ කළ යුත්තේ?',
      ta: 'வாகனம் ஓட்டும்போது தூக்கம் வந்தால் நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      en: ['Stop in a safe place and rest', 'Open the window and continue', 'Drive faster to arrive sooner', 'Turn the music up'],
      si: ['ආරක්ෂිත තැනක නවතා විවේක ගන්න', 'ජනේලය විවෘත කර ඉදිරියට යන්න', 'ඉක්මනින් ළඟා වීමට වේගයෙන් යන්න', 'සංගීතය වැඩි කරන්න'],
      ta: ['பாதுகாப்பான இடத்தில் நிறுத்தி ஓய்வெடுங்கள்', 'ஜன்னலைத் திறந்து தொடருங்கள்', 'விரைவாகச் சேர வேகமாக ஓட்டுங்கள்', 'இசையின் ஒலியை அதிகரியுங்கள்'],
    },
    correctAnswerIndex: 0,
    explanation: {
      en: 'Tiredness slows reactions like alcohol does. Only rest helps.',
      si: 'මහන්සිය ප්‍රතික්‍රියා වේගය අඩු කරයි. විවේකය පමණක් උදව් වේ.',
      ta: 'களைப்பு எதிர்வினையைக் குறைக்கும். ஓய்வு மட்டுமே உதவும்.',
    },
  },
];

// Rotate the options of each question so the correct answer is not always first.
const rot = (a: FourOptions, k: number): FourOptions =>
  [0, 1, 2, 3].map((i) => a[(i + k) % 4]) as unknown as FourOptions;

function spread(raw: Question[]): Question[] {
  return raw.map((q, i) => {
    const k = (i * 3 + 1) % 4;
    return {
      ...q,
      options: { en: rot(q.options.en, k), si: rot(q.options.si, k), ta: rot(q.options.ta, k) },
      correctAnswerIndex: ((q.correctAnswerIndex - k + 4) % 4) as 0 | 1 | 2 | 3,
    };
  });
}

export const sampleQuestions: Question[] = spread(RAW);
