import type { Question } from '../../types/quiz';

// Draft content: verify against the official DMT driving manual, then set `reviewed: true`.
export const handSignalQuestions: Question[] = [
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
    id: 'q29',
    category: 'hand_signals',
    question: {
      si: 'රියදුරෙක් දකුණු අත වාමාවර්තව සෙමින් කරකවයි. මෙයින් අදහස් වන්නේ?',
      en: 'A driver moves the right arm in a slow anticlockwise circle. This means:',
      ta: 'ஓட்டுநர் வலது கையை இடஞ்சுழியாக மெதுவாகச் சுழற்றுகிறார். இது உணர்த்துவது?',
    },
    options: {
      si: [
        'වමට හැරීමට අදහස් කරයි',
        'දකුණට හැරීමට අදහස් කරයි',
        'ඔබට පසුකර යන්නැයි කියයි',
        'නවතිමින් සිටී',
      ],
      en: [
        'He intends to turn left',
        'He intends to turn right',
        'He wants you to overtake',
        'He is stopping',
      ],
      ta: [
        'இடப்பக்கம் திரும்ப எண்ணுகிறார்',
        'வலப்பக்கம் திரும்ப எண்ணுகிறார்',
        'உங்களை முந்தச் சொல்கிறார்',
        'நிறுத்துகிறார்',
      ],
    },
    correctAnswerIndex: 0,
    explanation: {
      si: 'දකුණු අත වාමාවර්තව කරකැවීමෙන් වමට හැරීම පෙන්වයි.',
      en: 'A circular anticlockwise motion of the right arm signals a left turn.',
      ta: 'வலது கையை இடஞ்சுழியாகச் சுழற்றுவது இடப்பக்கத் திருப்பத்தைக் குறிக்கும்.',
    },
  },
];
