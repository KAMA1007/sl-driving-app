import type { Question } from '../../types/quiz';

// Draft content: verify against the official DMT driving manual, then set `reviewed: true`.
export const safetyQuestions: Question[] = [
  {
    id: 'q19',
    category: 'general_knowledge',
    question: {
      si: 'වර්ෂාපතනය ඇති තෙත් මාර්ගයක ධාවනය කිරීමේදී ඉදිරියෙන් යන වාහනයට තබා ගත යුතු ආරක්ෂිත පරතරය කෙසේ විය යුතුද?',
      en: 'How should your following distance change when driving on a wet road in rainy conditions?',
      ta: 'மழைக்காலங்களில் ஈரமான வீதியில் வாகனம் ஓட்டும்போது முன்னால் செல்லும் வாகனத்திற்கும் உங்களுக்கும் இடையிலான தூரம் எவ்வாறு இருக்க வேண்டும்?',
    },
    options: {
      si: [
        'වියළි මාර්ගයක තබන පරතරයට වඩා අඩු විය යුතුය',
        'වියළි මාර්ගයක තබන පරතරය මෙන් දෙගුණයක් (අවම තත්පර 4ක්) විය යුතුය',
        'පරතරය වෙනස් කිරීමට අවශ්‍ය නැත',
        'ඉදිරි වාහනයට ඉතා ආසන්නව ධාවනය කළ යුතුය',
      ],
      en: [
        'Shorter than on a dry road',
        'At least double the normal dry-road following distance (4-second rule)',
        'No change is required',
        'Drive as close as possible to see better',
      ],
      ta: [
        'உலர்ந்த வீதியை விடக் குறைவாக இருக்க வேண்டும்',
        'உலர்ந்த வீதியில் வைக்கும் தூரத்தைப் போல் இருமடங்காக (குறைந்தது 4 வினாடிகள்) இருக்க வேண்டும்',
        'தூரத்தை மாற்றத் தேவையில்லை',
        'முன்னால் செல்லும் வாகனத்திற்கு மிக அருகில் செல்ல வேண்டும்',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'තෙත් මාර්ගයක ටයර් සහ මාර්ගය අතර ඝර්ෂණය අඩු වන බැවින් තිරිංග යෙදීමේදී වාහනය නතර වීමට වැඩි දුරක් ගත වේ. එබැවින් පරතරය දෙගුණ කළ යුතුය.',
      en: 'Wet roads reduce tire traction and significantly increase stopping distances, requiring at least double the following gap.',
      ta: 'ஈரமான வீதியில் டயர்களின் பிடிப்பு குறைவதால் வாகனத்தை நிறுத்த அதிக தூரம் தேவைப்படும்; எனவே தூரத்தை இருமடங்காக்க வேண்டும்.',
    },
  },
  {
    id: 'q20',
    category: 'general_knowledge',
    question: {
      si: 'රාත්‍රී කාලයේ ප්‍රතිවිරුද්ධ දිශාවෙන් වාහනයක් පැමිණෙන විට ඔබේ වාහනයේ ප්‍රධාන ලාම්පු (Headlights) කෙසේ සකස් කළ යුතුද?',
      en: 'How should you adjust your headlights when another vehicle approaches from the opposite direction at night?',
      ta: 'இரவு நேரத்தில் எதிர்திசையில் வாகனம் வரும்போது உங்கள் வாகனத்தின் முகப்பு விளக்குகளை (Headlights) எவ்வாறு மாற்ற வேண்டும்?',
    },
    options: {
      si: [
        'High Beam (දීප්තිමත් ආලෝකය) දල්වාගෙන යන්න',
        'Low Beam / Dim (අඩු ආලෝකය) වෙත මාරු කරන්න',
        'ප්‍රධාන ලාම්පු සම්පූර්ණයෙන් නිවා දමන්න',
        'Hazard ලාම්පු දල්වන්න',
      ],
      en: [
        'Keep headlights on High Beam',
        'Dip your headlights to Low Beam so you do not dazzle the oncoming driver',
        'Turn off all headlights completely',
        'Switch on hazard warning lights',
      ],
      ta: [
        'அதிக ஒளியில் (High Beam) வைத்துச் செல்லவும்',
        'எதிரே வரும் சாரதியின் கண்கள் கூசாதவாறு குறைந்த ஒளிக்கு (Low Beam) மாற்றவும்',
        'முகப்பு விளக்குகளை முழுமையாக அணைக்கவும்',
        'அபாய விளக்குகளை ஒளிரவிடவும்',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'High Beam ආලෝකය නිසා ඉදිරියෙන් එන රියදුරුගේ ඇස් නිලංකාර වී අනතුරු සිදුවිය හැකි බැවින් වහාම Dim (Low Beam) කළ යුතුය.',
      en: 'High beams blind oncoming drivers and cause severe glare; always dip to low beam when approaching other traffic.',
      ta: 'அதிக ஒளி எதிரே வரும் சாரதியின் கண்களைக் கூசச் செய்து விபத்தை ஏற்படுத்தும் என்பதால் குறைந்த ஒளிக்கு மாற்ற வேண்டும்.',
    },
  },
  {
    id: 'q40',
    category: 'general_knowledge',
    question: {
      si: 'ආසන පටි පැළඳිය යුත්තේ කවුද?',
      en: 'Who must wear a seat belt?',
      ta: 'இருக்கைப் பட்டி அணிய வேண்டியவர் யார்?',
    },
    options: {
      si: [
        'රියදුරු සහ මගීන්',
        'රියදුරු පමණි',
        'අධිවේගී මාර්ගයේ පමණි',
        'රාත්‍රියේ පමණි',
      ],
      en: [
        'Driver and passengers',
        'Driver only',
        'Only on highways',
        'Only at night',
      ],
      ta: [
        'ஓட்டுநரும் பயணிகளும்',
        'ஓட்டுநர் மட்டும்',
        'அதிவேகப் பாதையில் மட்டும்',
        'இரவில் மட்டும்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'සෑම ගමනකදීම, පටි ඇති සියලු දෙනාගේ ජීවිත ආරක්ෂා කරයි.',
      en: 'Belts save lives on every trip, for everyone fitted with one.',
      ta: 'ஒவ்வொரு பயணத்திலும், பட்டி உள்ள அனைவரின் உயிரையும் காக்கும்.',
    },
  },
  {
    id: 'q41',
    category: 'general_knowledge',
    question: {
      si: 'මත්පැන් පානය කළ පසු ඔබ කළ යුත්තේ?',
      en: 'After drinking alcohol you should:',
      ta: 'மது அருந்திய பிறகு நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      si: [
        'රිය නොයැවිය යුතුයි',
        'සෙමින් ධාවනය කරන්න',
        'කෙටි දුරක් ධාවනය කරන්න',
        'ජනෙල් විවෘත කර ධාවනය කරන්න',
      ],
      en: [
        'Not drive',
        'Drive slowly',
        'Drive a short distance',
        'Drive with windows down',
      ],
      ta: [
        'வாகனம் ஓட்டக் கூடாது',
        'மெதுவாக ஓட்டு',
        'குறுகிய தூரம் ஓட்டு',
        'ஜன்னல் திறந்து ஓட்டு',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'මත්පැන් ප්‍රතික්‍රියා වේගය අඩු කරයි. රිය නොයවන්න.',
      en: 'Any alcohol slows reactions. Do not drive.',
      ta: 'மது எதிர்வினை வேகத்தைக் குறைக்கும். வாகனம் ஓட்டாதீர்கள்.',
    },
  },
  {
    id: 'q42',
    category: 'general_knowledge',
    question: {
      si: 'ටයර් පීඩනය පරීක්ෂා කළ යුත්තේ කොපමණ වාරයකට?',
      en: 'How often should tyre pressure be checked?',
      ta: 'டயர் அழுத்தத்தை எத்தனை முறை சரிபார்க்க வேண்டும்?',
    },
    options: {
      si: [
        'නිතර',
        'පැතලි වූ විට පමණි',
        'වසරකට වරක්',
        'කිසිවිටෙක නැත',
      ],
      en: [
        'Regularly',
        'Only when flat',
        'Once a year',
        'Never',
      ],
      ta: [
        'அடிக்கடி',
        'காற்றிறங்கிய பின் மட்டும்',
        'வருடத்திற்கு ஒருமுறை',
        'ஒருபோதும் இல்லை',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'වැරදි පීඩනය තිරිංග, ඉන්ධන සහ ටයර් ආයු කාලයට හානිකරයි.',
      en: 'Wrong pressure hurts braking, fuel use and tyre life.',
      ta: 'தவறான அழுத்தம் பிரேக், எரிபொருள், டயர் ஆயுளைப் பாதிக்கும்.',
    },
  },
  {
    id: 'q43',
    category: 'general_knowledge',
    question: {
      si: 'මංතීරුව මාරු කිරීමට පෙර ඔබ කළ යුත්තේ?',
      en: 'Before changing lanes you should:',
      ta: 'பாதை மாறுவதற்கு முன் நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      si: [
        'කණ්නාඩි බලා, සංඥා දී, උරහිස උඩින් බලන්න',
        'සංඥා දීම පමණි',
        'හෝන් ගසා මාරු වන්න',
        'මුලින් වේගය වැඩි කරන්න',
      ],
      en: [
        'Check mirrors, signal, and look over your shoulder',
        'Only signal',
        'Sound the horn and move',
        'Speed up first',
      ],
      ta: [
        'கண்ணாடிகளைப் பார்த்து, சமிக்ஞை செய்து, தோளுக்கு மேல் பாருங்கள்',
        'சமிக்ஞை மட்டும் செய்யுங்கள்',
        'ஒலியெழுப்பி மாறுங்கள்',
        'முதலில் வேகத்தை அதிகரியுங்கள்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'කණ්ණාඩි වලින් සියලු ප්‍රදේශ නොපෙනේ. උරහිස උඩින් බැලීමෙන් අන්ධ ප්‍රදේශය පරීක්ෂා වේ.',
      en: 'Mirrors do not show every area. A quick look over your shoulder covers the blind spot.',
      ta: 'கண்ணாடிகளில் எல்லாப் பகுதிகளும் தெரியாது. தோளுக்கு மேல் பார்த்தால் குருட்டுப் பகுதி சரிபார்க்கப்படும்.',
    },
  },
  {
    id: 'q44',
    category: 'general_knowledge',
    question: {
      si: 'අනතුරු ඇඟවීමේ ලයිට් (හසාඩ්) භාවිතා කළ යුත්තේ කවදාද?',
      en: 'When should you use hazard warning lights?',
      ta: 'அபாய எச்சரிக்கை விளக்குகளை எப்போது பயன்படுத்த வேண்டும்?',
    },
    options: {
      si: [
        'ඔබේ වාහනය නරක් වූ විට හෝ තාවකාලික අනතුරක් ඇති විට',
        'පසුකරන විට',
        'කැමති තැනක නවතා තබන්න',
        'සාමාන්‍ය ධාවනයේදී',
      ],
      en: [
        'When your vehicle is broken down or a temporary danger',
        'When overtaking',
        'To park anywhere you like',
        'When driving normally',
      ],
      ta: [
        'வாகனம் பழுதடைந்தால் அல்லது தற்காலிக ஆபத்து இருந்தால்',
        'முந்தும்போது',
        'விரும்பிய இடத்தில் நிறுத்த',
        'சாதாரணமாக ஓட்டும்போது',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'නැවතී ඇති හෝ අනතුරුදායක වාහනයක් ගැන අන් අයට අවවාද කරයි. නීතිවිරෝධී නැවැත්වීමට ඉඩ නොදේ.',
      en: 'They warn others of a stopped or hazardous vehicle. They do not excuse illegal parking.',
      ta: 'நின்றுள்ள அல்லது ஆபத்தான வாகனம் பற்றி மற்றவர்களை எச்சரிக்கும். சட்டவிரோத நிறுத்தத்துக்கு இது காரணமல்ல.',
    },
  },
  {
    id: 'q45',
    category: 'general_knowledge',
    question: {
      si: 'රිය පදවමින් අතින් දුරකථනයක් භාවිතා කිරීම?',
      en: 'Using a hand-held phone while driving is:',
      ta: 'வாகனம் ஓட்டும்போது கையில் தொலைபேசியைப் பயன்படுத்துவது?',
    },
    options: {
      si: [
        'අනතුරුදායකයි. ආරක්ෂිතව නවතා භාවිතා කරන්න',
        'සෙමින් ධාවනය කරන්නේ නම් කමක් නැත',
        'කෙළින් මාර්ගවල කමක් නැත',
        'ආලෝක සංඥා ළඟ කමක් නැත',
      ],
      en: [
        'Dangerous. Park safely before using it',
        'Fine if you drive slowly',
        'Fine on straight roads',
        'Fine at traffic lights',
      ],
      ta: [
        'ஆபத்தானது. பாதுகாப்பாக நிறுத்திய பின் பயன்படுத்துங்கள்',
        'மெதுவாக ஓட்டினால் பரவாயில்லை',
        'நேரான வீதிகளில் பரவாயில்லை',
        'சமிக்ஞை விளக்கில் பரவாயில்லை',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'තත්පර කිහිපයක් වුවද අවධානය මාර්ගයෙන් ඉවත් වීම අනතුරක් ඇති කළ හැක.',
      en: 'Taking your attention off the road even for seconds can cause a crash.',
      ta: 'சில விநாடிகள் கவனம் சிதறினாலும் விபத்து ஏற்படலாம்.',
    },
  },
  {
    id: 'q46',
    category: 'general_knowledge',
    question: {
      si: 'රිය පදවන විට නිදිමත ඇති වුවහොත් ඔබ කළ යුත්තේ?',
      en: 'If you feel sleepy while driving, you should:',
      ta: 'வாகனம் ஓட்டும்போது தூக்கம் வந்தால் நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      si: [
        'ආරක්ෂිත තැනක නවතා විවේක ගන්න',
        'ජනේලය විවෘත කර ඉදිරියට යන්න',
        'ඉක්මනින් ළඟා වීමට වේගයෙන් යන්න',
        'සංගීතය වැඩි කරන්න',
      ],
      en: [
        'Stop in a safe place and rest',
        'Open the window and continue',
        'Drive faster to arrive sooner',
        'Turn the music up',
      ],
      ta: [
        'பாதுகாப்பான இடத்தில் நிறுத்தி ஓய்வெடுங்கள்',
        'ஜன்னலைத் திறந்து தொடருங்கள்',
        'விரைவாகச் சேர வேகமாக ஓட்டுங்கள்',
        'இசையின் ஒலியை அதிகரியுங்கள்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'මහන්සිය ප්‍රතික්‍රියා වේගය අඩු කරයි. විවේකය පමණක් උදව් වේ.',
      en: 'Tiredness slows reactions like alcohol does. Only rest helps.',
      ta: 'களைப்பு எதிர்வினையைக் குறைக்கும். ஓய்வு மட்டுமே உதவும்.',
    },
  },
];
