import Link from "../../../components/Link";
import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";

/**
 * Kurzfassung der Datenschutzerklärung auf Russisch. Maßgeblich ist app/[lang]/datenschutz/page.tsx:
 * Ändert sich dort ein Dienst (Hosting, Mail, Tracking), hier nachziehen. Nichts behaupten, was dort nicht steht.
 */
export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "/datenschutz",
  title: "Конфиденциальность и данные",
  description: "Какие данные обрабатывает сайт BrandWerkX, зачем они нужны и какие у вас есть права. Краткая версия на русском языке.",
  noindex: true,
  languages: { de: "/de/datenschutz", en: "/en/datenschutz", ru: "/ru/datenschutz", "x-default": "/de/datenschutz" },
});

const STAND = "декабрь 2026 года";

export default function RuDatenschutzPage() {
  return (
    <div className="v3">
      <div className="v3-wrap v3-legal">
        <span className="v3-mono">DSGVO</span>
        <h1>Конфиденциальность и данные</h1>
        <p className="v3-mono stand">Редакция: {STAND}</p>

        <section>
          <h2>Кто отвечает за данные</h2>
          <div>
            <p>BrandWerkX, владелец Заур Хатуев (Zaur Hatuev)<br /><span lang="de">Steiner Ring 64, 82538 Geretsried</span><br />Телефон: <a href="tel:+491728471641">+49 172 8471641</a><br />Эл. почта: <a href="mailto:zaur@brandwerkx.de">zaur@brandwerkx.de</a></p>
          </div>
        </section>

        <section>
          <h2>Коротко</h2>
          <div>
            <ul>
              <li>Сайт <strong>не ставит cookie</strong> и <strong>не отслеживает</strong> посетителей.</li>
              <li>Шрифты загружаются прямо с этого сайта, связи с Google Fonts нет.</li>
              <li>Когда вы открываете страницу, обрабатываются технические данные, например ваш IP-адрес. Всё остальное я обрабатываю, только если вы мне пишете, и только чтобы ответить на вашу заявку.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2>Открытие сайта</h2>
          <div>
            <p>Сайт размещён у компании <strong>Cloudflare</strong> (США). Когда вы открываете страницу, Cloudflare обрабатывает технические данные, например IP-адрес, дату и время. Это нужно, чтобы показать сайт и защитить его от атак.</p>
          </div>
        </section>

        <section>
          <h2>Форма, телефон, почта и мессенджеры</h2>
          <div>
            <p>Всё, что вы пишете в форме, приходит мне по электронной почте: через сервис <strong>Resend</strong> (США) в мой почтовый ящик в <strong>Google</strong>. Эти данные нужны мне только для ответа на вашу заявку.</p>
            <p>Если вы указали адрес эл. почты, на него автоматически придёт подтверждение.</p>
            <p>Чтобы защититься от спама, сайт в течение 10&nbsp;минут считает заявки по контрольной сумме вашего IP-адреса. Ещё он проверяет, как долго была открыта форма и пришла ли заявка с этого сайта. Если заявка похожа на спам, подтверждение не отправляется.</p>
            <p>Если вы звоните или пишете мне на почту, в WhatsApp или Telegram, я использую ваши данные, только чтобы вам ответить, и удаляю их, когда вопрос решён, если закон не требует хранить их дольше.</p>
            <p>Ссылки на WhatsApp и Telegram ведут на сторонние сервисы. Пока вы на них не нажали, туда ничего не передаётся. Если вы пишете мне там, ваши данные обрабатывает и сам сервис. WhatsApp может передавать данные компании Meta в США. Если вы этого не хотите, звоните, пишите на почту или через форму.</p>
          </div>
        </section>

        <section>
          <h2>Вывеска и эскиз на главной странице</h2>
          <div>
            <p>На главной странице можно ввести название, город и сферу своего бизнеса и сразу увидеть вывеску и эскиз сайта. Название можно ввести и внизу других страниц, тогда главная страница откроется уже с ним. Название и город остаются в вашем браузере, пока вы сами что-нибудь не отправите: форму, сообщение в WhatsApp, письмо или ссылку на эскиз. Когда страница распознаёт вашу сферу, браузер загружает с этого сайта подходящие картинки и 3D-данные. По именам этих файлов можно понять сферу, но не название и не город.</p>
          </div>
        </section>

        <section>
          <h2>Ваши права</h2>
          <div>
            <p>В любой момент у вас есть право:</p>
            <ul>
              <li>узнать, какие ваши данные у меня хранятся (ст.&nbsp;15&nbsp;DSGVO)</li>
              <li>исправить неверные данные (ст.&nbsp;16&nbsp;DSGVO)</li>
              <li>удалить данные (ст.&nbsp;17&nbsp;DSGVO)</li>
              <li>ограничить их обработку (ст.&nbsp;18&nbsp;DSGVO)</li>
              <li>получить их в формате, удобном для переноса (ст.&nbsp;20&nbsp;DSGVO)</li>
              <li>возразить против обработки (ст.&nbsp;21&nbsp;DSGVO)</li>
            </ul>
            <p><strong>Право на возражение: если я обрабатываю данные на основании ст.&nbsp;6 п.&nbsp;1 лит.&nbsp;f DSGVO, вы можете в любой момент возразить против этого по причинам, связанным с вашей особой ситуацией (ст.&nbsp;21&nbsp;DSGVO).</strong></p>
            <p>Достаточно написать мне в свободной форме, контакты указаны выше. Кроме того, вы можете подать жалобу в надзорное ведомство, например в Баварское ведомство по надзору за защитой данных: <span lang="de">Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach</span>.</p>
          </div>
        </section>

        <section>
          <h2>Полный текст на немецком</h2>
          <div>
            <p>Это краткая версия на русском языке. Юридическую силу имеет немецкий текст. Он подробнее, там указаны и правовые основания, и сроки хранения: <Link href="/de/datenschutz" lang="de" hrefLang="de">Datenschutzerklärung</Link>.</p>
            <p>Данные о владельце сайта: <Link href="/de/impressum" lang="de" hrefLang="de">Impressum</Link>.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
