import type { Question } from '../../types/quiz';

// Draft content: verify against the official DMT driving manual, then set `reviewed: true`.
export const signQuestions: Question[] = [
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
    id: 'q21',
    category: 'road_signs',
    signId: 'road_narrow',
    question: {
      si: 'මෙම අනතුරු ඇඟවීමේ සංඥාවෙන් අදහස් වන්නේ?',
      en: 'What does this warning sign mean?',
      ta: 'இந்த எச்சரிக்கைச் சைகை உணர்த்துவது?',
    },
    options: {
      si: [
        'ඉදිරියෙන් මාර්ගය පටුයි',
        'මාර්ග වැඩ',
        'දිශා දෙකට ගමනාගමනය',
        'රෝහල',
      ],
      en: [
        'Road narrows ahead',
        'Road works',
        'Two-way traffic',
        'Hospital',
      ],
      ta: [
        'முன்னால் வீதி குறுகுகிறது',
        'வீதிப் பணிகள்',
        'இருவழிப் போக்குவரத்து',
        'மருத்துவமனை',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'රතු ත්‍රිකෝණය අනතුරක් ගැන අවවාද කරයි. ඊතල ඇතුළට හකුළයි.',
      en: 'A red triangle warns of a hazard. The arrows squeeze inwards.',
      ta: 'சிவப்பு முக்கோணம் ஆபத்தை எச்சரிக்கும். அம்புகள் உள்நோக்கிச் செல்கின்றன.',
    },
  },
  {
    id: 'q22',
    category: 'road_signs',
    signId: 'no_parking',
    question: {
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      en: 'What does this sign mean?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      si: [
        'වාහන නැවැත්වීම තහනම්',
        'ඇතුළුවීම තහනම්',
        'වාහන නැවැත්වීමට අවසර ඇත',
        'බස් නැවතුම',
      ],
      en: [
        'No parking',
        'No entry',
        'Parking allowed',
        'Bus stop',
      ],
      ta: [
        'வாகனம் நிறுத்தத் தடை',
        'நுழைய அனுமதியில்லை',
        'வாகனம் நிறுத்த அனுமதி',
        'பேருந்து நிறுத்தம்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'නිල් තැටියක් හරහා රතු ඇල ඉරක් ඇති විට මෙහි වාහන නතර කිරීම තහනම්.',
      en: 'A diagonal red slash over a blue disc means you may not park here.',
      ta: 'நீல வட்டத்தின் மேல் சிவப்புச் சாய்கோடு இங்கு வாகனம் நிறுத்தத் தடை என்பதைக் குறிக்கும்.',
    },
  },
  {
    id: 'q23',
    category: 'road_signs',
    signId: 'compulsory_left',
    question: {
      si: 'මෙම සංඥාවෙන් අදහස් වන්නේ?',
      en: 'What does this sign mean?',
      ta: 'இந்த சைகை உணர்த்துவது?',
    },
    options: {
      si: [
        'වමට හැරිය යුතුය',
        'වමට හැරීම තහනම්',
        'ඉදිරියෙන් වමට වංගුවකි',
        'දකුණෙන් යන්න',
      ],
      en: [
        'Vehicles must turn left',
        'Left turn prohibited',
        'Road bends left ahead',
        'Keep right',
      ],
      ta: [
        'இடப்பக்கம் திரும்ப வேண்டும்',
        'இடப்பக்கம் திரும்பத் தடை',
        'முன்னால் இடது வளைவு',
        'வலப்பக்கம் செல்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'නිල් රවුමක් නියෝගයක් දෙයි. ඊතලය පෙන්වන දිශාවට යා යුතුයි.',
      en: 'A blue circle gives an order. You must follow the direction of the arrow.',
      ta: 'நீல வட்டம் கட்டளையைக் குறிக்கும். அம்புக்குறி காட்டும் திசையில் செல்ல வேண்டும்.',
    },
  },
  {
    id: 'q24',
    category: 'road_signs',
    question: {
      si: 'නිල් පැහැති රවුම් සංඥාවකින් සාමාන්‍යයෙන් කියවෙන්නේ?',
      en: 'What does a blue circular sign usually tell you?',
      ta: 'நீல வட்டச் சைகை பொதுவாக எதைக் குறிக்கும்?',
    },
    options: {
      si: [
        'අනිවාර්යයෙන් පිළිපැදිය යුතු උපදෙසක්',
        'ඉදිරියෙන් අනතුරක් ගැන අවවාදයක්',
        'තහනමක්',
        'සේවා පිළිබඳ තොරතුරක්',
      ],
      en: [
        'A mandatory instruction to follow',
        'A warning of danger ahead',
        'A prohibition',
        'Information about services',
      ],
      ta: [
        'கட்டாயம் பின்பற்ற வேண்டிய அறிவுறுத்தல்',
        'முன்னால் ஆபத்து பற்றிய எச்சரிக்கை',
        'தடை',
        'சேவைகள் பற்றிய தகவல்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'නිල් රවුම් අනිවාර්ය නියෝග දෙයි, රතු රවුම් තහනම් කරයි, රතු ත්‍රිකෝණ අවවාද කරයි.',
      en: 'Blue circles give mandatory orders, red circles prohibit, red triangles warn.',
      ta: 'நீல வட்டம் கட்டாயக் கட்டளை, சிவப்பு வட்டம் தடை, சிவப்பு முக்கோணம் எச்சரிக்கை.',
    },
  },
  {
    id: 'q25',
    category: 'road_signs',
    question: {
      si: 'රතු දාරයක් සහිත සිරස් ත්‍රිකෝණාකාර සංඥාවකින් සාමාන්‍යයෙන් කියවෙන්නේ?',
      en: 'An upright triangular sign with a red border usually means:',
      ta: 'சிவப்பு விளிம்புடைய நிமிர்ந்த முக்கோணச் சைகை பொதுவாக எதைக் குறிக்கும்?',
    },
    options: {
      si: [
        'ඉදිරියෙන් අනතුරක් ගැන අවවාදයක්',
        'අනිවාර්ය උපදෙසක්',
        'වාහන නැවැත්වීමේ ස්ථානයක්',
        'වේග සීමාවක්',
      ],
      en: [
        'A warning of a hazard ahead',
        'A mandatory instruction',
        'A parking place',
        'A speed limit',
      ],
      ta: [
        'முன்னால் ஆபத்து பற்றிய எச்சரிக்கை',
        'கட்டாய அறிவுறுத்தல்',
        'வாகன நிறுத்துமிடம்',
        'வேக வரம்பு',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'අවවාද සංඥා වංගු, හන්දි, පටු මාර්ග වැනි අනතුරු ගැන ඔබව සූදානම් කරයි.',
      en: 'Warning signs prepare you for a hazard such as a bend, junction or narrow road.',
      ta: 'எச்சரிக்கைச் சைகைகள் வளைவு, சந்தி, குறுகிய வீதி போன்ற ஆபத்துகளுக்குத் தயார்படுத்தும்.',
    },
  },
];
