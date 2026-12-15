import type { Question } from '../types/quiz';

export const questionBank: Question[] = [
  {
    id: 'q01',
    category: 'road_signs',
    signId: 'stop',
    question: {
      si: 'මෙම අෂ්ටාස්‍රාකාර මාර්ග සංඥාවෙන් රියදුරුට දෙන නියෝගය කුමක්ද?',
      en: 'What does this octagonal traffic sign instruct the driver to do?',
      ta: 'இந்த எண்கோண போக்குவரத்து சைகை சாரதிக்கு இடும் கட்டளை யாது?',
    },
    options: {
      si: [
        'වේගය අඩු කර ඉදිරියට ධාවනය කරන්න',
        'නැවතුම් රේඛාවට පෙර සම්පූර්ණයෙන්ම වාහනය නවත්වා මාර්ගය පැහැදිලි නම් පමණක් ගමන් කරන්න',
        'නළාව නාද කර ඉදිරියට යන්න',
        'වම් පසට පමණක් හැරෙන්න',
      ],
      en: [
        'Slow down and proceed carefully',
        'Come to a complete stop before the stop line and proceed only when safe',
        'Sound the horn and continue driving',
        'Turn left only',
      ],
      ta: [
        'வேகத்தைக் குறைத்து கவனமாகச் செல்லவும்',
        'நிறுத்தக் கோட்டிற்கு முன் வாகனத்தை முழுமையாக நிறுத்தி, பாதுகாப்பானால் மட்டுமே செல்லவும்',
        'ஒலியெழுப்பி தொடர்ந்து செல்லவும்',
        'இடதுபுறம் மட்டும் திரும்பவும்',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'STOP සංඥාව යනු අනිවාර්ය නියෝගාත්මක සංඥාවකි. රෝද සම්පූර්ණයෙන්ම නතර කර ප්‍රධාන මාර්ගයේ වාහන වලට ඉඩ දිය යුතුය.',
      en: 'The STOP sign is a mandatory regulatory sign requiring a complete halt before entering the intersection.',
      ta: 'STOP சைகை என்பது சந்திக்குள் நுழைவதற்கு முன் வாகனத்தை முழுமையாக நிறுத்த வேண்டிய கட்டாய சைகையாகும்.',
    },
  },
  {
    id: 'q02',
    category: 'road_signs',
    signId: 'give_way',
    question: {
      si: 'යටිකුරු ත්‍රිකෝණාකාර මෙම සංඥාවෙන් අදහස් වන්නේ කුමක්ද?',
      en: 'What is the meaning of this inverted triangular sign?',
      ta: 'தலைகீழான முக்கோண வடிவிலான இச்சின்னம் உணர்த்துவது யாது?',
    },
    options: {
      si: [
        'ඉදිරියෙන් පටු පාලමකි',
        'ප්‍රධාන මාර්ගයේ ගමන් කරන වාහන වලට මාර්ගයට ඉඩ දෙන්න (Give Way)',
        'වාහන ඇතුළු කිරීම තහනම්',
        'ඉදිරියෙන් වටරවුමකි',
      ],
      en: [
        'Narrow bridge ahead',
        'Give way to traffic on the major road ahead',
        'No entry for all vehicles',
        'Roundabout ahead',
      ],
      ta: [
        'முன்னால் குறுகிய பாலம் உள்ளது',
        'பிரதான வீதியில் செல்லும் வாகனங்களுக்கு வழி விடவும்',
        'வாகனங்கள் உட்செல்லத் தடை',
        'முன்னால் சுற்றுவட்டம் உள்ளது',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'Give Way සංඥාව දුටු විට ප්‍රධාන මාර්ගයේ ගමන් කරන වාහන වලට බාධාවක් නොවන සේ වේගය අඩු කර හෝ නවත්වා ඉඩ දිය යුතුය.',
      en: 'You must slow down and yield right-of-way to vehicles already travelling on the major road.',
      ta: 'பிரதான வீதியில் செல்லும் வாகனங்களுக்கு இடையூறு இன்றி வேகத்தைக் குறைத்து வழிவிட வேண்டும்.',
    },
  },
  {
    id: 'q03',
    category: 'road_signs',
    signId: 'no_entry',
    question: {
      si: 'මෙම මාර්ග සංඥාවෙන් දැක්වෙන්නේ කුමක්ද?',
      en: 'What does this road sign indicate?',
      ta: 'இந்த வீதிச் சைகை எதனைக் குறிக்கின்றது?',
    },
    options: {
      si: [
        'සියලුම වාහන ඇතුළු කිරීම තහනම්',
        'වාහන නැවැත්වීම තහනම්',
        'ඉස්සර කිරීම තහනම්',
        'එක් දිශාවකට පමණක් ගමන් කළ හැක',
      ],
      en: [
        'No entry for all vehicles',
        'No parking',
        'No overtaking',
        'One-way traffic ahead',
      ],
      ta: [
        'அனைத்து வாகனங்களும் உட்செல்லத் தடை',
        'வாகனங்களை நிறுத்தத் தடை',
        'முந்திச் செல்லத் தடை',
        'ஒரு வழிப் பாதை',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'රතු වෘත්තයක් තුළ සුදු තිරස් තීරුවක් ඇති මෙම සංඥාවෙන් එම මාර්ගයට වාහන ඇතුළු කිරීම සම්පූර්ණයෙන් තහනම් බව දන්වයි.',
      en: 'A red circle with a horizontal white bar strictly prohibits any vehicle from entering that road.',
      ta: 'சிவப்பு வட்டத்தினுள் வெள்ளை கிடைக்கோடு கொண்ட இச்சின்னம் அவ்வீதிக்குள் வாகனங்கள் நுழைவதை முழுமையாகத் தடைசெய்கிறது.',
    },
  },
  {
    id: 'q04',
    category: 'road_signs',
    signId: 'speed_50',
    question: {
      si: 'මෙම සංඥාවෙන් පෙන්නුම් කරන්නේ කුමක්ද?',
      en: 'What does this regulatory sign indicate?',
      ta: 'இந்த ஒழுங்குபடுத்தும் சைகை உணர்த்துவது யாது?',
    },
    options: {
      si: [
        'අවම වේග සීමාව පැ.කි.මී. 50 කි',
        'උපරිම වේග සීමාව පැ.කි.මී. 50 කි',
        'ප්‍රධාන නගරයට කි.මී. 50 ක් ඇත',
        'ටොන් 50 ට වැඩි වාහන තහනම්',
      ],
      en: [
        'Minimum speed limit is 50 km/h',
        'Maximum speed limit is 50 km/h',
        '50 km distance to the next town',
        'Vehicles over 50 tons prohibited',
      ],
      ta: [
        'குறைந்தபட்ச வேக எல்லை மணிக்கு 50 கி.மீ',
        'அதிகபட்ச வேக எல்லை மணிக்கு 50 கி.மீ',
        'அடுத்த நகரத்திற்கு 50 கி.மீ தூரம் உள்ளது',
        '50 தொன்னுக்கு மேற்பட்ட வாகனங்களுக்குத் தடை',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'රතු වළල්ලක් තුළ ඉලක්කමක් සඳහන් වීමෙන් එම කලාපයේ ධාවනය කළ හැකි උපරිම වේග සීමාව (50 km/h) දැක්වේ.',
      en: 'Numbers inside a red-bordered circle indicate the maximum permissible speed limit in km/h.',
      ta: 'சிவப்பு வளையத்திற்குள் உள்ள எண் மணிக்கு செல்லக்கூடிய அதிகபட்ச வேக எல்லையைக் குறிக்கிறது.',
    },
  },
  {
    id: 'q05',
    category: 'road_signs',
    signId: 'no_stopping',
    question: {
      si: 'නිල් පසුබිමක රතු කතිරයක් (X) ඇති මෙම සංඥාවේ තේරුම කුමක්ද?',
      en: 'What does this blue sign with a red cross (X) mean?',
      ta: 'நீலப் பின்னணியில் சிவப்பு நிறப் பெருக்கல் (X) குறி கொண்ட சின்னத்தின் பொருள் யாது?',
    },
    options: {
      si: [
        'වාහන නවතා තැබීම (Parking) පමණක් තහනම්',
        'වාහන නැවැත්වීම සහ නවතා තැබීම සම්පූර්ණයෙන් තහනම් (No Stopping)',
        'ඉදිරියෙන් හතරමං හන්දියකි',
        'රෝහලක් ඉදිරියෙන් ඇත',
      ],
      en: [
        'No parking only',
        'No stopping or standing at any time',
        'Crossroads ahead',
        'Hospital ahead',
      ],
      ta: [
        'வாகனங்களை நிறுத்தி வைத்தல் மட்டும் தடை',
        'வாகனங்களை எக்காரணம் கொண்டும் நிறுத்தத் தடை',
        'முன்னால் நாற்சந்தி உள்ளது',
        'முன்னால் வைத்தியசாலை உள்ளது',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'තනි රතු ඉරක් නම් Parking තහනම් වන අතර, රතු කතිරයක් (X) ඇති විට මගීන් නංවා ගැනීමට හෝ බැස්සවීමට පවා වාහනය නැවැත්වීම තහනම් වේ.',
      en: 'Unlike a single slash (No Parking), a red X prohibits stopping even briefly to pick up or drop off passengers.',
      ta: 'ஒற்றைச் சாய்வுக் கோடு தரிப்பதை மட்டுமே தடைசெய்யும்; ஆனால் சிவப்பு X குறி பயணிகளை ஏற்றவோ இறக்கவோ கூட வாகனத்தை நிறுத்துவதைத் தடைசெய்கிறது.',
    },
  },
  {
    id: 'q06',
    category: 'road_signs',
    signId: 'sharp_left',
    question: {
      si: 'මෙම අනතුරු ඇඟවීමේ සංඥාවෙන් දැක්වෙන්නේ කුමක්ද?',
      en: 'What does this warning sign alert drivers to?',
      ta: 'இந்த எச்சரிக்கை சைகை சாரதிகளுக்கு எதனை உணர்த்துகிறது?',
    },
    options: {
      si: [
        'වම් පසට තියුණු වංගුවක් ඉදිරියෙන් ඇත',
        'වම් පසට හැරීම අනිවාර්යයි',
        'දකුණු පසට තියුණු වංගුවක් ඇත',
        'වම් පසින් අතුරු මාර්ගයක් සම්බන්ධ වේ',
      ],
      en: [
        'Sharp bend to the left ahead',
        'Compulsory left turn',
        'Sharp bend to the right ahead',
        'Side road joins from the left',
      ],
      ta: [
        'முன்னால் இடதுபுறம் கடுமையான வளைவு உள்ளது',
        'இடதுபுறம் திரும்புவது கட்டாயம்',
        'முன்னால் வலதுபுறம் கடுமையான வளைவு உள்ளது',
        'இடதுபுறம் கிளை வீதி இணைகிறது',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'රතු ත්‍රිකෝණයකින් සෑම විටම ඉදිරියේ ඇති අනතුරක් පිළිබඳව පූර්ව අනතුරු ඇඟවීමක් සිදු කරයි.',
      en: 'Red-bordered triangles always provide advance warning of hazards ahead, such as a sharp left curve.',
      ta: 'சிவப்பு முக்கோணச் சின்னங்கள் எப்போதும் முன்னால் உள்ள ஆபத்துகளை முன்கூட்டியே எச்சரிக்கின்றன.',
    },
  },
  {
    id: 'q07',
    category: 'road_signs',
    signId: 'pedestrian_crossing',
    question: {
      si: 'මෙම සංඥාව දුටු විට රියදුරු ක්‍රියා කළ යුත්තේ කෙසේද?',
      en: 'How should a driver react upon seeing this sign?',
      ta: 'இந்த சின்னத்தைக் கண்டதும் சாரதி எவ்வாறு செயற்பட வேண்டும்?',
    },
    options: {
      si: [
        'වේගය වැඩි කර ඉක්මනින් පසු කරන්න',
        'ඉදිරියෙන් පදික මාරුවක් ඇති බැවින් වේගය අඩු කර පදිකයින් ගැන සැලකිලිමත් වන්න',
        'පදික මාරුව මත වාහනය නවත්වන්න',
        'නළාව නොනවත්වා නාද කරන්න',
      ],
      en: [
        'Accelerate to clear the area quickly',
        'Slow down and watch out for pedestrians at the crossing ahead',
        'Park the vehicle on the crossing',
        'Sound the horn continuously',
      ],
      ta: [
        'வேகத்தை அதிகரித்து விரைவாகக் கடக்கவும்',
        'முன்னால் பாதசாரி கடவை உள்ளதால் வேகத்தைக் குறைத்து அவதானமாகச் செல்லவும்',
        'பாதசாரி கடவையின் மீது வாகனத்தை நிறுத்தவும்',
        'தொடர்ச்சியாக ஒலியெழுப்பவும்',
      ],
    },
    correctAnswerIndex: 1,
    explanation: {
      si: 'ඉදිරියෙන් පදික මාරුවක් ඇති බව මෙයින් අනතුරු අඟවයි. අවශ්‍ය වුවහොත් නැවැත්වීමට හැකි වන සේ වේගය පාලනය කරගත යුතුය.',
      en: 'This sign warns of a pedestrian crossing ahead. Drivers must reduce speed and be prepared to stop.',
      ta: 'முன்னால் பாதசாரி கடவை உள்ளதை இது எச்சரிக்கிறது. தேவைப்படின் நிறுத்தக்கூடியவாறு வேகத்தைக் குறைக்க வேண்டும்.',
    },
  },
  {
    id: 'q08',
    category: 'road_signs',
    signId: 'roundabout',
    question: {
      si: 'නිල් වෘත්තාකාර මෙම සංඥාවෙන් දැක්වෙන්නේ කුමක්ද?',
      en: 'What does this blue circular sign indicate?',
      ta: 'நீல நிற வட்ட வடிவிலான இச்சின்னம் உணர்த்துவது யாது?',
    },
    options: {
      si: [
        'ඉදිරියෙන් වටරවුමක් ඇති බැවින් අනිවාර්යයෙන්ම දක්ෂිණාවර්තව (දකුණු පසින්) ධාවනය කරන්න',
        'වාහන ආපසු හැරවීම (U-Turn) තහනම්',
        'ප්‍රතිචක්‍රීකරණ මධ්‍යස්ථානයක් ඉදිරියෙන් ඇත',
        'ඕනෑම දිශාවකට වටරවුම තුළ ගමන් කළ හැක',
      ],
      en: [
        'Compulsory roundabout ahead; circulate clockwise giving way to traffic from the right',
        'No U-turn allowed',
        'Recycling center ahead',
        'Drive in any direction inside the circle',
      ],
      ta: [
        'முன்னால் சுற்றுவட்டம் உள்ளது; வலதுபுறம் வரும் வாகனங்களுக்கு வழிவிட்டு கடிகார திசையில் செல்லவும்',
        'U-திருப்பம் தடைசெய்யப்பட்டுள்ளது',
        'மீள்சுழற்சி நிலையம் முன்னால் உள்ளது',
        'எத்திசையிலும் சுற்றிச் செல்லலாம்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'ශ්‍රී ලංකාවේ වම් පසින් ධාවනය කරන බැවින් වටරවුමක් තුළ සෑම විටම දක්ෂිණාවර්තව (Clockwise) ගමන් කළ යුතු අතර දකුණු පසින් එන වාහන වලට ප්‍රමුඛතාව දිය යුතුය.',
      en: 'In Sri Lanka, traffic circulates clockwise around a roundabout, yielding to vehicles approaching from the right.',
      ta: 'இலங்கையில் சுற்றுவட்டத்தினுள் கடிகார திசையில் செல்ல வேண்டும் என்பதுடன் வலதுபுறம் வரும் வாகனங்களுக்கு முன்னுரிமை அளிக்க வேண்டும்.',
    },
  },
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
    id: 'q13',
    category: 'hand_signals',
    signId: 'hand_slow_down',
    question: {
      si: 'රියදුරෙකු තම දකුණු අත පිටතට දිගු කර අල්ල පහළට හරවා ඉහළ පහළ චලනය කිරීමෙන් අදහස් කරන්නේ කුමක්ද?',
      en: 'What does a driver mean by extending their right arm horizontally and moving the palm up and down?',
      ta: 'சாரதி தனது வலது கையை வெளியே நீட்டி உள்ளங்கையை கீழ்நோக்கி அசைப்பதன் அர்த்தம் யாது?',
    },
    options: {
      si: [
        'මම වේගය අඩු කරමි / නවත්වමි',
        'මට ඉස්සර කරන්න',
        'මම දකුණට හරවමි',
        'මම වමට හරවමි',
      ],
      en: [
        'I am slowing down or stopping',
        'You may overtake me',
        'I am turning right',
        'I am turning left',
      ],
      ta: [
        'நான் வேகத்தைக் குறைக்கிறேன் / நிறுத்துகிறேன்',
        'என்னை முந்திச் செல்லலாம்',
        'நான் வலதுபுறம் திரும்புகிறேன்',
        'நான் இடதுபுறம் திரும்புகிறேன்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'අල්ල පහළට හරවා අත ඉහළ පහළ චලනය කිරීමෙන් පිටුපසින් එන වාහන වලට තමන් වේගය අඩු කරන බව රියදුරු සංඥා කරයි.',
      en: 'Moving the extended right arm up and down with palm facing downward signals to following drivers that you are slowing down.',
      ta: 'உள்ளங்கையை கீழ்நோக்கி அசைப்பதன் மூலம் பின்னால் வரும் வாகனங்களுக்கு வேகத்தைக் குறைப்பதாக சாரதி சைகை செய்கிறார்.',
    },
  },
  {
    id: 'q14',
    category: 'hand_signals',
    signId: 'hand_turn_right',
    question: {
      si: 'රියදුරෙකු තම දකුණු අත සෘජුවම පිටතට දිගු කරගෙන සිටීමෙන් පෙන්නුම් කරන්නේ කුමක්ද?',
      en: 'What does a driver indicate by extending their right arm straight out horizontally?',
      ta: 'சாரதி தனது வலது கையை நேராக வெளியே நீட்டி வைத்திருப்பதன் மூலம் உணர்த்துவது யாது?',
    },
    options: {
      si: [
        'මම දකුණට හැරවීමට හෝ දකුණු මංතීරුවට යාමට සූදානම් වෙමි',
        'මම වමට හරවමි',
        'මාර්ගය වසා ඇත',
        'මගේ වාහනය කාර්මික දෝෂයකට ලක් වී ඇත',
      ],
      en: [
        'I intend to turn right or move out to the right',
        'I intend to turn left',
        'The road ahead is closed',
        'My vehicle has broken down',
      ],
      ta: [
        'நான் வலதுபுறம் திரும்ப அல்லது வலது தடத்திற்கு மாற உள்ளேன்',
        'நான் இடதுபுறம் திரும்ப உள்ளேன்',
        'முன்னால் வீதி மூடப்பட்டுள்ளது',
        'எனது வாகனம் பழுதடைந்துள்ளது',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'දකුණු අත කෙළින්ම පිටතට දිගු කිරීමෙන් දකුණට හැරවීමට හෝ ඉස්සර කිරීම සඳහා දකුණට ගැනීමට සූදානම් බව දන්වයි.',
      en: 'Extending the right arm straight out signals an intention to turn right or move to the right lane.',
      ta: 'வலது கையை நேராக நீட்டுவது வலதுபுறம் திரும்புவதை அல்லது வலதுபுறம் நகர்வதை உணர்த்துகிறது.',
    },
  },
  {
    id: 'q15',
    category: 'hand_signals',
    question: {
      si: 'පොලිස් නිලධාරියෙකු තම එක් අතක් ඉහළට ඔසවා අල්ල ඉදිරියට හරවා සිටීමෙන් අදහස් වන්නේ කුමක්ද?',
      en: 'What does a traffic police officer mean by raising one hand vertically with the palm facing forward?',
      ta: 'போக்குவரத்து பொலிஸ் அதிகாரி ஒரு கையை மேலே உயர்த்தி உள்ளங்கையை முன்னோக்கி காட்டுவதன் அர்த்தம் யாது?',
    },
    options: {
      si: [
        'ඉදිරියෙන් පැමිණෙන වාහන නවත්වන්න',
        'වේගය වැඩි කර ඉදිරියට එන්න',
        'වම් පසට පමණක් හැරෙන්න',
        'පිටුපසින් එන වාහන පමණක් නවත්වන්න',
      ],
      en: [
        'Stop traffic approaching from the front',
        'Speed up and proceed forward',
        'Turn left only',
        'Stop traffic from behind only',
      ],
      ta: [
        'முன்னால் வரும் வாகனங்களை நிறுத்தவும்',
        'வேகத்தை அதிகரித்து முன்னோக்கி வரவும்',
        'இடதுபுறம் மட்டும் திரும்பவும்',
        'பின்னால் வரும் வாகனங்களை மட்டும் நிறுத்தவும்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'පොලිස් නිලධාරියෙකු අල්ල ඉදිරියට හරවා අත ඉහළට ඔසවා සිටින විට එම දිශාවෙන් පැමිණෙන වාහන නැවැත්විය යුතුය.',
      en: 'An upright hand with the palm facing oncoming traffic commands those approaching vehicles to stop.',
      ta: 'உள்ளங்கையை முன்னோக்கி உயர்த்தி நிற்பது எதிரே வரும் வாகனங்களை நிறுத்துமாறு இடும் கட்டளையாகும்.',
    },
  },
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
];

export const questions = questionBank;
export const sampleQuestions = questionBank;