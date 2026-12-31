import cogni from '../assets/images/cogni.jpg';
import aiOffice from '../assets/images/ai-office.jpg';
import rukami from '../assets/images/rukami.jpg';
import imaginaryDimension from '../assets/images/imaginary-dimension.jpg';
import regulatoryAi from '../assets/images/regulatory-ai.jpg';
import avdk from '../assets/images/avdk.jpg';
import yoga from '../assets/images/yoga.jpg';
import posterWorkshop from '../assets/images/poster-workshop.jpg';
import muuune from '../assets/images/muuune.jpg';
import lifeism from '../assets/images/lifeism.jpg';
import breastCancer from '../assets/images/breast-cancer.jpg';
import shvorenStore from '../assets/images/shvoren-store.jpg';
import fairyland from '../assets/images/fairyland.jpg';
import netevia from '../assets/images/netevia.jpg';
import idmed from '../assets/images/idmed.jpg';
import langco from '../assets/images/langco.jpg';
import amberbitterLab from '../assets/images/amberbitter-lab.jpg';
import kipolSite from '../assets/images/portfolio.jpg';
import museum from '../assets/images/museum.jpg';
import amberbitter from '../assets/images/amberbitter.jpg';
import dao from '../assets/images/eb.jpg';

// To add a project, add an entry: the grid and the filters build themselves.
// group: 'ai' | 'creative' | 'web'. featured: a large card at the top.
// demo and code are optional: put a code link only if the repository is public.
export const projects = [
  {
    id: 'cogni',
    group: 'ai',
    featured: true,
    image: cogni,
    title: { en: 'Cogni Avatar', ru: 'Cogni Avatar' },
    text: {
      en: 'A long-term record of how your mind works: speech, writing, reaction and sleep in one place, compared with your own baseline. With voice input and memory of past conversations.',
      ru: 'Многолетняя картина того, как работает ваш мозг: речь, письмо, реакция и сон в одном месте, в сравнении с вашей собственной нормой. С голосовым вводом и памятью прошлых разговоров.',
    },
    tech: ['Next.js', 'TypeScript', 'LLM', 'RAG', 'Telegram API'],
    demo: 'https://cogniavatar.com',
  },
  {
    id: 'ai-office',
    group: 'ai',
    featured: true,
    image: aiOffice,
    title: { en: 'AI Office', ru: 'AI Office' },
    text: {
      en: 'Upload price lists, spreadsheets and contracts, and AI turns them into a working CRM with products, clients and deals. Claude can work with it through an MCP plugin.',
      ru: 'Загружаете прайсы, таблицы и договоры, а ИИ собирает из них рабочую CRM с продуктами, клиентами и сделками. С ней может работать Claude через MCP-плагин.',
    },
    tech: ['React', 'TypeScript', 'Python', 'MCP', 'Telegram API'],
    demo: 'https://ai-office-assistant.vercel.app',
    code: 'https://github.com/llirikkcoder/aio-claude-plugin',
  },
  {
    id: 'rukami',
    group: 'creative',
    featured: true,
    image: rukami,
    title: { en: 'RUKAMI ("By Hand")', ru: 'РУКАМИ' },
    text: {
      en: 'A 3D game that teaches trades AI will not take: welder, electrician, nurse, cook and more, 19 calls in all. Runs in the browser on a computer or a phone.',
      ru: '3D-игра, которая учит профессиям, которые ИИ не заберёт: сварщик, электрик, медсестра, повар и другие, всего 19 вызовов. Работает в браузере на компьютере и телефоне.',
    },
    tech: ['Three.js', 'WebGL', 'C#', 'Godot', 'Blender'],
    demo: 'https://rukami-game.vercel.app',
  },
  {
    id: 'imaginary-dimension',
    group: 'creative',
    featured: true,
    image: imaginaryDimension,
    title: { en: 'Imaginary Dimension', ru: 'Imaginary Dimension' },
    text: {
      en: 'Website of a creative studio, built like a radio receiver: a dial tunes between sound, digital art and reality. Demos open right on the page.',
      ru: 'Сайт креативной студии, устроенный как радиоприёмник: шкала переключает звук, цифровое искусство и реальность. Демо открываются прямо на странице.',
    },
    tech: ['JavaScript', 'WebGL', 'Canvas', 'Web Audio API'],
    demo: 'https://imaginary-dimension.vercel.app',
  },
  {
    id: 'regulatory-ai',
    group: 'ai',
    image: regulatoryAi,
    title: { en: 'Regulatory AI', ru: 'Regulatory AI' },
    text: {
      en: 'An assistant for regulatory documents: chat over PDF and DOCX files, search for discrepancies, draft replies to the regulator, expert review and an audit trail.',
      ru: 'Ассистент по нормативным документам: чат по PDF и DOCX, поиск расхождений, черновики ответов регулятору, экспертная проверка и журнал действий.',
    },
    tech: ['Agentic RAG', 'pgvector', 'DeepSeek'],
  },
  {
    id: 'breast-cancer',
    group: 'ai',
    image: breastCancer,
    title: { en: 'Breast Cancer Detection', ru: 'Breast Cancer Detection' },
    text: {
      en: 'A computer vision app that marks possible signs of breast cancer on uploaded medical images.',
      ru: 'Приложение с компьютерным зрением: отмечает возможные признаки рака груди на загруженных снимках.',
    },
    tech: ['React', 'Roboflow', 'Computer Vision', 'Railway'],
    demo: 'https://breast-cancer-detection-llirikks-projects.vercel.app/',
  },
  {
    id: 'yoga',
    group: 'ai',
    image: yoga,
    title: { en: 'Yoga in Front of the Camera', ru: 'Йога перед камерой' },
    text: {
      en: 'The webcam compares you with the pose and scores it live. 246 poses and exercises, routine builder, and a tab for learning a dance from a video.',
      ru: 'Веб-камера сравнивает вас с позой и сразу ставит оценку. 246 поз и упражнений, подбор комплекса и вкладка, где можно разучить танец по видео.',
    },
    tech: ['JavaScript', 'MediaPipe', 'Computer Vision'],
    demo: 'https://claude.ai/artifact/5A2e18Ti9jPauGwvDsWAgV',
  },
  {
    id: 'langco',
    group: 'ai',
    image: langco,
    title: { en: 'Lang Coach', ru: 'Lang Coach' },
    text: {
      en: 'OpenAI integration that writes exercises for a language school.',
      ru: 'Интеграция с OpenAI, которая составляет упражнения для языковой школы.',
    },
    tech: ['Next.js', 'OpenAI API', 'SCSS'],
    demo: 'https://lang-coach.com/ai',
  },
  {
    id: 'avdk',
    group: 'creative',
    image: avdk,
    title: { en: 'AVDK', ru: 'AVDK' },
    text: {
      en: 'A live audiovisual system for performances. Visuals follow the music and take orders from Ableton Live, a controller or a mouse.',
      ru: 'Аудиовизуальная система для живых выступлений. Графика идёт за музыкой и слушается Ableton Live, контроллера или мыши.',
    },
    tech: ['vvvv gamma', 'C#', 'SDSL', 'OSC', 'Ableton Live'],
  },
  {
    id: 'poster-workshop',
    group: 'creative',
    image: posterWorkshop,
    title: { en: 'Poster Workshop', ru: 'Мастерская постеров' },
    text: {
      en: 'A browser editor with sixteen poster layouts that exports to SVG and PDF. A stage version moves to music.',
      ru: 'Редактор в браузере: шестнадцать макетов постеров с выгрузкой в SVG и PDF. Сценическая версия двигается под музыку.',
    },
    tech: ['JavaScript', 'SVG', 'vvvv gamma', 'C#'],
    demo: 'https://imaginary-dimension.vercel.app/demo/posters/index.html',
  },
  {
    id: 'muuune',
    group: 'creative',
    image: muuune,
    title: { en: 'MUUUNE', ru: 'MUUUNE' },
    text: {
      en: 'A digital lunar ritual: ambient music and WebGL visuals driven by live NOAA space weather data and the phases of the Moon.',
      ru: 'Цифровой лунный ритуал: эмбиент и WebGL-графика, которыми управляют живые данные NOAA о космической погоде и фазы Луны.',
    },
    tech: ['Next.js', 'WebGL', 'Web Audio API', 'NOAA API'],
    demo: 'https://muuune.com/',
  },
  {
    id: 'lifeism',
    group: 'creative',
    image: lifeism,
    title: { en: 'Lifeism', ru: 'Lifeism' },
    text: {
      en: 'Four places to walk through in the browser, drawn entirely by shaders. A study after a work by Tykra.',
      ru: 'Четыре места, по которым можно пройтись в браузере, целиком нарисованы шейдерами. Этюд по работе Tykra.',
    },
    tech: ['WebGL 2', 'GLSL', 'Ray marching'],
    demo: 'https://imaginary-dimension.vercel.app/demo/lifeism/index.html',
  },
  {
    id: 'shvoren',
    group: 'web',
    image: shvorenStore,
    title: { en: 'Viktoria Shvoren', ru: 'Виктория Шворень' },
    text: {
      en: 'Gallery and online store of the artist Viktoria Shvoren, with custom orders, gift certificates and payments.',
      ru: 'Галерея и интернет-магазин художницы Виктории Шворень: картины на заказ, сертификаты и оплата.',
    },
    tech: ['React', 'Three.js', 'GSAP', 'PayPal', 'YooKassa'],
    demo: 'https://www.shvoren.com',
  },
  {
    id: 'fairyland',
    group: 'web',
    image: fairyland,
    title: { en: 'FairyLand', ru: 'FairyLand' },
    text: {
      en: 'Web application of an AR game platform with routes, stories and rewards.',
      ru: 'Веб-приложение платформы AR-игр с маршрутами, историями и наградами.',
    },
    tech: ['Next.js', 'GraphQL', 'MobX', 'SCSS'],
    demo: 'https://fairyland.world/',
  },
  {
    id: 'netevia',
    group: 'web',
    image: netevia,
    title: { en: 'Netevia', ru: 'Netevia' },
    text: { en: 'Banking web application.', ru: 'Банковское веб-приложение.' },
    tech: ['React', 'Redux', 'Tailwind'],
    demo: 'https://netevia.surge.sh/',
  },
  {
    id: 'idmed',
    group: 'web',
    image: idmed,
    title: { en: 'Idmed', ru: 'Айдимед' },
    text: {
      en: 'Website of a private medical clinic, with content managed in Sanity.',
      ru: 'Сайт частной клиники, контент которого редактируется в Sanity.',
    },
    tech: ['Next.js', 'Sanity', 'Tailwind'],
    demo: 'https://www.idmed-clinic.ru/',
  },
  {
    id: 'amberbitter-lab',
    group: 'web',
    image: amberbitterLab,
    title: { en: 'Amberbitter Lab', ru: 'Лаборатория Amberbitter' },
    text: {
      en: 'Website and blog of an amber bitters brand, with 3D and animation.',
      ru: 'Сайт и блог бренда янтарных биттеров с 3D и анимацией.',
    },
    tech: ['Next.js', 'Sanity', 'Three.js', 'Framer Motion'],
    demo: 'https://amber-sanity-blog.vercel.app/',
  },
  {
    id: 'kipol-site',
    group: 'web',
    image: kipolSite,
    title: { en: 'KIPOL promo site', ru: 'Промо-сайт KIPOL' },
    text: {
      en: 'My own audiovisual promo site with 3D physics.',
      ru: 'Мой аудиовизуальный промо-сайт с 3D-физикой.',
    },
    tech: ['React', 'Three.js', 'Physics'],
    demo: 'http://kipol-site.surge.sh/',
    code: 'https://gitlab.com/llirikk/kipol_site',
  },
  {
    id: 'museum',
    group: 'web',
    image: museum,
    title: { en: 'Museum website', ru: 'Сайт музея' },
    text: { en: 'An animated website for a museum.', ru: 'Сайт музея с анимацией.' },
    tech: ['React', 'React Motion'],
    demo: 'https://amk_fso_kpl.surge.sh/',
    code: 'https://gitlab.com/llirikk/amk-fso_kpl',
  },
  {
    id: 'amberbitter',
    group: 'web',
    image: amberbitter,
    title: { en: 'AmberBitter landing', ru: 'Лендинг AmberBitter' },
    text: { en: 'Landing page for a drink.', ru: 'Посадочная страница напитка.' },
    tech: ['React', 'Three.js', 'GSAP'],
    demo: 'https://amberbitter.surge.sh/',
    code: 'https://github.com/llirikkcoder/amberbitter-landing',
  },
  {
    id: 'dao',
    group: 'web',
    image: dao,
    title: { en: 'DAO concept', ru: 'Концепт DAO' },
    text: {
      en: 'First screen with an animated 3D model.',
      ru: 'Первый экран с анимированной 3D-моделью.',
    },
    tech: ['JavaScript', 'Three.js', 'CSS'],
    demo: 'https://flourishing-dodol-d12c3b.netlify.app/',
    code: 'https://github.com/llirikkcoder/html_dao',
  },
];
