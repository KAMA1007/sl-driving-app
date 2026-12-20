import type { Question } from '../../types/quiz';

// Draft content: verify against the official DMT driving manual, then set `reviewed: true`.
export const markingQuestions: Question[] = [
  {
    id: 'q09',
    category: 'road_markings',
    signId: 'double_white_line',
    question: {
      si: 'මාර්ගය මැද ඇඳ ඇති අඛණ්ඩ ද්විත්ව සුදු ඉරි (Double White Lines) වලින් අදහස් වන්නේ කුමක්ද?',
      en: 'What do continuous double white center lines on the road indicate?',
      ta: 'வீதியின் நடுவில் வரையப்பட்டுள்ள தொடர்ச்சியான இரட்டை வெள்ளைக் கோடுகள் உணர்த்துவது யாது?',
    },
    options: {
      si: [
        'ඉදිරිය පැහැදිලි නම් ඉස්සර කළ හැක',
        'මෙම ඉරි කපාගෙන ඉස්සර කිරීම හෝ වාහන නවතා තැබීම සම්පූර්ණයෙන් තහනම්',
        'රාත්‍රී කාලයේදී පමණක් ඉස්සර කළ හැක',
        'බර වාහන වලට පමණක් ඉස්සර කළ හැක',
      ],
      en: [
        'Overtaking is permitted when the road ahead is clear',
        'Crossing the lines to overtake or parking alongside them is strictly prohibited',
        'Overtaking is allowed only at night',
        'Only heavy vehicles may overtake',
      ],
      ta: [
        'முன்னால் பாதை தெளிவாக இருந்தால் முந்திச் செல்லலாம்',
        'இக்கோடுகளைத் தாண்டி முந்திச் செல்வதும் அருகில் வாகனங்களை நிறுத்துவதும் முழுமையாகத் தடை',
        'இரவு நேரங்களில் மட்டும் முந்திச் செல்லலாம்',
        'கனரக வாகனங்கள் மட்டும் முந்திச் செல்லலாம்',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'අඛණ්ඩ ද්විත්ව සුදු ඉරි යොදන්නේ වංගු සහිත හෝ දර්ශන පථය සීමිත අනතුරුදායක ස්ථාන වලය. කිසිදු විටෙක එම ඉරි කපා ඉස්සර නොකළ යුතුය.',
      en: 'Double continuous white lines are marked in hazardous stretches where overtaking is strictly forbidden.',
      ta: 'ஆபத்தான பகுதிகளில் முந்திச் செல்வதைத் தடுப்பதற்காக தொடர்ச்சியான இரட்டை வெள்ளைக் கோடுகள் இடப்படுகின்றன.',
    },
  },
  {
    id: 'q10',
    category: 'road_markings',
    signId: 'broken_white_line',
    question: {
      si: 'මාර්ගය මැද ඇති කඩ ඉරි (Broken White Line) මගින් දැක්වෙන්නේ කුමක්ද?',
      en: 'What does a broken white center line on the road signify?',
      ta: 'வீதியின் நடுவில் உள்ள விட்டுவிட்டு வரையப்பட்ட வெள்ளைக் கோடு எதனைக் குறிக்கிறது?',
    },
    options: {
      si: [
        'කිසිදු විටෙක ඉස්සර නොකළ යුතුය',
        'ඉදිරිය පැහැදිලි සහ ආරක්ෂාකාරී නම් පමණක් ඉස්සර කිරීමට අවසර ඇත',
        'මෙය පදික මාරුවකි',
        'මාර්ගය අවසන් වන බවයි',
      ],
      en: [
        'Overtaking is strictly prohibited',
        'Vehicles may cross the line to overtake only when the road ahead is clear and safe',
        'This marks a pedestrian crossing',
        'The road ends ahead',
      ],
      ta: [
        'எக்காரணம் கொண்டும் முந்திச் செல்லக் கூடாது',
        'முன்னால் பாதை தெளிவாகவும் பாதுகாப்பாகவும் இருந்தால் மட்டும் முந்திச் செல்ல அனுமதி உண்டு',
        'இது பாதசாரி கடவையாகும்',
        'வீதி முடிவடைகிறது',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'කඩ ඉරි මගින් මංතීරු වෙන් කරන අතර, ඉදිරියෙන් වාහන නොපැමිණෙන බව තහවුරු කරගෙන ආරක්ෂිතව ඉස්සර කළ හැක.',
      en: 'Broken white lines separate traffic lanes and permit overtaking when it is completely safe to do so.',
      ta: 'விட்டுவிட்டு வரையப்பட்ட கோடுகள் தடங்களைப் பிரிப்பதுடன் பாதுகாப்பான நிலையில் முந்திச் செல்ல அனுமதிக்கின்றன.',
    },
  },
  {
    id: 'q11',
    category: 'road_markings',
    question: {
      si: 'මාර්ගය අද්දර ඇඳ ඇති කහ පැහැති අඛණ්ඩ තනි ඉරකින් (Single Yellow Line) අදහස් වන්නේ කුමක්ද?',
      en: 'What does a single continuous yellow line along the edge of a road indicate?',
      ta: 'வீதியின் ஓரத்தில் வரையப்பட்டுள்ள தொடர்ச்சியான ஒற்றை மஞ்சள் கோடு உணர்த்துவது யாது?',
    },
    options: {
      si: [
        'ඕනෑම වේලාවක වාහන නවතා තැබිය හැක',
        'එම ස්ථානයේ වාහන නවතා තැබීම (Parking) තහනම්ය',
        'බස් රථ සඳහා පමණක් වෙන් වූ මංතීරුවකි',
        'පාපැදි සඳහා වෙන් වූ මංතීරුවකි',
      ],
      en: [
        'Parking is allowed at all times',
        'Waiting or parking is prohibited along that stretch of road',
        'Dedicated bus lane only',
        'Cycle lane only',
      ],
      ta: [
        'எந்நேரமும் வாகனங்களை நிறுத்தி வைக்கலாம்',
        'அப்பகுதியில் வாகனங்களை நிறுத்தி வைத்தல் (Parking) தடைசெய்யப்பட்டுள்ளது',
        'பஸ்களுக்கான தனித் தடம்',
        'துவிச்சக்கர வண்டிகளுக்கான தடம்',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'මාර්ගය අද්දර ඇති අඛණ්ඩ කහ ඉර මගින් එම කලාපයේ වාහන නවතා තැබීම තහනම් බව දන්වයි.',
      en: 'A continuous yellow edge line restricts parking and waiting along that section of the roadway.',
      ta: 'வீதியோரத்தில் உள்ள தொடர்ச்சியான மஞ்சள் கோடு வாகனங்களை நிறுத்தி வைப்பதைத் தடைசெய்கிறது.',
    },
  },
  {
    id: 'q12',
    category: 'road_markings',
    question: {
      si: 'හතරමං හන්දියක මැද ඇඳ ඇති කහ පැහැති කොටු දැල (Yellow Box Junction) තුළට වාහනයක් ඇතුළු කළ හැක්කේ කුමන අවස්ථාවේදීද?',
      en: 'When are you allowed to enter a Yellow Box Junction marked at an intersection?',
      ta: 'நாற்சந்தியின் நடுவில் வரையப்பட்டுள்ள மஞ்சள் பெட்டிச் சந்திக்குள் (Yellow Box) எப்போது வாகனத்தைச் செலுத்தலாம்?',
    },
    options: {
      si: [
        'මාර්ග තදබදය ඇති ඕනෑම අවස්ථාවක',
        'තමන් පිටවන මාර්ගය පැහැදිලිව තිබී කොටුව තුළ නොනැවතී පිටව යා හැකි නම් පමණි',
        'නළාව නාද කර ඇතුළු විය හැක',
        'රතු ආලෝකය දැල්වී ඇති විට',
      ],
      en: [
        'At any time during heavy traffic',
        'Only when your exit road is clear so you can pass through without stopping inside the box',
        'After sounding the horn',
        'When the traffic light is red',
      ],
      ta: [
        'போக்குவரத்து நெரிசல் உள்ள எந்நேரத்திலும்',
        'வெளியேறும் வழி தெளிவாக இருந்து பெட்டிக்குள் நிற்காமல் கடந்து செல்லக்கூடிய போது மட்டுமே',
        'ஒலியெழுப்பிய பின்னர்',
        'சிவப்பு விளக்கு எரியும் போது',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'Yellow Box Junction එකක් තුළ වාහනය නතර වී තිබීමෙන් හරස් මාර්ග වල ගමනාගමනය අවහිර වේ. එබැවින් පිටවන මාර්ගය හිස් නම් පමණක් ඇතුළු විය යුතුය.',
      en: 'You must never enter a yellow box junction unless your exit is clear, preventing gridlock across intersections.',
      ta: 'வெளியேறும் வழி காலியாக இருந்தால் மட்டுமே மஞ்சள் பெட்டிச் சந்திக்குள் நுழைய வேண்டும்.',
    },
  },
  {
    id: 'q26',
    category: 'road_markings',
    question: {
      si: 'හන්දියක ඔබේ මංතීරුව හරහා ඇති සුදු රේඛාවෙන් පෙන්වන්නේ?',
      en: 'A white line across your lane at a junction shows:',
      ta: 'சந்தியில் உங்கள் பாதையின் குறுக்கே உள்ள வெள்ளைக் கோடு காட்டுவது?',
    },
    options: {
      si: [
        'නවතිය යුතු හෝ මඟ දිය යුතු ස්ථානය',
        'වාහන නැවැත්වීමේ ස්ථානයක්',
        'බස් මංතීරුවක්',
        'වේග සීමාවක ආරම්භය',
      ],
      en: [
        'Where you must stop or give way',
        'A parking bay',
        'A bus lane',
        'The start of a speed limit',
      ],
      ta: [
        'நிறுத்த அல்லது வழி விட வேண்டிய இடம்',
        'வாகன நிறுத்தும் இடம்',
        'பேருந்துப் பாதை',
        'வேக வரம்பின் தொடக்கம்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ඉදිරියට යාම ආරක්ෂිත වන තුරු රේඛාවට පිටුපසින් රැඳී සිටින්න.',
      en: 'Keep your vehicle behind the line until it is safe to go.',
      ta: 'செல்வது பாதுகாப்பாகும் வரை கோட்டுக்குப் பின் காத்திருங்கள்.',
    },
  },
  {
    id: 'q27',
    category: 'road_markings',
    question: {
      si: 'මාර්ග පෘෂ්ඨයේ ඇඳ ඇති ඊතලවලින් පෙන්වන්නේ?',
      en: 'Arrows painted on the road surface show:',
      ta: 'வீதி மேற்பரப்பில் வரையப்பட்ட அம்புக்குறிகள் காட்டுவது?',
    },
    options: {
      si: [
        'එම මංතීරුවේ වාහන ගමන් කළ යුතු හෝ හැකි දිශාව',
        'වේග සීමාව',
        'වාහන නැවැත්වීමේ ස්ථානයක්',
        'බස් පමණක් යන මංතීරුවක්',
      ],
      en: [
        'The direction vehicles in that lane must or may take',
        'The speed limit',
        'A parking space',
        'A bus-only lane',
      ],
      ta: [
        'அந்தப் பாதையில் வாகனங்கள் செல்ல வேண்டிய அல்லது செல்லக்கூடிய திசை',
        'வேக வரம்பு',
        'வாகன நிறுத்தும் இடம்',
        'பேருந்துகளுக்கான பாதை',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'නිවැරදි මංතීරුවට කල්තබා පිවිසෙන්න.',
      en: 'Get into the correct lane early.',
      ta: 'சரியான பாதைக்கு முன்கூட்டியே வாருங்கள்.',
    },
  },
  {
    id: 'q28',
    category: 'road_markings',
    question: {
      si: 'මාර්ගය හරහා ඇති සමාන්තර සුදු තීරු (සීබ්‍රා) සලකුණු කරන්නේ?',
      en: 'Parallel white stripes (zebra) across the road mark:',
      ta: 'வீதியின் குறுக்கே உள்ள இணையான வெள்ளைக் கோடுகள் (வரிக்குதிரைக் கடவை) குறிப்பது?',
    },
    options: {
      si: [
        'පදික ගමන් මංතීරුවක්',
        'වාහන නැවැත්වීමේ ස්ථානයක්',
        'බස් මංතීරුවක්',
        'වේග සීමා කලාපයක්',
      ],
      en: [
        'A pedestrian crossing',
        'A parking bay',
        'A bus lane',
        'A speed limit zone',
      ],
      ta: [
        'பாதசாரிக் கடவை',
        'வாகன நிறுத்தும் இடம்',
        'பேருந்துப் பாதை',
        'வேக வரம்பு மண்டலம்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'වේගය අඩුකර පදිකයන් සඳහා නැවතීමට සූදානම් වන්න.',
      en: 'Slow down and be ready to stop for pedestrians.',
      ta: 'வேகத்தைக் குறைத்து, பாதசாரிகளுக்காக நிறுத்தத் தயாராக இருங்கள்.',
    },
  },
];
