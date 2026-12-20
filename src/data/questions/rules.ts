import type { Question } from '../../types/quiz';

// Draft content: verify against the official DMT driving manual, then set `reviewed: true`.
export const ruleQuestions: Question[] = [
  {
    id: 'q16',
    category: 'rules_regulations',
    question: {
      si: 'රථවාහන ආලෝක සංඥා (Traffic Lights) වල රතු ආලෝකය සමඟ කහ (Amber) ආලෝකය දැල්වෙන විට එහි අදහස කුමක්ද?',
      en: 'What does it mean when both Red and Amber lights show together on a traffic signal?',
      ta: 'போக்குவரத்து சமிக்ஞை விளக்கில் சிவப்பு விளக்குடன் மஞ்சள் (Amber) விளக்கும் சேர்ந்து எரியும் போது அதன் பொருள் யாது?',
    },
    options: {
      si: [
        'දැන්ම වාහනය ඉදිරියට ධාවනය කරන්න',
        'කොළ ආලෝකය දැල්වීමට ආසන්න බැවින් ගමන් කිරීමට සූදානම් වන්න (නමුත් තවම නැවතී සිටින්න)',
        'ආලෝක සංඥා පද්ධතිය ක්‍රියාවිරහිත වී ඇත',
        'වමට හැරීමට පමණක් අවසර ඇත',
      ],
      en: [
        'Proceed immediately',
        'Prepare to go as the green light is about to appear, but do not cross the stop line yet',
        'The traffic lights are out of order',
        'Turn left only',
      ],
      ta: [
        'உடனடியாக முன்னோக்கிச் செல்லவும்',
        'பச்சை விளக்கு எரியவுள்ளதால் புறப்படத் தயாராகுங்கள் (ஆனால் கோட்டைத் தாண்ட வேண்டாம்)',
        'சமிக்ஞை விளக்குகள் பழுதடைந்துள்ளன',
        'இடதுபுறம் திரும்ப மட்டும் அனுமதி உண்டு',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'රතු සහ කහ ආලෝක එකට දැල්වෙන්නේ කොළ ආලෝකය ලැබීමට පෙර සූදානම් වීමටයි. කොළ ආලෝකය දැල්වෙන තෙක් නැවතුම් රේඛාව පසු නොකළ යුතුය.',
      en: 'Red and Amber together warn drivers to get ready to move, while still requiring them to wait until Green illuminates.',
      ta: 'சிவப்பும் மஞ்சளும் சேர்ந்து எரிவது பச்சை விளக்கு எரியத் தயாராகுமாறு உணர்த்துகிறது; பச்சை எரியும் வரை காத்திருக்க வேண்டும்.',
    },
  },
  {
    id: 'q17',
    category: 'rules_regulations',
    question: {
      si: 'ශ්‍රී ලංකාවේ නාගරික ප්‍රදේශ (Built-up Areas) තුළ සැහැල්ලු වාහන (මෝටර් රථ) සඳහා සාමාන්‍ය උපරිම වේග සීමාව කොපමණද?',
      en: 'What is the general maximum speed limit for light vehicles (cars) in built-up urban areas in Sri Lanka?',
      ta: 'இலங்கையில் நகர்ப்புறப் பகுதிகளில் இலகுரக வாகனங்களுக்கான (கார்கள்) பொதுவான அதிகபட்ச வேக எல்லை என்ன?',
    },
    options: {
      si: [
        'පැ.කි.මී. 50 (50 km/h)',
        'පැ.කි.මී. 70 (70 km/h)',
        'පැ.කි.මී. 80 (80 km/h)',
        'පැ.කි.මී. 100 (100 km/h)',
      ],
      en: [
        '50 km/h',
        '70 km/h',
        '80 km/h',
        '100 km/h',
      ],
      ta: [
        'மணிக்கு 50 கி.மீ (50 km/h)',
        'மணிக்கு 70 கி.மீ (70 km/h)',
        'மணிக்கு 80 கி.மீ (80 km/h)',
        'மணிக்கு 100 கி.மீ (100 km/h)',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'වෙනත් වේග සීමා පුවරුවක් නොමැති නම් නාගරික ප්‍රදේශ තුළ සැහැල්ලු වාහන සඳහා උපරිම වේග සීමාව පැ.කි.මී. 50 කි (නාගරික නොවන ප්‍රදේශවල පැ.කි.මී. 70 කි).',
      en: 'Unless posted otherwise, the speed limit in built-up urban areas is 50 km/h, and 70 km/h outside built-up areas.',
      ta: 'வேறு அறிவிப்பு இல்லாதவிடத்து நகர்ப்புறங்களில் அதிகபட்ச வேக எல்லை மணிக்கு 50 கி.மீ ஆகும்.',
    },
  },
  {
    id: 'q18',
    category: 'rules_regulations',
    question: {
      si: 'ගිනි නිවන රථයක්, ගිලන් රථයක් හෝ පොලිස් රථයක් සයිරන් නළාව නාද කරමින් පැමිණෙන විට රියදුරෙකු කුමක් කළ යුතුද?',
      en: 'What must a driver do when an ambulance, fire engine, or police vehicle approaches with its siren sounding?',
      ta: 'அவசரகால ஒலியுடன் அம்புலன்ஸ், தீயணைப்பு வண்டி அல்லது பொலிஸ் வாகனம் வரும்போது சாரதி என்ன செய்ய வேண்டும்?',
    },
    options: {
      si: [
        'එම වාහනයට ඉදිරියෙන් වේගයෙන් ධාවනය කරන්න',
        'මාර්ගයේ වම් පසට වී වාහනය නවත්වා එයට පහසුවෙන් ගමන් කිරීමට ඉඩ දෙන්න',
        'මාර්ගය මැද වාහනය නවත්වන්න',
        'සාමාන්‍ය පරිදි ගමන් කරන්න',
      ],
      en: [
        'Drive faster ahead of the emergency vehicle',
        'Pull over safely to the left side of the road and stop to give clear passage',
        'Stop in the middle of the road',
        'Continue driving normally without yielding',
      ],
      ta: [
        'அவசர வாகனத்திற்கு முன்னால் வேகமாகச் செல்லவும்',
        'வீதியின் இடதுபுறமாக ஒதுங்கி வாகனத்தை நிறுத்தி வழி விடவும்',
        'வீதியின் நடுவில் வாகனத்தை நிறுத்தவும்',
        'வழக்கம் போல் தொடர்ந்து செல்லவும்',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'හදිසි සේවා වාහන වලට ප්‍රමුඛතාව ලබා දීම නීතිමය වගකීමකි. වම් පසට වී ඉඩ ලබා දිය යුතුය.',
      en: 'Drivers are legally required to pull over safely to the left and stop to give emergency vehicles unobstructed right-of-way.',
      ta: 'அவசர சேவை வாகனங்களுக்கு இடதுபுறமாக ஒதுங்கி வழிவிடுவது சட்டப்பூர்வ கடமையாகும்.',
    },
  },
  {
    id: 'q30',
    category: 'rules_regulations',
    question: {
      si: 'රතු ආලෝකයේදී කළ යුත්තේ?',
      en: 'What must you do at a red traffic light?',
      ta: 'சிவப்பு சமிக்ஞை விளக்கில் செய்ய வேண்டியது?',
    },
    options: {
      si: [
        'රේඛාවට පිටුපසින් නවතින්න',
        'වේගය අඩුකර ඉදිරියට යන්න',
        'පාර හිස් නම් යන්න',
        'හෝන් ගසා යන්න',
      ],
      en: [
        'Stop behind the line',
        'Slow down and go',
        'Go if the road is clear',
        'Honk and pass',
      ],
      ta: [
        'கோட்டுக்குப் பின் நிறுத்து',
        'வேகத்தைக் குறைத்து செல்',
        'வீதி காலியெனில் செல்',
        'ஒலியெழுப்பி முந்து',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'රතු යනු ආලෝකය වෙනස් වන තෙක් නවතා රේඛාවට පිටුපසින් සිටීමයි.',
      en: 'Red means stop behind the stop line until the light changes.',
      ta: 'சிவப்பு என்றால் விளக்கு மாறும் வரை கோட்டுக்குப் பின் நிற்க வேண்டும்.',
    },
  },
  {
    id: 'q31',
    category: 'rules_regulations',
    question: {
      si: 'ශ්‍රී ලංකාවේ වාහන ධාවනය කළ යුත්තේ මාර්ගයේ කුමන පැත්තෙන්ද?',
      en: 'Which side of the road do vehicles keep to in Sri Lanka?',
      ta: 'இலங்கையில் வாகனங்கள் வீதியின் எந்தப் பக்கம் செல்ல வேண்டும்?',
    },
    options: {
      si: [
        'වම',
        'දකුණ',
        'ඕනෑම පැත්තක්',
        'මැද',
      ],
      en: [
        'Left',
        'Right',
        'Either side',
        'Middle',
      ],
      ta: [
        'இடது',
        'வலது',
        'எந்தப் பக்கமும்',
        'நடு',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ශ්‍රී ලංකාවේ ගමනාගමනය වම් පසින් ධාවනය වේ.',
      en: 'Traffic in Sri Lanka drives on the left.',
      ta: 'இலங்கையில் இடதுபுறமாக வாகனங்கள் செல்ல வேண்டும்.',
    },
  },
  {
    id: 'q32',
    category: 'rules_regulations',
    question: {
      si: 'ඉදිරියෙන් යන වාහනයක් පසුකළ හැක්කේ කවදාද?',
      en: 'When may you overtake?',
      ta: 'எப்போது முந்திச் செல்லலாம்?',
    },
    options: {
      si: [
        'ඉදිරියෙන් මාර්ගය පැහැදිලි හා ආරක්ෂිත නම් පමණි',
        'වංගුවක දී',
        'පදික ගමන් මංතීරුව අසල',
        'හන්දියක දී',
      ],
      en: [
        'Only when the road ahead is clear and safe',
        'On a bend',
        'Near a pedestrian crossing',
        'At a junction',
      ],
      ta: [
        'முன்னால் வீதி தெளிவாகவும் பாதுகாப்பாகவும் இருந்தால் மட்டும்',
        'வளைவில்',
        'பாதசாரி கடவை அருகில்',
        'சந்தியில்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ඉදිරිය හොඳින් නොපෙනෙන තැන්වල කිසිවිටක පසුකර නොයන්න.',
      en: 'Never overtake where you cannot see far enough ahead.',
      ta: 'முன்னால் தெளிவாகத் தெரியாத இடங்களில் ஒருபோதும் முந்த வேண்டாம்.',
    },
  },
  {
    id: 'q33',
    category: 'rules_regulations',
    question: {
      si: 'පදිකයෙක් ගමන් මංතීරුවේ සිටී. ඔබ කළ යුත්තේ?',
      en: 'A pedestrian is on a crossing. You should:',
      ta: 'பாதசாரி கடவையில் இருக்கிறார். நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      si: [
        'නවතා මඟ දෙන්න',
        'හෝන් ගසන්න',
        'වේගය වැඩි කරන්න',
        'ලයිට් දල්වා ඉදිරියට යන්න',
      ],
      en: [
        'Stop and give way',
        'Honk',
        'Speed up',
        'Flash lights and pass',
      ],
      ta: [
        'நிறுத்தி வழி விடு',
        'ஒலி எழுப்பு',
        'வேகத்தை அதிகரி',
        'விளக்கொளிர்த்து முந்து',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ගමන් මංතීරුවේ ඇති පදිකයන්ට ප්‍රමුඛතාව ඇත.',
      en: 'Pedestrians on a crossing have priority.',
      ta: 'கடவையில் உள்ள பாதசாரிகளுக்கு முன்னுரிமை உண்டு.',
    },
  },
  {
    id: 'q34',
    category: 'rules_regulations',
    question: {
      si: 'ශ්‍රී ලංකාවේ වටරවුමකදී ඔබ මඟ දිය යුත්තේ කවර දිශාවෙන් එන වාහනවලටද?',
      en: 'At a roundabout in Sri Lanka you should give way to traffic coming from:',
      ta: 'இலங்கையில் வட்டச் சந்தியில் எந்தப் பக்கத்திலிருந்து வரும் வாகனங்களுக்கு வழி விட வேண்டும்?',
    },
    options: {
      si: [
        'දකුණෙන්',
        'වමෙන්',
        'පිටුපසින්',
        'කිසිවෙකුටත් නැත',
      ],
      en: [
        'The right',
        'The left',
        'Behind you',
        'Nobody',
      ],
      ta: [
        'வலப்பக்கத்திலிருந்து',
        'இடப்பக்கத்திலிருந்து',
        'பின்னாலிருந்து',
        'யாருக்கும் இல்லை',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ගමනාගමනය දක්ෂිණාවර්තව ගමන් කරයි, එබැවින් වටරවුමේ සිටින වාහන ඔබේ දකුණෙන් එයි.',
      en: 'Traffic circulates clockwise, so vehicles already on the roundabout come from your right.',
      ta: 'போக்குவரத்து வலஞ்சுழியாகச் செல்வதால், வட்டத்தில் உள்ள வாகனங்கள் உங்கள் வலப்பக்கத்திலிருந்து வரும்.',
    },
  },
  {
    id: 'q35',
    category: 'rules_regulations',
    question: {
      si: 'වෙනත් වාහනයක් සාමාන්‍යයෙන් පසුකළ යුත්තේ කුමන පැත්තෙන්ද?',
      en: 'On which side should you normally overtake another vehicle?',
      ta: 'மற்றொரு வாகனத்தை வழக்கமாக எந்தப் பக்கத்தால் முந்த வேண்டும்?',
    },
    options: {
      si: [
        'දකුණු පැත්තෙන්',
        'කැමති පැත්තකින්',
        'වම් පැත්තෙන්',
        'මාර්ගයේ අද්දරින්',
      ],
      en: [
        'The right side',
        'The right or left, as you like',
        'The left side',
        'The road shoulder',
      ],
      ta: [
        'வலப்பக்கத்தால்',
        'விரும்பிய பக்கத்தால்',
        'இடப்பக்கத்தால்',
        'வீதியோரத்தால்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ගමනාගමනය වම් පසින් යන බැවින් ඉදිරියේ වාහනය පසුකළ යුත්තේ දකුණු පසිනි.',
      en: 'Traffic keeps left, so you pass on the right of the vehicle in front.',
      ta: 'போக்குவரத்து இடதுபுறம் செல்வதால், முன்னால் உள்ள வாகனத்தை வலப்பக்கத்தால் முந்த வேண்டும்.',
    },
  },
  {
    id: 'q36',
    category: 'rules_regulations',
    question: {
      si: 'පසුකිරීම අවසර නැත්තේ?',
      en: 'Overtaking is not allowed:',
      ta: 'முந்துவது அனுமதிக்கப்படாத இடம்:',
    },
    options: {
      si: [
        'පදික ගමන් මංතීරුවකට ළඟා වන විට',
        'දිගු කෙළින් පැහැදිලි මාර්ගයක',
        'පුළුල් හිස් මාර්ගයක',
        'ඉදිරියේ වාහනය සෙමින් යන විට',
      ],
      en: [
        'On the approach to a pedestrian crossing',
        'On a long straight clear road',
        'On a wide empty road',
        'When the vehicle ahead is slow',
      ],
      ta: [
        'பாதசாரிக் கடவையை நெருங்கும்போது',
        'நீண்ட நேரான தெளிவான வீதியில்',
        'அகலமான வெறுமையான வீதியில்',
        'முன்னால் வாகனம் மெதுவாகச் செல்லும்போது',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ඉදිරියේ වාහනය නිසා පදිකයන් වැසී තිබිය හැක.',
      en: 'Pedestrians may be hidden by the vehicle ahead.',
      ta: 'முன்னால் உள்ள வாகனத்தால் பாதசாரிகள் மறைக்கப்படலாம்.',
    },
  },
  {
    id: 'q37',
    category: 'rules_regulations',
    question: {
      si: 'ඔබට පිටුපසින් එන වාහනයකට පසුකර යාමට අවශ්‍යයි. ඔබ කළ යුත්තේ?',
      en: 'A vehicle behind you wants to overtake. You should:',
      ta: 'பின்னால் வரும் வாகனம் முந்த விரும்புகிறது. நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      si: [
        'වමට රැඳී වේගය වැඩි නොකරන්න',
        'වේගය වැඩි කරන්න',
        'මැදට යන්න',
        'හෝන් ගසන්න',
      ],
      en: [
        'Keep left and do not speed up',
        'Speed up',
        'Move to the middle',
        'Honk at him',
      ],
      ta: [
        'இடப்பக்கமாக இருந்து வேகத்தை அதிகரிக்காதீர்கள்',
        'வேகத்தை அதிகரி',
        'நடுவுக்குச் செல்',
        'ஒலி எழுப்பு',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ඔහුට ආරක්ෂිතව පසුකර යාමට උදව් වන්න.',
      en: 'Help him pass safely.',
      ta: 'அவர் பாதுகாப்பாக முந்த உதவுங்கள்.',
    },
  },
  {
    id: 'q38',
    category: 'rules_regulations',
    question: {
      si: 'පොලිස් නිලධාරියෙක් නැවතීමට සංඥා කරයි. ඔබ කළ යුත්තේ?',
      en: 'A police officer signals you to stop. You should:',
      ta: 'காவல் அதிகாரி நிறுத்தச் சமிக்ஞை செய்கிறார். நீங்கள் செய்ய வேண்டியது:',
    },
    options: {
      si: [
        'නවතා සංඥාව පිළිපදින්න',
        'වේගය අඩුකර ඉදිරියට යන්න',
        'ඉක්මන් නම් නොසලකන්න',
        'වේගය වැඩි කරන්න',
      ],
      en: [
        'Stop and follow the signal',
        'Slow down and continue',
        'Ignore it if in a hurry',
        'Speed up',
      ],
      ta: [
        'நிறுத்தி சமிக்ஞையைப் பின்பற்று',
        'வேகத்தைக் குறைத்துத் தொடர்',
        'அவசரமெனில் புறக்கணி',
        'வேகத்தை அதிகரி',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'පොලිස් සංඥා ආලෝක සහ සංඥා ඉක්මවා ක්‍රියාත්මක වේ.',
      en: 'A police officer’s signals override traffic lights and signs.',
      ta: 'காவல் சமிக்ஞைகள் விளக்குகளையும் சைகைகளையும் விட மேலானவை.',
    },
  },
  {
    id: 'q39',
    category: 'rules_regulations',
    question: {
      si: 'ඔබ පැති මාර්ගයකට වමට හැරේ. ඔබ මඟ දිය යුත්තේ?',
      en: 'You are turning left into a side road. You must give way to:',
      ta: 'நீங்கள் பக்க வீதியில் இடப்பக்கம் திரும்புகிறீர்கள். நீங்கள் வழி விட வேண்டியவர்கள்:',
    },
    options: {
      si: [
        'එම මාර්ගය හරහා යන පදිකයන්ට',
        'කිසිවෙකුටත් නැත',
        'බයිසිකල් පමණට',
        'බස් පමණට',
      ],
      en: [
        'Pedestrians crossing that road',
        'Nobody',
        'Only cyclists',
        'Only buses',
      ],
      ta: [
        'அந்த வீதியைக் கடக்கும் பாதசாரிகள்',
        'யாருக்கும் இல்லை',
        'சைக்கிள் ஓட்டுநர்கள் மட்டும்',
        'பேருந்துகள் மட்டும்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'දැනටමත් හරහා යන පදිකයන්ට ප්‍රමුඛතාව ඇත.',
      en: 'Pedestrians already crossing have priority.',
      ta: 'ஏற்கனவே கடக்கும் பாதசாரிகளுக்கு முன்னுரிமை உண்டு.',
    },
  },
];
