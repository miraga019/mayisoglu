/* MayisOglu – popups: Impressum, privacy, terms, cookie settings */
(function(){
'use strict';
/* >>> Fill in the company data here. Empty fields are shown as [...] <<< */
var DIRECTOR='', COURT='', HRB='', VAT='';

var v=function(x){return x||'[bitte ergänzen]'};
var ADR='MayisOglu GmbH\nAusleger 49a\n50374 Erftstadt\nDeutschland';
var CON='+491522 2102222\ninfo@mayisoglu.de';
var LDI='LDI Nordrhein-Westfalen (www.ldi.nrw.de)';
var T={
de:{n:['Impressum','Datenschutz','AGB','Cookie-Einstellungen'],close:'Schließen',save:'Auswahl speichern',map:'Google Maps laden',more:'Datenschutzhinweise lesen',note:'',
i:[['Angaben gemäß § 5 DDG',ADR],['Vertreten durch','Geschäftsführer: '+v(DIRECTOR)],['Kontakt',CON],['Handelsregister','Registergericht: '+v(COURT)+'\nRegisternummer: HRB '+v(HRB)]],vat:'Umsatzsteuer-ID',
p:[['Verantwortlicher',ADR+'\n'+CON],['Hosting','Beim Aufruf der Website verarbeitet der Hosting-Anbieter technische Daten (z. B. IP-Adresse, Zeitpunkt, Browser), um die Seite sicher auszuliefern (Art. 6 Abs. 1 lit. f DSGVO).'],['Formulare','Ihre Angaben aus Anfrage- und Bewerbungsformularen werden über den Dienst Web3Forms per E-Mail an uns übermittelt. Dabei kann eine Verarbeitung außerhalb der EU stattfinden. Wir nutzen die Daten nur zur Bearbeitung Ihrer Anfrage oder Bewerbung (Art. 6 Abs. 1 lit. a und b DSGVO).'],['Google Fonts','Schriftarten werden von Servern von Google geladen. Dabei wird Ihre IP-Adresse an Google übertragen, gegebenenfalls auch in die USA.'],['Google Maps','Die Karte wird erst geladen, wenn Sie zustimmen (Art. 6 Abs. 1 lit. a DSGVO). Dann erhält Google unter anderem Ihre IP-Adresse. Die Zustimmung können Sie in den Cookie-Einstellungen widerrufen.'],['Speicherdauer','Wir löschen Daten, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungsfristen bestehen. Bewerbungsunterlagen abgelehnter Bewerber löschen wir in der Regel nach sechs Monaten.'],['Ihre Rechte','Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Widerruf einer Einwilligung. Beschwerden sind bei der '+LDI+' möglich.']],
a:[['Geltung','Diese Bedingungen gelten für Transport-, Umzugs-, Lager-, Reinigungs- und Abbruchleistungen der MayisOglu GmbH.'],['Angebot und Vertrag','Anfragen über die Website sind unverbindlich. Ein Vertrag kommt erst durch unsere Bestätigung in Textform oder die Ausführung des Auftrags zustande.'],['Pflichten des Kunden','Der Kunde macht vollständige und richtige Angaben, sorgt für Zugang zum Einsatzort und weist auf gefährliche oder besonders empfindliche Güter hin.'],['Preise und Zahlung','Es gelten die im Angebot genannten Preise und Zahlungsfristen. Zusätzliche Leistungen werden nach Absprache berechnet.'],['Haftung','Es gelten die gesetzlichen Vorschriften, für Transport und Umzug insbesondere die §§ 407 ff. HGB. Schäden sind möglichst sofort und innerhalb der gesetzlichen Fristen anzuzeigen.'],['Recht','Es gilt deutsches Recht. Zwingende Verbraucherschutzvorschriften bleiben unberührt.']],
c:'Diese Website setzt keine Werbe- oder Analyse-Cookies. Sprache, Farbmodus und Ihre Kartenauswahl werden nur in Ihrem Browser gespeichert.',c1:'Notwendige Speicherung (immer aktiv)',c2:'Externe Inhalte: Google Maps'},
en:{n:['Legal notice','Privacy policy','Terms and conditions','Cookie settings'],close:'Close',save:'Save choice',map:'Load Google Maps',more:'Read the privacy policy',note:'Translation for information; the German version is authoritative.',
i:[['Information under § 5 DDG (German Digital Services Act)',ADR],['Represented by','Managing director: '+v(DIRECTOR)],['Contact',CON],['Commercial register','Court: '+v(COURT)+'\nNumber: HRB '+v(HRB)]],vat:'VAT ID',
p:[['Controller',ADR+'\n'+CON],['Hosting','When you visit the site, the hosting provider processes technical data (e.g. IP address, time, browser) to deliver the site securely (Art. 6(1)(f) GDPR).'],['Forms','Data from the enquiry and application forms is emailed to us through the Web3Forms service and may be processed outside the EU. We use it only to handle your enquiry or application (Art. 6(1)(a) and (b) GDPR).'],['Google Fonts','Fonts are loaded from Google servers. Your IP address is sent to Google, possibly also to the USA.'],['Google Maps','The map loads only if you agree (Art. 6(1)(a) GDPR). Google then receives your IP address, among other data. You can withdraw consent in the cookie settings.'],['Retention','We delete data once it is no longer needed and no legal retention period applies. Documents of rejected applicants are usually deleted after six months.'],['Your rights','Access, rectification, erasure, restriction, data portability, objection and withdrawal of consent. You may complain to '+LDI+'.']],
a:[['Scope','These terms apply to transport, moving, storage, cleaning and demolition services of MayisOglu GmbH.'],['Offer and contract','Enquiries via the website are non-binding. A contract is formed only by our confirmation in text form or by carrying out the order.'],['Customer duties','The customer gives complete and correct information, provides access to the site and points out dangerous or especially fragile goods.'],['Prices and payment','The prices and payment terms in the offer apply. Extra services are charged by agreement.'],['Liability','Statutory rules apply, for transport and moving in particular §§ 407 ff. of the German Commercial Code. Report damage immediately where possible and within the legal deadlines.'],['Law','German law applies. Mandatory consumer protection rules remain unaffected.']],
c:'This website uses no advertising or analytics cookies. Language, colour mode and your map choice are stored only in your browser.',c1:'Necessary storage (always on)',c2:'External content: Google Maps'},
ru:{n:['Выходные данные','Политика конфиденциальности','Условия оказания услуг','Настройки cookie'],close:'Закрыть',save:'Сохранить выбор',map:'Загрузить Google Maps',more:'Читать о защите данных',note:'Перевод для ознакомления; юридически значима немецкая версия.',
i:[['Сведения согласно § 5 DDG',ADR],['Представитель','Директор: '+v(DIRECTOR)],['Контакты',CON],['Торговый реестр','Суд: '+v(COURT)+'\nНомер: HRB '+v(HRB)]],vat:'Номер НДС',
p:[['Ответственный за обработку',ADR+'\n'+CON],['Хостинг','При посещении сайта хостинг-провайдер обрабатывает технические данные (IP-адрес, время, браузер) для безопасной работы сайта (ст. 6(1)(f) GDPR).'],['Формы','Данные из форм запроса и заявки передаются нам по эл. почте через сервис Web3Forms и могут обрабатываться за пределами ЕС. Мы используем их только для обработки запроса или заявки (ст. 6(1)(a) и (b) GDPR).'],['Google Fonts','Шрифты загружаются с серверов Google. Ваш IP-адрес передаётся Google, возможно и в США.'],['Google Maps','Карта загружается только с вашего согласия (ст. 6(1)(a) GDPR). Тогда Google получает, в частности, ваш IP-адрес. Согласие можно отозвать в настройках cookie.'],['Срок хранения','Мы удаляем данные, когда они больше не нужны и нет обязательных сроков хранения. Документы отклонённых кандидатов обычно удаляются через шесть месяцев.'],['Ваши права','Доступ, исправление, удаление, ограничение, перенос данных, возражение и отзыв согласия. Жалобу можно подать в '+LDI+'.']],
a:[['Область действия','Условия распространяются на услуги перевозки, переезда, хранения, уборки и демонтажа MayisOglu GmbH.'],['Предложение и договор','Запросы через сайт ни к чему не обязывают. Договор заключается после нашего письменного подтверждения или выполнения заказа.'],['Обязанности клиента','Клиент даёт полные и верные сведения, обеспечивает доступ к объекту и предупреждает об опасных или хрупких грузах.'],['Цены и оплата','Действуют цены и сроки оплаты из предложения. Дополнительные услуги оплачиваются по согласованию.'],['Ответственность','Действуют нормы закона, для перевозок и переездов — в частности §§ 407 и далее Торгового кодекса Германии. О повреждениях следует сообщать сразу и в установленные законом сроки.'],['Право','Применяется право Германии. Обязательные нормы защиты потребителей сохраняются.']],
c:'Сайт не использует рекламные и аналитические cookie. Язык, цветовая тема и выбор по карте сохраняются только в вашем браузере.',c1:'Необходимое хранение (всегда включено)',c2:'Внешний контент: Google Maps'},
az:{n:['Hüquqi məlumatlar (Impressum)','Məxfilik siyasəti','İstifadə şərtləri','Cookie ayarları'],close:'Bağla',save:'Seçimi yadda saxla',map:'Google Maps-i yüklə',more:'Məxfilik siyasətini oxu',note:'Tərcümə məlumat üçündür; hüquqi qüvvəyə malik olan alman versiyasıdır.',
i:[['§ 5 DDG üzrə məlumat',ADR],['Təmsil edən','Direktor: '+v(DIRECTOR)],['Əlaqə',CON],['Ticarət reyestri','Məhkəmə: '+v(COURT)+'\nNömrə: HRB '+v(HRB)]],vat:'ƏDV nömrəsi',
p:[['Məlumatlara görə məsul',ADR+'\n'+CON],['Hostinq','Sayta daxil olduqda hostinq provayderi saytın təhlükəsiz işləməsi üçün texniki məlumatları (IP ünvanı, vaxt, brauzer) emal edir (GDPR m. 6(1)(f)).'],['Formalar','Sorğu və müraciət formalarındakı məlumatlar Web3Forms xidməti vasitəsilə bizə e-poçtla göndərilir və Aİ-dən kənarda emal oluna bilər. Onlardan yalnız sorğu və ya müraciətinizi cavablandırmaq üçün istifadə edirik (GDPR m. 6(1)(a) və (b)).'],['Google Fonts','Şriftlər Google serverlərindən yüklənir. IP ünvanınız Google-a, o cümlədən ABŞ-a ötürülə bilər.'],['Google Maps','Xəritə yalnız razılığınızla yüklənir (GDPR m. 6(1)(a)). Bu zaman Google IP ünvanınızı və digər məlumatları alır. Razılığı Cookie ayarlarında geri götürə bilərsiniz.'],['Saxlama müddəti','Məlumatlar artıq lazım olmadıqda və qanuni saxlama müddəti olmadıqda silinir. Qəbul edilməyən namizədlərin sənədləri adətən altı aydan sonra silinir.'],['Hüquqlarınız','Məlumat almaq, düzəltmək, sildirmək, emalı məhdudlaşdırmaq, köçürmək, etiraz etmək və razılığı geri götürmək. '+LDI+' orqanına şikayət edə bilərsiniz.']],
a:[['Tətbiq sahəsi','Bu şərtlər MayisOglu GmbH-nin daşıma, köçürmə, anbar, təmizlik və söküntü xidmətlərinə aiddir.'],['Təklif və müqavilə','Sayt vasitəsilə göndərilən sorğular öhdəlik yaratmır. Müqavilə yalnız yazılı təsdiqimizlə və ya sifarişin icrası ilə bağlanır.'],['Müştərinin vəzifələri','Müştəri tam və düzgün məlumat verir, obyektə girişi təmin edir, təhlükəli və ya xüsusilə kövrək əşyaları bildirir.'],['Qiymət və ödəniş','Təklifdə göstərilən qiymət və ödəniş müddəti tətbiq olunur. Əlavə xidmətlər razılaşma əsasında hesablanır.'],['Məsuliyyət','Qanunvericilik tətbiq olunur, daşıma və köçürmə üçün xüsusilə Almaniya Ticarət Məcəlləsinin §§ 407 və sonrakı maddələri. Zərər dərhal və qanuni müddətdə bildirilməlidir.'],['Hüquq','Alman hüququ tətbiq olunur. İstehlakçı hüquqlarının məcburi normaları qüvvədə qalır.']],
c:'Sayt reklam və ya analitika cookie-lərindən istifadə etmir. Dil, rəng rejimi və xəritə seçiminiz yalnız brauzerinizdə saxlanılır.',c1:'Zəruri yaddaş (həmişə aktiv)',c2:'Xarici məzmun: Google Maps'}};

var root=document.documentElement;
function t(){return T[root.lang]||T.de}
function get(){try{return localStorage.getItem('maps')==='1'}catch(e){return false}}
function put(on){try{localStorage.setItem('maps',on?'1':'0')}catch(e){}}
function el(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}

var css=el('style','.lg{width:min(720px,94vw);max-height:86vh;max-height:86dvh;margin:auto;padding:0;border:0;border-radius:14px;background:var(--bg,#fff);color:var(--ink,#17241a);box-shadow:0 24px 60px #0008;font:400 16px/1.55 Barlow,Arial,sans-serif;text-align:left}.lg[open]{display:flex;flex-direction:column}.lg::backdrop{background:#000a}.lg header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid #8884;background:none;box-shadow:none;position:static}.lg h2{margin:0;padding:0;border:0;font-size:1.35rem;color:inherit}.lg h4{margin:16px 0 4px;font-size:1.05rem}.lg .lgb{overflow:auto;padding:4px 20px 22px;overscroll-behavior:contain}.lg p{margin:0;white-space:pre-line;overflow-wrap:break-word}.lg label{display:flex;flex-direction:row;gap:10px;align-items:center;margin-top:14px}.lg input{width:18px;height:18px;flex:none}.lg button{width:auto;min-width:42px;min-height:42px;margin:0;padding:6px 16px;border:1px solid #2f7d1c;border-radius:8px;background:#2f7d1c;color:#fff;font:600 1rem Barlow,Arial,sans-serif;cursor:pointer}.lg .lgs{margin-top:18px}.fbot [role=button],.lgf button{cursor:pointer;text-decoration:underline;text-underline-offset:3px}.lgf{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;padding:14px}.lgf button,.lgm{background:none;border:0;color:inherit;font:inherit;width:auto;height:auto}.lgm{display:block;padding:0;margin:4px 0;text-decoration:underline;cursor:pointer;grid-column:1/-1;text-align:left}.lgf .rip,.lg .rip{display:none}@media(max-width:600px){.lg{width:100vw;max-width:100vw;height:100%;max-height:100dvh;border-radius:0}}');
document.head.appendChild(css);
var d=el('dialog','','lg');document.body.appendChild(d);
d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.addEventListener('close',function(){root.style.overflow=''});

function open(k){
  var L=t();d.textContent='';
  var h=el('header'),x=el('button','✕');x.type='button';x.setAttribute('aria-label',L.close);x.onclick=function(){d.close()};
  h.append(el('h2',L.n[k]),x);var b=el('div','','lgb');d.append(h,b);
  if(L.note&&k<3)b.append(el('p',L.note));
  if(k<3){
    var list=[L.i,L.p,L.a][k].slice();if(k===0&&VAT)list.push([L.vat,VAT]);
    list.forEach(function(s){b.append(el('h4',s[0]),el('p',s[1]))});
  }else{
    b.append(el('p',L.c));
    var box=function(text,on,fixed){var l=el('label'),c=el('input');c.type='checkbox';c.checked=on;c.disabled=fixed;l.append(c,el('span',text));b.append(l);return c};
    box(L.c1,true,true);var m=box(L.c2,get(),false);
    var s=el('button',L.save,'lgs');s.type='button';s.onclick=function(){var was=get();put(m.checked);d.close();if(was&&!m.checked)location.reload();else maps()};b.append(s);
  }
  root.style.overflow='hidden';d.showModal();b.scrollTop=0;
}

/* Google Maps is only loaded after consent */
function maps(){
  document.querySelectorAll('.fmap').forEach(function(box){
    var f=box.querySelector('iframe'),btn=box.querySelector('.lgmap');if(!f)return;
    if(get()){if(!f.src)f.src=f.dataset.src;f.style.display='';if(btn)btn.remove();return}
    f.style.display='none';
    if(!btn){btn=el('button','','lgmap btn');btn.type='button';btn.onclick=function(){put(true);maps()};box.appendChild(btn)}
    btn.textContent=t().map;
  });
}

var links=[].slice.call(document.querySelectorAll('.fbot span')).slice(1);
links.forEach(function(s,k){s.setAttribute('role','button');s.tabIndex=0;s.onclick=function(){open(k)};
  s.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(k)}}});

var own=[];
if(!links.length){var bar=el('div','','lgf');[0,1,2,3].forEach(function(k){var a=el('button');a.type='button';a.onclick=function(){open(k)};bar.append(a);own.push(a)});document.body.appendChild(bar)}

var more=[].slice.call(document.querySelectorAll('form [name="Privacy"]')).map(function(c){var a=el('button','','lgm full');a.type='button';a.onclick=function(){open(1)};c.closest('label').after(a);return a});

function lang(){var L=t();own.forEach(function(a,k){a.textContent=L.n[k]});more.forEach(function(a){a.textContent=L.more});maps()}
lang();
new MutationObserver(lang).observe(root,{attributes:true,attributeFilter:['lang']});
})();
