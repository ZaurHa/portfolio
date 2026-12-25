// Woerter, die nur die Buehne „Nach Maß“ („По мерке“) selbst schreibt oder auf Flaechen malt, auf Russisch. Aufbau wie mass.de.js.
import { inOrt } from './ru.js';
export const MASS = {
  proben: 'СайтпомеркеёщÄßäöü€',
  druck: 'Сайты по мерке', ruf: 'Заур +49 172 8471641', ich: 'Заур Хатуев',
  gruss: 'Здравствуйте, Заур! Хочу сайт для своего бизнеса.', grussName: (n) => `Здравствуйте, Заур! Это ${n}. Мне нужен сайт.`,
  grussSkizze: (n, was) => `Здравствуйте, Заур! Это ${n}. На вашем сайте уже есть первый эскиз для моего бизнеса${was ? ` (${was})` : ''}. Можем это обсудить?`, wasWo: (art, ort) => inOrt(art, ort),
  betreff: 'Новый сайт', betreffName: (n) => `Новый сайт: ${n}`,
  waehlen: 'Выберите', anderes: 'Другое', fehlt: 'Напишите здесь название вашего бизнеса.',
  da: (n, titel) => `Первый эскиз готов. ${n}: ${titel}.`, skizzeVon: (n, titel) => (n ? `Эскиз сайта. ${n}: ${titel}` : `Эскиз вашего сайта: ${titel}`),
  datei: 'eskiz', teilen: 'Так мог бы выглядеть наш сайт.',
  fuer: 'Первый эскиз сайта:', wer: 'Заур Хатуев, сайты по мерке, Герецрид', telefon: '+49 172 8471641',
  suchen: ['ламинирование ресниц', 'покрасить фасад', 'перевозка пианино', 'замена тормозов'], zitat: (n) => `«${n}»`,
  stand: (n, alle) => `${n} из ${alle}`, weiter: 'Дальше', vorn: 'Сначала', weiterLang: 'К следующему сайту',
};
