import balcony from '../assets/images/ruhii-balcony.png';
import portrait from '../assets/images/ruhii-portrait.jpg';
import saree from '../assets/images/ruhii-saree.jpg';
import selfie from '../assets/images/ruhii-selfie.jpg';
import pink from '../assets/images/ruhii-pink.jpg';

export const siteConfig = {
  girlfriendName: 'Ruhii', birthdayDate: '2027-05-20', pin: '200720', senderName: 'Sonu', specialDate: '7th December',
  heroMessage: 'A little corner of the world, made just to celebrate you.',
  letter: `Happy birthday, Ruhii.\n\nI hope this year brings you the kind of happiness that stays long after the little moments have passed. Keep being curious, keep smiling in your own way, and never forget how much goodness you bring into the world around you.\n\nI made this little story to celebrate you — the photos, the small details, and all the things that deserve to be remembered. I hope it makes your day feel a little more special.\n\nWishing you a beautiful year ahead.\n\nWith love,\nSonu`,
  appreciation: [
    {title:'Your kindness',text:'The way you care, often in the smallest and quietest ways.'},
    {title:'Your smile',text:'A simple thing that can make an ordinary moment feel lighter.'},
    {title:'Your energy',text:'You bring your own colour to every room and every conversation.'},
    {title:'Your little habits',text:'The details that make you unmistakably, wonderfully you.'},
    {title:'Your presence',text:'Some people make moments feel more memorable just by being there.'}
  ],
  memories: [
    {date:'A little moment',title:'The lovely details',text:'Some moments do not need a big occasion. They become special simply because they are yours.',image:portrait,position:'center 38%'},
    {date:'A favourite frame',title:'A little sunshine',text:'A reminder to pause, look around, and enjoy the beautiful things along the way.',image:balcony,position:'center 42%'},
    {date:'One to remember',title:'Elegance, effortlessly',text:'A frame full of character, warmth, and your own kind of magic.',image:saree,position:'center 35%'},
    {date:'Just because',title:'A moment for you',text:'Because every version of you deserves to be celebrated.',image:selfie,position:'center 35%'}
  ],
  photos: [
    {src:balcony,alt:'Ruhii on a flower-lined balcony at sunset',caption:'Golden hour'},
    {src:portrait,alt:'Ruhii smiling in a blue top',caption:'That smile'},
    {src:saree,alt:'Ruhii in a teal traditional outfit',caption:'Graceful moments'},
    {src:selfie,alt:'Ruhii taking a mirror selfie',caption:'A little sparkle'},
    {src:pink,alt:'Ruhii in a pink outfit under a blue sky',caption:'A soft kind of magic'}
  ],
  audio: {trackTitle:'A song for this moment',artistName:'Your choice',audioFile:'',coverPhoto:portrait},
  voiceMessage: ''
};
