// Woerter, die nur die Buehne „Der Weg deines Kunden“ selbst auf die Seite schreibt, auf Russisch. Aufbau in allen Sprachen gleich. Im Code: import { WEG } from '#weg'
import { wo } from './ru.js';
import { ohneDoppelt } from '../basis.js';
const klein = (w) => (/^[А-ЯЁA-Z][а-яёa-z]/.test(w) ? w[0].toLowerCase() + w.slice(1) : w);      // „Чистка фильтра DPF“ behaelt DPF
export const WEG = {
  bitte: 'Выберите', auf: 'Готово', zu: 'Изменить',
  suchen: ([a, b], muster) => `${muster ? 'Например, маляр: ' : ''}одни ищут «${a}», другие «${b}».`.replace(/^./, (z) => z.toUpperCase()), suchenOhne: 'Одни ищут вашу профессию, другие отдельную услугу.',
  ohneName: 'Как называется ваш бизнес? Название появится на эскизе.', frage: (n) => `Чем занимается «${n}»?`, skizze: 'Это первый эскиз вашего сайта.', wer: (n, g, o) => { const w = ohneDoppelt(n, g || '', '')[0]; return `${n}${w ? `, ${klein(w)}` : ''}${wo(o) ? ` ${wo(o)}` : `, ${o}`}`; },
  frei: 'Дорога к вам <span>свободна</span>', freiAnsage: 'Дорога к вам свободна. На крыше вашего здания стоит первый эскиз вашего сайта.', zukurz: 'Тяните дальше, до главной дороги',
  titel: (n) => (n ? `Первый эскиз сайта «${n}»` : 'Первый эскиз сайта'), kopiert: 'Ссылка скопирована. Её можно вставить и отправить', kopierSelbst: 'Скопируйте ссылку из адресной строки',
  bewegung: ['Без анимации', 'Включить анимацию'], bewegt: ['Анимация включена', 'Анимация выключена'], nr: (i, n) => `${i} из ${n}`, weiter: 'Дальше', zumPreis: 'К цене',
  mast: [['Сайт, один раз', '1.500', '€'], ['Обязательная абонплата', '0', '€'], ['Сопровождение', '69', '€ в мес.']],
  finger: ['ВАШ', 'САЙТ'],
  bild: '-ru',
};
