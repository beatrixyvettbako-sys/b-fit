// Șabloanele B-Fit (generate din Planuri de Antrenament Personalizate nou.xlsx). Se copiază la Plan nou; nu se salvează în bază.
// Exercițiile au în plus mușchii vizați (muschi) și tipul notării (tip: kg, rep, sec, circuit, min).
const SABLOANE_PLAN = [{"id":"bfit-2-zile","nr_zile":2,"tip":"Full Body Split","focus":"Toate grupele musculare majore","titlu":"Full Body Split · 2 zile pe săptămână","subtitlu":"2 sesiuni / săpt (48-72h pauză) · Toate grupele musculare majore","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Full Body A): Luni sau Marți. Tempo controlat pe coborâre\n- Ziua 2 (Full Body B): Joi sau Vineri. Recuperare 48h după Ziua 1"}],"sesiuni":[{"titlu":"Ziua 1: Full Body A (Focus Glutes, Cvadriceps & Spate)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Biceps Femural","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpi la nivelul umerilor, tibii verticale la vârf, bărbia în piept; 1 sec contracție maximă voluntară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet (Fesieri, Erectori, Spate)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Tălpi la lățimea șoldurilor, bară la 2-3 cm de tibii, priză pronată, bracing abdominal, menține bara lipită de picioare, blochează la verticală strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Full Body B (Lanț Posterior, Femurali, Spate & Brațe)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Biceps Femural","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Picioare la lățimea șoldurilor, bară lipită de tibii, privire neutră, bracing profund, împinge prin călcâie și strânge fesierii fără hiperextensie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (gantere)","muschi":"Biceps Femural, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Biceps Femural","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Biceps Femural (Semitendinos, Semimembranos)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Crunch: flexie exclusiv din torace cu expirare completă. Ridicări: basculare a bazinului fără elan din șolduri, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-2-zile-ciclu","nr_zile":2,"tip":"Full Body + Upper/Lower","focus":"Ciclu de 2 săptămâni, alternat","titlu":"Full Body + Upper/Lower · 2 zile, ciclu de 2 săptămâni","subtitlu":"2 sesiuni / săpt (48-72h pauză) · Ciclu de 2 săptămâni: Full Body, apoi Upper/Lower","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânilor","continut":"- Săptămâna 1: Full Body A (Luni sau Marți) și Full Body B (Joi sau Vineri)\n- Săptămâna 2: Upper Body A (Luni sau Marți) și Lower Body A (Joi sau Vineri)\n- Apoi ciclul se reia de la Săptămâna 1, cu greutăți puțin mai mari unde execuția a fost corectă"}],"sesiuni":[{"titlu":"Săpt. 1 · Ziua 1: Full Body A (Focus Glutes, Cvadriceps & Spate)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Biceps Femural","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpi la nivelul umerilor, tibii verticale la vârf, bărbia în piept; 1 sec contracție maximă voluntară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet (Fesieri, Erectori, Spate)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Tălpi la lățimea șoldurilor, bară la 2-3 cm de tibii, priză pronată, bracing abdominal, menține bara lipită de picioare, blochează la verticală strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Săpt. 1 · Ziua 2: Full Body B (Lanț Posterior, Femurali, Spate & Brațe)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Biceps Femural","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Picioare la lățimea șoldurilor, bară lipită de tibii, privire neutră, bracing profund, împinge prin călcâie și strânge fesierii fără hiperextensie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (gantere)","muschi":"Biceps Femural, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Biceps Femural","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Biceps Femural (Semitendinos, Semimembranos)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Crunch: flexie exclusiv din torace cu expirare completă. Ridicări: basculare a bazinului fără elan din șolduri, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Săpt. 2 · Ziua 1: Upper Body A (Spate & Brațe + Piept)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet (Fesieri, Dorsali, Trapez)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Spatele neutru, aer în abdomen (bracing), bara glisează aproape de picioare, blochează la verticală fără arcuire lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage spre claviculă ducând coatele în jos și spre spate, apropie ferm omoplații.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, răsucește palma spre exterior la vârf, coatele rămân fixe și orientate spre sol.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele imobilizate, extinde antebrațele în jos și depărtează sfoara spre exterior la final, pauză 1 sec la blocare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Săpt. 2 · Ziua 2: Lower Body A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Vârfuri orientate spre exterior la 15-30°, tempo excentric 3 secunde, pieptul sus și spatele perfect drept pe tot parcursul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Biceps Femural","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați pe marginea băncii, tălpi la lățimea umerilor, 1 sec contracție voluntară la extensie maximă, coborâre controlată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-3-zile","nr_zile":3,"tip":"Lower-Upper-Lower","focus":"Fesieri, Picioare, Trunchi","titlu":"Lower-Upper-Lower · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt (O zi pauză) · Fesieri, Picioare, Trunchi","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Lower Body A): Luni. Activare optimă a lanțului anterior și fesierilor\n- Ziua 2 (Upper Body & Core): Miercuri. Postură, spate tonifiat și stabilitate centrală\n- Ziua 3 (Lower Body B): Vineri. Hipertrofie gluteală și femurali"}],"sesiuni":[{"titlu":"Ziua 1: Lower Body A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Picioare ușor depărtate peste umeri, vârfuri la exterior 15-30°, coborâre 3 secunde sub paralel, genunchii pe direcția degetelor, spate drept.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Biceps Femural","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete de protecție, tibii verticale la extensie completă, bărbia în piept, 1 secundă contracție maximă voluntară la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Pas generos înapoi pentru unghi de 90° la genunchiul anterior, trunchi ușor aplecat în față, împinge puternic în călcâi la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, genunchi aliniați cu axul, blocare 1 secundă la vârf, revenire controlată fără ciocnirea discurilor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori (Gluteus medius)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Trunchi aplecat la 45° cu mâinile pe aparat pentru izolarea fesierului mediu; deschidere amplă, pauză 1-2 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre amplă sub nivelul treptei pentru întinderea tendonului ahilian, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Upper Body & Core (Postură, Spate & Stabilitate)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet (Fesieri, Dorsali, Trapez)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Tălpi la lățimea șoldurilor, coboară bazinul până atingi bara, pieptul deschis, bracing intra-abdominal, extensie completă fără arcuire lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps, Rotunzi (Teres major)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Înclinare ușoară 10-15°, trage bara spre claviculă ducând coatele spre înapoi, apropie ferm omoplații la final, întindere completă la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pieptul sprijinit sau spatele drept, umerii coborâți departe de urechi, trage spre abdomenul inferior și menține 1 sec pe contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la nivelul pieptului, împinge fără smucituri.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor flexate, condu mișcarea cu cotul până la nivelul umerilor; coborâre lentă 2-3 secunde, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coate imobilizate lângă corp, extensie completă și deschidere spre exterior la final, blochează 1 sec pe contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Flexii biceps (gantere, bancă înclinată)","muschi":"Biceps brahial (cap lung), Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele și capul lipite de bancă, alungire musculară maximă la bază, flexie cu supinație completă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul; inițiază mișcarea basculând bazinul spre piept, coborâre lentă și controlată a picioarelor.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 3: Lower Body B (Lanț Posterior & Fesieri Focus)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Biceps Femural, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, haltera coboară lipită de tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (unilateral, cablu)","muschi":"Fesieri (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Sprijin pe omoplați la marginea băncii, tibie verticală la piciorul de lucru, contracție fermă 1 secundă la extensie completă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Biceps Femural (toate capetele)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazin lipit pe bancă; flexie puternică cu 1 sec pauză, tempo de coborâre de 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri, Cvadriceps","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Piciorul activ pe bancă, călcâiul apasă ferm, împinge exclusiv din piciorul superior fără elan de la sol; coborâre lentă 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 15-20 / pic","pauza":"60 sec","indicatii":"Trunchi aplecat la 45°, coloană neutră; du piciorul în spate și ușor spre exterior la 30-45°, strânge tare fesierul la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Russian twist (disc)","muschi":"Oblici interni/externi, Drept abdominal","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Trunchi la 45°, picioare ușor ridicate, rotește umerii dintr-o parte în alta controlând mișcarea exclusiv din tors.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-4-zile","nr_zile":4,"tip":"Upper-Lower Split","focus":"Echilibru tren inferior & superior","titlu":"Upper-Lower Split · 4 zile pe săptămână","subtitlu":"4 sesiuni / săpt (Pauză după 2 zile) · Echilibru tren inferior & superior","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Lower Body A): Luni. Tonifiere tren inferior\n- Ziua 2 (Upper Body A): Marți. Trunchi superior & brațe tonifiate\n- Ziua 3 (Lower Body B): Joi. Izolare gluteală și bicepși femurali\n- Ziua 4 (Upper Body B): Vineri. Deltoizi, piept și definire abdomen"}],"sesiuni":[{"titlu":"Ziua 1: Lower Body A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Vârfuri orientate spre exterior la 15-30°, tempo excentric 3 secunde, pieptul sus și spatele perfect drept pe tot parcursul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Biceps Femural","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați pe marginea băncii, tălpi la lățimea umerilor, 1 sec contracție voluntară la extensie maximă, coborâre controlată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Upper Body A (Spate & Brațe + Piept)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet (Fesieri, Dorsali, Trapez)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Spatele neutru, aer în abdomen (bracing), bara glisează aproape de picioare, blochează la verticală fără arcuire lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage spre claviculă ducând coatele în jos și spre spate, apropie ferm omoplații.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, răsucește palma spre exterior la vârf, coatele rămân fixe și orientate spre sol.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele imobilizate, extinde antebrațele în jos și depărtează sfoara spre exterior la final, pauză 1 sec la blocare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 3: Lower Body B (Lanț Posterior & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Biceps Femural, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Hip hinge strict, genunchi semi-flexați, greutatea coboară pe tibii, oprește când șoldul nu mai merge înapoi, contractă fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (unilateral, cablu)","muschi":"Fesieri (Gluteus maximus), Stabilitate","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Sprijin omoplați pe bancă, tibie verticală, bărbia în piept, 1 secundă contracție maximă voluntară la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Biceps Femural (toate capetele)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Bazinul și coapsele lipite pe bancă, flexie explozivă, pauză 1 sec la vârf, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri (Gluteus maximus), Cvadriceps","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Călcâi bine apăsat pe cutie, împinge exclusiv prin piciorul de sus, coborâre lentă de 3 secunde fără impuls din sol.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & superior)","tip":"kg","seturi_repetari":"3 × 15-20 / pic","pauza":"60 sec","indicatii":"Trunchi la 45°, coloană stabilă; duce piciorul spre înapoi și exterior la 30-45° cu genunchiul ușor îndoit; strânge tare fesierul.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 4: Upper Body B (Umeri, Piept, Spate & Core)","exercitii":[{"nr":1,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Spătar la 75-80°, abdomen încordat, împinge ganterele fără a arcui spatele, coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Condu mișcarea cu cotul, tempo lent 2-3 secunde pe coborâre, izolare fără balansare din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Omoplații fixați, coborâre controlată până la piept, împinge fără a ridica umerii de pe bancă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite la 10-15° și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid post","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45°, trage greutatea spre șold conducând prin cot, fără elan din picioare.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul, basculează bazinul în sus aducând genunchii spre piept, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, bazin în poziție neutră, încordează simultan abdomenul, fesierii și cvadricepsul.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-5-zile","nr_zile":5,"tip":"Avansat","focus":"Maximizare hipertrofie & glutes","titlu":"Glute Focus Split · 5 zile pe săptămână","subtitlu":"5 sesiuni / săpt (Planificare volum) · Maximizare hipertrofie & glutes","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Lower A): Luni\n- Ziua 2 (Upper Pull): Marți\n- Ziua 3 (Lower B): Joi\n- Ziua 4 (Upper Push & Core): Vineri\n- Ziua 5 (Glute Sculpt, Core & Conditioning / Cardio): Sâmbătă"}],"sesiuni":[{"titlu":"Ziua 1: Lower A (Fesieri & Cvadriceps Focus)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Biceps Femural","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros, tibii verticale la extensie completă, bărbia în piept, 1 sec contracție voluntară maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10-12 / pic","pauza":"90-120 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, extensie completă cu blocare 1 secundă la vârf, revenire lentă și controlată.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Upper Pull (Spate, Deltoid Posterior & Biceps)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet (Fesieri, Dorsali, Trapez)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Bara aproape de tibii, bracing intra-abdominal, extensie completă fără hiperextensie lombară la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage bara spre claviculă, apropie ferm omoplații la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu, Romboid, Dorsali","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi la 45°, coloană neutră, trage spre șold conducând mișcarea prin cot, fără elan.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul feței, trage spre tâmple separând capetele sforii și rotind umerii extern.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele drept, brațe verticale, flexie cu rotație spre exterior, alungire maximă la bază.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 3: Lower B (Fesieri & Lanț Posterior)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Biceps femural, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Retragerea șoldului în spate, spatele drept și omoplații fixați, oprește când șoldul nu mai merge înapoi, contractă fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Biceps femural","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Bazinul lipit de bancă, flexie explozivă, pauză 1 sec la vârf, revenire în 3 secunde pentru întindere completă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & superior)","tip":"kg","seturi_repetari":"3 × 15-20 / pic","pauza":"60 sec","indicatii":"Trunchi la 45°, coloană stabilă, duce piciorul spre înapoi și exterior la 30-45°, strânge tare fesierul la vârf.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 4: Upper Push & Core (Umeri, Piept & Triceps)","exercitii":[{"nr":1,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Mânere aliniate cu pieptul, omoplați fixați pe spătar, coate la 45-60°, împinge prin contracția pectoralilor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare / stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Coate în plan scapular la 30-45°, împinge controlat fără blocarea bruscă a coatelor, fără arcuire lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Spătar la 75-80°, abdomen încordat, împinge deasupra capului fără a arcui coloana.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite, condu cu cotul până la înălțimea umerilor, tempo lent de 2-3 secunde la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coate imobilizate lângă corp, extinde în jos și depărtează sfoara spre exterior la finalul cursei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul, basculare a bazinului în sus aducând genunchii spre piept, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 5: Glute Sculpt, Core & Conditioning / Cardio","exercitii":[{"nr":1,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"4 × 20","pauza":"60 sec","indicatii":"Trunchi aplecat la 45°, mâini pe aparat, deschidere amplă, pauză 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Abducții de șold (cablu)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 15 / picior","pauza":"60 sec","indicatii":"Menține corpul rigid, mișcarea se face strict din articulația șoldului; control pe toată traiectoria.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări în mers (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 20 pași","pauza":"90-120 sec","indicatii":"Pas generos, unghi de 90° la genunchi, trunchi ușor aplecat în față, împinge puternic în călcâi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Circuit core","muschi":"Transvers abdominal, Oblici, Drept abdominal","tip":"circuit","seturi_repetari":"3 circuite","pauza":"60 sec","indicatii":"Combinație: Ridicări de omoplat cu minge (2kg), Plank (bazin neutru), Russian Twist (rotește din tors), Crunch (flexie torace).","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Cardio ritmat (bandă)","muschi":"Sistem cardiovascular, Rezistență tren inferior","tip":"min","seturi_repetari":"15-20 min","pauza":"","indicatii":"Înclinație 10-12%, viteză 4.5-5.5 km/h, pășește ferm pe toată talpa, menține trunchiul drept fără sprijin pe mânere (Zona 2 aerobică).","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-6-zile","nr_zile":6,"tip":"Push-Pull-Legs","focus":"Fiecare grupă de 2 ori pe săptămână","titlu":"Push-Pull-Legs · 6 zile pe săptămână","subtitlu":"6 sesiuni / săpt (o zi pauză) · Fiecare grupă de 2 ori pe săptămână","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Push A): Luni\n- Ziua 2 (Pull A): Marți\n- Ziua 3 (Legs A): Miercuri\n- Ziua 4 (Push B): Joi\n- Ziua 5 (Pull B): Vineri\n- Ziua 6 (Legs B): Sâmbătă\n- Duminică: pauză completă\n- Pentru clienți cu cel puțin un an de antrenament constant. Dacă somnul sau recuperarea scad, revino la programul de 4 sau 5 zile."}],"sesiuni":[{"titlu":"Ziua 1: Push A (Piept, Umeri & Triceps)","exercitii":[{"nr":1,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite la 10-15° și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Pull A (Spate & Biceps)","exercitii":[{"nr":1,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Crunch: flexie exclusiv din torace cu expirare completă. Ridicări: basculare a bazinului fără elan din șolduri, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Legs A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Vârfuri orientate spre exterior la 15-30°, tempo excentric 3 secunde, pieptul sus și spatele perfect drept pe tot parcursul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Biceps Femural","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpi la nivelul umerilor, tibii verticale la vârf, bărbia în piept; 1 sec contracție maximă voluntară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Biceps Femural","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 4: Push B (Umeri, Piept & Core)","exercitii":[{"nr":1,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor flexate, condu mișcarea cu cotul până la nivelul umerilor; coborâre lentă 2-3 secunde, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate imobilizate lângă corp, extensie completă și deschidere spre exterior la final, blochează 1 sec pe contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 5: Pull B (Spate, Deltoid Posterior & Biceps)","exercitii":[{"nr":1,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage spre claviculă ducând coatele în jos și spre spate, apropie ferm omoplații.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii biceps (gantere, bancă înclinată)","muschi":"Biceps brahial (cap lung), Brahial","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Spatele și capul lipite de bancă, alungire musculară maximă la bază, flexie cu supinație completă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul; inițiază mișcarea basculând bazinul spre piept, coborâre lentă și controlată a picioarelor.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 6: Legs B (Lanț Posterior & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Biceps Femural, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, haltera coboară lipită de tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10-12 / pic","pauza":"90-120 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Biceps Femural (toate capetele)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazin lipit pe bancă; flexie puternică cu 1 sec pauză, tempo de coborâre de 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & superior)","tip":"kg","seturi_repetari":"3 × 15-20 / pic","pauza":"60 sec","indicatii":"Trunchi la 45°, coloană stabilă; duce piciorul spre înapoi și exterior la 30-45° cu genunchiul ușor îndoit; strânge tare fesierul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Russian twist (disc)","muschi":"Oblici interni/externi, Drept abdominal","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Trunchi la 45°, picioare ușor ridicate, rotește umerii dintr-o parte în alta controlând mișcarea exclusiv din tors.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-incepator-3-zile","nr_zile":3,"tip":"Full Body Basics","focus":"Toate grupele mari, pe aparate și cu greutatea corpului","titlu":"Full Body Basics · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt (o zi pauză între ele) · Toate grupele mari","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Corp întreg A): Luni. Aparate și mișcări de bază, greutăți la care mai ai 2-3 repetări în rezervă\n- Ziua 2 (Corp întreg B): Miercuri. Spate și postură\n- Ziua 3 (Corp întreg C): Vineri. Picioare din lateral, umeri, cardio ușor\n- Primele 4 săptămâni: 2 serii pe exercițiu; apoi 3. Crești greutatea când toate repetările ies curat."}],"sesiuni":[{"titlu":"Ziua 1: Corp întreg A","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Tălpile la lățimea umerilor pe mijlocul platformei, coboară până la 90° la genunchi fără să se ridice bazinul de pe spătar; nu bloca genunchii sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pod fesier (greutatea corpului)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Culcat pe spate, tălpile aproape de fesieri; împinge din călcâie până la linie dreaptă umeri-șold-genunchi, strânge fesierii 2 sec sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni (asistate, aparat)","muschi":"Dorsali mari, Biceps brahial, Romboizi","tip":"kg","seturi_repetari":"2 × 8-10","pauza":"90 sec","indicatii":"Genunchii pe platformă, priză puțin peste lățimea umerilor; tragi pieptul spre bară ducând coatele în jos, cobori complet controlat. Greutatea pusă ajută: cu cât e mai mică, cu atât e mai greu.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (aparat)","muschi":"Pectorali, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Mânerele la nivelul mijlocului pieptului, omoplații lipiți de spătar; împingi fără să blochezi coatele și revii încet până simți întinderea în piept.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Adducții de șold (aparat)","muschi":"Adductori (interiorul coapsei), Fesieri","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, strângi picioarele controlat, 1 sec contracție, revii încet până la o întindere confortabilă, fără să lași greutățile să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"60 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Corp întreg B","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hiperextensii (greutatea corpului)","muschi":"Lanț posterior (Erectori spinali, Fesieri, Femurali)","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Suportul sub oasele bazinului, cobori cu spatele drept și urci până la linie dreaptă cu picioarele, fără să arcuiești spatele peste orizontală.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Spate mijlociu (Romboizi, Trapez mediu), Dorsali, Biceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Pieptul pe suport, tragi mânerele spre abdomen ducând coatele pe lângă corp, strângi omoplații 1 sec, întinzi brațele controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flotări (mâinile pe bancă)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"2 × 8-12","pauza":"60 sec","indicatii":"Mâinile pe marginea băncii puțin mai larg de umeri, corpul o linie dreaptă; cobori pieptul la bancă cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări pentru deltoidul posterior (aparat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Pieptul pe spătar, mânerele la înălțimea umerilor; deschizi brațele larg, cu coatele ușor îndoite, până în linie cu corpul, fără să ridici umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Corp întreg C","exercitii":[{"nr":1,"exercitiu":"Fandări laterale (greutatea corpului)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"60 sec","indicatii":"Pas larg în lateral, șezi pe piciorul care a pășit cu bazinul înapoi, celălalt picior rămâne întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali, Gambe","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Genunchii în dreptul axei aparatului, coapsele fixate; tragi călcâiele sub scaun, 1 sec contracție, revii încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Priză puțin mai largă decât umerii, trunchi ușor înclinat înapoi; tragi bara spre claviculă cu coatele în jos, fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid (anterior, lateral), Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Mânerele la nivelul bărbiei, spatele lipit; împingi deasupra capului fără să blochezi coatele și cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (aparat, șezut)","muschi":"Gambe (solear), Gastrocnemian","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Suportul pe coapse aproape de genunchi, vârfurile pe treaptă; cobori călcâiele cât permite glezna, 1 sec jos, urci cât mai sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (din genunchi)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț, cotul sub umăr, genunchii îndoiți; ridici bazinul în linie cu umerii și îl ții acolo. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Cardio ritmat (eliptică)","muschi":"Sistem cardiovascular, Rezistență tren inferior","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"Ritm în care poți vorbi în propoziții scurte (efort moderat), postura dreaptă, fără să te sprijini de mânere.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-acasa-3-zile","nr_zile":3,"tip":"Home Dumbbells","focus":"Fără aparate: gantere, o bancă și greutatea corpului","titlu":"Home Dumbbells · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Doar gantere, o bancă sau un scaun stabil","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Inferior + core): Luni. Picioare și fesieri, pe rând pe fiecare picior\n- Ziua 2 (Superior): Miercuri. Piept, spate, umeri, brațe\n- Ziua 3 (Corp întreg): Vineri. Mișcări mari și forța prizei\n- Când 15 repetări ies ușor, treci la gantere mai grele sau încetinește coborârea la 3 sec."}],"sesiuni":[{"titlu":"Ziua 1: Inferior + core","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni sumo (ganteră)","muschi":"Adductori, Fesieri (gluteul mare), Cvadriceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Picioarele mult mai larg de umeri, vârfurile la 30-45° spre exterior, gantera atârnă între picioare; cobori cu genunchii pe direcția vârfurilor și pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (un picior, ganteră)","muschi":"Femurali, Fesieri (gluteul mare, gluteul mijlociu), Core","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Gantera în mâna opusă piciorului de sprijin; împingi bazinul înapoi și ridici piciorul liber în spate, spatele drept, bazinul orizontal; urci strângând fesierul. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pod fesier (unilateral)","muschi":"Fesieri (gluteul mare, gluteul mijlociu), Femurali, Core","tip":"rep","seturi_repetari":"3 × 12/picior","pauza":"60 sec","indicatii":"Un picior întins sau ținut la piept, celălalt împinge din călcâi; bazinul rămâne orizontal, fără să cadă pe partea liberă. Toate repetările pe o parte, apoi pe cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări laterale (ganteră)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Gantera ținută la piept; pas larg în lateral, bazinul înapoi, genunchiul pe direcția vârfului, piciorul celălalt întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (gantere)","muschi":"Gambe (gastrocnemian, solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Vârfurile pe o treaptă, gantere în mâini; cobori călcâiele sub treaptă, urci cât mai sus și ții 1 sec. Te poți sprijini cu o mână.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"3 × 10/parte","pauza":"45 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Superior","exercitii":[{"nr":1,"exercitiu":"Flotări (din genunchi)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60-90 sec","indicatii":"Sprijin pe genunchi, linie dreaptă genunchi-umeri, mâinile sub umeri puțin mai larg; cobori până aproape de sol, coatele la 45°. Când ies toate repetările, treci pe vârfuri.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din aplecat (gantere)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Aplecat la 45° din șold, spatele drept, genunchii ușor îndoiți; tragi gantere spre șolduri cu coatele pe lângă corp, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid (anterior, lateral), Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Șezând sau în picioare, gantere la nivelul urechilor, coatele puțin în față; împingi deasupra capului fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări pentru deltoidul posterior (gantere, aplecat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Aplecat aproape orizontal, gantere ușoare, coatele ușor îndoite; ridici brațele lateral până în linie cu umerii, fără elan.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps deasupra capului (ganteră)","muschi":"Triceps (capul lung)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Gantera ținută cu ambele mâini deasupra capului, coatele spre înainte și apropiate; cobori în spatele capului, apoi întinzi brațele fără să deschizi coatele.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Corp întreg","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pod fesier (ganteră)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Gantera ținută pe bazin cu ambele mâini; aceeași mișcare ca podul simplu: împingi din călcâie, 2 sec contracție sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali, Romboizi, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/parte","pauza":"60 sec","indicatii":"Mâna și genunchiul pe bancă, spatele drept; tragi gantera spre șold, nu spre umăr, cobori până la întinderea completă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flotări la paralele (la bancă)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Mâinile pe marginea băncii, degetele spre înainte, spatele aproape de bancă; cobori până la 90° la coate, fără să lași umerii să urce spre urechi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mers cu greutăți (gantere)","muschi":"Trapez, Antebraț (priză), Core, Fesieri","tip":"kg","seturi_repetari":"3 × 30-40 m","pauza":"60 sec","indicatii":"Gantere grele în mâini, umerii jos și înapoi, trunchiul drept; pași scurți și controlați, fără să te apleci într-o parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-fesieri-core-2-zile","nr_zile":2,"tip":"Glutes & Core","focus":"Fesieri, adductori și core, cu accent pe forma corectă","titlu":"Glutes & Core · 2 zile pe săptămână","subtitlu":"2 sesiuni / săpt (48-72h pauză) · Fesieri, adductori, core","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Fesieri + core A): Luni sau Marți. Împingeri de bazin și genuflexiuni late\n- Ziua 2 (Fesieri + core B): Joi sau Vineri. Mișcări din șold și pe un picior\n- Ultima repetare din fiecare serie trebuie să fie grea, dar cu forma corectă."}],"sesiuni":[{"titlu":"Ziua 1: Fesieri + core A","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90-120 sec","indicatii":"Omoplații pe marginea băncii, burete pe bară, tibiile verticale sus; împingi din călcâie, bărbia în piept, 1 sec contracție, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni sumo (kettlebell)","muschi":"Adductori, Fesieri (gluteul mare), Cvadriceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Picioarele larg, vârfurile spre exterior, kettlebell-ul ținut de coarne între picioare; cobori cu pieptul sus, genunchii spre exterior, urci strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pull-through la cablu (sfoară)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Cu spatele la scripetele jos, sfoara între picioare; împingi bazinul înapoi cu spatele drept, apoi îl aduci înainte strângând fesierii, brațele doar țin sfoara.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri (gluteul mijlociu, gluteul mic)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Ușor aplecat în față pentru accent pe fesieri; deschizi picioarele controlat, 1 sec la capăt, revii fără să lași greutățile să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pallof press (cablu)","muschi":"Core (anti-rotație), Oblici","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"45 sec","indicatii":"În lateral față de scripete, mânerul la piept; împingi brațele drept înainte și ții 2 sec fără ca trunchiul să se rotească, apoi revii. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Fesieri + core B","exercitii":[{"nr":1,"exercitiu":"Kettlebell swing","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"kg","seturi_repetari":"4 × 15","pauza":"90 sec","indicatii":"Mișcare din șold, nu genuflexiune: kettlebell-ul trece printre picioare cu spatele drept, apoi împingi bazinul înainte exploziv; brațele doar ghidează, până la nivelul pieptului.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri (gluteul mare), Erectori spinali","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Bara lipită de picioare, genunchii ușor îndoiți și ficși; împingi bazinul înapoi până simți întinderea în femurali, spatele drept, urci strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri (gluteul mare), Cvadriceps, Adductori","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Pas lung înapoi, trunchiul ușor aplecat în față pentru fesieri; genunchiul din spate aproape de sol, împingi din călcâiul piciorului din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Adducții de șold (cablu)","muschi":"Adductori (interiorul coapsei)","tip":"kg","seturi_repetari":"3 × 12-15/picior","pauza":"45 sec","indicatii":"Manșeta pe glezna piciorului de lângă scripete, te ții de aparat; aduci piciorul prin fața celuilalt controlat și revii încet. Repetările sunt pe fiecare picior.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hiperextensii (cu disc)","muschi":"Lanț posterior (Fesieri, Erectori spinali, Femurali)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Discul ținut la piept; pentru fesieri: spatele ușor rotunjit, vârfurile spre exterior și urci strângând fesierii, fără să treci de linia dreaptă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Cardio pe intervale (aparat de vâslit)","muschi":"Sistem cardiovascular, Spate, Picioare","tip":"min","seturi_repetari":"20 min","pauza":"","indicatii":"După 3-5 min ușor: 8 runde de 30 sec tare + 90 sec ușor. Împingi întâi din picioare, apoi tragi cu brațele spre abdomen.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-3-zile","nr_zile":3,"tip":"Strength","focus":"Mișcările mari cu halteră, puține repetări grele","titlu":"Strength · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Pentru clienți cu tehnica sigură la halteră","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Forță A): Luni. Genuflexiuni și împins la piept\n- Ziua 2 (Forță B): Miercuri. Îndreptări și împins deasupra capului\n- Ziua 3 (Forță C): Vineri. Hip thrust și împins înclinat\n- Pauzele lungi sunt parte din program: la seriile grele, 3-5 minute. Crești greutatea doar când toate seriile ies cu tehnica corectă."}],"sesiuni":[{"titlu":"Ziua 1: Forță A","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Bara pe trapez, respiri adânc și strângi abdomenul înainte de fiecare repetare; cobori cel puțin la paralel cu genunchii pe direcția vârfurilor, urci cu pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (halteră)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Omoplații strânși și coborâți, tălpile pe sol; cobori bara pe mijlocul pieptului cu coatele la 45-70°, împingi în linie ușor spre umeri. Cu partener la seriile grele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Aplecat la 30-45°, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Good morning (halteră)","muschi":"Femurali, Erectori spinali, Fesieri","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Bară ușoară pe trapez, genunchii ușor îndoiți; împingi bazinul înapoi cu spatele drept până la aproape orizontal sau până simți întinderea, urci din șold.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări de umeri (halteră)","muschi":"Trapez superior, Antebraț (priză)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Bara în fața coapselor, brațele întinse; ridici umerii drept spre urechi, 1 sec sus, cobori complet; fără rotiri ale umerilor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pallof press (bandă elastică)","muschi":"Core (anti-rotație), Oblici","tip":"rep","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Banda prinsă lateral la înălțimea pieptului; împingi brațele drept înainte și ții 2 sec fără să te rotești. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Forță B","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet (Fesieri, Erectori, Spate)","tip":"kg","seturi_repetari":"3 × 5","pauza":"3-5 min","indicatii":"Bara deasupra mijlocului tălpii, spatele drept, abdomenul strâns; împingi podeaua cu picioarele, bara lipită de corp, blochezi sus strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Presă pentru umeri (halteră)","muschi":"Deltoid (anterior, lateral), Triceps, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3 min","indicatii":"În picioare, bara pe claviculă, fesierii și abdomenul strânși; împingi bara drept în sus trecând capul ușor înainte sub ea, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni (greutatea corpului)","muschi":"Dorsali mari, Biceps brahial, Romboizi, Core","tip":"rep","seturi_repetari":"4 × 4-6","pauza":"2-3 min","indicatii":"Pornești din atârnat cu brațele întinse și umerii activi, urci până trece bărbia de bară, fără balans; dacă nu ies toate repetările, termini cu varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hack squat (aparat)","muschi":"Cvadriceps, Fesieri (gluteul mare)","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Spatele lipit de spătar, tălpile la lățimea umerilor pe mijlocul platformei; cobori cât poți cu călcâiele pe platformă, urci fără să blochezi genunchii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flotări la paralele (paralele)","muschi":"Pectorali (inferior), Triceps, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"Pornești cu brațele întinse, umerii jos; cobori până la 90° la coate cu trunchiul ușor înclinat înainte, urci fără balans. Dacă nu ies, varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Mers cu greutăți (gantere)","muschi":"Trapez, Antebraț (priză), Core, Fesieri","tip":"kg","seturi_repetari":"3 × 30-40 m","pauza":"90 sec","indicatii":"Gantere grele în mâini, umerii jos și înapoi, trunchiul drept; pași scurți și controlați, fără să te apleci într-o parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Forță C","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Omoplații pe marginea băncii, burete pe bară, tibiile verticale sus; împingi din călcâie, bărbia în piept, 1 sec contracție, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (halteră)","muschi":"Pectorali (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Banca la 30°, omoplații strânși; cobori bara sub claviculă, coatele la 45-60°, împingi fără să desprinzi umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat inversat (bară)","muschi":"Spate mijlociu (Romboizi, Trapez mediu), Dorsali, Biceps","tip":"rep","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Sub o bară fixă (Smith sau rack), corpul o linie dreaptă, călcâiele pe sol; tragi pieptul la bară strângând omoplații. Cu cât ești mai vertical, cu atât e mai ușor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pullover la cablu (bară)","muschi":"Dorsali mari, Triceps (capul lung), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"La scripetele sus, ușor aplecat, brațele aproape întinse; cobori bara în arc până la coapse folosind doar dorsalii, revii controlat până sus la nivelul ochilor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps din culcat (bară EZ)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Culcat pe bancă, bara deasupra umerilor; îndoi doar coatele și cobori bara spre frunte sau puțin în spatele capului, coatele rămân îndreptate spre tavan.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii ciocan (cablu, sfoară)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"La scripetele jos cu sfoara, palmele față în față; urci cu coatele fixe lângă corp și cobori încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Cardio pe intervale (bicicletă)","muschi":"Sistem cardiovascular, Cvadriceps","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"După 3-5 min ușor: 6-8 runde de 30 sec tare + 90 sec ușor, apoi 3 min liniștit. Nu în aceeași zi cu un antrenament greu de picioare.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}}];

// Aceleași șabloane în engleză (aceleași id-uri și structură), folosite când limba e EN
const SABLOANE_PLAN_EN = [{"id":"bfit-2-zile","nr_zile":2,"tip":"Full Body Split","focus":"All major muscle groups","titlu":"Full Body Split · 2 days per week","subtitlu":"2 sessions / week (48-72h rest) · All major muscle groups","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Full Body A): Monday or Tuesday. Controlled tempo on the way down\n- Day 2 (Full Body B): Thursday or Friday. 48h recovery after Day 1"}],"sesiuni":[{"titlu":"Day 1: Full Body A (Focus Glutes, Quads & Back)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal voluntary contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain (Glutes, Erectors, Back)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Feet hip-width apart, bar 2-3 cm from the shins, overhand grip, brace your core, keep the bar close to your legs, lock out upright by squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Full Body B (Posterior Chain, Hamstrings, Back & Arms)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Feet hip-width apart, bar close to the shins, neutral gaze, deep bracing, drive through the heels and squeeze the glutes without lumbar hyperextension.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Crunch: flex only through the torso with a full exhale. Raises: tilt the pelvis without momentum from the hips, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-2-zile-ciclu","nr_zile":2,"tip":"Full Body + Upper/Lower","focus":"2-week cycle, alternating","titlu":"Full Body + Upper/Lower · 2 days, 2-week cycle","subtitlu":"2 sessions / week (48-72h rest) · 2-week cycle: Full Body, then Upper/Lower","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Week 1: Full Body A (Monday or Tuesday) and Full Body B (Thursday or Friday)\n- Week 2: Upper Body A (Monday or Tuesday) and Lower Body A (Thursday or Friday)\n- Then the cycle restarts from Week 1, with slightly heavier weights where the form was correct"}],"sesiuni":[{"titlu":"Wk 1 · Day 1: Full Body A (Focus Glutes, Quads & Back)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal voluntary contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain (Glutes, Erectors, Back)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Feet hip-width apart, bar 2-3 cm from the shins, overhand grip, brace your core, keep the bar close to your legs, lock out upright by squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Wk 1 · Day 2: Full Body B (Posterior Chain, Hamstrings, Back & Arms)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Feet hip-width apart, bar close to the shins, neutral gaze, deep bracing, drive through the heels and squeeze the glutes without lumbar hyperextension.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Crunch: flex only through the torso with a full exhale. Raises: tilt the pelvis without momentum from the hips, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Wk 2 · Day 1: Upper Body A (Back & Arms + Chest)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain (Glutes, Lats, Trapezius)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Neutral back, air in the belly (bracing), the bar slides close to the legs, lock out upright without arching the lower back.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull to the collarbone driving the elbows down and back, squeeze the shoulder blades firmly.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, twist the palm outward at the top, elbows stay fixed and pointing to the floor.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed, extend the forearms down and spread the rope outward at the end, 1 sec pause at lockout.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Wk 2 · Day 2: Lower Body A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Toes pointed out 15-30°, 3-second eccentric tempo, chest up and back perfectly straight throughout.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades on the edge of the bench, feet shoulder-width apart, 1 sec voluntary contraction at full extension, controlled descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-3-zile","nr_zile":3,"tip":"Lower-Upper-Lower","focus":"Glutes, Legs, Upper body","titlu":"Lower-Upper-Lower · 3 days per week","subtitlu":"3 sessions / week (One rest day) · Glutes, Legs, Upper body","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower Body A): Monday. Optimal activation of the anterior chain and glutes\n- Day 2 (Upper Body & Core): Wednesday. Posture, toned back and core stability\n- Day 3 (Lower Body B): Friday. Glute and hamstring hypertrophy"}],"sesiuni":[{"titlu":"Day 1: Lower Body A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, 3-second descent below parallel, knees tracking over the toes, back straight.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Protective pad, shins vertical at full extension, chin tucked, 1 second maximal voluntary contraction at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Take a generous step back for a 90° angle at the front knee, torso leaning slightly forward, drive hard through the heel on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, knees aligned with the pivot, 1 second hold at the top, controlled return without clanking the plates.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper, Gluteus medius)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Torso leaning 45° with hands on the machine to isolate the glute medius; open wide, 1-2 sec pause at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Deep descent below step level to stretch the Achilles tendon, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper Body & Core (Posture, Back & Stability)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain (Glutes, Lats, Trapezius)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Feet hip-width apart, lower the hips until you reach the bar, chest open, intra-abdominal bracing, full extension without arching the lower back.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps, Teres major","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Slight lean back 10-15°, pull the bar to the collarbone driving the elbows back, squeeze the shoulder blades firmly at the end, full stretch on the return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Chest supported or back straight, shoulders down away from the ears, pull to the lower abdomen and hold 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to chest level, press without jerking.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent, lead the movement with the elbow up to shoulder height; slow 2-3 second descent, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed by the body, full extension and spread outward at the end, hold 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Biceps curl (dumbbells, incline bench)","muschi":"Biceps brachii (long head), Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back and head against the bench, maximal stretch at the bottom, curl with full supination at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging; start the movement by tilting the pelvis toward the chest, lower the legs slowly and with control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Lower Body B (Posterior Chain & Glutes Focus)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down close to the shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (single-leg, cable)","muschi":"Glutes (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Shoulder blades on the edge of the bench, working shin vertical, firm 1 second contraction at full extension.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (all heads)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; powerful curl with a 1 sec pause, 3-second lowering tempo.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes, Quadriceps","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Working foot on the bench, heel pressing firmly, push only through the top leg with no push-off from the floor; slow 3-second descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 15-20 / leg","pauza":"60 sec","indicatii":"Torso leaning 45°, neutral spine; move the leg back and slightly out at 30-45°, squeeze the glute hard at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Russian twist (plate)","muschi":"Internal/external obliques, Rectus abdominis","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Torso at 45°, feet slightly raised, rotate the shoulders side to side controlling the movement only from the torso.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-4-zile","nr_zile":4,"tip":"Upper-Lower Split","focus":"Lower & upper body balance","titlu":"Upper-Lower Split · 4 days per week","subtitlu":"4 sessions / week (Rest after 2 days) · Lower & upper body balance","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower Body A): Monday. Lower body toning\n- Day 2 (Upper Body A): Tuesday. Toned upper body & arms\n- Day 3 (Lower Body B): Thursday. Glute and hamstring isolation\n- Day 4 (Upper Body B): Friday. Delts, chest and ab definition"}],"sesiuni":[{"titlu":"Day 1: Lower Body A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Toes pointed out 15-30°, 3-second eccentric tempo, chest up and back perfectly straight throughout.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades on the edge of the bench, feet shoulder-width apart, 1 sec voluntary contraction at full extension, controlled descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper Body A (Back & Arms + Chest)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain (Glutes, Lats, Trapezius)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Neutral back, air in the belly (bracing), the bar slides close to the legs, lock out upright without arching the lower back.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull to the collarbone driving the elbows down and back, squeeze the shoulder blades firmly.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, twist the palm outward at the top, elbows stay fixed and pointing to the floor.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed, extend the forearms down and spread the rope outward at the end, 1 sec pause at lockout.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Lower Body B (Posterior Chain & Glutes)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Strict hip hinge, knees slightly bent, the weight slides down the shins, stop when the hips can't go back any further, squeeze the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (single-leg, cable)","muschi":"Glutes (Gluteus maximus), Stability","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Shoulder blades on the bench, shin vertical, chin tucked, 1 second maximal voluntary contraction at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (all heads)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Hips and thighs pressed to the bench, explosive curl, 1 sec pause at the top, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes (Gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Heel pressed firmly into the box, push only through the top leg, slow 3-second descent with no push-off from the floor.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & upper)","tip":"kg","seturi_repetari":"3 × 15-20 / leg","pauza":"60 sec","indicatii":"Torso at 45°, stable spine; move the leg back and out at 30-45° with the knee slightly bent; squeeze the glute hard.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Upper Body B (Shoulders, Chest, Back & Core)","exercitii":[{"nr":1,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Backrest at 75-80°, abs tight, press the dumbbells without arching the back, lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Lead the movement with the elbow, slow 2-3 second tempo on the way down, isolation with no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Shoulder blades pinned, controlled descent to the chest, press without lifting the shoulders off the bench at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent at 10-15° and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear delt","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso stable at 45°, pull the weight toward the hip leading with the elbow, no momentum from the legs.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging, tilt the pelvis up bringing the knees toward the chest, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, pelvis in neutral position, tighten abs, glutes and quads at the same time.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-5-zile","nr_zile":5,"tip":"Advanced","focus":"Maximum hypertrophy & glutes","titlu":"Glute Focus Split · 5 days per week","subtitlu":"5 sessions / week (Volume planning) · Maximum hypertrophy & glutes","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower A): Monday\n- Day 2 (Upper Pull): Tuesday\n- Day 3 (Lower B): Thursday\n- Day 4 (Upper Push & Core): Friday\n- Day 5 (Glute Sculpt, Core & Conditioning / Cardio): Saturday"}],"sesiuni":[{"titlu":"Day 1: Lower A (Glutes & Quads Focus)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad, shins vertical at full extension, chin tucked, 1 sec maximal voluntary contraction at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12 / leg","pauza":"90-120 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, full extension with a 1 second hold at the top, slow and controlled return.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper Pull (Back, Rear Delts & Biceps)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain (Glutes, Lats, Trapezius)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Bar close to the shins, intra-abdominal bracing, full extension without lumbar hyperextension at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull the bar to the collarbone, squeeze the shoulder blades firmly at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back, Rhomboids, Lats","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Back straight, pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso at 45°, neutral spine, pull toward the hip leading with the elbow, no momentum.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at face level, pull toward the temples splitting the rope ends and rotating the shoulders outward.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back straight, arms vertical, curl with outward rotation, maximal stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Lower B (Glutes & Posterior Chain)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Push the hips back, back straight and shoulder blades set, stop when the hips can't go back any further, squeeze the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Hips pressed to the bench, explosive curl, 1 sec pause at the top, 3-second return for a full stretch.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & upper)","tip":"kg","seturi_repetari":"3 × 15-20 / leg","pauza":"60 sec","indicatii":"Torso at 45°, stable spine, move the leg back and out at 30-45°, squeeze the glute hard at the top.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Upper Push & Core (Shoulders, Chest & Triceps)","exercitii":[{"nr":1,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Handles aligned with the chest, shoulder blades pinned to the backrest, elbows at 45-60°, press by contracting the pecs.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation / stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Elbows in the scapular plane at 30-45°, press with control without snapping the elbows locked, no lumbar arching.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Backrest at 75-80°, abs tight, press overhead without arching the spine.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent, lead with the elbow up to shoulder height, slow 2-3 second tempo on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed by the body, extend down and spread the rope outward at the end of the movement.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging, tilt the pelvis up bringing the knees toward the chest, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 5: Glute Sculpt, Core & Conditioning / Cardio","exercitii":[{"nr":1,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"4 × 20","pauza":"60 sec","indicatii":"Torso leaning 45°, hands on the machine, open wide, 1-2 second pause at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip abduction (cable)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 15 / leg","pauza":"60 sec","indicatii":"Keep the body rigid, the movement comes strictly from the hip joint; control through the full range.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Walking lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 20 steps","pauza":"90-120 sec","indicatii":"Generous step, 90° angle at the knee, torso leaning slightly forward, drive hard through the heel.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Core circuit","muschi":"Transverse abdominis, Obliques, Rectus abdominis","tip":"circuit","seturi_repetari":"3 circuits","pauza":"60 sec","indicatii":"Combo: Ball crunches (2kg), Plank (neutral pelvis), Russian Twist (rotate from the torso), Crunch (torso flexion).","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Steady cardio (treadmill)","muschi":"Cardiovascular system, Lower body endurance","tip":"min","seturi_repetari":"15-20 min","pauza":"","indicatii":"Incline 10-12%, speed 4.5-5.5 km/h, step firmly on the whole foot, keep the torso upright without holding the handles (aerobic Zone 2).","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-6-zile","nr_zile":6,"tip":"Push-Pull-Legs","focus":"Each muscle group twice a week","titlu":"Push-Pull-Legs · 6 days per week","subtitlu":"6 sessions / week (one rest day) · Each muscle group twice a week","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Push A): Monday\n- Day 2 (Pull A): Tuesday\n- Day 3 (Legs A): Wednesday\n- Day 4 (Push B): Thursday\n- Day 5 (Pull B): Friday\n- Day 6 (Legs B): Saturday\n- Sunday: full rest\n- For clients with at least one year of consistent training. If sleep or recovery drops, go back to the 4 or 5 day program."}],"sesiuni":[{"titlu":"Day 1: Push A (Chest, Shoulders & Triceps)","exercitii":[{"nr":1,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent at 10-15° and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Pull A (Back & Biceps)","exercitii":[{"nr":1,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Crunch: flex only through the torso with a full exhale. Raises: tilt the pelvis without momentum from the hips, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Legs A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Toes pointed out 15-30°, 3-second eccentric tempo, chest up and back perfectly straight throughout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal voluntary contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Push B (Shoulders, Chest & Core)","exercitii":[{"nr":1,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent, lead the movement with the elbow up to shoulder height; slow 2-3 second descent, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows fixed by the body, full extension and spread outward at the end, hold 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 5: Pull B (Back, Rear Delts & Biceps)","exercitii":[{"nr":1,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull to the collarbone driving the elbows down and back, squeeze the shoulder blades firmly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Biceps curl (dumbbells, incline bench)","muschi":"Biceps brachii (long head), Brachialis","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Back and head against the bench, maximal stretch at the bottom, curl with full supination at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging; start the movement by tilting the pelvis toward the chest, lower the legs slowly and with control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 6: Legs B (Posterior Chain & Glutes)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down close to the shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12 / leg","pauza":"90-120 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (all heads)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; powerful curl with a 1 sec pause, 3-second lowering tempo.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & upper)","tip":"kg","seturi_repetari":"3 × 15-20 / leg","pauza":"60 sec","indicatii":"Torso at 45°, stable spine; move the leg back and out at 30-45° with the knee slightly bent; squeeze the glute hard.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Russian twist (plate)","muschi":"Internal/external obliques, Rectus abdominis","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Torso at 45°, feet slightly raised, rotate the shoulders side to side controlling the movement only from the torso.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-incepator-3-zile","nr_zile":3,"tip":"Full Body Basics","focus":"All major muscle groups, on machines and bodyweight","titlu":"Full Body Basics · 3 days per week","subtitlu":"3 sessions / week (a rest day in between) · All major muscle groups","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Full Body A): Monday. Machines and basic movements, weights that leave 2-3 reps in reserve\n- Day 2 (Full Body B): Wednesday. Back and posture\n- Day 3 (Full Body C): Friday. Lateral leg work, shoulders, light cardio\n- First 4 weeks: 2 sets per exercise; then 3. Increase the weight when all reps are clean."}],"sesiuni":[{"titlu":"Day 1: Full Body A","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Feet shoulder-width in the middle of the platform, lower to 90° at the knees without the pelvis lifting off the pad; do not lock the knees at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Glute bridge (bodyweight)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Lying on your back, feet close to the glutes; drive through the heels to a straight shoulder-hip-knee line, squeeze the glutes 2 sec at the top without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pull-up (assisted, machine)","muschi":"Lats, Biceps, Rhomboids","tip":"kg","seturi_repetari":"2 × 8-10","pauza":"90 sec","indicatii":"Knees on the pad, grip slightly wider than the shoulders; pull the chest toward the bar driving the elbows down, lower fully under control. The weight assists you: the less weight, the harder it is.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Chest press (machine)","muschi":"Chest, Front delts, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Handles at mid-chest level, shoulder blades against the pad; press without locking the elbows and return slowly until you feel the stretch in the chest.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip adduction (machine)","muschi":"Adductors (inner thigh), Glutes","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Back against the pad, squeeze the legs together under control, 1 sec hold, return slowly to a comfortable stretch without letting the stack drop.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"60 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Full Body B","exercitii":[{"nr":1,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Back extension (bodyweight)","muschi":"Posterior chain (Spinal erectors, Glutes, Hamstrings)","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Pad just below the hip bones, lower with a straight back and rise to a straight line with the legs, without arching past horizontal.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Mid back (Rhomboids, Mid traps), Lats, Biceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Chest on the pad, pull the handles toward the stomach with the elbows close to the body, squeeze the shoulder blades 1 sec, extend the arms under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Push-up (hands on bench)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"2 × 8-12","pauza":"60 sec","indicatii":"Hands on the bench edge slightly wider than the shoulders, body in one straight line; lower the chest to the bench with elbows at 45°, press up without the hips sagging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Reverse fly (machine)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Chest against the pad, handles at shoulder height; open the arms wide, elbows slightly bent, until in line with the body, without shrugging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Full Body C","exercitii":[{"nr":1,"exercitiu":"Lateral lunge (bodyweight)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"60 sec","indicatii":"Take a wide step to the side, sit back onto the stepping leg while the other stays straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings, Calves","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Knees in line with the machine pivot, thighs locked in; pull the heels under the seat, 1 sec squeeze, return slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps, Lower traps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Grip a little wider than the shoulders, torso leaning back slightly; pull the bar to the collarbone driving the elbows down, no swinging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Shoulder press (machine)","muschi":"Shoulders (front, side delts), Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Handles at chin level, back against the pad; press overhead without locking the elbows and lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (machine, seated)","muschi":"Calves (soleus), Gastrocnemius","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Pad on the thighs near the knees, balls of the feet on the step; lower the heels as far as the ankle allows, 1 sec at the bottom, rise as high as possible.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (from knees)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Rest on the forearm, elbow under the shoulder, knees bent; lift the hips in line with the shoulders and hold. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Steady cardio (elliptical)","muschi":"Cardiovascular system, Lower body endurance","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"A pace where you can speak in short sentences (moderate effort), upright posture, without leaning on the handles.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-acasa-3-zile","nr_zile":3,"tip":"Home Dumbbells","focus":"No machines: dumbbells, a bench and bodyweight","titlu":"Home Dumbbells · 3 days per week","subtitlu":"3 sessions / week · Only dumbbells, a bench or a sturdy chair","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower + core): Monday. Legs and glutes, one leg at a time\n- Day 2 (Upper): Wednesday. Chest, back, shoulders, arms\n- Day 3 (Full Body): Friday. Big movements and grip strength\n- When 15 reps feel easy, move to heavier dumbbells or slow the lowering to 3 sec."}],"sesiuni":[{"titlu":"Day 1: Lower + core","exercitii":[{"nr":1,"exercitiu":"Sumo squat (dumbbell)","muschi":"Adductors, Glutes (gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Feet well wider than the shoulders, toes out 30-45°, dumbbell hanging between the legs; sit down with the knees tracking the toes and the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (single-leg, dumbbell)","muschi":"Hamstrings, Glutes (gluteus maximus, gluteus medius), Core","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"Dumbbell in the hand opposite the standing leg; hinge the hips back as the free leg rises behind you, flat back, hips square; stand up by squeezing the glute. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Glute bridge (single-leg)","muschi":"Glutes (gluteus maximus, gluteus medius), Hamstrings, Core","tip":"rep","seturi_repetari":"3 × 12/leg","pauza":"60 sec","indicatii":"One leg straight or hugged to the chest, the other drives through the heel; keep the pelvis level without dropping on the free side. All reps on one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral lunge (dumbbell)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Dumbbell held at the chest; wide step to the side, hips back, knee tracking the toes, other leg straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (dumbbells)","muschi":"Calves (gastrocnemius, soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Balls of the feet on a step, dumbbells in hand; lower the heels below the step, rise as high as possible and hold 1 sec. Hold on with one hand if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"3 × 10/side","pauza":"45 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper","exercitii":[{"nr":1,"exercitiu":"Push-up (from knees)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60-90 sec","indicatii":"On your knees, straight knee-to-shoulder line, hands slightly wider than the shoulders; lower close to the floor, elbows at 45°. When all reps are easy, move to your toes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Bent-over row (dumbbells)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Hinged to 45° at the hips, flat back, knees soft; row the dumbbells toward the hips with the elbows close, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Shoulders (front, side delts), Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Seated or standing, dumbbells at ear level, elbows slightly forward; press overhead without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Reverse fly (dumbbells, bent-over)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Hinged almost horizontal, light dumbbells, elbows slightly bent; raise the arms out to shoulder height, no momentum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Overhead triceps extension (dumbbell)","muschi":"Triceps (long head)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Hold the dumbbell overhead with both hands, elbows forward and close; lower behind the head, then extend without flaring the elbows.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Full Body","exercitii":[{"nr":1,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Glute bridge (dumbbell)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Hold the dumbbell on the hips with both hands; same movement as the basic bridge: drive through the heels, 2 sec squeeze at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Rhomboids, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/side","pauza":"60 sec","indicatii":"Hand and knee on the bench, flat back; pull the dumbbell toward the hip, not the shoulder, lower to a full stretch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Dips (bench)","muschi":"Triceps, Chest, Front delts","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Hands on the bench edge, fingers forward, back close to the bench; lower to 90° at the elbows without the shoulders rising to the ears.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Farmer's walk (dumbbells)","muschi":"Traps, Forearm (grip), Core, Glutes","tip":"kg","seturi_repetari":"3 × 30-40 m","pauza":"60 sec","indicatii":"Heavy dumbbells in hand, shoulders down and back, tall torso; short, controlled steps without leaning to one side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-fesieri-core-2-zile","nr_zile":2,"tip":"Glutes & Core","focus":"Glutes, adductors and core, with a focus on good form","titlu":"Glutes & Core · 2 days per week","subtitlu":"2 sessions / week (48-72h rest) · Glutes, adductors, core","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Glutes + core A): Monday or Tuesday. Hip thrusts and wide squats\n- Day 2 (Glutes + core B): Thursday or Friday. Hip hinges and single-leg work\n- The last rep of each set should be hard, but with good form."}],"sesiuni":[{"titlu":"Day 1: Glutes + core A","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90-120 sec","indicatii":"Shoulder blades on the bench edge, pad on the bar, shins vertical at the top; drive through the heels, chin tucked, 1 sec squeeze, no back arch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Sumo squat (kettlebell)","muschi":"Adductors, Glutes (gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Wide stance, toes out, kettlebell held by the horns between the legs; sit down with the chest up, knees out, stand up squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Cable pull-through (rope)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Back to the low pulley, rope between the legs; push the hips back with a flat back, then drive them forward squeezing the glutes, arms only hold the rope.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (gluteus medius, gluteus minimus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Lean slightly forward for glute focus; open the legs under control, 1 sec at the end, return without letting the stack drop.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pallof press (cable)","muschi":"Core (anti-rotation), Obliques","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"45 sec","indicatii":"Side-on to the pulley, handle at the chest; press the arms straight out and hold 2 sec without the torso rotating, then return. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Glutes + core B","exercitii":[{"nr":1,"exercitiu":"Kettlebell swing","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"kg","seturi_repetari":"4 × 15","pauza":"90 sec","indicatii":"A hip hinge, not a squat: the kettlebell swings between the legs with a flat back, then snap the hips forward; the arms only guide it to chest height.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes (gluteus maximus), Spinal erectors","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Bar close to the legs, knees soft and fixed; push the hips back until you feel the hamstring stretch, flat back, stand up squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes (gluteus maximus), Quadriceps, Adductors","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"Long step back, torso leaning slightly forward for the glutes; back knee close to the floor, push through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip adduction (cable)","muschi":"Adductors (inner thigh)","tip":"kg","seturi_repetari":"3 × 12-15/leg","pauza":"45 sec","indicatii":"Cuff on the ankle nearest the pulley, hold the machine; bring the leg across in front of the other under control and return slowly. Reps are per leg.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Back extension (with plate)","muschi":"Posterior chain (Glutes, Spinal erectors, Hamstrings)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Hold the plate at the chest; for glute focus: upper back slightly rounded, toes turned out, rise by squeezing the glutes, never past a straight line.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Interval cardio (rower)","muschi":"Cardiovascular system, Back, Legs","tip":"min","seturi_repetari":"20 min","pauza":"","indicatii":"After 3-5 min easy: 8 rounds of 30 sec hard + 90 sec easy. Drive with the legs first, then pull the arms to the stomach.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-3-zile","nr_zile":3,"tip":"Strength","focus":"Big barbell lifts, few heavy reps","titlu":"Strength · 3 days per week","subtitlu":"3 sessions / week · For clients with solid barbell technique","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Strength A): Monday. Squat and bench press\n- Day 2 (Strength B): Wednesday. Deadlift and overhead press\n- Day 3 (Strength C): Friday. Hip thrust and incline press\n- Long rests are part of the program: 3-5 minutes on heavy sets. Increase the weight only when every set is done with good technique."}],"sesiuni":[{"titlu":"Day 1: Strength A","exercitii":[{"nr":1,"exercitiu":"Squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Bar on the upper back, take a deep breath and brace before each rep; descend at least to parallel with the knees tracking the toes, drive up with the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (barbell)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Shoulder blades pinched and down, feet on the floor; lower the bar to mid-chest with elbows at 45-70°, press back slightly toward the shoulders. Use a spotter on heavy sets.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Hinged to 30-45°, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Good morning (barbell)","muschi":"Hamstrings, Spinal erectors, Glutes","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Light bar on the upper back, knees soft; push the hips back with a flat back to near horizontal or until you feel the stretch, rise from the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Shrug (barbell)","muschi":"Upper traps, Forearm (grip)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Bar in front of the thighs, arms straight; lift the shoulders straight up to the ears, 1 sec hold, lower fully; no rolling.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pallof press (resistance band)","muschi":"Core (anti-rotation), Obliques","tip":"rep","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Band anchored to the side at chest height; press the arms straight out and hold 2 sec without rotating. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Strength B","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain (Glutes, Erectors, Back)","tip":"kg","seturi_repetari":"3 × 5","pauza":"3-5 min","indicatii":"Bar over mid-foot, flat back, braced core; push the floor away, keep the bar against the body, lock out by squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Shoulder press (barbell)","muschi":"Shoulders (front, side delts), Triceps, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3 min","indicatii":"Standing, bar on the collarbones, glutes and abs tight; press straight up, moving the head slightly through under the bar, no back arch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pull-up (bodyweight)","muschi":"Lats, Biceps, Rhomboids, Core","tip":"rep","seturi_repetari":"4 × 4-6","pauza":"2-3 min","indicatii":"Start from a dead hang with active shoulders, pull until the chin clears the bar, no swinging; if you cannot finish all reps, complete them with the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hack squat (machine)","muschi":"Quadriceps, Glutes (gluteus maximus)","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Back flat against the pad, feet shoulder-width mid-platform; descend as deep as you can with the heels down, drive up without locking the knees.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Dips (parallel bars)","muschi":"Chest (lower), Triceps, Front delts","tip":"rep","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"Start with straight arms, shoulders down; lower to 90° at the elbows with the torso leaning slightly forward, press up without swinging. If too hard, use the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Farmer's walk (dumbbells)","muschi":"Traps, Forearm (grip), Core, Glutes","tip":"kg","seturi_repetari":"3 × 30-40 m","pauza":"90 sec","indicatii":"Heavy dumbbells in hand, shoulders down and back, tall torso; short, controlled steps without leaning to one side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Strength C","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Shoulder blades on the bench edge, pad on the bar, shins vertical at the top; drive through the heels, chin tucked, 1 sec squeeze, no back arch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (barbell)","muschi":"Chest (upper), Front delts, Triceps","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Bench at 30°, shoulder blades pinched; lower the bar just below the collarbone, elbows at 45-60°, press without lifting the shoulders.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Inverted row (bar)","muschi":"Mid back (Rhomboids, Mid traps), Lats, Biceps","tip":"rep","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Under a fixed bar (Smith or rack), body in a straight line, heels on the floor; pull the chest to the bar squeezing the shoulder blades. The more upright, the easier.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Cable pullover (bar)","muschi":"Lats, Triceps (long head), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"At the high pulley, slight lean, arms nearly straight; sweep the bar down in an arc to the thighs using only the lats, return under control to eye level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lying triceps extension (EZ bar)","muschi":"Triceps (all heads)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Lying on a bench, bar above the shoulders; bend only the elbows lowering the bar toward the forehead or just behind the head, elbows stay pointing up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hammer curl (cable, rope)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"At the low pulley with the rope, palms facing; curl up with the elbows fixed at the sides and lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Interval cardio (bike)","muschi":"Cardiovascular system, Quadriceps","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"After 3-5 min easy: 6-8 rounds of 30 sec hard + 90 sec easy, then 3 min cool-down. Not on the same day as a heavy leg session.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}}];

// Biblioteca de start pentru planurile alimentare: rețete generale, în formatul importului din text.
// Generatorul alege din ea și din planurile salvate; gramajele sunt pentru ziua de repaus și se potrivesc apoi pe ținte.
// „Tranzit:” = varianta fără bucătărie (supermarket / delegație), cu „;” între produse.
const BIBLIOTECA_RETETE_START = `# MIC DEJUN
## Iaurt grecesc cu proteină, fructe și granola || Greek yogurt with protein, fruit and granola
- Iaurt grecesc 2% — 200 g
- Proteină whey — 25 g
- Afine — 100 g
- Granola — 30 g
Preparare: Amesteci pudra proteică în iaurt, apoi adaugi fructele și granola deasupra. || Stir the protein powder into the yogurt, then top with the fruit and granola.
Tranzit: 1 iaurt proteic de băut; 1 banană; 1 pumn de nuci || 1 protein yogurt drink; 1 banana; 1 handful of nuts
## Shakshuka cu spanac || Shakshuka with spinach
- Ouă — 2 buc
- Ceapă verde — 35 g
- Ardei gras — 50 g
- Roșii — 150 g
- Sos de roșii — 50 g
- Spanac — 50 g
- Pâine integrală — 35 g
- Sare, piper, boia
Preparare: Călești ceapa și ardeiul în puțină apă, adaugi roșiile și sosul, apoi ouăle; spanacul la final, cu capac. || Soften the onion and pepper in a little water, add the tomatoes and sauce, then the eggs; spinach at the end, with the lid on.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală; roșii cherry || 2–3 boiled eggs; 1 slice of wholegrain bread; cherry tomatoes
## Omletă cu lipie și mozzarella || Omelette with flatbread and mozzarella
- Ouă — 2 buc
- Albuș de ou — 60 g
- Ulei de măsline — 5 g
- Lipie integrală — 30 g
- Mozzarella — 25 g
- Roșii — 75 g
- Castraveți — 75 g
Preparare: Omleta în tigaie antiaderentă cu uleiul măsurat; lipia încălzită, legumele crude alături. || Omelette in a non-stick pan with the measured oil; flatbread warmed, raw vegetables on the side.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală; roșii și castraveți || 2–3 boiled eggs; 1 slice of wholegrain bread; tomatoes and cucumbers
## Wrap cu brânză de vaci și avocado || Cottage cheese and avocado wrap
- Lipie integrală — 30 g
- Ouă — 2 buc
- Brânză de vaci — 80 g
- Avocado — 40 g
- Ardei gras — 100 g
- Salată verde — 50 g
Tranzit: 150 g brânză de vaci; 1 lipie integrală; roșii cherry || 150 g cottage cheese; 1 wholegrain flatbread; cherry tomatoes
## Terci proteic de ovăz cu banană || Protein oat porridge with banana
- Fulgi de ovăz — 35 g
- Iaurt grecesc 2% — 150 g
- Semințe de chia — 10 g
- Banană — 80 g
- Scorțișoară
Preparare: Ovăzul fiert în apă sau lăsat peste noapte în iaurt; banana și chia deasupra. || Oats cooked in water or soaked overnight in yogurt; banana and chia on top.
Tranzit: 200 g iaurt grecesc; 1 banană medie; 15 g mix de semințe || 200 g Greek yogurt; 1 medium banana; 15 g mixed seeds
## Iaurt cu caju și fructe || Yogurt with cashews and fruit
- Iaurt grecesc 2% — 200 g
- Caju — 15 g
- Piersici — 120 g
Tranzit: 300 ml chefir; 15 g caju; 1 piersică || 300 ml kefir; 15 g cashews; 1 peach
## Ouă fierte cu pâine și legume crocante || Boiled eggs with bread and crunchy vegetables
- Ouă — 2 buc
- Pâine integrală — 35 g
- Castraveți — 100 g
Tranzit: 2 ouă fierte; 1 felie pâine integrală; 1 castravete || 2 boiled eggs; 1 slice of wholegrain bread; 1 cucumber
## Clătite proteice || Protein pancakes
- Ouă — 1 buc
- Proteină whey — 25 g
- Făină de ovăz — 25 g
- Băutură vegetală de migdale — 60 ml
- Afine — 50 g
Preparare: Compoziția în tigaie antiaderentă, la foc mediu, 1–2 minute pe fiecare parte. || Cook the batter in a non-stick pan over medium heat, 1–2 minutes per side.
Tranzit: 1 iaurt proteic; 1 baton proteic || 1 protein yogurt; 1 protein bar
## Toast cu hummus și roșii || Hummus and tomato toast
- Pâine integrală — 50 g
- Humus — 50 g
- Roșii — 100 g
- Busuioc, sare, piper
Tranzit: 1 sandviș integral cu hummus; 1 roșie || 1 wholegrain hummus sandwich; 1 tomato
## Toast cu ricotta, fistic și miere || Toast with ricotta, pistachios and honey
- Pâine integrală — 50 g
- Ricotta — 50 g
- Fistic — 10 g
- Miere — 10 g
Tranzit: 1 iaurt grecesc; 1 felie pâine integrală; 1 linguriță miere || 1 Greek yogurt; 1 slice of wholegrain bread; 1 teaspoon of honey
## Ovăz peste noapte cu mure și nuci || Overnight oats with blackberries and walnuts
- Fulgi de ovăz — 30 g
- Băutură vegetală de migdale — 100 ml
- Iaurt grecesc 2% — 30 g
- Mure — 70 g
- Nuci — 10 g
- Vanilie, scorțișoară
Preparare: Amesteci ovăzul cu băutura de migdale și iaurtul și le lași la frigider peste noapte; dimineața, murele și nucile deasupra. || Mix the oats with the almond drink and yogurt and leave in the fridge overnight; in the morning, top with the blackberries and walnuts.
Tranzit: 1 iaurt cu fructe; 1 pumn de nuci || 1 fruit yogurt; 1 handful of nuts
# GUSTARE
## Chefir cu fruct și semințe || Kefir with fruit and seeds
- Chefir — 250 ml
- Piersici — 150 g
- Mix de semințe — 10 g
Tranzit: 1 sticlă de ayran (300 ml); 1 banană mică || 1 bottle of ayran (300 ml); 1 small banana
## Iaurt cu unt de arahide și prune || Yogurt with peanut butter and plums
- Iaurt grecesc 2% — 150 g
- Unt de arahide — 12 g
- Prune — 100 g
Tranzit: 150 g iaurt grecesc; 15 g caju; 2 prune || 150 g Greek yogurt; 15 g cashews; 2 plums
## Lapte bătut cu caju și măr || Buttermilk with cashews and apple
- Lapte bătut — 250 ml
- Caju — 15 g
- Măr — 100 g
Tranzit: 250 ml lapte bătut; 15 g caju || 250 ml buttermilk; 15 g cashews
## Avocado toast pe lipie || Avocado toast on flatbread
- Lipie integrală — 30 g
- Avocado — 45 g
- Ouă — 1 buc
- Roșii — 80 g
Tranzit: 1 iaurt de băut simplu; 1 piersică || 1 plain drinking yogurt; 1 peach
## Brânză de vaci cu fructe || Cottage cheese with fruit
- Brânză de vaci — 150 g
- Afine — 100 g
Tranzit: 1 cutie de brânză de vaci; 1 măr || 1 tub of cottage cheese; 1 apple
## Măr cu unt de arahide || Apple with peanut butter
- Măr — 150 g
- Unt de arahide — 15 g
Tranzit: 1 măr; 1 pumn de migdale || 1 apple; 1 handful of almonds
# PRÂNZ
## Pulpe de pui și cartofi la cuptor || Baked chicken thighs and potatoes
- Pulpă de pui — 150 g
- Cartofi — 180 g
- Ulei de măsline — 5 g
- Boia, usturoi, cimbru, rozmarin
Preparare: La cuptor, pe hârtie de copt, 35–40 de minute la 200°C. || In the oven, on baking paper, 35–40 minutes at 200°C.
Tranzit: 150 g piept de pui la grătar; 1 cartof copt; salată || 150 g grilled chicken breast; 1 baked potato; salad
## Paste integrale cu creveți și pesto || Wholegrain pasta with shrimp and pesto
- Paste integrale — 55 g
- Creveți — 180 g
- Pesto — 15 g
- Parmezan — 10 g
- Usturoi, piper, busuioc
Tranzit: 1 salată cu creveți; 1 lipie integrală || 1 shrimp salad; 1 wholegrain flatbread
## Gulaș de vită cu mămăligă || Beef goulash with polenta
- Mușchi de vită — 170 g
- Mălai — 55 g
- Ulei de măsline — 6 g
- Ceapă, ardei, roșii pentru sos
- Boia, foi de dafin, chimen
Preparare: Carnea tăiată cuburi, înăbușită la foc mic cu legumele în sos de roșii și boia; mămăliga alături. || Beef cut into cubes, braised over low heat with the vegetables in tomato sauce and paprika; polenta on the side.
Tranzit: 150 g friptură de vită; 1 lipie integrală; roșii cherry || 150 g roast beef; 1 wholegrain flatbread; cherry tomatoes
## Curcan marinat cu piure de cartofi || Marinated turkey with mashed potatoes
- Piept de curcan — 170 g
- Iaurt 2% — 55 g
- Cartofi — 225 g
- Murături, boia, usturoi, cimbru
Preparare: Curcanul marinat în iaurt și condimente, la cuptor sau pe grătar; piureul cu puțină apă de la fiert. || Turkey marinated in yogurt and spices, baked or grilled; mash made with a little of the cooking water.
Tranzit: 150 g piept de curcan la grătar; salată; 1 lipie integrală || 150 g grilled turkey breast; salad; 1 wholegrain flatbread
## Curcan cu linte și salată de varză || Turkey with lentils and cabbage salad
- Piept de curcan — 150 g
- Linte — 45 g
- Ulei de măsline — 10 g
- Varză — 150 g
- Ardei gras — 50 g
Tranzit: 150 g piept de curcan la grătar; salată mare de varză; 1 lipie integrală mică || 150 g grilled turkey breast; large cabbage salad; 1 small wholegrain flatbread
## Pui cu orez și broccoli || Chicken with rice and broccoli
- Piept de pui — 150 g
- Orez alb, crud — 45 g
- Ulei de măsline — 10 g
- Broccoli — 200 g
- Usturoi
Tranzit: 150 g piept de pui la grătar; 3–4 linguri de orez; legume la grătar || 150 g grilled chicken breast; 3–4 tablespoons of rice; grilled vegetables
## Bowl cu ton și năut || Tuna and chickpea bowl
- Ton în apă — 130 g
- Năut fiert — 100 g
- Ulei de măsline — 10 g
- Roșii — 90 g
- Castraveți — 90 g
Tranzit: 1 conservă de ton; 1 conservă mică de năut; roșii cherry || 1 can of tuna; 1 small can of chickpeas; cherry tomatoes
## Pește alb cu cartofi copți || White fish with baked potatoes
- Pește alb — 170 g
- Cartofi — 160 g
- Ulei de măsline — 10 g
- Roșii — 100 g
- Castraveți — 100 g
Tranzit: 1 conservă de ton; 1 cartof copt; salată asortată || 1 can of tuna; 1 baked potato; mixed salad
## Mușchiuleț de porc cu cartof copt || Pork tenderloin with baked potato
- Mușchiuleț de porc — 150 g
- Cartofi — 150 g
- Ulei de măsline — 10 g
- Roșii — 100 g
- Castraveți — 100 g
Tranzit: 150 g fâșii de porc la caserolă; 1 lipie integrală; roșii cherry || 150 g pork strips in a container; 1 wholegrain flatbread; cherry tomatoes
## Tocăniță de vită cu orez || Beef stew with rice
- Carne tocată de vită slabă — 140 g
- Orez alb, crud — 40 g
- Ulei de măsline — 10 g
- Roșii — 100 g
- Ardei gras — 100 g
Tranzit: 150 g friptură de vită slabă; 1 lipie integrală; roșii cherry || 150 g lean roast beef; 1 wholegrain flatbread; cherry tomatoes
## Penne cu roșii și pui || Penne with tomatoes and chicken
- Paste integrale — 50 g
- Piept de pui — 120 g
- Roșii cherry — 150 g
- Sos de roșii — 80 g
- Busuioc, ierburi de Provence
Tranzit: 1 salată cu pui; 1 lipie integrală || 1 chicken salad; 1 wholegrain flatbread
# CINĂ
## Paste cu somon, roșii și telemea || Pasta with salmon, tomatoes and feta
- Somon — 140 g
- Paste integrale — 55 g
- Telemea — 25 g
- Roșii cherry — 100 g
- Spanac — 50 g
- Usturoi, oregano
Tranzit: 1 conservă de somon; 1 lipie integrală; roșii cherry || 1 can of salmon; 1 wholegrain flatbread; cherry tomatoes
## Salată de creveți cu quinoa și avocado || Shrimp salad with quinoa and avocado
- Creveți — 150 g
- Quinoa — 30 g
- Avocado — 50 g
- Castraveți — 100 g
- Roșii — 150 g
- Salată verde — 70 g
- Lămâie, sare, piper
Tranzit: 1 salată cu creveți; 1 pâine integrală mică || 1 shrimp salad; 1 small wholegrain bread roll
## Poke bowl cu tofu și edamame || Poke bowl with tofu and edamame
- Tofu — 100 g
- Edamame — 50 g
- Quinoa — 20 g
- Morcovi — 50 g
- Ardei gras — 50 g
- Ridichi — 50 g
- Sos de soia, ghimbir, lămâie
Tranzit: 1 salată cu tofu sau năut; 1 lipie integrală || 1 tofu or chickpea salad; 1 wholegrain flatbread
## Dovlecei spiralați cu ton și fasole albă || Courgette noodles with tuna and white beans
- Ton în apă — 100 g
- Dovlecei — 300 g
- Fasole albă fiartă — 50 g
- Pătrunjel, lămâie
Tranzit: 1 conservă de ton; 1 conservă mică de fasole albă; castraveți || 1 can of tuna; 1 small can of white beans; cucumbers
## Pește alb cu legume coapte || White fish with roasted vegetables
- Pește alb — 180 g
- Vinete — 125 g
- Conopidă — 125 g
- Ulei de măsline — 10 g
- Smântână 12% — 30 g
Tranzit: 1 conservă de ton; 1 pungă de salată verde; 1 lipie integrală || 1 can of tuna; 1 bag of lettuce; 1 wholegrain flatbread
## Creveți cu ciuperci și mămăligă || Shrimp with mushrooms and polenta
- Creveți — 180 g
- Ciuperci — 150 g
- Ulei de măsline — 5 g
- Mălai — 40 g
- Smântână 12% — 30 g
Tranzit: 200 g brânză de vaci; 1 lipie integrală; ardei gras și castraveți || 200 g cottage cheese; 1 wholegrain flatbread; bell pepper and cucumbers
## Pui cu fasole și varză || Chicken with beans and cabbage
- Piept de pui — 150 g
- Fasole albă fiartă — 110 g
- Ulei de măsline — 10 g
- Varză — 150 g
Tranzit: 1 conservă mică de fasole albă; 1 conservă de piept de pui; roșii cherry || 1 small can of white beans; 1 can of chicken breast; cherry tomatoes
## Wrap cald cu ton și mozzarella || Warm tuna and mozzarella wrap
- Lipie integrală — 45 g
- Ton în apă — 120 g
- Mozzarella — 30 g
- Ardei gras — 50 g
- Salată verde — 50 g
Tranzit: 1 lipie integrală; 1 conservă de ton; 30 g mozzarella; castraveți || 1 wholegrain flatbread; 1 can of tuna; 30 g mozzarella; cucumbers
## Mușchi de vită cu legume || Beef tenderloin with vegetables
- Mușchi de vită — 150 g
- Ciuperci — 100 g
- Ardei gras — 75 g
- Dovlecei — 75 g
- Ulei de măsline — 10 g
- Smântână 12% — 30 g
Tranzit: 150 g friptură de vită rece; salată verde; 1 lipie integrală || 150 g cold roast beef; lettuce; 1 wholegrain flatbread
## Chiftele de vită la cuptor || Baked beef meatballs
- Carne tocată de vită slabă — 140 g
- Conopidă — 125 g
- Ciuperci — 125 g
- Ulei de măsline — 10 g
- Smântână 12% — 30 g
Tranzit: 150 g friptură de vită slabă; salată asortată; 1 lipie integrală || 150 g lean roast beef; mixed salad; 1 wholegrain flatbread
# GUSTARE
## Iaurt grecesc cu miere și nuci || Greek yogurt with honey and walnuts
- Iaurt grecesc 2% — 170 g
- Miere — 10 g
- Nuci — 10 g
Tranzit: 1 iaurt grecesc; 1 pumn de nuci || 1 Greek yogurt; 1 handful of nuts
## Ouă fierte cu castravete și pâine || Boiled eggs with cucumber and bread
- Ouă — 2 buc
- Castraveți — 150 g
- Pâine integrală — 25 g
Tranzit: 2 ouă fierte; 1 castravete || 2 boiled eggs; 1 cucumber
## Brânză cottage cu roșii || Cottage cheese with tomatoes
- Brânză cottage — 150 g
- Roșii — 100 g
- Pâine integrală — 30 g
Tranzit: 1 caserolă de brânză cottage; roșii cherry || 1 tub of cottage cheese; cherry tomatoes
## Humus cu legume crocante || Hummus with crunchy vegetables
- Humus — 60 g
- Morcovi — 80 g
- Castraveți — 80 g
- Ardei gras — 60 g
Tranzit: 1 cutie mică de humus; legume tăiate la caserolă || 1 small tub of hummus; chopped vegetables in a container
## Banană cu unt de arahide || Banana with peanut butter
- Banană — 100 g
- Unt de arahide — 12 g
Tranzit: 1 banană; 1 pumn de arahide || 1 banana; 1 handful of peanuts
## Shake proteic cu banană || Banana protein shake
- Proteină whey — 25 g
- Banană — 80 g
- Lapte 1,5% — 200 ml
Preparare: Totul în blender sau în shaker, cu gheață după gust. || Everything in a blender or shaker, with ice to taste.
Tranzit: 1 shake proteic gata făcut || 1 ready-made protein shake
## Chefir cu ovăz și căpșuni || Kefir with oats and strawberries
- Chefir — 250 ml
- Fulgi de ovăz — 20 g
- Căpșuni — 100 g
Tranzit: 1 sticlă de chefir; 1 măr || 1 bottle of kefir; 1 apple
## Mozzarella cu roșii și busuioc || Mozzarella with tomatoes and basil
- Mozzarella — 50 g
- Roșii — 150 g
- Ulei de măsline — 3 g
- Busuioc, sare, piper
Tranzit: 1 salată caprese la caserolă || 1 caprese salad in a container
## Sandviș cu pastramă de curcan || Turkey pastrami sandwich
- Pastramă de curcan — 60 g
- Pâine de secară — 40 g
- Castraveți — 80 g
Tranzit: 1 sandviș cu curcan || 1 turkey sandwich
## Iaurt cu zmeură și semințe || Yogurt with raspberries and seeds
- Iaurt grecesc 2% — 150 g
- Zmeură — 100 g
- Semințe de dovleac — 10 g
Tranzit: 1 iaurt cu fructe; 1 pumn de semințe || 1 fruit yogurt; 1 handful of seeds
## Kiwi cu migdale || Kiwi with almonds
- Kiwi — 150 g
- Migdale — 15 g
Tranzit: 2 kiwi; 1 pumn de migdale || 2 kiwis; 1 handful of almonds
## Edamame cu sare de mare || Edamame with sea salt
- Edamame — 120 g
- Sare de mare
Tranzit: 1 punguță de edamame || 1 small bag of edamame
# MIC DEJUN
## Omletă cu ciuperci și spanac || Omelette with mushrooms and spinach
- Ouă — 2 buc
- Albuș de ou — 60 g
- Ciuperci — 100 g
- Spanac — 50 g
- Pâine integrală — 35 g
- Ulei de măsline — 5 g
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală || 2–3 boiled eggs; 1 slice of wholegrain bread
## Sandviș cu ou și avocado || Egg and avocado sandwich
- Pâine de secară — 60 g
- Ouă — 2 buc
- Avocado — 40 g
- Roșii — 60 g
Tranzit: 1 sandviș cu ou; 1 roșie || 1 egg sandwich; 1 tomato
## Ovăz cu lapte, măr și scorțișoară || Oats with milk, apple and cinnamon
- Fulgi de ovăz — 40 g
- Lapte 1,5% — 200 ml
- Măr — 100 g
- Proteină whey — 15 g
- Scorțișoară
Preparare: Ovăzul fiert în lapte 3–4 minute, apoi proteina amestecată și mărul ras deasupra. || Cook the oats in milk for 3–4 minutes, then stir in the protein and top with grated apple.
Tranzit: 1 iaurt proteic; 1 măr || 1 protein yogurt; 1 apple
## Pâine cu brânză cottage și roșii || Bread with cottage cheese and tomatoes
- Pâine integrală — 60 g
- Brânză cottage — 120 g
- Roșii — 100 g
- Castraveți — 50 g
Tranzit: 1 caserolă de brânză cottage; 1 chiflă integrală || 1 tub of cottage cheese; 1 wholegrain bread roll
## Budincă de chia cu zmeură || Chia pudding with raspberries
- Semințe de chia — 25 g
- Lapte 1,5% — 150 ml
- Iaurt grecesc 2% — 100 g
- Zmeură — 80 g
Preparare: Chia în lapte, lăsată la frigider peste noapte; dimineața iaurtul și zmeura deasupra. || Chia in milk, left in the fridge overnight; in the morning, top with the yogurt and raspberries.
Tranzit: 1 iaurt grecesc; fructe de sezon || 1 Greek yogurt; seasonal fruit
## Wrap cu ou și pastramă de curcan || Egg and turkey pastrami wrap
- Tortilla integrală — 40 g
- Ouă — 2 buc
- Pastramă de curcan — 40 g
- Ardei gras — 50 g
Tranzit: 1 wrap cu curcan de la magazin || 1 shop-bought turkey wrap
# PRÂNZ
## Pui cu quinoa și legume || Chicken with quinoa and vegetables
- Piept de pui — 150 g
- Quinoa — 50 g
- Dovlecei — 100 g
- Ardei gras — 80 g
- Ulei de măsline — 10 g
Tranzit: 150 g piept de pui la grătar; 1 salată cu quinoa || 150 g grilled chicken breast; 1 quinoa salad
## Cotlet de porc cu fasole verde și cartofi || Pork chop with green beans and potatoes
- Cotlet de porc — 140 g
- Cartofi — 150 g
- Fasole verde — 150 g
- Ulei de măsline — 5 g
Tranzit: 150 g friptură de porc la caserolă; salată || 150 g roast pork in a container; salad
## Vită cu cartofi dulci și broccoli || Beef with sweet potatoes and broccoli
- Pulpă de vită — 150 g
- Cartofi dulci — 200 g
- Broccoli — 150 g
- Ulei de măsline — 8 g
Tranzit: 150 g friptură de vită; 1 cartof copt || 150 g roast beef; 1 baked potato
## Chili cu vită și fasole roșie || Beef and kidney bean chili
- Carne tocată de vită slabă — 130 g
- Fasole roșie — 120 g
- Sos de roșii — 150 g
- Ceapă — 50 g
- Orez alb, crud — 30 g
- Ulei de măsline — 5 g
- Chimen, boia, usturoi
Preparare: Carnea rumenită cu ceapa, apoi fasolea, sosul și condimentele, 15 minute la foc mic; orezul alături. || Brown the beef with the onion, then add the beans, sauce and spices, 15 minutes over low heat; rice on the side.
Tranzit: 1 conservă de chili cu fasole; 1 lipie integrală || 1 can of bean chili; 1 wholegrain flatbread
## Curcan cu paste integrale și broccoli || Turkey with wholegrain pasta and broccoli
- Piept de curcan — 140 g
- Paste integrale — 60 g
- Broccoli — 150 g
- Parmezan — 10 g
- Ulei de măsline — 5 g
Tranzit: 150 g piept de curcan la grătar; 1 salată de paste || 150 g grilled turkey breast; 1 pasta salad
## Somon cu cartofi și salată verde || Salmon with potatoes and green salad
- Somon — 140 g
- Cartofi — 200 g
- Salată verde — 80 g
- Ulei de măsline — 5 g
- Lămâie, mărar
Tranzit: 1 conservă de somon; 1 cartof copt; salată || 1 can of salmon; 1 baked potato; salad
## Paste integrale cu ton și roșii || Wholegrain pasta with tuna and tomatoes
- Paste integrale — 60 g
- Ton în apă — 120 g
- Roșii cherry — 150 g
- Ulei de măsline — 8 g
- Busuioc, usturoi
Tranzit: 1 salată de paste cu ton || 1 tuna pasta salad
## Pui cu bulgur și salată de castraveți || Chicken with bulgur and cucumber salad
- Piept de pui — 150 g
- Bulgur — 50 g
- Castraveți — 150 g
- Iaurt grecesc 2% — 50 g
- Mărar, usturoi
Tranzit: 150 g piept de pui la grătar; 1 lipie integrală; castraveți || 150 g grilled chicken breast; 1 wholegrain flatbread; cucumbers
## Porc cu varză călită || Pork with braised cabbage
- Mușchiuleț de porc — 150 g
- Varză — 250 g
- Sos de roșii — 80 g
- Pâine integrală — 40 g
- Ulei de măsline — 8 g
- Cimbru, piper, foi de dafin
Tranzit: 150 g friptură de porc; salată de varză; 1 felie pâine integrală || 150 g roast pork; cabbage salad; 1 slice of wholegrain bread
# CINĂ
## Omletă cu legume și mozzarella || Omelette with vegetables and mozzarella
- Ouă — 3 buc
- Ardei gras — 80 g
- Ciuperci — 80 g
- Mozzarella — 25 g
- Ulei de măsline — 5 g
Tranzit: 3 ouă fierte; legume tăiate la caserolă || 3 boiled eggs; chopped vegetables in a container
## Salată de pui cu avocado || Chicken salad with avocado
- Piept de pui — 130 g
- Avocado — 50 g
- Salată verde — 80 g
- Roșii — 100 g
- Ulei de măsline — 5 g
- Lămâie, sare, piper
Tranzit: 1 salată cu pui de la magazin || 1 shop-bought chicken salad
## Curcan cu legume la cuptor || Turkey with roasted vegetables
- Piept de curcan — 150 g
- Dovlecei — 150 g
- Ardei gras — 100 g
- Ceapă — 50 g
- Cartofi — 120 g
- Ulei de măsline — 8 g
Tranzit: 150 g piept de curcan la grătar; legume la grătar || 150 g grilled turkey breast; grilled vegetables
## Cod cu cartofi dulci și spanac || Cod with sweet potatoes and spinach
- Cod — 180 g
- Cartofi dulci — 150 g
- Spanac — 80 g
- Ulei de măsline — 8 g
Tranzit: 1 conservă de ton; 1 cartof copt; salată verde || 1 can of tuna; 1 baked potato; green salad
## Salată de ton cu ou și fasole albă || Tuna salad with egg and white beans
- Ton în apă — 100 g
- Ouă — 1 buc
- Fasole albă fiartă — 80 g
- Salată verde — 80 g
- Roșii — 80 g
- Ulei de măsline — 5 g
Tranzit: 1 conservă de ton; 1 conservă mică de fasole albă; roșii cherry || 1 can of tuna; 1 small can of white beans; cherry tomatoes
## Tofu cu orez și legume la wok || Tofu with rice and stir-fried vegetables
- Tofu — 150 g
- Orez alb, crud — 40 g
- Ardei gras — 80 g
- Morcovi — 50 g
- Broccoli — 80 g
- Ulei de măsline — 5 g
- Sos de soia, ghimbir
Tranzit: 1 salată cu tofu sau năut; 1 lipie integrală || 1 tofu or chickpea salad; 1 wholegrain flatbread
## Vită cu ciuperci, dovlecei și orez || Beef with mushrooms, courgettes and rice
- Pulpă de vită — 140 g
- Orez alb, crud — 40 g
- Dovlecei — 100 g
- Ciuperci — 100 g
- Ulei de măsline — 5 g
Tranzit: 150 g friptură de vită; salată verde || 150 g roast beef; green salad
## Cotlet de porc cu salată de varză || Pork chop with cabbage salad
- Cotlet de porc — 140 g
- Varză — 150 g
- Morcovi — 50 g
- Pâine integrală — 40 g
- Ulei de măsline — 5 g
Tranzit: 150 g friptură de porc slabă; salată de varză || 150 g lean roast pork; cabbage salad
## Păstrăv cu broccoli și cartofi || Trout with broccoli and potatoes
- Păstrăv — 180 g
- Broccoli — 150 g
- Cartofi — 120 g
- Ulei de măsline — 5 g
- Lămâie, usturoi
Tranzit: 1 conservă de somon sau ton; 1 cartof copt; salată || 1 can of salmon or tuna; 1 baked potato; salad
# MIC DEJUN
## Hrișcă cu lapte, pară și nuci || Buckwheat with milk, pear and walnuts
- Hrișcă — 40 g
- Lapte 1,5% — 200 g
- Pară — 100 g
- Nuci — 10 g
- Scorțișoară
Preparare: Hrișca fiartă în lapte 10–12 minute; para tăiată cubulețe și nucile deasupra. || Buckwheat cooked in milk for 10–12 minutes; diced pear and walnuts on top.
Tranzit: 200 g iaurt grecesc; 1 pară; 1 pumn de nuci || 200 g Greek yogurt; 1 pear; 1 handful of nuts
## Omletă cu cașcaval și ciuperci || Omelette with cheese and mushrooms
- Ouă — 2 buc
- Albuș de ou — 60 g
- Cașcaval — 20 g
- Ciuperci — 80 g
- Pâine de secară — 40 g
Preparare: Ciupercile călite în puțină apă, apoi ouăle bătute; cașcavalul ras deasupra, cu capac. || Soften the mushrooms in a little water, then add the beaten eggs; grated cheese on top, with the lid on.
Tranzit: 2–3 ouă fierte; 1 felie pâine de secară; 1 bucată de cașcaval || 2–3 boiled eggs; 1 slice of rye bread; 1 piece of cheese
## Iaurt cu mango și semințe de in || Yogurt with mango and flaxseed
- Iaurt grecesc 0% — 250 g
- Mango — 100 g
- Fulgi de ovăz — 20 g
- Semințe de in — 10 g
Tranzit: 1 iaurt grecesc; 1 fruct; 1 pumn de semințe || 1 Greek yogurt; 1 piece of fruit; 1 handful of seeds
## Rondele de orez cu unt de migdale și cottage || Rice cakes with almond butter and cottage cheese
- Rondele de orez — 25 g
- Unt de migdale — 15 g
- Brânză cottage 2% — 150 g
- Banană — 80 g
Tranzit: 150 g brânză cottage; 2 rondele de orez; 1 banană || 150 g cottage cheese; 2 rice cakes; 1 banana
## Ouă ochiuri cu sparanghel || Fried eggs with asparagus
- Ouă — 2 buc
- Sparanghel — 100 g
- Ulei de măsline — 5 g
- Pâine integrală — 40 g
- Rucola — 30 g
Preparare: Sparanghelul la tigaie 4–5 minute cu uleiul măsurat, apoi ouăle ochiuri alături. || Pan-fry the asparagus for 4–5 minutes with the measured oil, then fry the eggs alongside.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală; legume crude || 2–3 boiled eggs; 1 slice of wholegrain bread; raw vegetables
## Mei cu iaurt, portocală și migdale || Millet with yogurt, orange and almonds
- Mei, crud — 40 g
- Iaurt grecesc 2% — 150 g
- Portocală — 120 g
- Migdale — 10 g
Preparare: Meiul fiert în apă 15 minute, lăsat să se răcească; iaurtul, portocala și migdalele deasupra. || Millet cooked in water for 15 minutes and left to cool; yogurt, orange and almonds on top.
Tranzit: 200 g iaurt grecesc; 1 portocală; 1 pumn de migdale || 200 g Greek yogurt; 1 orange; 1 handful of almonds
## Sandviș cu telemea și legume || Feta and vegetable sandwich
- Pâine integrală — 60 g
- Telemea — 40 g
- Ouă — 1 buc
- Roșii — 100 g
- Castraveți — 100 g
Tranzit: 1 sandviș cu brânză din pâine integrală; 1 ou fiert; roșii cherry || 1 wholegrain cheese sandwich; 1 boiled egg; cherry tomatoes
# GUSTARE
## Pară cu cottage și nuci || Pear with cottage cheese and walnuts
- Brânză cottage 2% — 120 g
- Pară — 120 g
- Nuci — 10 g
Tranzit: 1 iaurt proteic; 1 pară || 1 protein yogurt; 1 pear
## Brânză de vaci cu struguri || Cottage cheese with grapes
- Brânză de vaci — 120 g
- Struguri — 100 g
Tranzit: 1 iaurt proteic; 1 ciorchine mic de struguri || 1 protein yogurt; 1 small bunch of grapes
## Iaurt cu ananas || Yogurt with pineapple
- Iaurt grecesc 0% — 200 g
- Ananas — 120 g
Tranzit: 1 iaurt grecesc; 1 caserolă de ananas || 1 Greek yogurt; 1 tub of pineapple
## Iaurt cu curmale și alune || Yogurt with dates and hazelnuts
- Iaurt grecesc 2% — 150 g
- Curmale — 25 g
- Alune de pădure — 10 g
Tranzit: 1 iaurt grecesc; 2 curmale; 1 pumn mic de alune || 1 Greek yogurt; 2 dates; 1 small handful of hazelnuts
## Rondele de orez cu humus și pastramă || Rice cakes with hummus and pastrami
- Rondele de orez — 20 g
- Humus — 30 g
- Pastramă de curcan — 50 g
Tranzit: 1 pachet mic de pastramă de curcan; 2 rondele de orez || 1 small pack of turkey pastrami; 2 rice cakes
## Iaurt cu cireșe || Yogurt with cherries
- Iaurt grecesc 2% — 170 g
- Cireșe — 120 g
Tranzit: 1 iaurt grecesc; 1 caserolă de cireșe || 1 Greek yogurt; 1 tub of cherries
## Pepene galben cu telemea || Melon with feta
- Pepene galben — 200 g
- Telemea — 40 g
- Pâine integrală — 25 g
Tranzit: 1 caserolă de pepene; 1 bucată de telemea || 1 tub of melon; 1 piece of feta
# PRÂNZ
## Macrou la cuptor cu cartofi și sfeclă || Baked mackerel with potatoes and beetroot
- Macrou, crud — 130 g
- Cartofi — 150 g
- Sfeclă roșie — 100 g
- Ulei de măsline — 5 g
Preparare: Macroul și cartofii la cuptor 25 de minute; sfecla coaptă sau fiartă, tăiată felii. || Mackerel and potatoes in the oven for 25 minutes; beetroot roasted or boiled, sliced.
Tranzit: 1 conservă de macrou; 1 cartof copt; salată || 1 can of mackerel; 1 baked potato; salad
## Chiftele de curcan cu cușcuș || Turkey meatballs with couscous
- Carne tocată de curcan — 150 g
- Cușcuș — 50 g
- Castraveți — 100 g
- Roșii — 100 g
- Iaurt grecesc 2% — 50 g
Preparare: Chiftelele la cuptor 20 de minute; cușcușul opărit cu apă fierbinte, 5 minute sub capac; iaurtul ca sos. || Meatballs in the oven for 20 minutes; couscous soaked in boiling water, 5 minutes under a lid; yogurt as a sauce.
Tranzit: 150 g piept de curcan la grătar; 1 salată cu cușcuș || 150 g grilled turkey breast; 1 couscous salad
## Pui cu orez brun și mazăre || Chicken with brown rice and peas
- Piept de pui — 150 g
- Orez brun — 50 g
- Mazăre verde — 80 g
- Morcovi — 60 g
- Ulei de măsline — 5 g
Tranzit: 150 g piept de pui la grătar; 3–4 linguri de orez; legume || 150 g grilled chicken breast; 3–4 tablespoons of rice; vegetables
## Vită cu hrișcă și ciuperci || Beef with buckwheat and mushrooms
- Mușchi de vită — 140 g
- Hrișcă — 50 g
- Ciuperci — 100 g
- Ceapă — 40 g
- Ulei de măsline — 5 g
Preparare: Carnea și ciupercile călite cu ceapa; hrișca fiartă separat 15 minute. || Soften the beef and mushrooms with the onion; buckwheat cooked separately for 15 minutes.
Tranzit: 150 g vită la grătar; 1 garnitură de orez; legume || 150 g grilled beef; 1 side of rice; vegetables
## Somon cu quinoa și sparanghel || Salmon with quinoa and asparagus
- Somon — 140 g
- Quinoa — 50 g
- Sparanghel — 120 g
- Lămâie
Preparare: Somonul și sparanghelul la cuptor 15 minute, cu lămâie; quinoa fiartă 12 minute. || Salmon and asparagus in the oven for 15 minutes, with lemon; quinoa cooked for 12 minutes.
Tranzit: 1 conservă de somon; 1 salată cu quinoa || 1 can of salmon; 1 quinoa salad
## Curcan cu orez brun și varză de Bruxelles || Turkey with brown rice and Brussels sprouts
- Piept de curcan — 150 g
- Orez brun — 50 g
- Varză de Bruxelles — 120 g
- Ulei de măsline — 5 g
Tranzit: 150 g piept de curcan la grătar; 3–4 linguri de orez; legume la grătar || 150 g grilled turkey breast; 3–4 tablespoons of rice; grilled vegetables
## Tortilla cu pui, porumb și fasole || Tortilla with chicken, corn and beans
- Tortilla integrală — 60 g
- Piept de pui — 130 g
- Porumb dulce — 50 g
- Fasole roșie — 50 g
- Ardei gras — 60 g
- Salată verde — 40 g
Tranzit: 1 wrap cu pui din supermarket; 1 fruct || 1 supermarket chicken wrap; 1 piece of fruit
## Paste cu curcan tocat și sos de roșii || Pasta with minced turkey and tomato sauce
- Paste integrale — 60 g
- Carne tocată de curcan — 130 g
- Sos de roșii — 100 g
- Parmezan — 10 g
Preparare: Carnea rumenită, apoi sosul, 10 minute la foc mic; pastele fierte al dente; parmezanul ras deasupra. || Brown the meat, then add the sauce, 10 minutes over low heat; pasta cooked al dente; grated Parmesan on top.
Tranzit: 1 salată de paste cu pui || 1 chicken pasta salad
# CINĂ
## Hering cu cartofi și castraveți || Herring with potatoes and cucumbers
- Hering — 120 g
- Cartofi — 120 g
- Ceapă — 40 g
- Castraveți — 100 g
Tranzit: 1 conservă de pește; 1 cartof copt; salată || 1 can of fish; 1 baked potato; salad
## Salată cu ton, porumb și rucola || Salad with tuna, corn and rocket
- Ton în apă — 130 g
- Porumb dulce — 50 g
- Rucola — 50 g
- Roșii cherry — 100 g
- Ulei de măsline — 5 g
- Pâine integrală — 30 g
Tranzit: 1 salată cu ton; 1 felie pâine integrală || 1 tuna salad; 1 slice of wholegrain bread
## Pește alb cu praz și orez brun || White fish with leeks and brown rice
- Pește alb — 160 g
- Praz — 100 g
- Orez brun — 40 g
- Ulei de măsline — 5 g
Preparare: Prazul călit în puțină apă, peștele deasupra, cu capac, 10 minute; orezul fiert separat. || Soften the leeks in a little water, put the fish on top, lid on, 10 minutes; rice cooked separately.
Tranzit: 1 conservă de ton; 3–4 linguri de orez; salată || 1 can of tuna; 3–4 tablespoons of rice; salad
## Pui cu dovleac copt și rucola || Chicken with roasted squash and rocket
- Piept de pui — 150 g
- Dovleac — 200 g
- Rucola — 40 g
- Semințe de dovleac — 10 g
Preparare: Puiul și dovleacul cubulețe la cuptor 25 de minute; rucola și semințele la final. || Diced chicken and squash in the oven for 25 minutes; rocket and seeds at the end.
Tranzit: 150 g piept de pui la grătar; salată cu semințe || 150 g grilled chicken breast; salad with seeds
## Omletă cu praz și telemea || Omelette with leeks and feta
- Ouă — 2 buc
- Albuș de ou — 100 g
- Praz — 80 g
- Telemea — 30 g
- Pâine de secară — 30 g
Tranzit: 2–3 ouă fierte; 1 bucată de telemea; legume crude || 2–3 boiled eggs; 1 piece of feta; raw vegetables
## Salată de vită cu varză roșie și cușcuș || Beef salad with red cabbage and couscous
- Mușchi de vită — 130 g
- Varză roșie — 120 g
- Cușcuș — 40 g
- Ulei de măsline — 5 g
Tranzit: 150 g vită la grătar; 1 salată de varză || 150 g grilled beef; 1 cabbage salad
## Curcan cu sfeclă coaptă și telemea || Turkey with roasted beetroot and feta
- Piept de curcan — 150 g
- Sfeclă roșie — 150 g
- Telemea — 25 g
- Rucola — 40 g
Tranzit: 150 g piept de curcan la grătar; salată cu brânză || 150 g grilled turkey breast; salad with cheese
## Tofu cu hrișcă și legume || Tofu with buckwheat and vegetables
- Tofu — 150 g
- Hrișcă — 40 g
- Ardei gras — 80 g
- Broccoli — 100 g
- Ulei de măsline — 5 g
Preparare: Tofu rumenit cu uleiul măsurat, apoi legumele la wok 5 minute; hrișca fiartă separat. || Brown the tofu with the measured oil, then stir-fry the vegetables for 5 minutes; buckwheat cooked separately.
Tranzit: 1 salată cu tofu sau edamame; 1 fruct || 1 tofu or edamame salad; 1 piece of fruit
# MIC DEJUN
## Shakshuka cu feta și năut || Shakshuka with feta and chickpeas
- Ouă — 2 buc
- Roșii — 150 g
- Sos de roșii — 60 g
- Ardei gras — 60 g
- Năut fiert — 50 g
- Telemea — 25 g
- Pâine integrală — 30 g
- Chimion, boia
Preparare: Ardeiul călit în puțină apă, apoi roșiile, sosul și năutul 5 minute; ouăle sparte deasupra, cu capac, și telemeaua la final. || Soften the pepper in a splash of water, add the tomatoes, sauce and chickpeas for 5 minutes; crack in the eggs, cover, and finish with the feta.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală; roșii cherry || 2–3 boiled eggs; 1 slice wholegrain bread; cherry tomatoes
## Burrito de mic dejun cu ou și fasole || Breakfast burrito with egg and beans
- Tortilla integrală — 60 g
- Ouă — 2 buc
- Fasole roșie — 50 g
- Ardei gras — 50 g
- Cașcaval — 15 g
- Salsa de roșii
Preparare: Ouăle jumări cu ardeiul, apoi fasolea încălzită; totul în tortilla, cu cașcavalul ras. || Scramble the eggs with the pepper, warm the beans; wrap everything in the tortilla with the grated cheese.
Tranzit: 1 wrap cu ou din supermarket; 1 fruct || 1 egg wrap from the supermarket; 1 fruit
## Bol de iaurt grecesc cu chia și kiwi || Greek yogurt bowl with chia and kiwi
- Iaurt grecesc 0% — 250 g
- Kiwi — 100 g
- Semințe de chia — 10 g
- Granola — 25 g
Tranzit: 1 iaurt grecesc; 1 kiwi; 1 baton proteic || 1 Greek yogurt; 1 kiwi; 1 protein bar
## Terci de ovăz cu dovleac și scorțișoară || Pumpkin spice oatmeal
- Fulgi de ovăz — 45 g
- Lapte 1,5% — 200 g
- Dovleac — 80 g
- Proteină whey — 15 g
- Nuci — 10 g
- Scorțișoară
Preparare: Ovăzul fiert în lapte 5 minute cu dovleacul copt; proteina amestecată la final, de pe foc, și nucile deasupra. || Cook the oats in the milk for 5 minutes with the roasted pumpkin; stir in the protein off the heat and top with walnuts.
Tranzit: 1 iaurt proteic; 1 pumn de nuci; 1 fruct || 1 protein yogurt; 1 handful of walnuts; 1 fruit
## Toast cu somon și brânză cottage || Salmon and cottage cheese toast
- Pâine de secară — 50 g
- Brânză cottage 2% — 100 g
- Somon — 60 g
- Castraveți — 60 g
- Mărar, lămâie
Preparare: Somonul copt sau la tigaie, fulgi peste pâinea unsă cu brânză cottage, cu felii de castravete și mărar. || Bake or pan-sear the salmon, flake it over the bread spread with cottage cheese, with cucumber slices and dill.
Tranzit: 1 sandviș cu somon; 1 iaurt || 1 salmon sandwich; 1 yogurt
## Ouă jumări cu avocado și roșii || Scrambled eggs with avocado and tomatoes
- Ouă — 2 buc
- Albuș de ou — 60 g
- Avocado — 40 g
- Roșii cherry — 100 g
- Pâine integrală — 35 g
Preparare: Ouăle și albușurile jumări la foc mic; avocado feliat și roșiile alături. || Scramble the eggs and egg whites over low heat; serve with sliced avocado and tomatoes.
Tranzit: 2–3 ouă fierte; 1 avocado mic; roșii cherry || 2–3 boiled eggs; 1 small avocado; cherry tomatoes
## Smoothie bowl cu fructe de pădure || Berry smoothie bowl
- Iaurt grecesc 2% — 150 g
- Zmeură — 80 g
- Afine — 80 g
- Banană — 60 g
- Proteină whey — 15 g
- Semințe de dovleac — 10 g
Preparare: Fructele, iaurtul și proteina mixate gros; semințele deasupra. || Blend the fruit, yogurt and protein until thick; top with seeds.
Tranzit: 1 shake proteic; 1 fruct || 1 protein shake; 1 fruit
## Clătite din ovăz cu brânză de vaci || Oat and cottage cheese pancakes
- Fulgi de ovăz — 40 g
- Brânză de vaci — 120 g
- Ouă — 1 buc
- Căpșuni — 100 g
- Miere — 5 g
Preparare: Ovăzul, brânza și oul mixate; clătite mici în tigaie antiaderentă, cu căpșuni și miere. || Blend the oats, cottage cheese and egg; cook small pancakes in a non-stick pan; serve with strawberries and honey.
Tranzit: 1 iaurt proteic; 1 caserolă de căpșuni || 1 protein yogurt; 1 punnet of strawberries
## Congee de orez cu ou și ceapă verde || Rice congee with egg and spring onion
- Orez alb, crud — 50 g
- Ouă — 2 buc
- Ceapă verde — 20 g
- Spanac — 50 g
- Ghimbir, sos de soia
Preparare: Orezul fiert în multă apă 30 de minute, până se face cremă; ouăle fierte moi, spanacul și ceapa verde deasupra. || Simmer the rice in plenty of water for 30 minutes until creamy; top with soft-boiled eggs, spinach and spring onion.
Tranzit: 2 ouă fierte; 1 supă instant de orez || 2 boiled eggs; 1 instant rice soup
## Mic dejun turcesc cu ou, telemea și legume || Turkish breakfast plate
- Ouă — 2 buc
- Telemea — 30 g
- Roșii — 100 g
- Castraveți — 100 g
- Măsline
- Pâine integrală — 40 g
Preparare: Ouăle fierte 8 minute; legumele tăiate, telemeaua și pâinea alături. || Boil the eggs for 8 minutes; serve with sliced vegetables, the white cheese and bread.
Tranzit: 2–3 ouă fierte; 1 bucată de telemea; legume crude || 2–3 boiled eggs; 1 piece of white cheese; raw vegetables
## Quinoa de dimineață cu lapte și mere || Breakfast quinoa with milk and apple
- Quinoa — 40 g
- Lapte 1,5% — 200 g
- Măr — 100 g
- Migdale — 10 g
- Scorțișoară
Preparare: Quinoa fiartă în lapte 15 minute; mărul ras și migdalele deasupra. || Simmer the quinoa in milk for 15 minutes; top with grated apple and almonds.
Tranzit: 1 iaurt; 1 măr; 1 pumn de migdale || 1 yogurt; 1 apple; 1 handful of almonds
## Tofu jumări cu spanac || Tofu scramble with spinach
- Tofu — 150 g
- Spanac — 60 g
- Ardei gras — 50 g
- Ulei de măsline — 5 g
- Pâine integrală — 35 g
- Turmeric, sare
Preparare: Tofu sfărâmat și rumenit cu uleiul măsurat și turmeric; ardeiul și spanacul la final. || Crumble the tofu and brown it in the measured oil with turmeric; add the pepper and spinach at the end.
Tranzit: 1 sandviș vegan cu hummus; 1 fruct || 1 vegan hummus sandwich; 1 fruit
# GUSTARE
## Năut copt crocant || Crispy roasted chickpeas
- Năut fiert — 80 g
- Ulei de măsline — 3 g
- Boia, usturoi praf
Preparare: Năutul uscat cu un prosop, uns cu uleiul și condimentele, la cuptor 25 de minute la 200°C. || Pat the chickpeas dry, toss with the oil and spices, roast for 25 minutes at 200°C.
Tranzit: 1 pachet mic de năut copt || 1 small pack of roasted chickpeas
## Iaurt cu fructe de pădure și migdale || Yogurt with berries and almonds
- Iaurt grecesc 0% — 170 g
- Mure — 80 g
- Migdale — 10 g
Tranzit: 1 iaurt grecesc; 1 pumn de migdale || 1 Greek yogurt; 1 handful of almonds
## Rulouri de curcan cu castravete || Turkey and cucumber roll-ups
- Pastramă de curcan — 70 g
- Brânză cottage 2% — 50 g
- Castraveți — 100 g
Preparare: Feliile de pastramă unse cu brânză cottage, rulate în jurul bețelor de castravete. || Spread the turkey slices with cottage cheese and roll them around cucumber sticks.
Tranzit: 1 pachet de pastramă de curcan; 1 castravete || 1 pack of sliced turkey; 1 cucumber
## Edamame cu lămâie și chili || Edamame with lime and chili
- Edamame — 120 g
- Lămâie, fulgi de chili
Tranzit: 1 pachet de edamame || 1 pack of edamame
## Măr cu brânză cottage și scorțișoară || Apple with cottage cheese and cinnamon
- Măr — 150 g
- Brânză cottage 2% — 120 g
- Scorțișoară
Tranzit: 1 iaurt proteic; 1 măr || 1 protein yogurt; 1 apple
## Shake de cafea proteic || Protein coffee shake
- Lapte 1,5% — 250 g
- Proteină whey — 25 g
- Cafea, gheață
Tranzit: 1 shake proteic gata făcut || 1 ready-to-drink protein shake
## Ou fiert cu ridichi și pâine de secară || Boiled egg with radishes and rye
- Ouă — 2 buc
- Ridichi — 80 g
- Pâine de secară — 25 g
Tranzit: 2 ouă fierte; 1 felie pâine de secară || 2 boiled eggs; 1 slice rye bread
## Tzatziki cu legume crocante || Tzatziki with crunchy vegetables
- Iaurt grecesc 2% — 120 g
- Castraveți — 80 g
- Morcovi — 80 g
- Ardei gras — 60 g
- Usturoi, mărar
Preparare: Jumătate din castravete ras și stors, amestecat cu iaurtul, usturoiul și mărarul; restul legumelor tăiate bețe. || Grate and squeeze half the cucumber, mix with the yogurt, garlic and dill; cut the rest of the vegetables into sticks.
Tranzit: 1 iaurt grecesc; legume crude || 1 Greek yogurt; raw vegetables
## Mango cu iaurt și lime || Mango with yogurt and lime
- Iaurt grecesc 0% — 150 g
- Mango — 100 g
- Lime
Tranzit: 1 iaurt grecesc; 1 caserolă de mango || 1 Greek yogurt; 1 tub of mango
## Rondele de orez cu ricotta și căpșuni || Rice cakes with ricotta and strawberries
- Rondele de orez — 20 g
- Ricotta — 60 g
- Căpșuni — 80 g
Tranzit: 2 rondele de orez; 1 iaurt || 2 rice cakes; 1 yogurt
## Bile energizante cu curmale și ovăz || Date and oat energy balls
- Curmale — 25 g
- Fulgi de ovăz — 20 g
- Unt de arahide — 10 g
- Proteină whey — 10 g
Preparare: Totul mixat, apoi bile mici, la frigider 30 de minute. || Blend everything, roll into small balls and chill for 30 minutes.
Tranzit: 1 baton proteic || 1 protein bar
## Brânză de vaci cu ardei și ceapă verde || Savoury cottage cheese with peppers
- Brânză de vaci — 150 g
- Ardei gras — 60 g
- Ceapă verde — 15 g
- Pâine de secară — 25 g
Tranzit: 1 iaurt proteic; 1 felie pâine de secară || 1 protein yogurt; 1 slice rye bread
# PRÂNZ
## Bowl mexican cu pui și fasole || Mexican chicken burrito bowl
- Piept de pui — 140 g
- Orez brun — 50 g
- Fasole roșie — 60 g
- Porumb dulce — 40 g
- Roșii — 80 g
- Avocado — 30 g
- Chimion, boia, lime
Preparare: Puiul cu condimente la tigaie; orezul fiert separat; totul în bol cu fasolea, porumbul, roșiile și avocado. || Season and pan-cook the chicken; boil the rice separately; build the bowl with beans, corn, tomatoes and avocado.
Tranzit: 1 burrito bowl din supermarket; 1 fruct || 1 supermarket burrito bowl; 1 fruit
## Pui teriyaki cu orez și broccoli || Teriyaki chicken with rice and broccoli
- Piept de pui — 150 g
- Orez alb, crud — 55 g
- Broccoli — 150 g
- Miere — 5 g
- Sos de soia, ghimbir, usturoi
Preparare: Puiul tăiat cuburi, la tigaie; sosul din soia, miere, ghimbir și usturoi adăugat la final, 2 minute; broccoli la abur. || Pan-cook the diced chicken; add the soy, honey, ginger and garlic sauce for the last 2 minutes; steam the broccoli.
Tranzit: 1 caserolă cu pui și orez; legume || 1 chicken and rice box; vegetables
## Salată grecească cu pui și quinoa || Greek chicken and quinoa salad
- Piept de pui — 130 g
- Quinoa — 45 g
- Roșii — 100 g
- Castraveți — 100 g
- Telemea — 25 g
- Ulei de măsline — 5 g
- Oregano, lămâie
Preparare: Puiul la grătar; quinoa fiartă 12 minute și răcită; legumele tăiate, telemeaua sfărâmată, uleiul și lămâia deasupra. || Grill the chicken; boil the quinoa for 12 minutes and let it cool; add chopped vegetables, crumbled feta, oil and lemon.
Tranzit: 1 salată grecească cu pui || 1 Greek chicken salad
## Curry ușor de pui cu năut || Light chicken and chickpea curry
- Piept de pui — 130 g
- Năut fiert — 60 g
- Sos de roșii — 100 g
- Spanac — 60 g
- Iaurt 2% — 60 g
- Orez alb, crud — 40 g
- Curry, ghimbir
Preparare: Puiul rumenit, apoi sosul, năutul și condimentele 15 minute; spanacul și iaurtul la final, de pe foc; orezul fiert separat. || Brown the chicken, add the sauce, chickpeas and spices for 15 minutes; stir in spinach and yogurt off the heat; serve with boiled rice.
Tranzit: 1 caserolă cu curry și orez || 1 curry and rice box
## Kofta de vită cu bulgur și iaurt || Beef kofta with bulgur and yogurt
- Carne tocată de vită slabă — 130 g
- Bulgur — 50 g
- Castraveți — 80 g
- Roșii — 80 g
- Iaurt grecesc 2% — 60 g
- Chimion, pătrunjel
Preparare: Carnea cu condimente formată în rulouri, la cuptor 15 minute; bulgurul opărit 10 minute; iaurtul cu usturoi ca sos. || Shape the spiced mince into koftas and bake for 15 minutes; soak the bulgur for 10 minutes; serve with garlic yogurt.
Tranzit: 1 wrap cu carne la grătar; salată || 1 grilled meat wrap; salad
## Stir-fry de vită cu legume și tăiței de orez || Beef stir-fry with vegetables
- Mușchi de vită — 130 g
- Orez alb, crud — 50 g
- Ardei gras — 80 g
- Broccoli — 100 g
- Ceapă verde — 20 g
- Ulei de măsline — 5 g
- Sos de soia, ghimbir
Preparare: Vita tăiată fâșii, la wok 2 minute, apoi legumele 4 minute; sosul de soia la final; orezul fiert separat. || Stir-fry the sliced beef for 2 minutes, then the vegetables for 4; finish with soy sauce; boil the rice separately.
Tranzit: 1 caserolă asiatică cu vită || 1 Asian beef box
## Paste cu pui, spanac și ricotta || Chicken pasta with spinach and ricotta
- Paste integrale — 60 g
- Piept de pui — 120 g
- Spanac — 80 g
- Ricotta — 40 g
- Parmezan — 10 g
Preparare: Puiul la tigaie, spanacul adăugat să scadă; pastele fierte amestecate cu ricotta și puțină apă de la paste; parmezan deasupra. || Pan-cook the chicken, wilt in the spinach; toss the pasta with ricotta and a little pasta water; top with parmesan.
Tranzit: 1 salată de paste cu pui || 1 chicken pasta salad
## Bowl cu somon și edamame || Salmon and edamame bowl
- Somon — 120 g
- Orez alb, crud — 50 g
- Edamame — 60 g
- Castraveți — 80 g
- Morcovi — 50 g
- Sos de soia, susan
Preparare: Somonul la cuptor 12 minute; orezul fiert; legumele crude feliate; totul în bol cu sos de soia. || Bake the salmon for 12 minutes; boil the rice; slice the raw vegetables; assemble with soy sauce.
Tranzit: 1 poke bowl din supermarket || 1 supermarket poke bowl
## Supă de linte roșie cu pâine || Red lentil soup with bread
- Linte — 70 g
- Morcovi — 80 g
- Ceapă — 50 g
- Sos de roșii — 60 g
- Iaurt grecesc 2% — 50 g
- Pâine integrală — 30 g
- Chimion
Preparare: Ceapa și morcovul înăbușite, apoi lintea, sosul și apa, 20 de minute; pasată și servită cu iaurt. || Soften the onion and carrot, add the lentils, sauce and water for 20 minutes; blend and serve with yogurt.
Tranzit: 1 supă de linte la borcan; 1 iaurt || 1 jar of lentil soup; 1 yogurt
## Ardei umpluți cu curcan și orez || Turkey and rice stuffed peppers
- Ardei gras — 200 g
- Carne tocată de curcan — 130 g
- Orez alb, crud — 35 g
- Sos de roșii — 100 g
- Smântână 12% — 20 g
- Mărar
Preparare: Carnea amestecată cu orezul, mărarul și condimentele; ardeii umpluți la cuptor în sos de roșii 45 de minute; smântâna la servire. || Mix the mince with rice, dill and seasoning; stuff the peppers and bake in tomato sauce for 45 minutes; serve with sour cream.
Tranzit: 1 caserolă cu ardei umpluți || 1 box of stuffed peppers
## Papricaș ușor de pui cu mămăligă || Light chicken paprikash with polenta
- Pulpă de pui — 140 g
- Ceapă — 60 g
- Ardei gras — 60 g
- Sos de roșii — 60 g
- Smântână 12% — 25 g
- Mălai — 45 g
- Boia
Preparare: Ceapa și ardeiul înăbușite, puiul și boiaua, apoi sosul, 30 de minute; smântâna la final; mămăliga separat. || Soften the onion and pepper, add the chicken and paprika, then the sauce, 30 minutes; stir in sour cream; cook the polenta separately.
Tranzit: 1 caserolă cu pui și garnitură || 1 chicken and side box
## Tocăniță de legume cu ou și pâine || Vegetable stew with egg and bread
- Ouă — 2 buc
- Vinete — 100 g
- Dovlecei — 100 g
- Ardei gras — 80 g
- Sos de roșii — 80 g
- Pâine integrală — 40 g
Preparare: Legumele cuburi, înăbușite cu sosul 20 de minute; ouăle fierte sau ochiuri deasupra. || Dice the vegetables and stew them in the sauce for 20 minutes; top with boiled or fried eggs.
Tranzit: 2 ouă fierte; 1 salată de legume || 2 boiled eggs; 1 vegetable salad
## Wrap cu falafel copt și hummus || Baked falafel wrap with hummus
- Năut fiert — 100 g
- Lipie integrală — 50 g
- Humus — 30 g
- Salată verde — 40 g
- Roșii — 60 g
- Pătrunjel, chimion
Preparare: Năutul pisat cu pătrunjel și chimion, format în bile, la cuptor 20 de minute; în lipie cu hummus și legume. || Mash the chickpeas with parsley and cumin, shape into balls and bake for 20 minutes; wrap with hummus and vegetables.
Tranzit: 1 wrap cu falafel; 1 iaurt || 1 falafel wrap; 1 yogurt
# CINĂ
## Somon cu sparanghel și cartofi noi || Salmon with asparagus and new potatoes
- Somon — 130 g
- Sparanghel — 120 g
- Cartofi — 150 g
- Lămâie, mărar
Preparare: Cartofii fierți 15 minute; somonul și sparanghelul la cuptor 12 minute, cu lămâie. || Boil the potatoes for 15 minutes; bake the salmon and asparagus for 12 minutes with lemon.
Tranzit: 1 conservă de somon; 1 cartof copt; salată || 1 tin of salmon; 1 baked potato; salad
## Cod cu linte și roșii || Cod with lentils and tomatoes
- Cod — 160 g
- Linte — 45 g
- Roșii cherry — 100 g
- Rucola — 30 g
- Ulei de măsline — 5 g
Preparare: Lintea fiartă 20 de minute; codul la tigaie 3–4 minute pe parte; roșiile și rucola alături, cu uleiul. || Boil the lentils for 20 minutes; pan-cook the cod 3–4 minutes per side; serve with tomatoes, rocket and the oil.
Tranzit: 1 conservă de ton; 1 salată cu linte || 1 tin of tuna; 1 lentil salad
## Pui la cuptor cu ratatouille || Roast chicken with ratatouille
- Piept de pui — 140 g
- Vinete — 100 g
- Dovlecei — 100 g
- Ardei gras — 80 g
- Roșii — 100 g
- Ulei de măsline — 5 g
- Cimbru, usturoi
Preparare: Legumele cuburi, la cuptor cu uleiul și cimbrul 30 de minute; puiul alături în ultimele 20. || Roast the diced vegetables with the oil and thyme for 30 minutes; add the chicken for the last 20.
Tranzit: 150 g piept de pui la grătar; legume la grătar || 150 g grilled chicken breast; grilled vegetables
## Creveți cu usturoi și dovlecei spiralați || Garlic shrimp with courgette noodles
- Creveți — 160 g
- Dovlecei — 200 g
- Roșii cherry — 80 g
- Ulei de măsline — 5 g
- Parmezan — 10 g
- Usturoi, chili
Preparare: Creveții la tigaie cu usturoiul și uleiul 3 minute; dovleceii spiralați 2 minute; parmezan deasupra. || Sauté the shrimp with garlic and oil for 3 minutes; add the spiralised courgette for 2; top with parmesan.
Tranzit: 1 salată cu creveți || 1 shrimp salad
## Omletă la cuptor cu legume și feta || Baked vegetable frittata with feta
- Ouă — 2 buc
- Albuș de ou — 100 g
- Ardei gras — 60 g
- Spanac — 50 g
- Telemea — 25 g
- Pâine de secară — 30 g
Preparare: Ouăle bătute cu legumele și telemeaua, la cuptor 20 de minute în formă mică. || Whisk the eggs with the vegetables and feta and bake in a small dish for 20 minutes.
Tranzit: 2–3 ouă fierte; 1 bucată de telemea; legume crude || 2–3 boiled eggs; 1 piece of feta; raw vegetables
## Curcan cu piure de conopidă || Turkey with cauliflower mash
- Piept de curcan — 150 g
- Conopidă — 200 g
- Lapte 1,5% — 50 g
- Fasole verde — 100 g
- Ulei de măsline — 5 g
Preparare: Conopida fiartă și pasată cu laptele; curcanul la tigaie cu uleiul; fasolea verde la abur. || Boil and mash the cauliflower with the milk; pan-cook the turkey in the oil; steam the green beans.
Tranzit: 150 g piept de curcan la grătar; legume || 150 g grilled turkey breast; vegetables
## Tofu glazurat cu legume și quinoa || Glazed tofu with vegetables and quinoa
- Tofu — 150 g
- Quinoa — 40 g
- Broccoli — 100 g
- Morcovi — 60 g
- Miere — 5 g
- Sos de soia, ghimbir
Preparare: Tofu rumenit, glazurat cu soia, miere și ghimbir; legumele la abur; quinoa fiartă 12 minute. || Brown the tofu and glaze with soy, honey and ginger; steam the vegetables; boil the quinoa for 12 minutes.
Tranzit: 1 salată cu tofu; 1 fruct || 1 tofu salad; 1 fruit
## Vită cu salată thai de varză || Beef with Thai cabbage salad
- Mușchi de vită — 130 g
- Varză roșie — 100 g
- Morcovi — 60 g
- Castraveți — 60 g
- Unt de arahide — 10 g
- Lime, sos de soia, coriandru
Preparare: Vita la grătar, feliată subțire; legumele rase, cu sos din unt de arahide, lime și soia. || Grill and thinly slice the beef; shred the vegetables and dress with peanut butter, lime and soy.
Tranzit: 150 g vită la grătar; 1 salată de varză || 150 g grilled beef; 1 cabbage salad
## Păstrăv la cuptor cu legume mediteraneene || Baked trout with Mediterranean vegetables
- Păstrăv — 160 g
- Dovlecei — 100 g
- Roșii cherry — 100 g
- Ardei gras — 60 g
- Ulei de măsline — 5 g
- Lămâie, oregano
Preparare: Peștele și legumele în aceeași tavă, cu uleiul și lămâia, 20 de minute la 200°C. || Bake the fish and vegetables in one tray with the oil and lemon for 20 minutes at 200°C.
Tranzit: 1 conservă de pește; salată || 1 tin of fish; salad
## Supă cremă de dovleac cu pui || Pumpkin soup with chicken
- Dovleac — 250 g
- Piept de pui — 120 g
- Ceapă — 40 g
- Smântână 12% — 20 g
- Semințe de dovleac — 10 g
Preparare: Dovleacul și ceapa fierte 20 de minute și pasate; puiul la tigaie, cuburi deasupra, cu smântâna și semințele. || Boil the pumpkin and onion for 20 minutes and blend; top with pan-cooked diced chicken, sour cream and seeds.
Tranzit: 1 supă cremă la borcan; 150 g pui la grătar || 1 jar of soup; 150 g grilled chicken
## Salată niçoise cu ton || Tuna niçoise salad
- Ton în apă — 120 g
- Ouă — 1 buc
- Cartofi — 100 g
- Fasole verde — 80 g
- Salată verde — 50 g
- Ulei de măsline — 5 g
Preparare: Cartofii și fasolea verde fierte, oul fiert 8 minute; totul pe salată, cu tonul și uleiul. || Boil the potatoes, green beans and egg (8 minutes); arrange on lettuce with the tuna and oil.
Tranzit: 1 salată cu ton; 1 ou fiert || 1 tuna salad; 1 boiled egg
## Chili vegetarian cu fasole și porumb || Vegetarian bean and corn chili
- Fasole roșie — 100 g
- Porumb dulce — 50 g
- Ardei gras — 80 g
- Sos de roșii — 120 g
- Iaurt grecesc 2% — 60 g
- Chimion, boia, chili
Preparare: Ardeiul înăbușit, apoi fasolea, porumbul, sosul și condimentele 20 de minute; iaurtul deasupra la servire. || Soften the pepper, add the beans, corn, sauce and spices for 20 minutes; serve with yogurt on top.
Tranzit: 1 conservă de fasole cu legume; 1 iaurt || 1 tin of beans with vegetables; 1 yogurt
## Pulpă de pui cu varză de Bruxelles și cartofi dulci || Chicken thigh with sprouts and sweet potato
- Pulpă de pui — 140 g
- Varză de Bruxelles — 120 g
- Cartofi dulci — 120 g
- Ulei de măsline — 3 g
- Rozmarin
Preparare: Totul în aceeași tavă, la cuptor 30 de minute la 200°C. || Roast everything in one tray for 30 minutes at 200°C.
Tranzit: 150 g pui la grătar; 1 cartof dulce copt || 150 g grilled chicken; 1 baked sweet potato
# MIC DEJUN
## Frittata italiană cu dovlecel și parmezan || Italian courgette and parmesan frittata
- Ouă — 2 buc
- Albuș de ou — 80 g
- Dovlecei — 100 g
- Parmezan — 10 g
- Pâine integrală — 30 g
Preparare: Dovlecelul ras, călit 3 minute; ouăle bătute cu parmezanul turnate peste, cu capac, la foc mic. || Grate and sauté the courgette for 3 minutes; pour over the eggs whisked with parmesan, cover and cook on low.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală || 2–3 boiled eggs; 1 slice wholegrain bread
## Skyr nordic cu ovăz și afine || Nordic yogurt bowl with oats and blueberries
- Iaurt grecesc 0% — 250 g
- Fulgi de ovăz — 30 g
- Afine — 100 g
- Semințe de in — 10 g
Tranzit: 1 iaurt grecesc; 1 caserolă de afine || 1 Greek yogurt; 1 punnet of blueberries
## Huevos rancheros ușori || Light huevos rancheros
- Ouă — 2 buc
- Tortilla integrală — 40 g
- Fasole roșie — 50 g
- Sos de roșii — 60 g
- Avocado — 30 g
- Chimion, chili
Preparare: Fasolea încălzită în sos; ouăle ochiuri în tigaie antiaderentă; totul pe tortilla, cu avocado. || Warm the beans in the sauce; fry the eggs in a non-stick pan; serve on the tortilla with avocado.
Tranzit: 1 wrap cu ou; 1 fruct || 1 egg wrap; 1 fruit
## Pâine de secară cu ou și spanac || Rye toast with egg and spinach
- Pâine de secară — 50 g
- Ouă — 2 buc
- Spanac — 60 g
- Brânză cottage 2% — 50 g
Preparare: Spanacul scăzut în tigaie; ouăle poșate sau ochiuri; pâinea unsă cu brânză cottage, cu spanacul și ouăle deasupra. || Wilt the spinach; poach or fry the eggs; spread the toast with cottage cheese and top with spinach and eggs.
Tranzit: 2 ouă fierte; 1 sandviș cu brânză || 2 boiled eggs; 1 cheese sandwich
## Bircher muesli cu măr și iaurt || Bircher muesli with apple and yogurt
- Fulgi de ovăz — 40 g
- Iaurt 2% — 150 g
- Lapte 1,5% — 80 g
- Măr — 100 g
- Alune de pădure — 10 g
Preparare: Ovăzul înmuiat peste noapte în lapte și iaurt; mărul ras și alunele dimineața. || Soak the oats overnight in milk and yogurt; add grated apple and hazelnuts in the morning.
Tranzit: 1 iaurt; 1 măr; 1 pumn de alune || 1 yogurt; 1 apple; 1 handful of hazelnuts
## Bol japonez cu orez, ou și edamame || Japanese rice bowl with egg and edamame
- Orez alb, crud — 45 g
- Ouă — 2 buc
- Edamame — 50 g
- Castraveți — 60 g
- Sos de soia, susan
Preparare: Orezul fiert; ouăle fierte moi 6 minute; edamame și castravete alături, cu sos de soia. || Boil the rice; soft-boil the eggs for 6 minutes; serve with edamame, cucumber and soy sauce.
Tranzit: 2 ouă fierte; 1 caserolă cu orez || 2 boiled eggs; 1 rice box
## Toast cu unt de arahide și banană || Peanut butter and banana toast
- Pâine integrală — 50 g
- Unt de arahide — 15 g
- Banană — 80 g
- Iaurt grecesc 0% — 150 g
Tranzit: 1 sandviș cu unt de arahide; 1 iaurt || 1 peanut butter sandwich; 1 yogurt
## Mămăligă cu brânză și ou || Polenta with cheese and egg
- Mălai — 40 g
- Brânză de vaci — 100 g
- Ouă — 1 buc
- Smântână 12% — 20 g
Preparare: Mămăliga fiartă 10 minute; brânza și smântâna deasupra, oul ochi alături. || Cook the polenta for 10 minutes; top with cottage cheese and sour cream, with a fried egg on the side.
Tranzit: 1 iaurt; 1 felie pâine cu brânză || 1 yogurt; 1 slice of bread with cheese
## Chia pudding cu mango și cocos || Mango chia pudding
- Semințe de chia — 20 g
- Băutură vegetală de migdale — 200 g
- Mango — 100 g
- Proteină whey — 15 g
Preparare: Chia și proteina amestecate în băutura de migdale, la frigider peste noapte; mango deasupra. || Stir the chia and protein into the almond drink and chill overnight; top with mango.
Tranzit: 1 shake proteic; 1 fruct || 1 protein shake; 1 fruit
## Wrap cu ricotta, spanac și ou || Ricotta, spinach and egg wrap
- Lipie integrală — 50 g
- Ricotta — 60 g
- Ouă — 1 buc
- Spanac — 50 g
- Roșii — 60 g
Preparare: Oul jumări cu spanacul; lipia unsă cu ricotta, umplută și rulată. || Scramble the egg with spinach; spread the wrap with ricotta, fill and roll.
Tranzit: 1 wrap cu ou; 1 iaurt || 1 egg wrap; 1 yogurt
## Brânză de vaci cu hrișcă și fructe || Cottage cheese with buckwheat and fruit
- Brânză de vaci — 150 g
- Hrișcă — 30 g
- Piersici — 100 g
- Miere — 5 g
Preparare: Hrișca fiartă 15 minute și răcită; brânza, fructele și mierea deasupra. || Boil the buckwheat for 15 minutes and cool; top with cottage cheese, fruit and honey.
Tranzit: 1 iaurt proteic; 1 fruct || 1 protein yogurt; 1 fruit
## Sandviș cu somon și ou || Salmon and egg sandwich
- Pâine integrală — 50 g
- Somon — 50 g
- Ouă — 1 buc
- Salată verde — 30 g
- Castraveți — 50 g
Preparare: Somonul copt, oul fiert; totul pe pâine cu salată și castravete. || Bake the salmon and boil the egg; layer everything on bread with lettuce and cucumber.
Tranzit: 1 sandviș cu somon || 1 salmon sandwich
# GUSTARE
## Hummus de sfeclă cu morcovi || Beetroot hummus with carrots
- Humus — 50 g
- Sfeclă roșie — 50 g
- Morcovi — 100 g
Preparare: Sfecla coaptă mixată cu hummusul; morcovii tăiați bețe. || Blend the roasted beetroot with the hummus; cut the carrots into sticks.
Tranzit: 1 caserolă de hummus; morcovi || 1 tub of hummus; carrots
## Pepene galben cu pastramă de curcan || Melon with turkey ham
- Pepene galben — 200 g
- Pastramă de curcan — 50 g
Tranzit: 1 caserolă de pepene; 1 pachet mic de pastramă || 1 tub of melon; 1 small pack of turkey ham
## Iaurt cu piersici și granola || Yogurt with peaches and granola
- Iaurt grecesc 2% — 150 g
- Piersici — 100 g
- Granola — 20 g
Tranzit: 1 iaurt grecesc; 1 fruct || 1 Greek yogurt; 1 fruit
## Lapte bătut cu fulgi de ovăz și mure || Buttermilk with oats and blackberries
- Lapte bătut — 250 g
- Fulgi de ovăz — 20 g
- Mure — 70 g
Tranzit: 1 lapte bătut; 1 fruct || 1 buttermilk; 1 fruit
## Ou fiert cu avocado || Boiled egg with avocado
- Ouă — 2 buc
- Avocado — 40 g
- Sare, piper
Tranzit: 2 ouă fierte; 1 avocado mic || 2 boiled eggs; 1 small avocado
## Ricotta cu pară și miere || Ricotta with pear and honey
- Ricotta — 80 g
- Pară — 120 g
- Miere — 5 g
- Nuci — 5 g
Tranzit: 1 iaurt proteic; 1 pară || 1 protein yogurt; 1 pear
## Smoothie verde cu spanac și banană || Green spinach and banana smoothie
- Lapte 1,5% — 200 g
- Spanac — 40 g
- Banană — 80 g
- Proteină whey — 15 g
Preparare: Totul mixat cu gheață. || Blend everything with ice.
Tranzit: 1 shake proteic; 1 banană || 1 protein shake; 1 banana
## Bețe de legume cu iaurt cu ierburi || Vegetable sticks with herb yogurt dip
- Iaurt grecesc 2% — 120 g
- Ardei gras — 80 g
- Ridichi — 60 g
- Castraveți — 80 g
- Mărar, usturoi
Tranzit: 1 iaurt grecesc; legume crude || 1 Greek yogurt; raw vegetables
## Rondele de orez cu ton || Rice cakes with tuna
- Rondele de orez — 20 g
- Ton în apă — 70 g
- Iaurt grecesc 0% — 30 g
- Ceapă verde — 10 g
Preparare: Tonul amestecat cu iaurtul și ceapa verde, pe rondele. || Mix the tuna with yogurt and spring onion and spread on the rice cakes.
Tranzit: 1 conservă mică de ton; 2 rondele de orez || 1 small tin of tuna; 2 rice cakes
## Chefir cu zmeură || Kefir with raspberries
- Chefir — 250 g
- Zmeură — 80 g
Tranzit: 1 chefir; 1 fruct || 1 kefir; 1 fruit
## Mozzarella cu pepene și mentă || Mozzarella with melon and mint
- Mozzarella — 50 g
- Pepene galben — 150 g
- Mentă
Tranzit: 1 mozzarella mică; 1 caserolă de pepene || 1 small mozzarella; 1 tub of melon
## Fistic cu portocală || Pistachios with an orange
- Fistic — 15 g
- Portocală — 150 g
Tranzit: 1 pumn de fistic; 1 portocală || 1 handful of pistachios; 1 orange
# PRÂNZ
## Risotto cu orez brun, pui și ciuperci || Brown rice risotto with chicken and mushrooms
- Orez brun — 50 g
- Piept de pui — 130 g
- Ciuperci — 100 g
- Ceapă — 40 g
- Parmezan — 10 g
Preparare: Ceapa și ciupercile călite, apoi orezul și apa adăugată treptat, 30 de minute; puiul la tigaie, adăugat la final cu parmezanul. || Soften the onion and mushrooms, add the rice and water gradually for 30 minutes; stir in the pan-cooked chicken and parmesan at the end.
Tranzit: 1 caserolă cu pui și orez || 1 chicken and rice box
## Bibimbap cu vită și legume || Beef bibimbap
- Carne tocată de vită slabă — 120 g
- Orez alb, crud — 50 g
- Spanac — 60 g
- Morcovi — 60 g
- Ouă — 1 buc
- Sos de soia, chili
Preparare: Carnea rumenită cu soia; legumele scurt la tigaie; totul peste orez, cu oul ochi deasupra. || Brown the mince with soy; quickly cook the vegetables; serve over rice with a fried egg on top.
Tranzit: 1 caserolă asiatică cu vită || 1 Asian beef box
## Paella ușoară cu pui și creveți || Light chicken and shrimp paella
- Piept de pui — 90 g
- Creveți — 70 g
- Orez alb, crud — 50 g
- Ardei gras — 60 g
- Mazăre verde — 40 g
- Sos de roșii — 50 g
- Boia, turmeric
Preparare: Puiul rumenit, apoi ardeiul, orezul, sosul, condimentele și apa, 18 minute; creveții și mazărea în ultimele 5. || Brown the chicken, add the pepper, rice, sauce, spices and water for 18 minutes; add the shrimp and peas for the last 5.
Tranzit: 1 caserolă cu orez și pui || 1 chicken and rice box
## Pui tandoori cu iaurt și salată || Tandoori chicken with yogurt and salad
- Piept de pui — 150 g
- Iaurt 2% — 60 g
- Cartofi — 150 g
- Castraveți — 80 g
- Roșii — 80 g
- Garam masala, usturoi
Preparare: Puiul marinat în iaurt și condimente, la cuptor 25 de minute; cartofii copți alături; salata de castraveți și roșii. || Marinate the chicken in yogurt and spices and bake for 25 minutes; roast the potatoes alongside; serve with cucumber and tomato salad.
Tranzit: 150 g piept de pui la grătar; 1 cartof copt || 150 g grilled chicken breast; 1 baked potato
## Salată caesar ușoară cu pui || Light chicken caesar salad
- Piept de pui — 140 g
- Salată verde — 80 g
- Parmezan — 10 g
- Iaurt grecesc 2% — 40 g
- Pâine integrală — 30 g
- Lămâie, usturoi, muștar
Preparare: Puiul la grătar; pâinea prăjită cuburi; sosul din iaurt, lămâie, usturoi și muștar. || Grill the chicken; toast the bread into croutons; make the dressing from yogurt, lemon, garlic and mustard.
Tranzit: 1 salată caesar cu pui || 1 chicken caesar salad
## Musaca ușoară cu vinete și curcan || Light turkey and aubergine moussaka
- Carne tocată de curcan — 130 g
- Vinete — 150 g
- Cartofi — 100 g
- Sos de roșii — 80 g
- Iaurt grecesc 2% — 50 g
- Ouă — 1 buc
Preparare: Vinetele și cartofii feliați, copți; carnea înăbușită în sos; straturi în tavă, cu iaurtul bătut cu oul deasupra, 25 de minute la cuptor. || Bake the sliced aubergine and potatoes; simmer the mince in the sauce; layer in a dish, top with yogurt whisked with the egg and bake for 25 minutes.
Tranzit: 1 caserolă cu carne și legume || 1 meat and vegetable box
## Somon cu hrișcă și castraveți murați || Salmon with buckwheat and pickles
- Somon — 120 g
- Hrișcă — 50 g
- Castraveți — 80 g
- Mărar
Preparare: Hrișca fiartă 15 minute; somonul la cuptor 12 minute; castravetele și mărarul alături. || Boil the buckwheat for 15 minutes; bake the salmon for 12; serve with cucumber and dill.
Tranzit: 1 conservă de somon; 1 salată || 1 tin of salmon; 1 salad
## Ciorbă de perișoare de curcan || Turkey meatball sour soup
- Carne tocată de curcan — 130 g
- Orez alb, crud — 25 g
- Morcovi — 60 g
- Ceapă — 40 g
- Ardei gras — 50 g
- Sos de roșii — 50 g
- Leuștean, borș
Preparare: Perișoarele din carne și orez, fierte cu legumele 25 de minute; borșul și leușteanul la final. || Shape meatballs from the mince and rice and simmer with the vegetables for 25 minutes; add the sour borscht and lovage at the end.
Tranzit: 1 supă la borcan; 150 g pui la grătar || 1 jar of soup; 150 g grilled chicken
## Fasole bătută cu salată de varză și pui || Romanian bean dip with cabbage salad and chicken
- Fasole albă fiartă — 120 g
- Piept de pui — 100 g
- Varză — 100 g
- Ceapă — 30 g
- Ulei de măsline — 5 g
- Usturoi, boia
Preparare: Fasolea pasată cu usturoiul; ceapa călită cu boia deasupra; puiul la grătar; varza tocată cu oțet. || Mash the beans with garlic; top with onion softened with paprika; grill the chicken; serve with shredded cabbage dressed with vinegar.
Tranzit: 1 salată de fasole; 150 g pui la grătar || 1 bean salad; 150 g grilled chicken
## Shawarma de pui la farfurie || Chicken shawarma plate
- Piept de pui — 140 g
- Bulgur — 45 g
- Roșii — 80 g
- Varză roșie — 80 g
- Iaurt grecesc 2% — 50 g
- Chimion, boia, usturoi
Preparare: Puiul marinat în condimente, la tigaie fâșii; bulgurul opărit; legumele tăiate; iaurtul cu usturoi ca sos. || Marinate the chicken in the spices and pan-cook in strips; soak the bulgur; chop the vegetables; serve with garlic yogurt.
Tranzit: 1 shaorma la farfurie fără cartofi prăjiți || 1 shawarma plate without fries
## Gnocchi de cartofi cu sos de roșii și mozzarella || Potato gnocchi with tomato and mozzarella
- Cartofi — 200 g
- Făină de ovăz — 30 g
- Sos de roșii — 100 g
- Mozzarella — 40 g
- Piept de curcan — 100 g
- Busuioc
Preparare: Cartofii fierți și pasați cu făina, rulați și tăiați, fierți până ies la suprafață; curcanul la tigaie; totul în sos, cu mozzarella. || Boil and mash the potatoes with the flour, roll and cut, boil until they float; pan-cook the turkey; toss everything in the sauce with mozzarella.
Tranzit: 1 caserolă cu paste și pui || 1 chicken pasta box
## Salată de quinoa cu năut și legume coapte || Quinoa salad with chickpeas and roasted vegetables
- Quinoa — 45 g
- Năut fiert — 80 g
- Dovlecei — 100 g
- Ardei gras — 80 g
- Telemea — 25 g
- Ulei de măsline — 5 g
Preparare: Legumele la cuptor 20 de minute; quinoa fiartă 12 minute; totul amestecat cu năutul și telemeaua. || Roast the vegetables for 20 minutes; boil the quinoa for 12; toss with chickpeas and feta.
Tranzit: 1 salată cu quinoa și năut || 1 quinoa and chickpea salad
## Burger de vită fără chiflă cu cartofi dulci || Bunless beef burger with sweet potato
- Carne tocată de vită slabă — 140 g
- Cartofi dulci — 150 g
- Salată verde — 40 g
- Roșii — 60 g
- Cașcaval — 15 g
Preparare: Burgerul la tigaie 4 minute pe parte, cu cașcavalul deasupra; cartofii dulci la cuptor 25 de minute. || Pan-cook the burger 4 minutes per side with the cheese on top; roast the sweet potato for 25 minutes.
Tranzit: 150 g vită la grătar; 1 cartof dulce copt || 150 g grilled beef; 1 baked sweet potato
# CINĂ
## Tocăniță de vită cu legume || Beef and vegetable stew
- Pulpă de vită — 130 g
- Morcovi — 80 g
- Ceapă — 50 g
- Cartofi — 100 g
- Sos de roșii — 60 g
- Cimbru, foi de dafin
Preparare: Carnea cuburi rumenită, apoi legumele și sosul, la foc mic 60 de minute. || Brown the diced beef, add the vegetables and sauce and simmer for 60 minutes.
Tranzit: 150 g vită la grătar; legume || 150 g grilled beef; vegetables
## Pește alb în stil thai cu legume || Thai-style white fish with vegetables
- Pește alb — 160 g
- Ardei gras — 80 g
- Broccoli — 100 g
- Orez alb, crud — 35 g
- Lime, ghimbir, chili, sos de soia
Preparare: Peștele și legumele în folie, cu ghimbir, lime și soia, 15 minute la cuptor; orezul fiert separat. || Bake the fish and vegetables in foil with ginger, lime and soy for 15 minutes; boil the rice separately.
Tranzit: 1 conservă de ton; 1 salată || 1 tin of tuna; 1 salad
## Pui cu sos de muștar și fasole verde || Mustard chicken with green beans
- Piept de pui — 150 g
- Fasole verde — 150 g
- Smântână 12% — 30 g
- Cartofi — 100 g
- Muștar
Preparare: Puiul la tigaie, apoi smântâna cu muștar 2 minute; fasolea verde și cartofii fierți alături. || Pan-cook the chicken, then add the sour cream with mustard for 2 minutes; serve with boiled green beans and potatoes.
Tranzit: 150 g piept de pui la grătar; legume || 150 g grilled chicken breast; vegetables
## Salată de linte cu somon || Lentil salad with salmon
- Linte — 45 g
- Somon — 110 g
- Rucola — 40 g
- Roșii — 80 g
- Ulei de măsline — 3 g
- Lămâie
Preparare: Lintea fiartă 20 de minute și răcită; somonul la cuptor, fulgi peste salată; uleiul și lămâia. || Boil the lentils for 20 minutes and cool; bake the salmon and flake it over the salad; dress with oil and lemon.
Tranzit: 1 conservă de somon; 1 salată cu linte || 1 tin of salmon; 1 lentil salad
## Omletă spaniolă cu cartofi || Spanish potato omelette
- Ouă — 2 buc
- Albuș de ou — 100 g
- Cartofi — 120 g
- Ceapă — 40 g
- Ulei de măsline — 5 g
Preparare: Cartofii și ceapa feliați subțire, înăbușiți cu uleiul 10 minute; ouăle turnate peste, la foc mic, cu capac. || Slice the potatoes and onion thinly and soften in the oil for 10 minutes; pour over the eggs and cook covered on low heat.
Tranzit: 2–3 ouă fierte; 1 cartof copt || 2–3 boiled eggs; 1 baked potato
## Curcan cu legume la wok și hrișcă || Turkey stir-fry with buckwheat
- Piept de curcan — 140 g
- Hrișcă — 40 g
- Ardei gras — 80 g
- Varză — 100 g
- Ulei de măsline — 5 g
- Sos de soia, ghimbir
Preparare: Curcanul fâșii, la wok 4 minute, apoi legumele 4 minute; hrișca fiartă separat. || Stir-fry the turkey strips for 4 minutes, then the vegetables for 4; boil the buckwheat separately.
Tranzit: 150 g curcan la grătar; legume || 150 g grilled turkey; vegetables
## Dovlecei umpluți cu curcan || Turkey-stuffed courgettes
- Dovlecei — 250 g
- Carne tocată de curcan — 130 g
- Sos de roșii — 80 g
- Mozzarella — 25 g
- Ceapă — 30 g
Preparare: Dovleceii scobiți; carnea călită cu ceapa și sosul, pusă în ei; mozzarella deasupra, 25 de minute la cuptor. || Hollow out the courgettes; cook the mince with onion and sauce and fill them; top with mozzarella and bake for 25 minutes.
Tranzit: 150 g curcan la grătar; legume la grătar || 150 g grilled turkey; grilled vegetables
## Bowl cu tofu, cartofi dulci și spanac || Tofu, sweet potato and spinach bowl
- Tofu — 140 g
- Cartofi dulci — 120 g
- Spanac — 60 g
- Humus — 25 g
- Semințe de dovleac — 5 g
Preparare: Tofu și cartofii dulci cuburi, la cuptor 25 de minute; spanacul crud; hummusul ca sos. || Roast the diced tofu and sweet potato for 25 minutes; serve on raw spinach with hummus as a dressing.
Tranzit: 1 salată cu tofu; 1 fruct || 1 tofu salad; 1 fruit
## Mușchiuleț de porc cu mere și varză roșie || Pork tenderloin with apple and red cabbage
- Mușchiuleț de porc — 140 g
- Varză roșie — 150 g
- Măr — 80 g
- Ulei de măsline — 3 g
- Cimbru
Preparare: Varza și mărul înăbușite 20 de minute; mușchiulețul la cuptor 20 de minute, feliat. || Braise the red cabbage and apple for 20 minutes; roast the pork for 20 minutes and slice.
Tranzit: 150 g carne la grătar; 1 salată de varză || 150 g grilled meat; 1 cabbage salad
## Creveți cu quinoa și avocado || Shrimp with quinoa and avocado
- Creveți — 150 g
- Quinoa — 40 g
- Avocado — 40 g
- Porumb dulce — 40 g
- Lime, coriandru
Preparare: Creveții la tigaie 3 minute; quinoa fiartă; totul în bol cu avocado, porumb și lime. || Pan-cook the shrimp for 3 minutes; boil the quinoa; assemble with avocado, corn and lime.
Tranzit: 1 salată cu creveți || 1 shrimp salad
## Supă minestrone cu fasole și parmezan || Minestrone with beans and parmesan
- Fasole albă fiartă — 80 g
- Paste integrale — 25 g
- Morcovi — 60 g
- Dovlecei — 80 g
- Sos de roșii — 80 g
- Parmezan — 10 g
- Pastramă de curcan — 50 g
Preparare: Legumele fierte cu sosul 15 minute, apoi pastele și fasolea 8 minute; parmezan deasupra, pastrama alături. || Simmer the vegetables in the sauce for 15 minutes, add the pasta and beans for 8; top with parmesan and serve with the turkey ham.
Tranzit: 1 supă de legume la borcan; 1 sandviș cu curcan || 1 jar of vegetable soup; 1 turkey sandwich
## Macrou la grătar cu salată de sfeclă || Grilled mackerel with beetroot salad
- Macrou, crud — 120 g
- Sfeclă roșie — 120 g
- Rucola — 40 g
- Pâine de secară — 30 g
- Hrean
Preparare: Macroul la grătar 4 minute pe parte; sfecla coaptă feliată pe rucola, cu hrean. || Grill the mackerel 4 minutes per side; serve with sliced roasted beetroot on rocket, with horseradish.
Tranzit: 1 conservă de macrou; 1 salată || 1 tin of mackerel; 1 salad
## Ouă la cuptor în sos de roșii cu spanac || Baked eggs in tomato sauce with spinach
- Ouă — 3 buc
- Sos de roșii — 120 g
- Spanac — 80 g
- Telemea — 20 g
- Pâine integrală — 30 g
Preparare: Sosul și spanacul în formă mică, ouăle sparte deasupra, 12 minute la cuptor; telemeaua la final. || Spread the sauce and spinach in a small dish, crack in the eggs and bake for 12 minutes; finish with feta.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală || 2–3 boiled eggs; 1 slice wholegrain bread
# MIC DEJUN
## Ouă de prepeliță cu avocado și pâine de secară || Quail eggs with avocado on rye
- Ou de prepeliță, crud — 90 g
- Avocado — 40 g
- Pâine de secară — 50 g
- Roșii — 80 g
Preparare: Ouăle de prepeliță fierte 3 minute; pâinea prăjită cu avocado zdrobit, ouăle tăiate în jumătăți deasupra. || Boil the quail eggs for 3 minutes; top toasted rye with mashed avocado and halved eggs.
Tranzit: 2–3 ouă fierte; 1 felie pâine de secară || 2–3 boiled eggs; 1 slice rye bread
## Terci de hrișcă cu chefir și mere || Buckwheat porridge with kefir and apple
- Hrișcă — 40 g
- Chefir — 200 g
- Măr — 100 g
- Nuci — 10 g
Preparare: Hrișca fiartă 15 minute și răcită, amestecată cu chefirul; mărul ras și nucile deasupra. || Boil the buckwheat for 15 minutes, cool and mix with kefir; top with grated apple and walnuts.
Tranzit: 1 chefir; 1 măr; 1 pumn de nuci || 1 kefir; 1 apple; 1 handful of walnuts
## Omletă cu somon afumat și ceapă verde || Smoked salmon omelette with spring onion
- Ouă — 2 buc
- Albuș de ou — 60 g
- Somon afumat — 40 g
- Ceapă verde — 15 g
- Pâine integrală — 30 g
Preparare: Ouăle bătute, turnate în tigaie antiaderentă; somonul și ceapa verde pe jumătate, apoi pliată. || Pour the whisked eggs into a non-stick pan; add salmon and spring onion on one half and fold.
Tranzit: 1 sandviș cu somon; 1 ou fiert || 1 salmon sandwich; 1 boiled egg
## Iaurt cu pere coapte și nuci pecan || Yogurt with baked pear and pecans
- Iaurt grecesc 2% — 200 g
- Pară — 120 g
- Nuci pecan prăjite — 10 g
- Scorțișoară
Preparare: Para tăiată cuburi, la cuptor 15 minute cu scorțișoară; peste iaurt, cu nucile pecan. || Bake the diced pear with cinnamon for 15 minutes; spoon over yogurt with the pecans.
Tranzit: 1 iaurt grecesc; 1 pară || 1 Greek yogurt; 1 pear
## Pâine cu humus, ou și spanac || Hummus toast with egg and spinach
- Pâine integrală — 50 g
- Humus — 30 g
- Ouă — 2 buc
- Spanac — 40 g
Tranzit: 2 ouă fierte; 1 sandviș cu humus || 2 boiled eggs; 1 hummus sandwich
## Clătite cu brânză cottage și afine || Cottage cheese pancakes with blueberries
- Brânză cottage 2% — 120 g
- Ouă — 1 buc
- Făină de ovăz — 30 g
- Afine — 80 g
Preparare: Brânza, oul și făina amestecate; clătite mici în tigaie antiaderentă, cu afinele alături. || Mix the cottage cheese, egg and oat flour; cook small pancakes in a non-stick pan; serve with blueberries.
Tranzit: 1 iaurt proteic; 1 caserolă de afine || 1 protein yogurt; 1 punnet of blueberries
## Bol cu quinoa, lapte și fructe de pădure || Quinoa breakfast bowl with berries
- Quinoa — 35 g
- Lapte 1,5% — 150 g
- Zmeură — 70 g
- Semințe de chia — 10 g
- Miere — 5 g
Preparare: Quinoa fiartă în lapte 15 minute; zmeura, chia și mierea deasupra. || Simmer the quinoa in milk for 15 minutes; top with raspberries, chia and honey.
Tranzit: 1 iaurt; 1 caserolă de zmeură || 1 yogurt; 1 punnet of raspberries
## Shake proteic cu ovăz și unt de arahide || Oat and peanut butter protein shake
- Lapte 1,5% — 250 g
- Proteină whey — 25 g
- Fulgi de ovăz — 30 g
- Unt de arahide — 10 g
- Banană — 60 g
Preparare: Totul mixat cu gheață. || Blend everything with ice.
Tranzit: 1 shake proteic; 1 banană || 1 protein shake; 1 banana
# GUSTARE
## Caju și mandarine || Cashews and mandarins
- Caju — 15 g
- Portocală — 150 g
Tranzit: 1 pumn de caju; 2 mandarine || 1 handful of cashews; 2 mandarins
## Iaurt grecesc cu miere și fistic || Greek yogurt with honey and pistachios
- Iaurt grecesc 0% — 170 g
- Miere — 7 g
- Fistic — 10 g
Tranzit: 1 iaurt grecesc; 1 pumn mic de fistic || 1 Greek yogurt; 1 small handful of pistachios
## Ardei cu humus || Peppers with hummus
- Ardei gras — 150 g
- Humus — 50 g
Tranzit: 1 caserolă de humus; 1 ardei || 1 tub of hummus; 1 pepper
## Ou fiert cu castraveți murați și pâine || Boiled egg with pickles and bread
- Ouă — 2 buc
- Castraveți — 80 g
- Pâine de secară — 25 g
Tranzit: 2 ouă fierte; 1 felie pâine || 2 boiled eggs; 1 slice of bread
## Brânză cottage cu ananas || Cottage cheese with pineapple
- Brânză cottage 2% — 150 g
- Ananas — 100 g
Tranzit: 1 brânză cottage; 1 caserolă de ananas || 1 cottage cheese; 1 tub of pineapple
## Smoothie cu chefir și mure || Kefir and blackberry smoothie
- Chefir — 250 g
- Mure — 80 g
- Fulgi de ovăz — 15 g
Preparare: Totul mixat. || Blend everything.
Tranzit: 1 chefir; 1 fruct || 1 kefir; 1 fruit
## Rondele de orez cu brânză cottage și roșii || Rice cakes with cottage cheese and tomato
- Rondele de orez — 20 g
- Brânză cottage 2% — 100 g
- Roșii — 80 g
Tranzit: 2 rondele de orez; 1 brânză cottage || 2 rice cakes; 1 cottage cheese
## Struguri cu telemea || Grapes with feta
- Struguri — 120 g
- Telemea — 30 g
Tranzit: 1 ciorchine mic de struguri; 1 bucată de telemea || 1 small bunch of grapes; 1 piece of feta
# PRÂNZ
## Paste cu midii în sos de roșii || Mussels pasta in tomato sauce
- Paste integrale — 60 g
- Midii, crude — 180 g
- Sos de roșii — 100 g
- Ulei de măsline — 5 g
- Usturoi, pătrunjel, chili
Preparare: Midiile curățate, gătite cu capac în sosul cu usturoi 5–6 minute, până se deschid; pastele fierte amestecate în sos. || Cook the cleaned mussels covered in the garlic tomato sauce for 5–6 minutes until open; toss with the boiled pasta.
Tranzit: 1 salată de paste cu fructe de mare || 1 seafood pasta salad
## Caracatiță cu cartofi și salată || Octopus with potatoes and salad
- Caracatiță, crudă — 200 g
- Cartofi — 150 g
- Rucola — 40 g
- Ulei de măsline — 5 g
- Lămâie, boia
Preparare: Caracatița fiartă 45 de minute, apoi rumenită pe grătar; cartofii fierți, totul cu lămâie, ulei și boia. || Simmer the octopus for 45 minutes, then char it on the grill; serve with boiled potatoes, lemon, oil and paprika.
Tranzit: 1 salată cu fructe de mare; 1 cartof copt || 1 seafood salad; 1 baked potato
## Rață cu varză roșie și cartofi || Duck with red cabbage and potatoes
- Rață fără piele, la cuptor — 120 g
- Varză roșie — 150 g
- Cartofi — 120 g
- Măr — 50 g
Preparare: Pieptul de rață fără piele la tigaie 5 minute pe parte; varza înăbușită cu mărul 20 de minute; cartofii fierți. || Pan-cook the skinless duck breast 5 minutes per side; braise the cabbage with apple for 20 minutes; boil the potatoes.
Tranzit: 150 g carne la grătar; 1 salată de varză || 150 g grilled meat; 1 cabbage salad
## Pui cu fasole lima și roșii || Chicken with lima beans and tomatoes
- Piept de pui — 130 g
- Fasole lima, fiartă — 100 g
- Roșii — 100 g
- Ceapă — 30 g
- Ulei de măsline — 5 g
Preparare: Puiul rumenit, apoi ceapa, roșiile și fasolea, 15 minute la foc mic. || Brown the chicken, add the onion, tomatoes and beans and simmer for 15 minutes.
Tranzit: 150 g pui la grătar; 1 salată de fasole || 150 g grilled chicken; 1 bean salad
## Tocăniță de căprioară cu mămăligă || Venison stew with polenta
- Căprioară, la cuptor — 130 g
- Ceapă — 50 g
- Morcovi — 60 g
- Sos de roșii — 60 g
- Mălai — 45 g
- Cimbru, ienibahar
Preparare: Carnea cuburi rumenită, apoi legumele și sosul, la foc mic 60 de minute; mămăliga separat. || Brown the diced venison, add the vegetables and sauce and simmer for 60 minutes; cook the polenta separately.
Tranzit: 150 g carne la grătar; 1 garnitură || 150 g grilled meat; 1 side dish
## Somon cu linte și spanac || Salmon with lentils and spinach
- Somon — 120 g
- Linte — 45 g
- Spanac — 80 g
- Lămâie, usturoi
Preparare: Lintea fiartă 20 de minute; spanacul scăzut cu usturoi; somonul la cuptor 12 minute. || Boil the lentils for 20 minutes; wilt the spinach with garlic; bake the salmon for 12 minutes.
Tranzit: 1 conservă de somon; 1 salată cu linte || 1 tin of salmon; 1 lentil salad
## Burger de curcan cu salată de varză || Turkey burger with coleslaw
- Carne tocată de curcan — 140 g
- Pâine integrală — 50 g
- Varză — 80 g
- Morcovi — 40 g
- Iaurt grecesc 2% — 40 g
Preparare: Burgerul la tigaie 5 minute pe parte; varza și morcovul rase, cu iaurt ca sos; totul în pâine. || Pan-cook the burger 5 minutes per side; dress the shredded cabbage and carrot with yogurt; assemble in the bread.
Tranzit: 1 burger de curcan; 1 salată || 1 turkey burger; 1 salad
## Salată de paste cu ton și fasole verde || Tuna pasta salad with green beans
- Paste integrale — 55 g
- Ton în apă — 120 g
- Fasole verde — 100 g
- Roșii — 80 g
- Ulei de măsline — 5 g
Tranzit: 1 salată de paste cu ton || 1 tuna pasta salad
## Ciorbă de pui cu legume || Romanian chicken vegetable sour soup
- Piept de pui — 130 g
- Morcovi — 60 g
- Ardei gras — 50 g
- Cartofi — 80 g
- Ceapă — 30 g
- Smântână 12% — 20 g
- Leuștean, borș
Preparare: Puiul și legumele fierte 30 de minute; borșul și leușteanul la final, smântâna la servire. || Simmer the chicken and vegetables for 30 minutes; add the sour borscht and lovage at the end; serve with sour cream.
Tranzit: 1 supă la borcan; 150 g pui la grătar || 1 jar of soup; 150 g grilled chicken
## Pește alb cu cușcuș și legume coapte || White fish with couscous and roasted vegetables
- Pește alb — 160 g
- Cușcuș — 50 g
- Dovlecei — 100 g
- Roșii — 80 g
- Ulei de măsline — 5 g
Preparare: Legumele la cuptor 20 de minute; peștele alături în ultimele 12; cușcușul opărit. || Roast the vegetables for 20 minutes, adding the fish for the last 12; soak the couscous.
Tranzit: 1 conservă de ton; 1 salată cu cușcuș || 1 tin of tuna; 1 couscous salad
## Vită cu orez și fasole neagră || Beef with rice and black beans
- Mușchi de vită — 120 g
- Orez alb, crud — 40 g
- Fasole neagră, fiartă — 70 g
- Ardei gras — 60 g
- Chimion, lime
Preparare: Vita fâșii la tigaie 3 minute; ardeiul alături; orezul fiert, fasolea încălzită cu chimion. || Pan-cook the beef strips for 3 minutes with the pepper; boil the rice; warm the beans with cumin.
Tranzit: 1 burrito bowl cu vită || 1 beef burrito bowl
# CINĂ
## Prepeliță la cuptor cu legume || Roast quail with vegetables
- Prepeliță, gătită — 150 g
- Dovleac — 150 g
- Varză de Bruxelles — 100 g
- Ulei de măsline — 5 g
- Rozmarin
Preparare: Prepelițele și legumele în aceeași tavă, 25 de minute la 200°C. || Roast the quail and vegetables in one tray for 25 minutes at 200°C.
Tranzit: 150 g pui la grătar; legume || 150 g grilled chicken; vegetables
## Calamar la grătar cu salată || Grilled squid with salad
- Calamar — 180 g
- Salată verde — 60 g
- Roșii — 100 g
- Castraveți — 80 g
- Ulei de măsline — 5 g
- Lămâie, usturoi
Preparare: Calamarul curățat, la grătar 2 minute pe parte; salata cu ulei și lămâie. || Grill the cleaned squid 2 minutes per side; dress the salad with oil and lemon.
Tranzit: 1 salată cu fructe de mare || 1 seafood salad
## Ficat de pui cu ceapă și piure || Chicken livers with onion and mash
- Ficat de pui — 130 g
- Ceapă — 60 g
- Cartofi — 150 g
- Lapte 1,5% — 40 g
- Ulei de măsline — 5 g
Preparare: Ceapa călită, ficățeii adăugați 5–6 minute; cartofii fierți pasați cu laptele. || Soften the onion, add the livers for 5–6 minutes; mash the boiled potatoes with the milk.
Tranzit: 150 g carne la grătar; 1 cartof copt || 150 g grilled meat; 1 baked potato
## Salată de fasole neagră cu ou || Black bean salad with egg
- Fasole neagră, fiartă — 100 g
- Ouă — 2 buc
- Porumb dulce — 40 g
- Roșii — 80 g
- Ceapă verde — 15 g
- Lime, coriandru
Tranzit: 2 ouă fierte; 1 salată de fasole || 2 boiled eggs; 1 bean salad
## Cod cu piure de mazăre || Cod with pea purée
- Cod — 160 g
- Mazăre verde — 120 g
- Iaurt grecesc 2% — 30 g
- Mentă, lămâie
Preparare: Mazărea fiartă 5 minute și pasată cu iaurtul și menta; codul la tigaie 3–4 minute pe parte. || Boil the peas for 5 minutes and blend with yogurt and mint; pan-cook the cod 3–4 minutes per side.
Tranzit: 1 conservă de ton; 1 salată || 1 tin of tuna; 1 salad
## Pui cu sos de iaurt și castraveți || Chicken with tzatziki and cucumber salad
- Piept de pui — 150 g
- Iaurt grecesc 2% — 80 g
- Castraveți — 120 g
- Pâine integrală — 30 g
- Usturoi, mărar
Preparare: Puiul la grătar; jumătate din castravete ras în iaurt cu usturoi și mărar; restul felii. || Grill the chicken; grate half the cucumber into yogurt with garlic and dill; slice the rest.
Tranzit: 150 g pui la grătar; 1 iaurt grecesc || 150 g grilled chicken; 1 Greek yogurt
## Omletă cu ciuperci shiitake și spanac || Shiitake and spinach omelette
- Ouă — 2 buc
- Albuș de ou — 80 g
- Ciuperci shiitake — 80 g
- Spanac — 50 g
- Ulei de măsline — 3 g
Preparare: Ciupercile rumenite cu uleiul, spanacul scăzut, apoi ouăle peste, cu capac. || Brown the mushrooms in the oil, wilt the spinach, then pour over the eggs and cover.
Tranzit: 2–3 ouă fierte; legume crude || 2–3 boiled eggs; raw vegetables
## Mistreț înăbușit cu varză || Wild boar braised with cabbage
- Mistreț, la cuptor — 120 g
- Varză — 200 g
- Ceapă — 40 g
- Sos de roșii — 50 g
- Cimbru, piper
Preparare: Varza tocată înăbușită cu ceapa și sosul 30 de minute; carnea feliată adăugată în ultimele 10. || Braise the shredded cabbage with onion and sauce for 30 minutes; add the sliced meat for the last 10.
Tranzit: 150 g carne la grătar; 1 salată de varză || 150 g grilled meat; 1 cabbage salad
## Curcan cu cartofi dulci și fasole verde || Turkey with sweet potato and green beans
- Piept de curcan — 140 g
- Cartofi dulci — 130 g
- Fasole verde — 120 g
- Ulei de măsline — 5 g
- Boia afumată
Preparare: Cartofii dulci la cuptor 25 de minute; curcanul la tigaie; fasolea verde la abur. || Roast the sweet potato for 25 minutes; pan-cook the turkey; steam the green beans.
Tranzit: 150 g curcan la grătar; 1 cartof dulce copt || 150 g grilled turkey; 1 baked sweet potato
## Supă de pește cu legume || Fish and vegetable soup
- Pește alb — 160 g
- Cartofi — 80 g
- Morcovi — 60 g
- Țelină rădăcină — 40 g
- Roșii — 80 g
- Leuștean
Preparare: Legumele fierte 20 de minute; peștele cuburi adăugat în ultimele 8; leușteanul la final. || Simmer the vegetables for 20 minutes; add the diced fish for the last 8; finish with lovage.
Tranzit: 1 supă de pește la borcan || 1 jar of fish soup
## Tofu cu broccoli și caju || Tofu with broccoli and cashews
- Tofu — 150 g
- Broccoli — 150 g
- Caju — 10 g
- Orez brun — 35 g
- Sos de soia, ghimbir
Preparare: Tofu rumenit; broccoli la wok 4 minute; caju și sosul la final; orezul fiert separat. || Brown the tofu; stir-fry the broccoli for 4 minutes; add the cashews and sauce at the end; boil the rice separately.
Tranzit: 1 salată cu tofu; 1 fruct || 1 tofu salad; 1 fruit
## Somon cu sos de muștar și broccoli || Mustard salmon with broccoli
- Somon — 130 g
- Broccoli — 150 g
- Iaurt grecesc 2% — 30 g
- Cartofi — 100 g
- Muștar, mărar
Preparare: Somonul uns cu iaurt și muștar, la cuptor 12 minute; broccoli la abur; cartofii fierți. || Brush the salmon with yogurt and mustard and bake for 12 minutes; steam the broccoli; boil the potatoes.
Tranzit: 1 conservă de somon; 1 cartof copt || 1 tin of salmon; 1 baked potato
# PRÂNZ
## Frigărui de miel cu cușcuș și legume || Lamb skewers with couscous and vegetables
- Miel cuburi pentru tocană sau frigărui, slab, crud — 150 g
- Cușcuș — 60 g
- Ardei gras — 80 g
- Dovlecei — 80 g
- Ceapă — 40 g
- Ulei de măsline — 5 g
- Chimion, boia, usturoi
Preparare: Mielul și legumele pe frigărui, la grătar sau la cuptor 12–15 minute, întoarse o dată; cușcușul opărit 5 minute sub capac. || Thread the lamb and vegetables onto skewers and grill or bake for 12–15 minutes, turning once; soak the couscous for 5 minutes under a lid.
Tranzit: 150 g kebab de miel la grătar; 1 salată cu cușcuș || 150 g grilled lamb kebab; 1 couscous salad
## Chiftele de miel cu bulgur și sos de iaurt || Lamb meatballs with bulgur and yogurt sauce
- Carne tocată de miel, crudă — 130 g
- Bulgur — 60 g
- Iaurt grecesc 2% — 80 g
- Castraveți — 100 g
- Roșii — 100 g
- Mentă, lămâie
Preparare: Chiftelele la cuptor 18–20 minute; bulgurul fiert 12 minute; iaurtul amestecat cu castravete ras și mentă, ca sos. || Bake the meatballs for 18–20 minutes; boil the bulgur for 12 minutes; mix the yogurt with grated cucumber and mint for the sauce.
Tranzit: 150 g kofta de miel; 1 salată cu bulgur; 1 iaurt grecesc || 150 g lamb kofta; 1 bulgur salad; 1 Greek yogurt
## Tocăniță de miel cu năut și spanac || Lamb stew with chickpeas and spinach
- Spată de miel, crudă — 140 g
- Năut fiert — 120 g
- Sos de roșii — 100 g
- Ceapă — 50 g
- Spanac — 80 g
- Ulei de măsline — 5 g
- Chimion, boia, usturoi
Preparare: Carnea cuburi rumenită cu ceapa, apoi sosul și puțină apă, 40 de minute la foc mic; năutul și spanacul în ultimele 5 minute. || Brown the diced lamb with the onion, add the sauce and a little water and simmer for 40 minutes; add the chickpeas and spinach for the last 5 minutes.
Tranzit: 150 g friptură de miel; 1 conservă mică de năut; salată verde || 150 g roast lamb; 1 small can of chickpeas; green salad
# CINĂ
## Pulpă de miel la cuptor cu cartofi și salată verde || Roast leg of lamb with potatoes and green salad
- Pulpă de miel, crudă — 150 g
- Cartofi — 180 g
- Salată verde — 80 g
- Ulei de măsline — 5 g
- Rozmarin
Preparare: Mielul și cartofii la cuptor, cu rozmarin, 35–40 de minute la 190°C; salata cu lămâie alături. || Roast the lamb and potatoes with rosemary for 35–40 minutes at 190°C; serve with the salad dressed with lemon.
Tranzit: 150 g friptură de miel; 1 cartof copt; salată verde || 150 g roast lamb; 1 baked potato; green salad
## Cotlet de miel cu fasole verde și cartofi dulci || Lamb chop with green beans and sweet potato
- Cotlet de miel, crud — 150 g
- Fasole verde — 150 g
- Cartofi dulci — 150 g
- Ulei de măsline — 5 g
- Cimbru, usturoi
Preparare: Cotletul la tigaie sau la grătar 3–4 minute pe fiecare parte; cartofii dulci la cuptor 25 de minute; fasolea fiartă 6 minute. || Pan-fry or grill the chop for 3–4 minutes per side; roast the sweet potato for 25 minutes; boil the green beans for 6 minutes.
Tranzit: 150 g friptură de miel; 1 cartof dulce copt; legume la grătar || 150 g roast lamb; 1 baked sweet potato; grilled vegetables
## Stufat de miel cu mămăligă || Lamb and spring onion stew with polenta
- Spată de miel, crudă — 140 g
- Ceapă verde — 100 g
- Usturoi — 15 g
- Sos de roșii — 60 g
- Mălai — 50 g
- Ulei de măsline — 5 g
- Leuștean
Preparare: Carnea fiartă înăbușit 40 de minute, apoi ceapa verde, usturoiul și sosul, încă 10 minute; mămăliga alături. || Braise the lamb for 40 minutes, then add the spring onion, garlic and sauce for 10 more minutes; serve with polenta.
Tranzit: 150 g friptură de miel; 1 lipie integrală; salată verde || 150 g roast lamb; 1 wholegrain flatbread; green salad
# MIC DEJUN
## Menemen cu ou și ardei || Menemen with eggs and peppers
- Ouă — 3 buc
- Ardei gras — 100 g
- Roșii — 150 g
- Ceapă verde — 20 g
- Ulei de măsline — 5 g
- Pâine integrală — 40 g
- Boia, piper
Preparare: Călești ardeiul în ulei, adaugi roșiile tăiate și le lași să scadă, apoi ouăle amestecate ușor până se încheagă; ceapa verde deasupra. || Soften the pepper in the oil, add the chopped tomatoes and let them reduce, then stir the eggs in gently until just set; spring onion on top.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală; roșii și ardei crud || 2–3 boiled eggs; 1 slice of wholegrain bread; tomatoes and raw pepper
## Skyr cu mere coapte și nuci || Skyr with baked apple and walnuts
- Skyr — 200 g
- Măr — 150 g
- Nuci — 15 g
- Fulgi de ovăz — 20 g
- Scorțișoară
Preparare: Mărul tăiat felii, copt 15 minute cu scorțișoară (sau 3 minute la microunde); îl pui peste skyr cu ovăzul și nucile. || Slice the apple and bake it with cinnamon for 15 minutes (or 3 minutes in the microwave); serve over the skyr with the oats and walnuts.
Tranzit: 1 skyr; 1 măr; 1 pumn mic de nuci || 1 skyr; 1 apple; 1 small handful of walnuts
## Omletă cu ierburi și brânză feta || Herb omelette with feta
- Ouă — 2 buc
- Albuș de ou — 100 g
- Brânză feta — 30 g
- Spanac — 50 g
- Roșii — 100 g
- Pâine de secară — 40 g
- Ulei de măsline — 5 g
- Mărar, pătrunjel
Preparare: Bați ouăle cu albușul și ierburile, le torni în tigaia unsă, adaugi spanacul și feta, apoi pliezi omleta. Roșiile și pâinea alături. || Whisk the eggs with the whites and herbs, pour into the oiled pan, add the spinach and feta, then fold. Tomatoes and bread on the side.
Tranzit: 2 ouă fierte; 1 brânză feta mică; pâine de secară; roșii || 2 boiled eggs; 1 small feta; rye bread; tomatoes
## Terci de griș cu lapte și fructe de pădure || Semolina porridge with milk and berries
- Griș — 40 g
- Lapte 1,5% — 250 ml
- Proteină whey — 20 g
- Afine — 80 g
- Zmeură — 50 g
Preparare: Fierbi grișul în lapte, amestecând, 3–4 minute; îl iei de pe foc, adaugi proteina, apoi fructele deasupra. || Cook the semolina in the milk, stirring, for 3–4 minutes; take it off the heat, stir in the protein, then top with the fruit.
Tranzit: 1 iaurt proteic; 1 caserolă de fructe de pădure; 1 baton de cereale || 1 protein yogurt; 1 punnet of berries; 1 cereal bar
## Pâine de secară cu brânză de vaci, ridichi și ceapă verde || Rye bread with cottage cheese, radishes and spring onion
- Pâine de secară — 60 g
- Brânză de vaci — 150 g
- Ridichi — 80 g
- Ceapă verde — 20 g
- Castraveți — 100 g
- Sare, piper
Preparare: Amesteci brânza cu ceapa verde tocată și puțin piper, o întinzi pe pâine și pui ridichile feliate deasupra. || Mix the cottage cheese with chopped spring onion and a little pepper, spread it on the bread and top with sliced radishes.
Tranzit: 1 caserolă de brânză de vaci; 2 felii pâine de secară; ridichi || 1 tub of cottage cheese; 2 slices of rye bread; radishes
## Bol cu iaurt, fulgi de ovăz și caise || Yogurt bowl with oats and apricots
- Iaurt grecesc 2% — 200 g
- Fulgi de ovăz — 30 g
- Caise — 150 g
- Migdale — 15 g
Preparare: Pui iaurtul în bol, apoi ovăzul, caisele tăiate și migdalele. || Spoon the yogurt into a bowl, then add the oats, sliced apricots and almonds.
Tranzit: 1 iaurt grecesc; 2–3 caise; 1 pumn mic de migdale || 1 Greek yogurt; 2–3 apricots; 1 small handful of almonds
## Ouă poșate pe pâine cu avocado și roșii || Poached eggs on toast with avocado and tomato
- Ouă — 2 buc
- Pâine integrală — 50 g
- Avocado — 50 g
- Roșii — 100 g
- Brânză cottage 2% — 80 g
- Lămâie, piper, fulgi de chili
Preparare: Ouăle poșate 3 minute în apă care abia fierbe; pâinea prăjită, cu avocado zdrobit cu lămâie, cottage și roșii, apoi ouăle deasupra. || Poach the eggs for 3 minutes in barely simmering water; toast the bread, spread with avocado mashed with lemon, add cottage cheese and tomato, then the eggs on top.
Tranzit: 2 ouă fierte; 1 sandviș integral; 1 avocado mic || 2 boiled eggs; 1 wholegrain sandwich; 1 small avocado
## Ovăz copt cu afine și iaurt || Baked oats with blueberries and yogurt
- Fulgi de ovăz — 45 g
- Ouă — 1 buc
- Lapte 1,5% — 100 ml
- Afine — 80 g
- Iaurt grecesc 0% — 150 g
- Scorțișoară, vanilie
Preparare: Amesteci ovăzul cu oul, laptele și scorțișoara, pui afinele și coci 20 de minute la 180°C; servești cu iaurtul. || Mix the oats with the egg, milk and cinnamon, add the blueberries and bake for 20 minutes at 180°C; serve with the yogurt.
Tranzit: 1 iaurt grecesc; 1 baton de ovăz; 1 caserolă de afine || 1 Greek yogurt; 1 oat bar; 1 punnet of blueberries
## Sandviș cu ou, spanac și telemea || Egg, spinach and telemea sandwich
- Pâine integrală — 60 g
- Ouă — 2 buc
- Telemea — 30 g
- Spanac — 40 g
- Roșii — 100 g
Preparare: Ouăle ochiuri sau fierte tari, puse pe pâine cu spanacul, telemeaua și roșiile feliate. || Fry or hard-boil the eggs and layer them on the bread with the spinach, telemea and sliced tomato.
Tranzit: 1 sandviș cu ou din magazin; 1 roșie || 1 shop-bought egg sandwich; 1 tomato
## Chefir cu fulgi de ovăz, banană și cacao || Kefir with oats, banana and cocoa
- Chefir — 300 ml
- Fulgi de ovăz — 35 g
- Banană — 100 g
- Cacao pudră — 5 g
- Semințe de in — 10 g
Preparare: Lași ovăzul în chefir 10 minute (sau peste noapte), apoi adaugi cacao, semințele și banana feliată. || Soak the oats in the kefir for 10 minutes (or overnight), then add the cocoa, seeds and sliced banana.
Tranzit: 1 chefir; 1 banană; 1 baton de ovăz || 1 kefir; 1 banana; 1 oat bar
## Tortilla cu ou, fasole neagră și salsa || Egg, black bean and salsa tortilla
- Tortilla integrală — 40 g
- Ouă — 2 buc
- Fasole neagră, fiartă — 60 g
- Roșii — 100 g
- Ceapă roșie — 20 g
- Iaurt grecesc 2% — 50 g
- Lime, coriandru
Preparare: Ouăle jumări, fasolea încălzită; salsa din roșii, ceapă și lime; totul în tortilla, cu o lingură de iaurt. || Scramble the eggs and warm the beans; make a salsa with tomato, onion and lime; fill the tortilla and add a spoonful of yogurt.
Tranzit: 1 wrap cu ou; 1 iaurt mic || 1 egg wrap; 1 small yogurt
## Brânză cottage cu pară, nuci și miere || Cottage cheese with pear, walnuts and honey
- Brânză cottage 2% — 200 g
- Pară — 150 g
- Nuci — 15 g
- Miere — 10 g
- Pâine de secară — 30 g
Preparare: Pui cottage-ul în bol, para tăiată cubulețe, nucile și un fir de miere; pâinea alături. || Spoon the cottage cheese into a bowl, add the diced pear, walnuts and a drizzle of honey; bread on the side.
Tranzit: 1 caserolă de brânză cottage; 1 pară; 1 pumn mic de nuci || 1 tub of cottage cheese; 1 pear; 1 small handful of walnuts
## Mic dejun scandinav pe pâine de secară || Scandinavian open sandwich on rye
- Pâine de secară — 60 g
- Somon afumat — 50 g
- Brânză cottage 2% — 80 g
- Castraveți — 80 g
- Ouă — 1 buc
- Mărar, lămâie
Preparare: Pâinea cu cottage, castraveți feliați, somon afumat și oul fiert tăiat; mărar și lămâie deasupra. || Top the rye with cottage cheese, sliced cucumber, smoked salmon and the halved boiled egg; finish with dill and lemon.
Tranzit: 1 sandviș cu somon; 1 ou fiert || 1 salmon sandwich; 1 boiled egg
## Clătite de banană cu ou și ovăz || Banana, egg and oat pancakes
- Banană — 100 g
- Ouă — 2 buc
- Fulgi de ovăz — 30 g
- Iaurt grecesc 2% — 100 g
- Zmeură — 60 g
Preparare: Zdrobești banana, o amesteci cu ouăle și ovăzul măcinat și faci clătite mici în tigaie antiaderentă; servești cu iaurt și zmeură. || Mash the banana, mix with the eggs and blended oats and cook small pancakes in a non-stick pan; serve with yogurt and raspberries.
Tranzit: 1 iaurt grecesc; 1 banană; 1 baton de ovăz || 1 Greek yogurt; 1 banana; 1 oat bar
## Ouă fierte cu hummus și legume || Boiled eggs with hummus and vegetables
- Ouă — 2 buc
- Humus — 50 g
- Lipie integrală — 40 g
- Castraveți — 100 g
- Ardei gras — 80 g
- Roșii cherry — 100 g
Preparare: Ouăle fierte 9 minute; legumele tăiate bețe, cu hummus și lipia caldă. || Boil the eggs for 9 minutes; cut the vegetables into sticks and serve with the hummus and warm flatbread.
Tranzit: 2 ouă fierte; 1 caserolă mică de hummus; legume crude || 2 boiled eggs; 1 small tub of hummus; raw vegetables
## Budincă de orez cu lapte și scorțișoară || Rice pudding with milk and cinnamon
- Orez basmati, crud — 35 g
- Lapte 1,5% — 300 ml
- Proteină whey — 20 g
- Stafide — 15 g
- Scorțișoară, vanilie
Preparare: Fierbi orezul în lapte la foc mic 20–25 de minute, amestecând; la final, de pe foc, adaugi proteina și stafidele. || Simmer the rice in the milk over low heat for 20–25 minutes, stirring; off the heat, stir in the protein and raisins.
Tranzit: 1 budincă proteică; 1 fruct || 1 protein pudding; 1 piece of fruit
## Frittata cu broccoli și parmezan || Broccoli and parmesan frittata
- Ouă — 2 buc
- Albuș de ou — 100 g
- Broccoli — 120 g
- Parmezan — 10 g
- Ceapă verde — 20 g
- Pâine integrală — 40 g
- Ulei de măsline — 5 g
Preparare: Broccoli fiert 3 minute, pus în tigaia unsă; torni ouăle bătute cu albușul și parmezanul și coci la foc mic, cu capac, 8 minute. || Boil the broccoli for 3 minutes and put it in the oiled pan; pour in the eggs whisked with the whites and parmesan and cook covered over low heat for 8 minutes.
Tranzit: 2 ouă fierte; 1 felie pâine integrală; broccoli sau alte legume gata gătite || 2 boiled eggs; 1 slice of wholegrain bread; ready-cooked broccoli or other vegetables
## Iaurt cu rodie, fistic și ovăz || Yogurt with pomegranate, pistachios and oats
- Iaurt grecesc 2% — 200 g
- Rodie — 80 g
- Fistic — 15 g
- Fulgi de ovăz — 25 g
- Miere — 5 g
Preparare: Iaurtul cu ovăzul, boabele de rodie, fisticul tocat și puțină miere. || Top the yogurt with the oats, pomegranate seeds, chopped pistachios and a little honey.
Tranzit: 1 iaurt grecesc; 1 fruct; 1 pumn mic de fistic || 1 Greek yogurt; 1 piece of fruit; 1 small handful of pistachios
## Mămăligă cu iaurt și ou ochi || Polenta with yogurt and a fried egg
- Mălai — 40 g
- Ouă — 2 buc
- Iaurt 2% — 150 g
- Telemea — 20 g
- Ulei de măsline — 3 g
Preparare: Mămăliga fiartă moale; ouăle ochiuri în tigaia unsă; servești cu iaurt și telemea rasă. || Cook a soft polenta; fry the eggs in the oiled pan; serve with the yogurt and crumbled telemea.
Tranzit: 2 ouă fierte; 1 iaurt; 1 felie pâine || 2 boiled eggs; 1 yogurt; 1 slice of bread
## Smoothie cu căpșuni, iaurt și ovăz || Strawberry, yogurt and oat smoothie
- Căpșuni — 150 g
- Iaurt grecesc 0% — 150 g
- Lapte 1,5% — 150 ml
- Fulgi de ovăz — 25 g
- Semințe de chia — 10 g
Preparare: Mixezi totul 30 de secunde; dacă e prea gros, mai adaugi puțin lapte. || Blend everything for 30 seconds; add a little more milk if too thick.
Tranzit: 1 shake proteic gata făcut; 1 fruct || 1 ready-made protein shake; 1 piece of fruit
## Pâine cu unt de arahide, iaurt și căpșuni || Peanut butter toast with yogurt and strawberries
- Pâine integrală — 50 g
- Unt de arahide — 15 g
- Căpșuni — 100 g
- Iaurt grecesc 2% — 150 g
Preparare: Pâinea prăjită cu unt de arahide și căpșuni feliate; iaurtul alături. || Toast the bread, spread with peanut butter and top with sliced strawberries; yogurt on the side.
Tranzit: 1 iaurt grecesc; 2 rondele de orez cu unt de arahide || 1 Greek yogurt; 2 rice cakes with peanut butter
## Tofu jumări cu ciuperci și pâine || Scrambled tofu with mushrooms and toast
- Tofu — 150 g
- Ciuperci — 100 g
- Spanac — 50 g
- Pâine integrală — 50 g
- Ulei de măsline — 5 g
- Turmeric, usturoi, piper
Preparare: Ciupercile rumenite în ulei, apoi tofu-ul zdrobit cu turmeric și usturoi, 5 minute; spanacul la final. || Brown the mushrooms in the oil, then add the crumbled tofu with turmeric and garlic for 5 minutes; spinach at the end.
Tranzit: 1 caserolă de tofu gata gătit; 1 felie pâine integrală || 1 pack of ready-cooked tofu; 1 slice of wholegrain bread
## Ouă cu șuncă de curcan și legume la tigaie || Eggs with turkey ham and pan vegetables
- Ouă — 2 buc
- Șuncă de curcan — 50 g
- Dovlecei — 100 g
- Ardei gras — 80 g
- Pâine de secară — 40 g
- Ulei de măsline — 5 g
Preparare: Legumele tăiate cubulețe, sotate 5 minute, apoi șunca și ouăle, amestecate până se încheagă. || Dice and sauté the vegetables for 5 minutes, then add the turkey ham and eggs and stir until set.
Tranzit: 2 ouă fierte; 2 felii șuncă de curcan; 1 felie pâine de secară || 2 boiled eggs; 2 slices of turkey ham; 1 slice of rye bread
## Mei cu lapte, prune și migdale || Millet porridge with milk, plums and almonds
- Mei, crud — 40 g
- Lapte 1,5% — 250 ml
- Prune — 100 g
- Migdale — 15 g
- Iaurt grecesc 0% — 100 g
- Scorțișoară
Preparare: Meiul spălat bine, fiert în lapte 15–20 de minute; servit cu prunele tăiate, migdale și iaurt. || Rinse the millet well and simmer it in the milk for 15–20 minutes; serve with sliced plums, almonds and yogurt.
Tranzit: 1 iaurt grecesc; 2–3 prune; 1 pumn mic de migdale || 1 Greek yogurt; 2–3 plums; 1 small handful of almonds
## Brânză de vaci cu smântână, roșii și pâine || Cottage cheese with sour cream, tomatoes and bread
- Brânză de vaci — 150 g
- Smântână 12% — 30 g
- Roșii — 150 g
- Castraveți — 100 g
- Pâine integrală — 40 g
- Ceapă verde, mărar
Preparare: Brânza amestecată cu smântâna, ceapa verde și mărarul; legumele feliate și pâinea alături. || Mix the cottage cheese with the sour cream, spring onion and dill; sliced vegetables and bread on the side.
Tranzit: 1 caserolă de brânză de vaci; roșii; 1 felie pâine || 1 tub of cottage cheese; tomatoes; 1 slice of bread
# GUSTARE
## Tzatziki cu bețe de morcov și ardei || Tzatziki with carrot and pepper sticks
- Iaurt grecesc 2% — 150 g
- Castraveți — 60 g
- Morcovi — 80 g
- Ardei gras — 80 g
- Usturoi, mărar, lămâie
Preparare: Castravetele ras și stors, amestecat cu iaurtul, usturoiul și mărarul; legumele tăiate bețe alături. || Grate and squeeze the cucumber, mix with the yogurt, garlic and dill; vegetable sticks on the side.
Tranzit: 1 iaurt grecesc; 1 pungă de morcovi baby || 1 Greek yogurt; 1 bag of baby carrots
## Skyr cu afine || Skyr with blueberries
- Skyr — 170 g
- Afine — 80 g
Preparare: Skyr cu afinele deasupra. || Skyr topped with the blueberries.
Tranzit: 1 skyr cu fructe || 1 fruit skyr
## Ou fiert cu roșii cherry || Boiled egg with cherry tomatoes
- Ouă — 2 buc
- Roșii cherry — 120 g
- Sare, piper
Preparare: Ouăle fierte 9 minute, cu roșiile alături. || Boil the eggs for 9 minutes; tomatoes on the side.
Tranzit: 2 ouă fierte; roșii cherry || 2 boiled eggs; cherry tomatoes
## Brânză cottage cu castravete și mărar || Cottage cheese with cucumber and dill
- Brânză cottage 2% — 150 g
- Castraveți — 120 g
- Mărar, piper
Preparare: Castravetele tăiat cubulețe, amestecat cu cottage-ul și mărarul. || Dice the cucumber and mix with the cottage cheese and dill.
Tranzit: 1 caserolă de brânză cottage; 1 castravete || 1 tub of cottage cheese; 1 cucumber
## Portocală cu migdale || Orange with almonds
- Portocală — 180 g
- Migdale — 15 g
Preparare: Portocala curățată, cu migdalele alături. || Peel the orange and serve with the almonds.
Tranzit: 1 portocală; 1 pumn mic de migdale || 1 orange; 1 small handful of almonds
## Iaurt cu cacao și banană || Yogurt with cocoa and banana
- Iaurt grecesc 2% — 150 g
- Cacao pudră — 5 g
- Banană — 80 g
Preparare: Amesteci cacao în iaurt și adaugi banana feliată. || Stir the cocoa into the yogurt and top with the sliced banana.
Tranzit: 1 iaurt proteic cu ciocolată; 1 banană mică || 1 chocolate protein yogurt; 1 small banana
## Edamame cu susan || Edamame with sesame
- Edamame — 120 g
- Susan — 5 g
- Sos de soia
Preparare: Edamame fiert 4 minute, cu susan și câteva picături de sos de soia. || Boil the edamame for 4 minutes and finish with sesame and a few drops of soy sauce.
Tranzit: 1 pungă de edamame gata fiert || 1 bag of ready-cooked edamame
## Pâine de secară cu ton și castravete || Rye bread with tuna and cucumber
- Pâine de secară — 35 g
- Ton în apă — 60 g
- Iaurt grecesc 0% — 30 g
- Castraveți — 60 g
- Lămâie, piper
Preparare: Tonul amestecat cu iaurtul și lămâia, pus pe pâine cu castravetele feliat. || Mix the tuna with the yogurt and lemon and spread on the bread with sliced cucumber.
Tranzit: 1 conservă mică de ton; 1 felie pâine de secară || 1 small can of tuna; 1 slice of rye bread
## Măr cu brânză feta și nuci || Apple with feta and walnuts
- Măr — 150 g
- Brânză feta — 25 g
- Nuci — 10 g
Preparare: Mărul tăiat felii, cu feta și nucile alături. || Slice the apple and serve with the feta and walnuts.
Tranzit: 1 măr; 1 brânză mică; câteva nuci || 1 apple; 1 small cheese; a few walnuts
## Chefir cu semințe de in și afine || Kefir with flaxseed and blueberries
- Chefir — 250 ml
- Semințe de in — 10 g
- Afine — 60 g
Preparare: Amesteci semințele măcinate în chefir și adaugi afinele. || Stir the ground flaxseed into the kefir and add the blueberries.
Tranzit: 1 chefir; 1 fruct || 1 kefir; 1 piece of fruit
## Hummus cu lipie și ardei || Hummus with flatbread and pepper
- Humus — 50 g
- Lipie integrală — 30 g
- Ardei gras — 100 g
Preparare: Lipia caldă tăiată triunghiuri, ardeiul fâșii, cu hummus. || Cut the warm flatbread into triangles and the pepper into strips; serve with the hummus.
Tranzit: 1 caserolă mică de hummus; 1 ardei || 1 small tub of hummus; 1 pepper
## Iaurt cu caise și semințe de dovleac || Yogurt with apricots and pumpkin seeds
- Iaurt grecesc 0% — 150 g
- Caise — 100 g
- Semințe de dovleac — 10 g
Preparare: Iaurtul cu caisele tăiate și semințele deasupra. || Top the yogurt with the sliced apricots and seeds.
Tranzit: 1 iaurt grecesc; 2 caise || 1 Greek yogurt; 2 apricots
## Rulouri de șuncă de curcan cu cottage || Turkey ham rolls with cottage cheese
- Șuncă de curcan — 60 g
- Brânză cottage 2% — 80 g
- Castraveți — 80 g
Preparare: Feliile de șuncă unse cu cottage, cu un bețișor de castravete, rulate. || Spread the turkey ham slices with cottage cheese, add a cucumber stick and roll up.
Tranzit: 1 pachet mic de șuncă de curcan; 1 castravete || 1 small pack of turkey ham; 1 cucumber
## Pară cu ricotta și scorțișoară || Pear with ricotta and cinnamon
- Pară — 150 g
- Ricotta — 60 g
- Scorțișoară
Preparare: Para tăiată felii, cu ricotta și scorțișoară. || Slice the pear and serve with the ricotta and cinnamon.
Tranzit: 1 pară; 1 iaurt mic || 1 pear; 1 small yogurt
## Smoothie cu lapte, banană și unt de arahide || Milk, banana and peanut butter smoothie
- Lapte 1,5% — 250 ml
- Banană — 80 g
- Unt de arahide — 10 g
- Proteină whey — 15 g
Preparare: Mixezi totul 30 de secunde, cu câteva cuburi de gheață. || Blend everything for 30 seconds with a few ice cubes.
Tranzit: 1 shake proteic gata făcut || 1 ready-made protein shake
## Năut crocant cu boia și iaurt || Crispy paprika chickpeas with yogurt
- Năut, conservă — 100 g
- Ulei de măsline — 3 g
- Iaurt grecesc 0% — 80 g
- Boia afumată, chimion
Preparare: Năutul scurs și uscat bine, cu ulei și condimente, copt 25 de minute la 200°C; iaurtul ca dip. || Drain and dry the chickpeas well, toss with the oil and spices and bake for 25 minutes at 200°C; yogurt as a dip.
Tranzit: 1 pungă de năut copt; 1 iaurt mic || 1 bag of roasted chickpeas; 1 small yogurt
## Ridichi și castraveți cu brânză de vaci || Radishes and cucumber with cottage cheese
- Brânză de vaci — 120 g
- Ridichi — 80 g
- Castraveți — 80 g
- Ceapă verde, sare
Preparare: Legumele feliate, cu brânza amestecată cu ceapă verde. || Slice the vegetables and serve with the cottage cheese mixed with spring onion.
Tranzit: 1 caserolă de brânză de vaci; ridichi || 1 tub of cottage cheese; radishes
## Grepfrut cu iaurt și miere || Grapefruit with yogurt and honey
- Grepfrut — 200 g
- Iaurt grecesc 2% — 100 g
- Miere — 5 g
Preparare: Grepfrutul în felii, cu iaurt și un fir de miere. || Segment the grapefruit and serve with the yogurt and a drizzle of honey.
Tranzit: 1 grepfrut; 1 iaurt mic || 1 grapefruit; 1 small yogurt
## Rondele de orez cu brânză feta și roșii || Rice cakes with feta and tomato
- Rondele de orez — 20 g
- Brânză feta — 30 g
- Roșii — 100 g
- Oregano
Preparare: Feta zdrobită pe rondele, cu roșii feliate și oregano. || Crumble the feta over the rice cakes and top with sliced tomato and oregano.
Tranzit: 2 rondele de orez; 1 brânză mică; 1 roșie || 2 rice cakes; 1 small cheese; 1 tomato
## Smochine uscate cu nuci și iaurt || Dried figs with walnuts and yogurt
- Smochine uscate — 25 g
- Nuci — 10 g
- Iaurt grecesc 0% — 120 g
Preparare: Smochinele tăiate, cu nucile, peste iaurt. || Chop the figs and serve with the walnuts over the yogurt.
Tranzit: 2 smochine uscate; 1 iaurt mic || 2 dried figs; 1 small yogurt
## Ou fiert cu avocado pe pâine de secară || Boiled egg with avocado on rye
- Ouă — 1 buc
- Avocado — 40 g
- Pâine de secară — 30 g
- Lămâie, piper
Preparare: Avocado zdrobit cu lămâie pe pâine, cu oul fiert feliat deasupra. || Mash the avocado with lemon on the bread and top with the sliced boiled egg.
Tranzit: 1 ou fiert; 1 felie pâine de secară || 1 boiled egg; 1 slice of rye bread
## Căpșuni cu brânză cottage || Strawberries with cottage cheese
- Căpșuni — 150 g
- Brânză cottage 2% — 120 g
Preparare: Căpșunile tăiate, cu brânza cottage. || Slice the strawberries and serve with the cottage cheese.
Tranzit: 1 caserolă de brânză cottage; căpșuni || 1 tub of cottage cheese; strawberries
## Lapte bătut cu prune și ovăz || Buttermilk with plums and oats
- Lapte bătut — 250 ml
- Prune — 80 g
- Fulgi de ovăz — 15 g
Preparare: Ovăzul lăsat 5 minute în lapte bătut, cu prunele tăiate deasupra. || Soak the oats in the buttermilk for 5 minutes and top with sliced plums.
Tranzit: 1 lapte bătut; 1 fruct || 1 buttermilk; 1 piece of fruit
## Pastramă de curcan cu ardei și pâine || Turkey pastrami with pepper and bread
- Pastramă de curcan — 60 g
- Ardei gras — 100 g
- Pâine integrală — 30 g
Preparare: Pastrama și ardeiul feliat pe pâine. || Layer the pastrami and sliced pepper on the bread.
Tranzit: 1 sandviș mic cu curcan || 1 small turkey sandwich
## Banană cu iaurt și semințe de chia || Banana with yogurt and chia seeds
- Banană — 100 g
- Iaurt grecesc 0% — 120 g
- Semințe de chia — 5 g
Preparare: Banana feliată peste iaurt, cu semințele de chia. || Slice the banana over the yogurt and sprinkle with chia seeds.
Tranzit: 1 banană; 1 iaurt grecesc mic || 1 banana; 1 small Greek yogurt
# PRÂNZ
## Ciorbă de fasole cu pâine de secară || Romanian bean soup with rye bread
- Fasole albă, conservă — 200 g
- Morcovi — 60 g
- Ceapă — 50 g
- Ardei gras — 50 g
- Țelină rădăcină — 40 g
- Pastă de tomate — 20 g
- Piept de pui — 100 g
- Pâine de secară — 40 g
- Ulei de măsline — 5 g
- Cimbru, leuștean, foi de dafin
Preparare: Legumele tăiate mărunt fierte 15 minute cu cimbru și foi de dafin; adaugi puiul cubulețe, fasolea și pasta de tomate, încă 15 minute; leușteanul la final. || Simmer the finely chopped vegetables with thyme and bay leaves for 15 minutes; add the diced chicken, beans and tomato paste for 15 more minutes; lovage at the end.
Tranzit: 1 supă de legume; 1 conservă de fasole; 1 felie pâine de secară || 1 vegetable soup; 1 can of beans; 1 slice of rye bread
## Tagine de pui cu năut și morcovi || Chicken tagine with chickpeas and carrots
- Pulpă de pui fără piele — 150 g
- Năut, conservă — 100 g
- Morcovi — 100 g
- Ceapă — 60 g
- Roșii în conservă — 150 g
- Cușcuș — 40 g
- Ulei de măsline — 8 g
- Chimion, scorțișoară, ghimbir, lămâie
Preparare: Puiul rumenit cu ceapa și condimentele, apoi morcovii, roșiile și năutul, acoperit, 30 de minute la foc mic; cușcușul hidratat cu apă fierbinte alături. || Brown the chicken with the onion and spices, then add the carrots, tomatoes and chickpeas and cook covered over low heat for 30 minutes; serve with couscous soaked in boiling water.
Tranzit: 150 g pui la grătar; 1 salată cu năut || 150 g grilled chicken; 1 chickpea salad
## Pasta e fagioli || Pasta e fagioli
- Paste integrale — 50 g
- Fasole albă, conservă — 150 g
- Roșii în conservă — 150 g
- Morcovi — 50 g
- Ceapă — 50 g
- Parmezan — 10 g
- Ulei de măsline — 8 g
- Usturoi, rozmarin
Preparare: Ceapa, morcovul și usturoiul călite în ulei, apoi roșiile, fasolea și apă cât să acopere, 15 minute; pastele fierte direct în supă; parmezan deasupra. || Soften the onion, carrot and garlic in the oil, add the tomatoes, beans and enough water to cover for 15 minutes; cook the pasta right in the soup; parmesan on top.
Tranzit: 1 supă de legume; 1 salată de paste cu fasole || 1 vegetable soup; 1 pasta and bean salad
## Pui alla cacciatora cu cartofi || Chicken cacciatora with potatoes
- Pulpă de pui fără piele — 160 g
- Roșii în conservă — 200 g
- Ardei gras — 80 g
- Ciuperci — 80 g
- Ceapă — 50 g
- Măsline — 15 g
- Cartofi — 200 g
- Ulei de măsline — 8 g
- Usturoi, rozmarin, oregano
Preparare: Puiul rumenit, apoi ceapa, ardeiul și ciupercile, roșiile și măslinele; înăbușit 35 de minute. Cartofii fierți sau copți alături. || Brown the chicken, then add the onion, pepper and mushrooms, the tomatoes and olives; braise for 35 minutes. Boiled or baked potatoes on the side.
Tranzit: 150 g pui la grătar; 1 cartof copt; legume la grătar || 150 g grilled chicken; 1 baked potato; grilled vegetables
## Dal de linte roșie cu orez basmati || Red lentil dal with basmati rice
- Linte roșie, crudă — 60 g
- Orez basmati, crud — 40 g
- Roșii în conservă — 150 g
- Ceapă — 60 g
- Spanac — 80 g
- Iaurt grecesc 2% — 100 g
- Ulei de măsline — 8 g
- Turmeric, chimion, ghimbir, usturoi
Preparare: Ceapa și condimentele călite în ulei, apoi lintea, roșiile și apă, 20 de minute până se înmoaie; spanacul la final. Orezul fiert alături, iaurtul deasupra. || Soften the onion and spices in the oil, add the lentils, tomatoes and water and simmer for 20 minutes until soft; spinach at the end. Rice on the side, yogurt on top.
Tranzit: 1 supă de linte; 1 iaurt grecesc; 1 lipie || 1 lentil soup; 1 Greek yogurt; 1 flatbread
## Gemista: ardei și roșii umplute cu orez și curcan || Gemista: peppers and tomatoes stuffed with rice and turkey
- Carne tocată de curcan — 130 g
- Orez basmati, crud — 35 g
- Ardei gras — 150 g
- Roșii — 200 g
- Ceapă — 40 g
- Ulei de măsline — 8 g
- Iaurt grecesc 2% — 80 g
- Mărar, pătrunjel, mentă
Preparare: Amesteci carnea cu orezul crud, ceapa, ierburile și miezul roșiilor; umpli ardeii și roșiile, torni puțină apă și coci acoperit 50 de minute la 190°C. Iaurt alături. || Mix the meat with the raw rice, onion, herbs and the tomato pulp; fill the peppers and tomatoes, add a little water and bake covered for 50 minutes at 190°C. Yogurt on the side.
Tranzit: 1 porție de ardei umpluți gata gătiți; 1 iaurt || 1 portion of ready-made stuffed peppers; 1 yogurt
## Fasolada cu brânză feta || Fasolada with feta
- Fasole albă, conservă — 220 g
- Morcovi — 60 g
- Țelină rădăcină — 40 g
- Ceapă — 50 g
- Roșii în conservă — 150 g
- Brânză feta — 40 g
- Pâine integrală — 40 g
- Ulei de măsline — 10 g
- Pătrunjel, lămâie
Preparare: Legumele călite în ulei, apoi roșiile, fasolea și apă, 25 de minute; servită cu feta și pâine. || Soften the vegetables in the oil, add the tomatoes, beans and water and simmer for 25 minutes; serve with feta and bread.
Tranzit: 1 supă de fasole; 1 brânză mică; 1 felie pâine || 1 bean soup; 1 small cheese; 1 slice of bread
## Souvlaki de pui cu pită și salată || Chicken souvlaki with pita and salad
- Piept de pui — 150 g
- Lipie integrală — 60 g
- Iaurt grecesc 2% — 80 g
- Roșii — 120 g
- Castraveți — 100 g
- Ceapă roșie — 30 g
- Ulei de măsline — 8 g
- Oregano, lămâie, usturoi
Preparare: Puiul marinat cu lămâie, oregano și usturoi, pe frigărui la grătar 10–12 minute; pita caldă, salata și sosul de iaurt cu usturoi alături. || Marinate the chicken in lemon, oregano and garlic, then grill on skewers for 10–12 minutes; serve with warm pita, the salad and a garlic yogurt sauce.
Tranzit: 1 pită cu pui (fără cartofi prăjiți); 1 salată || 1 chicken pita (no fries); 1 salad
## Mujaddara cu linte, bulgur și salată de iaurt || Mujaddara with lentils, bulgur and yogurt salad
- Linte, crudă — 50 g
- Bulgur — 40 g
- Ceapă — 100 g
- Iaurt grecesc 2% — 150 g
- Castraveți — 100 g
- Ulei de măsline — 10 g
- Chimion, mentă
Preparare: Lintea fiartă 10 minute, apoi bulgurul și apa, încă 12 minute; ceapa caramelizată încet în ulei, pusă deasupra. Iaurtul cu castraveți și mentă alături. || Simmer the lentils for 10 minutes, add the bulgur and water for 12 more; slowly caramelise the onion in the oil and spoon it over. Yogurt with cucumber and mint on the side.
Tranzit: 1 salată de linte; 1 iaurt grecesc || 1 lentil salad; 1 Greek yogurt
## Oyakodon: pui cu ou peste orez || Oyakodon: chicken and egg over rice
- Pulpă de pui fără piele — 130 g
- Ouă — 2 buc
- Orez basmati, crud — 50 g
- Ceapă — 60 g
- Ceapă verde — 20 g
- Sos de soia
Preparare: Ceapa și puiul feliat fierte 8 minute în puțină apă cu sos de soia; torni ouăle bătute, acoperi un minut și pui totul peste orez. || Simmer the onion and sliced chicken in a little water with soy sauce for 8 minutes; pour in the beaten eggs, cover for a minute and spoon over the rice.
Tranzit: 1 bol cu orez și pui; 1 ou fiert || 1 chicken rice bowl; 1 boiled egg
## Chana masala cu orez și iaurt || Chana masala with rice and yogurt
- Năut, conservă — 180 g
- Roșii în conservă — 200 g
- Ceapă — 60 g
- Spanac — 60 g
- Orez basmati, crud — 40 g
- Iaurt grecesc 2% — 100 g
- Ulei de măsline — 8 g
- Garam masala, chimion, ghimbir, usturoi
Preparare: Ceapa, ghimbirul și usturoiul călite, apoi condimentele, roșiile și năutul, 20 de minute; spanacul la final. Orezul și iaurtul alături. || Soften the onion, ginger and garlic, add the spices, tomatoes and chickpeas for 20 minutes; spinach at the end. Rice and yogurt on the side.
Tranzit: 1 salată cu năut; 1 iaurt grecesc; 1 lipie || 1 chickpea salad; 1 Greek yogurt; 1 flatbread
## Tocăniță de ciuperci cu mămăligă și ou || Mushroom stew with polenta and egg
- Ciuperci — 250 g
- Ceapă — 60 g
- Roșii în conservă — 100 g
- Mălai — 50 g
- Ouă — 2 buc
- Smântână 12% — 30 g
- Ulei de măsline — 8 g
- Usturoi, cimbru, mărar
Preparare: Ceapa călită, apoi ciupercile, 10 minute, roșiile și cimbrul încă 10 minute; mămăliga fiartă alături, ouăle ochiuri, smântâna deasupra. || Soften the onion, add the mushrooms for 10 minutes, then the tomatoes and thyme for 10 more; serve with polenta, fried eggs and a spoonful of sour cream.
Tranzit: 2 ouă fierte; 1 salată de ciuperci; 1 felie pâine || 2 boiled eggs; 1 mushroom salad; 1 slice of bread
## Salată fattoush cu pui || Fattoush salad with chicken
- Piept de pui — 140 g
- Lipie integrală — 50 g
- Roșii — 150 g
- Castraveți — 120 g
- Ridichi — 60 g
- Salată verde — 60 g
- Ulei de măsline — 10 g
- Lămâie, mentă, pătrunjel, sumac
Preparare: Puiul la grătar, feliat; lipia prăjită ruptă bucăți; legumele tăiate mare, cu ierburile, uleiul și lămâia. || Grill and slice the chicken; toast the flatbread and break it into pieces; chop the vegetables roughly and toss with the herbs, oil and lemon.
Tranzit: 1 salată cu pui la grătar; 1 lipie || 1 grilled chicken salad; 1 flatbread
## Tabbouleh cu somon || Tabbouleh with salmon
- Somon — 130 g
- Bulgur — 45 g
- Roșii — 150 g
- Castraveți — 100 g
- Ulei de măsline — 8 g
- Pătrunjel, mentă, lămâie
Preparare: Bulgurul hidratat cu apă fierbinte 15 minute, amestecat cu legumele mărunțite, multe ierburi, ulei și lămâie; somonul copt 15 minute la 200°C. || Soak the bulgur in boiling water for 15 minutes and mix with the finely chopped vegetables, plenty of herbs, oil and lemon; bake the salmon for 15 minutes at 200°C.
Tranzit: 1 conservă de somon; 1 salată tabbouleh || 1 can of salmon; 1 tabbouleh salad
## Sarmale ușoare în foi de varză || Light cabbage rolls (sarmale)
- Carne tocată de curcan — 100 g
- Carne tocată de vită slabă — 50 g
- Orez basmati, crud — 30 g
- Varză murată — 200 g
- Ceapă — 40 g
- Roșii în conservă — 100 g
- Iaurt grecesc 2% — 80 g
- Cimbru, piper, foi de dafin
Preparare: Carnea amestecată cu orezul, ceapa și condimentele, rulată în foi de varză; fierte la foc mic cu roșiile și varza tocată 1,5 ore. Iaurt în loc de smântână. || Mix the meat with the rice, onion and spices and roll in cabbage leaves; simmer gently with the tomatoes and chopped cabbage for 1.5 hours. Yogurt instead of sour cream.
Tranzit: 150 g carne la grătar; salată de varză murată; 1 felie pâine || 150 g grilled meat; sauerkraut salad; 1 slice of bread
## Fajitas de vită cu ardei || Beef fajitas with peppers
- Mușchi de vită — 140 g
- Tortilla integrală — 60 g
- Ardei gras — 150 g
- Ceapă roșie — 50 g
- Iaurt grecesc 2% — 60 g
- Avocado — 30 g
- Ulei de măsline — 8 g
- Chimion, boia, lime
Preparare: Carnea tăiată fâșii, sotată repede la foc mare cu condimentele; ardeiul și ceapa după, 4 minute; totul în tortilla cu iaurt și avocado. || Cut the beef into strips and sear quickly over high heat with the spices; add the pepper and onion for 4 minutes; fill the tortillas with yogurt and avocado.
Tranzit: 1 wrap cu vită sau pui; 1 iaurt || 1 beef or chicken wrap; 1 yogurt
## Bol cu tempeh, orez și broccoli || Tempeh bowl with rice and broccoli
- Tempeh — 120 g
- Orez basmati, crud — 45 g
- Broccoli — 150 g
- Morcovi — 60 g
- Ulei de măsline — 8 g
- Sos de soia, ghimbir, usturoi
Preparare: Tempeh-ul feliat, rumenit în ulei, apoi glazurat cu sos de soia și ghimbir; legumele la abur și orezul alături. || Slice and brown the tempeh in the oil, then glaze with soy sauce and ginger; serve with steamed vegetables and rice.
Tranzit: 1 bol cu tofu; legume || 1 tofu bowl; vegetables
## Curcan cu arpacaș și ciuperci || Turkey with pearl barley and mushrooms
- Piept de curcan — 150 g
- Arpacaș, crud — 50 g
- Ciuperci — 150 g
- Ceapă — 50 g
- Ulei de măsline — 8 g
- Cimbru, usturoi, pătrunjel
Preparare: Arpacașul fiert 30 de minute; ceapa și ciupercile călite, amestecate cu arpacașul; curcanul la tigaie 6 minute pe fiecare parte. || Boil the barley for 30 minutes; soften the onion and mushrooms and stir them into the barley; pan-fry the turkey for 6 minutes per side.
Tranzit: 150 g curcan la grătar; 1 salată cu cereale || 150 g grilled turkey; 1 grain salad
## Doradă la cuptor cu cartofi și salată grecească || Baked sea bream with potatoes and Greek salad
- Doradă — 180 g
- Cartofi — 200 g
- Roșii — 120 g
- Castraveți — 100 g
- Brânză feta — 25 g
- Ulei de măsline — 10 g
- Lămâie, oregano, usturoi
Preparare: Peștele cu lămâie și usturoi, copt cu cartofii feliați 25 de minute la 200°C; salata din roșii, castraveți, feta, oregano și ulei. || Bake the fish with lemon and garlic alongside sliced potatoes for 25 minutes at 200°C; make the salad with tomato, cucumber, feta, oregano and oil.
Tranzit: 1 conservă de pește în apă; 1 cartof copt; salată || 1 can of fish in water; 1 baked potato; salad
## Paste cu sardine, roșii și capere || Pasta with sardines, tomatoes and capers
- Paste integrale — 60 g
- Sardine în ulei, scurse — 80 g
- Roșii cherry — 150 g
- Capere — 10 g
- Rucola — 30 g
- Usturoi, lămâie, fulgi de chili
Preparare: Usturoiul și roșiile călite 3 minute, apoi sardinele și caperele; pastele fierte amestecate în sos, cu rucola și lămâie. || Soften the garlic and tomatoes for 3 minutes, add the sardines and capers; toss in the cooked pasta with rocket and lemon.
Tranzit: 1 conservă de sardine; 1 salată de paste || 1 can of sardines; 1 pasta salad
## Supă de pui cu tăiței și legume || Chicken noodle soup with vegetables
- Piept de pui — 140 g
- Tăiței de ou — 40 g
- Morcovi — 80 g
- Țelină rădăcină — 50 g
- Ceapă — 40 g
- Pătrunjel, leuștean
Preparare: Puiul fiert cu legumele 30 de minute; scoți puiul, îl tai, adaugi tăițeii 5 minute și pui carnea înapoi; ierburile la final. || Simmer the chicken with the vegetables for 30 minutes; remove and shred it, cook the noodles in the broth for 5 minutes and return the meat; herbs at the end.
Tranzit: 1 supă de pui; 1 felie pâine || 1 chicken soup; 1 slice of bread
## Vită cu orz și legume la cuptor || Beef with barley and roasted vegetables
- Pulpă de vită — 140 g
- Orz — 45 g
- Morcovi — 80 g
- Păstârnac — 80 g
- Ceapă roșie — 50 g
- Ulei de măsline — 10 g
- Rozmarin, cimbru
Preparare: Legumele tăiate, coapte cu ulei și rozmarin 30 de minute la 200°C; orzul fiert 35 de minute; vita la tigaie, apoi lăsată 5 minute înainte de feliere. || Roast the chopped vegetables with oil and rosemary for 30 minutes at 200°C; boil the barley for 35 minutes; sear the beef and rest it for 5 minutes before slicing.
Tranzit: 150 g vită la grătar; 1 salată cu cereale || 150 g grilled beef; 1 grain salad
## Salată de cartofi cu ton, ou și fasole verde || Potato salad with tuna, egg and green beans
- Cartofi — 200 g
- Ton în apă — 100 g
- Ouă — 1 buc
- Fasole verde — 120 g
- Ceapă roșie — 30 g
- Ulei de măsline — 10 g
- Muștar, oțet, pătrunjel
Preparare: Cartofii și fasolea fierte, lăsate să se răcească; amestecate cu tonul, oul tăiat și ceapa, cu dressing de ulei, muștar și oțet. || Boil the potatoes and beans and let them cool; toss with the tuna, chopped egg and onion and a dressing of oil, mustard and vinegar.
Tranzit: 1 conservă de ton; 1 salată de cartofi; 1 ou fiert || 1 can of tuna; 1 potato salad; 1 boiled egg
## Pui cu hrișcă, ciuperci și castraveți murați || Chicken with buckwheat, mushrooms and pickles
- Piept de pui — 150 g
- Hrișcă — 50 g
- Ciuperci — 120 g
- Ceapă — 40 g
- Castraveți — 80 g
- Ulei de măsline — 8 g
- Mărar, usturoi
Preparare: Hrișca fiartă 15 minute; ceapa și ciupercile călite, amestecate cu hrișca; puiul la tigaie; castraveții alături. || Boil the buckwheat for 15 minutes; soften the onion and mushrooms and stir into the buckwheat; pan-fry the chicken; cucumbers on the side.
Tranzit: 150 g pui la grătar; 1 salată cu hrișcă sau orez || 150 g grilled chicken; 1 buckwheat or rice salad
## Burrito bowl cu curcan și fasole neagră || Turkey and black bean burrito bowl
- Carne tocată de curcan — 130 g
- Orez basmati, crud — 40 g
- Fasole neagră, fiartă — 80 g
- Porumb dulce — 50 g
- Roșii — 100 g
- Salată verde — 50 g
- Iaurt grecesc 2% — 50 g
- Chimion, boia, lime, coriandru
Preparare: Carnea rumenită cu condimentele; orezul fiert; totul în bol cu fasolea, porumbul, salsa de roșii, salata și iaurtul. || Brown the meat with the spices; cook the rice; assemble in a bowl with the beans, corn, tomato salsa, lettuce and yogurt.
Tranzit: 1 bol mexican cu pui; 1 iaurt || 1 chicken burrito bowl; 1 yogurt
# CINĂ
## Biban de mare cu legume la abur || Sea bass with steamed vegetables
- Biban de mare — 180 g
- Broccoli — 150 g
- Morcovi — 80 g
- Cartofi — 150 g
- Ulei de măsline — 8 g
- Lămâie, mărar
Preparare: Peștele copt în hârtie cu lămâie și mărar, 15 minute la 200°C; legumele și cartofii la abur, stropite cu ulei. || Bake the fish in parchment with lemon and dill for 15 minutes at 200°C; steam the vegetables and potatoes and drizzle with the oil.
Tranzit: 1 conservă de pește în apă; legume gata gătite || 1 can of fish in water; ready-cooked vegetables
## Caponata cu pui la grătar || Caponata with grilled chicken
- Piept de pui — 150 g
- Vinete — 150 g
- Ardei gras — 80 g
- Roșii în conservă — 100 g
- Țelină rădăcină — 30 g
- Măsline — 15 g
- Capere — 5 g
- Ulei de măsline — 10 g
- Oțet, busuioc
Preparare: Vinetele cubulețe, rumenite în ulei, apoi ardeiul, țelina, roșiile, măslinele și caperele, 15 minute; un strop de oțet la final. Puiul la grătar alături. || Brown the diced aubergine in the oil, add the pepper, celeriac, tomatoes, olives and capers for 15 minutes; a splash of vinegar at the end. Grilled chicken on the side.
Tranzit: 150 g pui la grătar; legume la grătar || 150 g grilled chicken; grilled vegetables
## Omletă cu ciuperci și salată verde || Mushroom omelette with green salad
- Ouă — 2 buc
- Albuș de ou — 120 g
- Ciuperci — 120 g
- Salată verde — 80 g
- Roșii — 100 g
- Ulei de măsline — 8 g
- Ceapă verde, pătrunjel
Preparare: Ciupercile rumenite, apoi ouăle bătute cu albușul; salata cu roșii, ulei și lămâie. || Brown the mushrooms, then add the eggs whisked with the whites; salad with tomatoes, oil and lemon.
Tranzit: 2–3 ouă fierte; salată verde || 2–3 boiled eggs; green salad
## Pește alb cu spanac și năut || White fish with spinach and chickpeas
- Pește alb — 170 g
- Năut, conservă — 80 g
- Spanac — 150 g
- Roșii cherry — 100 g
- Ulei de măsline — 8 g
- Usturoi, chimion, lămâie
Preparare: Năutul și usturoiul încălzite în ulei cu chimion, apoi roșiile și spanacul până se înmoaie; peștele la tigaie 3–4 minute pe fiecare parte, deasupra. || Warm the chickpeas and garlic in the oil with cumin, add the tomatoes and spinach until wilted; pan-fry the fish for 3–4 minutes per side and place on top.
Tranzit: 1 conservă de pește; 1 salată cu năut || 1 can of fish; 1 chickpea salad
## Curcan cu piure de păstârnac și fasole verde || Turkey with parsnip mash and green beans
- Piept de curcan — 150 g
- Păstârnac — 150 g
- Cartofi — 80 g
- Fasole verde — 150 g
- Lapte 1,5% — 50 ml
- Ulei de măsline — 5 g
- Cimbru, usturoi
Preparare: Păstârnacul și cartoful fierte și pasate cu laptele; fasolea fiartă 5 minute; curcanul la tigaie cu cimbru. || Boil the parsnip and potato and mash with the milk; boil the green beans for 5 minutes; pan-fry the turkey with thyme.
Tranzit: 150 g curcan la grătar; 1 piure; legume || 150 g grilled turkey; 1 mash; vegetables
## Supă cremă de broccoli cu pui și iaurt || Cream of broccoli soup with chicken and yogurt
- Broccoli — 250 g
- Cartofi — 100 g
- Ceapă — 50 g
- Piept de pui — 120 g
- Iaurt grecesc 2% — 80 g
- Ulei de măsline — 5 g
- Usturoi, nucșoară
Preparare: Ceapa, cartoful și broccoli fierte 15 minute în apă cât să acopere, apoi pasate; puiul fiert sau la tigaie, tăiat deasupra, cu o lingură de iaurt. || Simmer the onion, potato and broccoli in just enough water for 15 minutes and blend; top with sliced cooked chicken and a spoonful of yogurt.
Tranzit: 1 supă cremă; 150 g pui la grătar || 1 cream soup; 150 g grilled chicken
## Ratatouille cu ouă la cuptor || Ratatouille with baked eggs
- Dovlecei — 150 g
- Vinete — 120 g
- Ardei gras — 100 g
- Roșii în conservă — 150 g
- Ouă — 3 buc
- Pâine integrală — 30 g
- Ulei de măsline — 8 g
- Usturoi, cimbru, busuioc
Preparare: Legumele tăiate cubulețe, înăbușite cu roșiile 20 de minute; faci gropițe, spargi ouăle și coci 8–10 minute la 190°C. || Dice the vegetables and stew them with the tomatoes for 20 minutes; make wells, crack in the eggs and bake for 8–10 minutes at 190°C.
Tranzit: 2–3 ouă fierte; legume la grătar || 2–3 boiled eggs; grilled vegetables
## Somon cu salată de varză și mere || Salmon with cabbage and apple slaw
- Somon — 140 g
- Varză — 150 g
- Morcovi — 50 g
- Măr — 80 g
- Iaurt grecesc 0% — 60 g
- Muștar, lămâie, mărar
Preparare: Somonul copt 12–15 minute la 200°C; varza, morcovul și mărul tăiate fin, cu iaurt, muștar și lămâie. || Bake the salmon for 12–15 minutes at 200°C; finely slice the cabbage, carrot and apple and dress with yogurt, mustard and lemon.
Tranzit: 1 conservă de somon; 1 salată de varză || 1 can of salmon; 1 coleslaw
## Pui la tigaie cu sparanghel și cartofi noi || Pan-fried chicken with asparagus and new potatoes
- Piept de pui — 150 g
- Sparanghel — 150 g
- Cartofi — 150 g
- Ulei de măsline — 8 g
- Lămâie, usturoi, cimbru
Preparare: Cartofii fierți 15 minute, apoi rumeniți cu usturoi; sparanghelul 4 minute la tigaie; puiul cu lămâie și cimbru. || Boil the potatoes for 15 minutes, then brown with garlic; pan-fry the asparagus for 4 minutes; cook the chicken with lemon and thyme.
Tranzit: 150 g pui la grătar; 1 cartof copt; legume || 150 g grilled chicken; 1 baked potato; vegetables
## Tofu cu varză chinezească și orez || Tofu with stir-fried greens and rice
- Tofu — 180 g
- Varză — 150 g
- Ardei gras — 80 g
- Orez basmati, crud — 35 g
- Ulei de măsline — 8 g
- Sos de soia, ghimbir, usturoi, susan
Preparare: Tofu-ul cubulețe, rumenit în ulei; varza și ardeiul tăiate fin, la foc mare 3 minute, cu sos de soia și ghimbir; orezul alături. || Brown the cubed tofu in the oil; stir-fry the finely sliced cabbage and pepper over high heat for 3 minutes with soy sauce and ginger; rice on the side.
Tranzit: 1 bol cu tofu și legume || 1 tofu and vegetable bowl
## Chiftele de pește cu salată de castraveți || Fish cakes with cucumber salad
- Pește alb — 160 g
- Ouă — 1 buc
- Fulgi de ovăz — 20 g
- Castraveți — 150 g
- Iaurt grecesc 0% — 60 g
- Ulei de măsline — 5 g
- Mărar, lămâie, ceapă verde
Preparare: Peștele tocat cu oul, ovăzul, mărarul și ceapa verde; chiftele coapte 18 minute la 200°C pe hârtie unsă; castraveții cu iaurt și mărar. || Mince the fish with the egg, oats, dill and spring onion; shape and bake the cakes for 18 minutes at 200°C on oiled paper; cucumbers with yogurt and dill.
Tranzit: 1 conservă de pește; salată de castraveți || 1 can of fish; cucumber salad
## Vită cu legume la wok și quinoa || Beef stir-fry with quinoa
- Mușchi de vită — 130 g
- Quinoa — 35 g
- Broccoli — 100 g
- Ardei gras — 80 g
- Ceapă verde — 30 g
- Ulei de măsline — 8 g
- Sos de soia, ghimbir, usturoi
Preparare: Quinoa spălată și fiartă 15 minute; vita fâșii, la foc mare 2 minute, apoi legumele 3 minute, cu sos de soia și ghimbir. || Rinse and boil the quinoa for 15 minutes; sear the beef strips over high heat for 2 minutes, then add the vegetables for 3 minutes with soy sauce and ginger.
Tranzit: 150 g vită la grătar; legume; 1 salată cu quinoa || 150 g grilled beef; vegetables; 1 quinoa salad
## Salată caldă de linte cu ou și sfeclă || Warm lentil salad with egg and beetroot
- Linte, crudă — 45 g
- Ouă — 2 buc
- Sfeclă roșie — 120 g
- Rucola — 40 g
- Brânză feta — 20 g
- Ulei de măsline — 8 g
- Oțet balsamic, muștar
Preparare: Lintea fiartă 20 de minute; sfecla coaptă sau fiartă, cubulețe; totul cu rucola, ouăle fierte, feta și dressing de ulei, oțet și muștar. || Boil the lentils for 20 minutes; dice the roasted or boiled beetroot; toss everything with the rocket, boiled eggs, feta and a dressing of oil, vinegar and mustard.
Tranzit: 2 ouă fierte; 1 salată de linte || 2 boiled eggs; 1 lentil salad
## Calamar la grătar cu salată de fasole albă || Grilled squid with white bean salad
- Calamar — 180 g
- Fasole albă, conservă — 100 g
- Roșii cherry — 100 g
- Rucola — 40 g
- Ulei de măsline — 10 g
- Lămâie, usturoi, pătrunjel
Preparare: Calamarul la tigaia foarte fierbinte 2 minute pe fiecare parte; fasolea cu roșiile, rucola, uleiul, lămâia și pătrunjelul. || Sear the squid in a very hot pan for 2 minutes per side; toss the beans with the tomatoes, rocket, oil, lemon and parsley.
Tranzit: 1 conservă de pește; 1 salată de fasole || 1 can of fish; 1 bean salad
## Dovlecei umpluți cu ricotta și spanac || Courgettes stuffed with ricotta and spinach
- Dovlecei — 300 g
- Ricotta — 100 g
- Spanac — 80 g
- Ouă — 1 buc
- Parmezan — 15 g
- Roșii în conservă — 100 g
- Usturoi, busuioc
Preparare: Dovleceii tăiați pe lung și scobiți; umplutura din ricotta, spanac, ou și parmezan; coapți pe sosul de roșii 25 de minute la 190°C. || Halve the courgettes lengthways and hollow them out; fill with ricotta, spinach, egg and parmesan; bake on the tomato sauce for 25 minutes at 190°C.
Tranzit: 1 porție de brânză de vaci; legume la grătar || 1 portion of cottage cheese; grilled vegetables
## Pui cu conopidă la cuptor și iaurt cu ierburi || Chicken with roasted cauliflower and herb yogurt
- Pulpă de pui fără piele — 150 g
- Conopidă — 250 g
- Iaurt grecesc 2% — 80 g
- Ulei de măsline — 8 g
- Turmeric, chimion, usturoi, pătrunjel
Preparare: Puiul și conopida cu ulei și condimente, coapte împreună 30 de minute la 210°C; iaurtul cu usturoi și pătrunjel alături. || Roast the chicken and cauliflower with the oil and spices for 30 minutes at 210°C; serve with yogurt mixed with garlic and parsley.
Tranzit: 150 g pui la grătar; legume gătite; 1 iaurt || 150 g grilled chicken; cooked vegetables; 1 yogurt
## Pește alb cu sos de roșii și măsline || White fish in tomato and olive sauce
- Pește alb — 180 g
- Roșii în conservă — 200 g
- Măsline — 15 g
- Capere — 5 g
- Cartofi — 150 g
- Ulei de măsline — 8 g
- Usturoi, oregano
Preparare: Usturoiul și roșiile fierte 10 minute cu măsline și capere; peștele pus în sos, acoperit, 8–10 minute. Cartofii fierți alături. || Simmer the garlic and tomatoes with the olives and capers for 10 minutes; nestle in the fish, cover and cook for 8–10 minutes. Boiled potatoes on the side.
Tranzit: 1 conservă de pește în sos tomat; 1 cartof copt || 1 can of fish in tomato sauce; 1 baked potato
## Ciorbă de legume cu perișoare de pui || Vegetable soup with chicken meatballs
- Piept de pui — 140 g
- Orez basmati, crud — 15 g
- Morcovi — 60 g
- Ardei gras — 60 g
- Țelină rădăcină — 40 g
- Ceapă — 40 g
- Roșii în conservă — 100 g
- Leuștean, borș
Preparare: Legumele fierte 15 minute; puiul tocat amestecat cu orezul, modelat în perișoare, pus în supă încă 20 de minute; borșul și leușteanul la final. || Simmer the vegetables for 15 minutes; mix the minced chicken with the rice, shape small meatballs and cook them in the soup for 20 more minutes; finish with borș and lovage.
Tranzit: 1 ciorbă de perișoare; 1 felie pâine || 1 meatball soup; 1 slice of bread
## Tocăniță de linte cu legume și iaurt || Lentil and vegetable stew with yogurt
- Linte, crudă — 60 g
- Morcovi — 80 g
- Ceapă — 50 g
- Ardei gras — 80 g
- Roșii în conservă — 150 g
- Iaurt grecesc 2% — 100 g
- Ulei de măsline — 5 g
- Cimbru, boia, usturoi
Preparare: Legumele călite în ulei, apoi lintea, roșiile și apă, 25 de minute; iaurtul deasupra. || Soften the vegetables in the oil, add the lentils, tomatoes and water and simmer for 25 minutes; yogurt on top.
Tranzit: 1 supă de linte; 1 iaurt grecesc || 1 lentil soup; 1 Greek yogurt
## Frigărui de curcan cu legume la grătar || Turkey skewers with grilled vegetables
- Piept de curcan — 160 g
- Dovlecei — 120 g
- Ardei gras — 100 g
- Ceapă roșie — 50 g
- Iaurt grecesc 2% — 60 g
- Ulei de măsline — 8 g
- Boia, usturoi, lămâie
Preparare: Curcanul și legumele bucăți, marinate cu ulei, boia și lămâie, pe frigărui la grătar 12 minute; iaurtul cu usturoi alături. || Cut the turkey and vegetables into chunks, marinate with the oil, paprika and lemon, thread onto skewers and grill for 12 minutes; garlic yogurt on the side.
Tranzit: 150 g curcan la grătar; legume la grătar || 150 g grilled turkey; grilled vegetables
## Ouă cu spanac și cartofi la tigaie || Eggs with spinach and pan-fried potatoes
- Ouă — 3 buc
- Cartofi — 150 g
- Spanac — 120 g
- Ceapă — 40 g
- Ulei de măsline — 8 g
- Usturoi, piper
Preparare: Cartofii fierți, tăiați și rumeniți cu ceapa; spanacul adăugat până se înmoaie; faci locuri pentru ouă și le coci cu capac 5 minute. || Boil, slice and brown the potatoes with the onion; add the spinach until wilted; make wells for the eggs and cook covered for 5 minutes.
Tranzit: 2–3 ouă fierte; 1 cartof copt; spanac sau salată || 2–3 boiled eggs; 1 baked potato; spinach or salad
## Somon cu linte beluga și roșii || Salmon with lentils and tomatoes
- Somon — 130 g
- Linte, crudă — 40 g
- Roșii cherry — 120 g
- Spanac — 60 g
- Lămâie, mărar, usturoi
Preparare: Lintea fiartă 20 de minute, amestecată cu roșiile, spanacul și lămâia; somonul copt 12–15 minute la 200°C. || Boil the lentils for 20 minutes and toss with the tomatoes, spinach and lemon; bake the salmon for 12–15 minutes at 200°C.
Tranzit: 1 conservă de somon; 1 salată de linte || 1 can of salmon; 1 lentil salad
## Mușchiuleț de porc cu varză călită și mere || Pork tenderloin with braised cabbage and apple
- Mușchiuleț de porc — 150 g
- Varză — 200 g
- Măr — 80 g
- Ceapă — 40 g
- Ulei de măsline — 8 g
- Chimen, cimbru, piper
Preparare: Varza tocată, călită cu ceapa și chimenul 20 de minute, mărul la final; mușchiulețul la tigaie, apoi 10 minute la cuptor, lăsat 5 minute înainte de feliere. || Braise the shredded cabbage with the onion and caraway for 20 minutes, adding the apple at the end; sear the pork, roast for 10 minutes and rest for 5 before slicing.
Tranzit: 150 g carne la grătar; salată de varză || 150 g grilled meat; cabbage salad
## Salată de pui cu quinoa, spanac și rodie || Chicken, quinoa, spinach and pomegranate salad
- Piept de pui — 140 g
- Quinoa — 35 g
- Spanac — 60 g
- Rodie — 50 g
- Castraveți — 100 g
- Ulei de măsline — 8 g
- Lămâie, mentă
Preparare: Quinoa fiartă și răcită; puiul la grătar, feliat; totul cu spanacul, castravetele, rodia, uleiul și lămâia. || Cook and cool the quinoa; grill and slice the chicken; toss everything with the spinach, cucumber, pomegranate, oil and lemon.
Tranzit: 1 salată cu pui și quinoa || 1 chicken and quinoa salad
## Halloumi la grătar cu salată de năut || Grilled halloumi with chickpea salad
- Halloumi — 60 g
- Năut, conservă — 120 g
- Roșii — 120 g
- Castraveți — 100 g
- Ceapă roșie — 30 g
- Ulei de măsline — 5 g
- Lămâie, pătrunjel, mentă
Preparare: Halloumi feliat, la tigaie uscată 2 minute pe fiecare parte; salata din năut, legume, ierburi, ulei și lămâie. || Slice the halloumi and dry-fry for 2 minutes per side; make the salad with the chickpeas, vegetables, herbs, oil and lemon.
Tranzit: 1 salată cu năut; 1 brânză mică || 1 chickpea salad; 1 small cheese
# MIC DEJUN
## Ouă poșate pe iaurt cu usturoi (çılbır) || Poached eggs on garlic yogurt (çılbır)
- Ouă — 2 buc
- Iaurt grecesc 2% — 150 g
- Pâine integrală — 50 g
- Ulei de măsline — 5 g
- Usturoi, boia, mărar
Preparare: Iaurtul amestecat cu puțin usturoi, întins în farfurie; ouăle poșate 3 minute deasupra; uleiul încălzit cu boia, turnat peste. Pâinea alături. || Spread the yogurt mixed with a little garlic on a plate; top with eggs poached for 3 minutes; drizzle with the oil warmed with paprika. Bread on the side.
Tranzit: 2 ouă fierte; 1 iaurt grecesc; 1 felie pâine || 2 boiled eggs; 1 Greek yogurt; 1 slice of bread
## Ful medames cu ou și roșii || Ful medames with egg and tomatoes
- Fasole albă, conservă — 120 g
- Ouă — 1 buc
- Roșii — 120 g
- Ceapă verde — 20 g
- Lipie integrală — 40 g
- Ulei de măsline — 5 g
- Chimion, lămâie, pătrunjel
Preparare: Fasolea încălzită și zdrobită ușor cu chimion, lămâie și ulei; deasupra oul fiert, roșiile tăiate și ceapa verde; lipia alături. || Warm the beans and lightly mash with cumin, lemon and oil; top with the boiled egg, chopped tomatoes and spring onion; flatbread on the side.
Tranzit: 1 conservă mică de fasole; 1 ou fiert; 1 lipie || 1 small can of beans; 1 boiled egg; 1 flatbread
## Ovăz sărat cu ou și spanac || Savoury oats with egg and spinach
- Fulgi de ovăz — 40 g
- Ouă — 2 buc
- Spanac — 60 g
- Parmezan — 10 g
- Roșii cherry — 80 g
- Piper, fulgi de chili
Preparare: Ovăzul fiert în apă cu puțină sare 4 minute, spanacul amestecat la final; deasupra ouăle ochiuri, parmezanul și roșiile. || Cook the oats in lightly salted water for 4 minutes, stirring in the spinach at the end; top with fried eggs, parmesan and tomatoes.
Tranzit: 2 ouă fierte; 1 baton de ovăz; roșii cherry || 2 boiled eggs; 1 oat bar; cherry tomatoes
## Brioșe cu ou, ardei și brânză || Egg muffins with pepper and cheese
- Ouă — 3 buc
- Ardei gras — 80 g
- Spanac — 40 g
- Telemea — 25 g
- Pâine de secară — 40 g
- Ceapă verde, piper
Preparare: Ouăle bătute cu legumele tocate și telemeaua, turnate în forme de brioșe și coapte 18 minute la 180°C; se păstrează 3 zile la frigider. || Whisk the eggs with the chopped vegetables and telemea, pour into muffin cups and bake for 18 minutes at 180°C; they keep for 3 days in the fridge.
Tranzit: 2–3 ouă fierte; 1 felie pâine de secară || 2–3 boiled eggs; 1 slice of rye bread
## Toast francez proteic cu fructe de pădure || Protein French toast with berries
- Pâine integrală — 60 g
- Ouă — 1 buc
- Albuș de ou — 60 g
- Lapte 1,5% — 50 ml
- Afine — 80 g
- Iaurt grecesc 0% — 100 g
- Scorțișoară, vanilie
Preparare: Feliile de pâine înmuiate în ouăle bătute cu albușul, laptele și scorțișoara, rumenite în tigaie antiaderentă; servite cu iaurt și afine. || Soak the bread in the egg, whites, milk and cinnamon, then brown in a non-stick pan; serve with yogurt and blueberries.
Tranzit: 1 iaurt grecesc; 1 sandviș integral; 1 fruct || 1 Greek yogurt; 1 wholegrain sandwich; 1 piece of fruit
## Muesli cu lapte, căpșuni și nuci || Muesli with milk, strawberries and walnuts
- Fulgi de ovăz — 40 g
- Lapte 1,5% — 200 ml
- Iaurt grecesc 0% — 100 g
- Căpșuni — 100 g
- Nuci — 10 g
Preparare: Ovăzul cu laptele lăsat 10 minute să se înmoaie; iaurtul, căpșunile și nucile deasupra. || Let the oats soak in the milk for 10 minutes; top with the yogurt, strawberries and walnuts.
Tranzit: 1 iaurt cu cereale; 1 fruct || 1 yogurt with cereal; 1 piece of fruit
## Budincă de chia cu cacao și banană || Chocolate chia pudding with banana
- Semințe de chia — 25 g
- Lapte 1,5% — 200 ml
- Cacao pudră — 5 g
- Iaurt grecesc 2% — 100 g
- Banană — 80 g
Preparare: Chia amestecată cu laptele și cacao, lăsată peste noapte la frigider; dimineața iaurtul și banana deasupra. || Mix the chia with the milk and cocoa and leave overnight in the fridge; top with yogurt and banana in the morning.
Tranzit: 1 budincă proteică; 1 banană || 1 protein pudding; 1 banana
## Omletă cu roșii, busuioc și mozzarella || Tomato, basil and mozzarella omelette
- Ouă — 2 buc
- Albuș de ou — 80 g
- Roșii — 120 g
- Mozzarella — 30 g
- Pâine integrală — 40 g
- Ulei de măsline — 4 g
- Busuioc, piper
Preparare: Omleta în tigaia unsă; când e aproape gata, roșiile, mozzarella și busuiocul pe o jumătate, apoi o pliezi. || Cook the omelette in the oiled pan; when almost set, add the tomatoes, mozzarella and basil on one half, then fold.
Tranzit: 2 ouă fierte; 1 mozzarella mică; roșii || 2 boiled eggs; 1 small mozzarella; tomatoes
## Clătite de hrișcă cu iaurt și mere || Buckwheat pancakes with yogurt and apple
- Hrișcă — 40 g
- Ouă — 1 buc
- Lapte 1,5% — 80 ml
- Măr — 120 g
- Iaurt grecesc 2% — 120 g
- Scorțișoară
Preparare: Hrișca măcinată fin, amestecată cu oul și laptele; clătite mici în tigaie antiaderentă; mărul ras sau feliat, cu iaurt și scorțișoară. || Finely grind the buckwheat and mix with the egg and milk; cook small pancakes in a non-stick pan; serve with grated or sliced apple, yogurt and cinnamon.
Tranzit: 1 iaurt grecesc; 1 măr; 1 baton de cereale || 1 Greek yogurt; 1 apple; 1 cereal bar
## Pâine cu ricotta, roșii și busuioc || Toast with ricotta, tomato and basil
- Pâine integrală — 60 g
- Ricotta — 80 g
- Roșii — 150 g
- Ouă — 1 buc
- Ulei de măsline — 3 g
- Busuioc, piper
Preparare: Pâinea prăjită, unsă cu ricotta, cu roșii feliate, busuioc și un fir de ulei; oul fiert alături. || Toast the bread, spread with ricotta, top with sliced tomato, basil and a drizzle of oil; boiled egg on the side.
Tranzit: 1 sandviș cu brânză; 1 ou fiert; 1 roșie || 1 cheese sandwich; 1 boiled egg; 1 tomato
## Bol cu skyr, kiwi și semințe || Skyr bowl with kiwi and seeds
- Skyr — 200 g
- Kiwi — 150 g
- Fulgi de ovăz — 25 g
- Semințe de dovleac — 10 g
Preparare: Skyr-ul în bol, cu kiwi tăiat, ovăzul și semințele deasupra. || Spoon the skyr into a bowl and top with sliced kiwi, oats and seeds.
Tranzit: 1 skyr; 2 kiwi; 1 baton de ovăz || 1 skyr; 2 kiwis; 1 oat bar
## Ouă cu ciuperci pe pâine de secară || Eggs and mushrooms on rye toast
- Ouă — 2 buc
- Ciuperci — 120 g
- Pâine de secară — 50 g
- Spanac — 40 g
- Ulei de măsline — 5 g
- Cimbru, usturoi
Preparare: Ciupercile rumenite cu cimbru și usturoi, spanacul la final; pe pâinea prăjită, cu ouăle ochiuri sau poșate deasupra. || Brown the mushrooms with thyme and garlic, add the spinach at the end; pile on the toasted rye and top with fried or poached eggs.
Tranzit: 2 ouă fierte; 1 felie pâine de secară; 1 salată de ciuperci || 2 boiled eggs; 1 slice of rye bread; 1 mushroom salad
## Wrap cu somon afumat și cottage || Smoked salmon and cottage cheese wrap
- Tortilla integrală — 40 g
- Somon afumat — 50 g
- Brânză cottage 2% — 80 g
- Castraveți — 60 g
- Rucola — 20 g
- Mărar, lămâie
Preparare: Tortilla unsă cu cottage amestecat cu mărar și lămâie, cu somonul, castravetele feliat și rucola, rulată strâns. || Spread the tortilla with cottage cheese mixed with dill and lemon, add the salmon, sliced cucumber and rocket and roll tightly.
Tranzit: 1 wrap cu somon sau ton; 1 iaurt mic || 1 salmon or tuna wrap; 1 small yogurt
## Terci de ovăz cu pere și nuci || Oat porridge with pear and walnuts
- Fulgi de ovăz — 40 g
- Lapte 1,5% — 200 ml
- Proteină whey — 15 g
- Pară — 120 g
- Nuci — 10 g
- Scorțișoară
Preparare: Ovăzul fiert în lapte 4 minute; de pe foc, adaugi proteina; para tăiată, nucile și scorțișoara deasupra. || Cook the oats in the milk for 4 minutes; off the heat, stir in the protein; top with diced pear, walnuts and cinnamon.
Tranzit: 1 iaurt proteic; 1 pară; 1 pumn mic de nuci || 1 protein yogurt; 1 pear; 1 small handful of walnuts
## Smoothie verde cu kiwi, spanac și iaurt || Green smoothie with kiwi, spinach and yogurt
- Kiwi — 100 g
- Spanac — 40 g
- Banană — 80 g
- Iaurt grecesc 0% — 150 g
- Lapte 1,5% — 100 ml
- Semințe de in — 10 g
Preparare: Mixezi totul 40 de secunde, până devine fin. || Blend everything for 40 seconds until smooth.
Tranzit: 1 shake proteic; 1 fruct || 1 protein shake; 1 piece of fruit
## Sandviș cu humus, ou și castraveți || Hummus, egg and cucumber sandwich
- Pâine integrală — 60 g
- Humus — 40 g
- Ouă — 2 buc
- Castraveți — 80 g
- Salată verde — 20 g
Preparare: Pâinea unsă cu hummus, cu ouăle fierte feliate, castravetele și salata. || Spread the bread with hummus and layer with sliced boiled eggs, cucumber and lettuce.
Tranzit: 1 sandviș cu ou; 1 caserolă mică de hummus || 1 egg sandwich; 1 small tub of hummus
## Iaurt cu piersici coapte și migdale || Yogurt with baked peaches and almonds
- Iaurt grecesc 2% — 200 g
- Piersici — 150 g
- Migdale — 15 g
- Fulgi de ovăz — 20 g
- Scorțișoară, vanilie
Preparare: Piersicile tăiate felii, coapte 15 minute cu scorțișoară; puse peste iaurt cu ovăzul și migdalele. || Slice the peaches and bake with cinnamon for 15 minutes; serve over the yogurt with the oats and almonds.
Tranzit: 1 iaurt grecesc; 1 piersică; 1 pumn mic de migdale || 1 Greek yogurt; 1 peach; 1 small handful of almonds
## Mic dejun cu brânză de vaci și mămăligă || Cottage cheese with polenta
- Mălai — 40 g
- Brânză de vaci — 150 g
- Smântână 12% — 20 g
- Roșii — 120 g
- Mărar
Preparare: Mămăliga fiartă, servită caldă cu brânza amestecată cu smântână și mărar; roșiile alături. || Cook the polenta and serve it warm with the cottage cheese mixed with sour cream and dill; tomatoes on the side.
Tranzit: 1 caserolă de brânză de vaci; 1 felie pâine; roșii || 1 tub of cottage cheese; 1 slice of bread; tomatoes
## Ouă jumări cu șuncă de curcan și roșii pe lipie || Scrambled eggs with turkey ham and tomato on flatbread
- Ouă — 2 buc
- Albuș de ou — 60 g
- Șuncă de curcan — 40 g
- Roșii — 120 g
- Lipie integrală — 40 g
- Ulei de măsline — 4 g
- Ceapă verde
Preparare: Ouăle cu albușul, amestecate încet la foc mic cu șunca tăiată, puse pe lipia caldă cu roșii. || Stir the eggs and whites slowly over low heat with the chopped ham and spoon onto the warm flatbread with tomatoes.
Tranzit: 2 ouă fierte; 2 felii șuncă de curcan; 1 lipie || 2 boiled eggs; 2 slices of turkey ham; 1 flatbread
## Chefir cu hrișcă, afine și migdale || Kefir with buckwheat, blueberries and almonds
- Chefir — 250 ml
- Hrișcă — 35 g
- Afine — 80 g
- Migdale — 10 g
- Iaurt grecesc 0% — 80 g
Preparare: Hrișca fiartă și răcită (se poate face de seara), amestecată cu chefirul și iaurtul, cu afinele și migdalele deasupra. || Cook and cool the buckwheat (it can be made the night before), mix with the kefir and yogurt and top with the blueberries and almonds.
Tranzit: 1 chefir; 1 baton de cereale; 1 fruct || 1 kefir; 1 cereal bar; 1 piece of fruit
## Pâine cu ton, ou și roșii || Toast with tuna, egg and tomato
- Pâine de secară — 50 g
- Ton în apă — 80 g
- Ouă — 1 buc
- Iaurt grecesc 0% — 30 g
- Roșii — 120 g
- Lămâie, piper
Preparare: Tonul amestecat cu iaurtul și lămâia, pe pâine, cu oul fiert și roșiile feliate. || Mix the tuna with the yogurt and lemon, spread on the bread and top with the sliced boiled egg and tomato.
Tranzit: 1 conservă mică de ton; 1 ou fiert; 1 felie pâine || 1 small can of tuna; 1 boiled egg; 1 slice of bread
## Iaurt cu struguri, nuci și ovăz || Yogurt with grapes, walnuts and oats
- Iaurt grecesc 2% — 200 g
- Struguri — 100 g
- Nuci — 10 g
- Fulgi de ovăz — 25 g
Preparare: Iaurtul cu strugurii tăiați în jumătăți, ovăzul și nucile. || Top the yogurt with halved grapes, oats and walnuts.
Tranzit: 1 iaurt grecesc; 1 ciorchine mic de struguri || 1 Greek yogurt; 1 small bunch of grapes
## Tofu cu legume și lipie, în stil mediteranean || Mediterranean tofu with vegetables and flatbread
- Tofu — 150 g
- Ardei gras — 80 g
- Roșii — 100 g
- Spanac — 40 g
- Lipie integrală — 40 g
- Ulei de măsline — 5 g
- Oregano, usturoi, boia
Preparare: Tofu-ul zdrobit, rumenit cu ardeiul și condimentele 5 minute, apoi roșiile și spanacul; servit cu lipia caldă. || Crumble and brown the tofu with the pepper and spices for 5 minutes, then add the tomatoes and spinach; serve with the warm flatbread.
Tranzit: 1 caserolă de tofu gata gătit; 1 lipie || 1 pack of ready-cooked tofu; 1 flatbread
## Griș cu lapte și compot de prune || Semolina with milk and stewed plums
- Griș — 40 g
- Lapte 1,5% — 250 ml
- Proteină whey — 15 g
- Prune — 120 g
- Scorțișoară
Preparare: Grișul fiert în lapte 3–4 minute, proteina amestecată de pe foc; prunele fierte 5 minute cu puțină apă și scorțișoară, deasupra. || Cook the semolina in the milk for 3–4 minutes and stir in the protein off the heat; simmer the plums with a little water and cinnamon for 5 minutes and spoon on top.
Tranzit: 1 budincă proteică; 2–3 prune || 1 protein pudding; 2–3 plums
## Brânză cottage cu roșii, castraveți și pâine de secară || Cottage cheese with tomato, cucumber and rye bread
- Brânză cottage 2% — 200 g
- Roșii — 120 g
- Castraveți — 100 g
- Pâine de secară — 40 g
- Ceapă verde, piper
Preparare: Cottage-ul cu ceapa verde și piper; legumele tăiate cubulețe amestecate sau alături; pâinea prăjită. || Season the cottage cheese with spring onion and pepper; dice the vegetables and mix in or serve alongside; toast the bread.
Tranzit: 1 caserolă de brânză cottage; roșii; 1 felie pâine || 1 tub of cottage cheese; tomatoes; 1 slice of bread
# GUSTARE
## Iaurt cu kiwi și semințe de in || Yogurt with kiwi and flaxseed
- Iaurt grecesc 0% — 150 g
- Kiwi — 100 g
- Semințe de in — 5 g
Preparare: Kiwi tăiat peste iaurt, cu semințele măcinate. || Slice the kiwi over the yogurt and sprinkle with ground flaxseed.
Tranzit: 1 iaurt grecesc; 1 kiwi || 1 Greek yogurt; 1 kiwi
## Ou fiert cu ardei și castravete || Boiled egg with pepper and cucumber
- Ouă — 2 buc
- Ardei gras — 80 g
- Castraveți — 80 g
- Sare, piper
Preparare: Ouăle fierte 9 minute; legumele tăiate bețe. || Boil the eggs for 9 minutes; cut the vegetables into sticks.
Tranzit: 2 ouă fierte; 1 ardei || 2 boiled eggs; 1 pepper
## Brânză de vaci cu afine și scorțișoară || Cottage cheese with blueberries and cinnamon
- Brânză de vaci — 150 g
- Afine — 80 g
- Scorțișoară
Preparare: Brânza cu afinele și scorțișoară. || Top the cottage cheese with blueberries and cinnamon.
Tranzit: 1 caserolă de brânză de vaci; 1 fruct || 1 tub of cottage cheese; 1 piece of fruit
## Mere coapte cu iaurt și nuci || Baked apple with yogurt and walnuts
- Măr — 150 g
- Iaurt grecesc 2% — 100 g
- Nuci — 10 g
- Scorțișoară
Preparare: Mărul tăiat în jumătăți, copt 20 de minute cu scorțișoară (sau 3 minute la microunde); servit cu iaurt și nuci. || Halve the apple and bake with cinnamon for 20 minutes (or 3 minutes in the microwave); serve with yogurt and walnuts.
Tranzit: 1 măr; 1 iaurt mic || 1 apple; 1 small yogurt
## Humus cu morcovi și castraveți || Hummus with carrots and cucumber
- Humus — 50 g
- Morcovi — 100 g
- Castraveți — 100 g
Preparare: Legumele tăiate bețe, cu hummus. || Cut the vegetables into sticks and serve with the hummus.
Tranzit: 1 caserolă mică de hummus; 1 pungă de morcovi || 1 small tub of hummus; 1 bag of carrots
## Skyr cu căpșuni || Skyr with strawberries
- Skyr — 170 g
- Căpșuni — 120 g
Preparare: Căpșunile tăiate peste skyr. || Slice the strawberries over the skyr.
Tranzit: 1 skyr cu fructe || 1 fruit skyr
## Pâine de secară cu cottage și ridichi || Rye bread with cottage cheese and radishes
- Pâine de secară — 30 g
- Brânză cottage 2% — 80 g
- Ridichi — 60 g
- Ceapă verde
Preparare: Pâinea cu cottage, ridichi feliate și ceapă verde. || Top the bread with cottage cheese, sliced radishes and spring onion.
Tranzit: 1 felie pâine de secară; 1 brânză cottage mică || 1 slice of rye bread; 1 small cottage cheese
## Chefir cu căpșuni || Kefir with strawberries
- Chefir — 250 ml
- Căpșuni — 100 g
Preparare: Chefirul mixat cu căpșunile, sau căpșunile alături. || Blend the kefir with the strawberries, or serve them alongside.
Tranzit: 1 chefir; 1 fruct || 1 kefir; 1 piece of fruit
## Pastramă de curcan cu castravete și roșii cherry || Turkey pastrami with cucumber and cherry tomatoes
- Pastramă de curcan — 70 g
- Castraveți — 100 g
- Roșii cherry — 80 g
Preparare: Pastrama rulată, cu legumele alături. || Roll up the pastrami and serve with the vegetables.
Tranzit: 1 pachet mic de pastramă de curcan; roșii cherry || 1 small pack of turkey pastrami; cherry tomatoes
## Banană cu unt de migdale || Banana with almond butter
- Banană — 100 g
- Unt de migdale — 12 g
Preparare: Banana feliată, cu untul de migdale. || Slice the banana and serve with the almond butter.
Tranzit: 1 banană; 1 pumn mic de migdale || 1 banana; 1 small handful of almonds
## Mozzarella cu roșii cherry și rucola || Mozzarella with cherry tomatoes and rocket
- Mozzarella — 50 g
- Roșii cherry — 120 g
- Rucola — 20 g
- Oțet balsamic, busuioc
Preparare: Mozzarella ruptă bucăți, cu roșiile, rucola și câteva picături de oțet balsamic. || Tear the mozzarella and toss with the tomatoes, rocket and a few drops of balsamic vinegar.
Tranzit: 1 mozzarella mică; roșii cherry || 1 small mozzarella; cherry tomatoes
## Iaurt cu pară și scorțișoară || Yogurt with pear and cinnamon
- Iaurt grecesc 0% — 150 g
- Pară — 120 g
- Scorțișoară
Preparare: Para tăiată cubulețe peste iaurt, cu scorțișoară. || Dice the pear over the yogurt and sprinkle with cinnamon.
Tranzit: 1 iaurt grecesc; 1 pară || 1 Greek yogurt; 1 pear
## Ton cu castravete pe rondele de orez || Tuna and cucumber on rice cakes
- Ton în apă — 70 g
- Rondele de orez — 20 g
- Castraveți — 60 g
- Lămâie, piper
Preparare: Tonul cu lămâie și piper pe rondele, cu castravete feliat. || Season the tuna with lemon and pepper and pile on the rice cakes with sliced cucumber.
Tranzit: 1 conservă mică de ton; 2 rondele de orez || 1 small can of tuna; 2 rice cakes
## Lapte cu cacao și banană || Cocoa milk with banana
- Lapte 1,5% — 250 ml
- Cacao pudră — 5 g
- Banană — 80 g
Preparare: Laptele mixat cu cacao și banana. || Blend the milk with the cocoa and banana.
Tranzit: 1 lapte cu cacao; 1 banană mică || 1 cocoa milk; 1 small banana
## Caise cu brânză cottage || Apricots with cottage cheese
- Caise — 150 g
- Brânză cottage 2% — 100 g
Preparare: Caisele tăiate, cu brânza cottage. || Slice the apricots and serve with the cottage cheese.
Tranzit: 2–3 caise; 1 brânză cottage mică || 2–3 apricots; 1 small cottage cheese
## Edamame cu lime și sare de mare || Edamame with lime and sea salt
- Edamame — 100 g
- Lime, sare de mare
Preparare: Edamame fiert 4 minute, cu lime și puțină sare. || Boil the edamame for 4 minutes and finish with lime and a little salt.
Tranzit: 1 pungă de edamame gata fiert || 1 bag of ready-cooked edamame
## Iaurt cu cireșe și migdale || Yogurt with cherries and almonds
- Iaurt grecesc 0% — 150 g
- Cireșe — 100 g
- Migdale — 10 g
Preparare: Cireșele fără sâmburi peste iaurt, cu migdalele. || Pit the cherries and serve over the yogurt with the almonds.
Tranzit: 1 iaurt grecesc; 1 pumn de cireșe || 1 Greek yogurt; 1 handful of cherries
## Sandviș mic cu brânză feta și castravete || Small feta and cucumber sandwich
- Pâine integrală — 30 g
- Brânză feta — 25 g
- Castraveți — 80 g
- Oregano
Preparare: Pâinea cu feta zdrobită, castravete feliat și oregano. || Top the bread with crumbled feta, sliced cucumber and oregano.
Tranzit: 1 sandviș mic cu brânză; 1 castravete || 1 small cheese sandwich; 1 cucumber
## Pepene galben cu iaurt și mentă || Melon with yogurt and mint
- Pepene galben — 200 g
- Iaurt grecesc 0% — 120 g
- Mentă
Preparare: Pepenele tăiat cubulețe, cu iaurt și mentă. || Dice the melon and serve with yogurt and mint.
Tranzit: 1 caserolă de pepene; 1 iaurt mic || 1 tub of melon; 1 small yogurt
## Năut cu roșii, castravete și lămâie || Chickpeas with tomato, cucumber and lemon
- Năut, conservă — 80 g
- Roșii — 80 g
- Castraveți — 80 g
- Ulei de măsline — 3 g
- Lămâie, pătrunjel
Preparare: Năutul scurs, cu legumele tăiate, ulei, lămâie și pătrunjel. || Drain the chickpeas and toss with the chopped vegetables, oil, lemon and parsley.
Tranzit: 1 salată mică cu năut || 1 small chickpea salad
## Shake proteic cu căpșuni || Strawberry protein shake
- Lapte 1,5% — 200 ml
- Proteină whey — 20 g
- Căpșuni — 100 g
Preparare: Mixezi totul cu câteva cuburi de gheață. || Blend everything with a few ice cubes.
Tranzit: 1 shake proteic gata făcut || 1 ready-made protein shake
## Ou fiert cu hummus || Boiled egg with hummus
- Ouă — 1 buc
- Humus — 30 g
- Ardei gras — 80 g
Preparare: Oul fiert tăiat în jumătăți, cu hummus și ardei tăiat fâșii. || Halve the boiled egg and serve with hummus and pepper strips.
Tranzit: 1 ou fiert; 1 caserolă mică de hummus || 1 boiled egg; 1 small tub of hummus
## Portocală cu iaurt și fistic || Orange with yogurt and pistachios
- Portocală — 150 g
- Iaurt grecesc 0% — 100 g
- Fistic — 10 g
Preparare: Portocala felii, cu iaurtul și fisticul tocat. || Slice the orange and serve with the yogurt and chopped pistachios.
Tranzit: 1 portocală; 1 iaurt mic || 1 orange; 1 small yogurt
## Lapte bătut cu fulgi de ovăz și afine || Buttermilk with oats and blueberries
- Lapte bătut — 250 ml
- Fulgi de ovăz — 15 g
- Afine — 60 g
Preparare: Ovăzul lăsat 5 minute în lapte bătut, cu afinele deasupra. || Soak the oats in the buttermilk for 5 minutes and top with blueberries.
Tranzit: 1 lapte bătut; 1 fruct || 1 buttermilk; 1 piece of fruit
# PRÂNZ
## Pui cu sos de roșii și busuioc, cu paste || Chicken in tomato and basil sauce with pasta
- Piept de pui — 150 g
- Paste integrale — 60 g
- Roșii în conservă — 200 g
- Ceapă — 40 g
- Parmezan — 10 g
- Ulei de măsline — 8 g
- Usturoi, busuioc
Preparare: Ceapa și usturoiul călite, apoi roșiile, 10 minute; puiul tăiat bucăți, gătit în sos încă 10 minute; pastele fierte amestecate, busuioc și parmezan deasupra. || Soften the onion and garlic, add the tomatoes for 10 minutes; cook the diced chicken in the sauce for 10 more; toss with the cooked pasta, basil and parmesan.
Tranzit: 150 g pui la grătar; 1 salată de paste || 150 g grilled chicken; 1 pasta salad
## Ciorbă de legume cu pui și smântână || Vegetable soup with chicken and sour cream
- Piept de pui — 140 g
- Cartofi — 150 g
- Morcovi — 60 g
- Ardei gras — 60 g
- Fasole verde — 80 g
- Roșii în conservă — 100 g
- Smântână 12% — 30 g
- Pâine de secară — 30 g
- Leuștean, borș
Preparare: Puiul fiert 20 de minute, apoi legumele tăiate, încă 20 de minute; borșul și leușteanul la final; o lingură de smântână în farfurie. || Simmer the chicken for 20 minutes, add the chopped vegetables for 20 more; finish with borș and lovage; a spoonful of sour cream in the bowl.
Tranzit: 1 ciorbă de pui; 1 felie pâine || 1 chicken soup; 1 slice of bread
## Somon cu orez și castraveți, în stil japonez || Japanese-style salmon with rice and cucumber
- Somon — 130 g
- Orez basmati, crud — 50 g
- Castraveți — 120 g
- Edamame — 50 g
- Sos de soia, ghimbir, susan
Preparare: Somonul copt 12–15 minute, glazurat cu sos de soia și ghimbir; orezul fiert; castravetele feliat subțire cu puțin oțet. || Bake the salmon for 12–15 minutes and glaze with soy sauce and ginger; cook the rice; thinly slice the cucumber and dress with a little vinegar.
Tranzit: 1 porție de sushi cu somon; 1 salată || 1 portion of salmon sushi; 1 salad
## Pilaf de pui cu legume || Chicken pilaf with vegetables
- Pulpă de pui fără piele — 140 g
- Orez basmati, crud — 50 g
- Morcovi — 80 g
- Ceapă — 50 g
- Mazăre verde — 60 g
- Ulei de măsline — 8 g
- Chimion, boia, usturoi
Preparare: Puiul rumenit cu ceapa și morcovul, condimentele, apoi orezul și apă dublă; acoperit, 18 minute la foc mic; mazărea în ultimele 5 minute. || Brown the chicken with the onion and carrot, add the spices, then the rice and twice its volume of water; cover and cook over low heat for 18 minutes, adding the peas for the last 5.
Tranzit: 1 porție de orez cu pui; legume || 1 portion of chicken rice; vegetables
## Varză călită cu piept de curcan || Braised cabbage with turkey breast
- Piept de curcan — 150 g
- Varză — 250 g
- Ceapă — 50 g
- Roșii în conservă — 100 g
- Ulei de măsline — 8 g
- Mălai — 30 g
- Cimbru, boia, mărar
Preparare: Varza tocată, călită cu ceapa 15 minute, apoi roșiile și cimbrul încă 15; curcanul la tigaie; o mămăligă mică alături. || Braise the shredded cabbage with the onion for 15 minutes, add the tomatoes and thyme for 15 more; pan-fry the turkey; a small portion of polenta on the side.
Tranzit: 150 g curcan la grătar; salată de varză || 150 g grilled turkey; cabbage salad
## Bol cu ton, orez și avocado || Tuna, rice and avocado bowl
- Ton în apă — 120 g
- Orez basmati, crud — 45 g
- Avocado — 50 g
- Castraveți — 100 g
- Morcovi — 50 g
- Sos de soia, lime, susan
Preparare: Orezul fiert și răcit puțin; tonul, avocado și legumele tăiate deasupra, cu sos de soia și lime. || Cook the rice and let it cool slightly; top with the tuna, avocado and sliced vegetables, with soy sauce and lime.
Tranzit: 1 conservă de ton; 1 porție de orez; 1 avocado mic || 1 can of tuna; 1 portion of rice; 1 small avocado
## Paste cu broccoli, usturoi și pui || Pasta with broccoli, garlic and chicken
- Paste integrale — 60 g
- Piept de pui — 130 g
- Broccoli — 150 g
- Parmezan — 10 g
- Ulei de măsline — 10 g
- Usturoi, fulgi de chili, lămâie
Preparare: Broccoli fiert împreună cu pastele în ultimele 4 minute; puiul la tigaie, cu usturoiul și chili; totul amestecat cu uleiul, lămâia și parmezanul. || Add the broccoli to the pasta for the last 4 minutes of cooking; pan-fry the chicken with the garlic and chilli; toss everything with the oil, lemon and parmesan.
Tranzit: 150 g pui la grătar; 1 salată de paste cu legume || 150 g grilled chicken; 1 pasta salad with vegetables
## Tocăniță de vită cu cartofi și morcovi || Beef stew with potatoes and carrots
- Pulpă de vită — 140 g
- Cartofi — 200 g
- Morcovi — 100 g
- Ceapă — 60 g
- Roșii în conservă — 100 g
- Ulei de măsline — 8 g
- Cimbru, foi de dafin, boia
Preparare: Carnea cuburi, rumenită, apoi ceapa, roșiile și apă cât s-o acopere; înăbușită 1 oră; cartofii și morcovii în ultimele 30 de minute. || Brown the cubed beef, add the onion, tomatoes and enough water to cover; braise for 1 hour, adding the potatoes and carrots for the last 30 minutes.
Tranzit: 150 g vită la grătar; 1 cartof copt; legume || 150 g grilled beef; 1 baked potato; vegetables
## Salată de quinoa cu pui, ardei și porumb || Quinoa salad with chicken, pepper and corn
- Piept de pui — 140 g
- Quinoa — 50 g
- Ardei gras — 100 g
- Porumb dulce — 60 g
- Roșii cherry — 100 g
- Ulei de măsline — 8 g
- Lime, coriandru, chimion
Preparare: Quinoa fiartă și răcită; puiul la grătar, feliat; totul amestecat cu legumele, uleiul, lime-ul și coriandrul. || Cook and cool the quinoa; grill and slice the chicken; toss everything with the vegetables, oil, lime and coriander.
Tranzit: 1 salată cu pui și quinoa || 1 chicken and quinoa salad
## Pește alb cu orez și legume la abur || White fish with rice and steamed vegetables
- Pește alb — 170 g
- Orez basmati, crud — 50 g
- Broccoli — 120 g
- Morcovi — 80 g
- Ulei de măsline — 8 g
- Lămâie, mărar
Preparare: Peștele la abur sau la cuptor 12 minute, cu lămâie și mărar; orezul fiert; legumele la abur, stropite cu ulei. || Steam or bake the fish for 12 minutes with lemon and dill; cook the rice; steam the vegetables and drizzle with the oil.
Tranzit: 1 conservă de pește; 1 porție de orez; legume || 1 can of fish; 1 portion of rice; vegetables
## Linte cu orez și ceapă, cu salată de roșii || Lentils with rice and onion, with tomato salad
- Linte, crudă — 50 g
- Orez basmati, crud — 35 g
- Ceapă — 80 g
- Roșii — 150 g
- Iaurt grecesc 2% — 100 g
- Ulei de măsline — 10 g
- Chimion, pătrunjel
Preparare: Lintea fiartă 15 minute, apoi orezul și apă, încă 15; ceapa rumenită încet în ulei, deasupra; salata de roșii și iaurtul alături. || Boil the lentils for 15 minutes, add the rice and water for 15 more; spoon over the onion slowly browned in the oil; tomato salad and yogurt on the side.
Tranzit: 1 salată de linte; 1 iaurt grecesc || 1 lentil salad; 1 Greek yogurt
## Chiftele de vită la cuptor cu bulgur și salată || Baked beef meatballs with bulgur and salad
- Carne tocată de vită slabă — 140 g
- Ouă — 1 buc
- Bulgur — 45 g
- Roșii — 120 g
- Castraveți — 100 g
- Iaurt grecesc 2% — 60 g
- Usturoi, pătrunjel, chimion
Preparare: Carnea amestecată cu oul, usturoiul și ierburile, chiftele coapte 20 de minute la 200°C; bulgurul hidratat cu apă fierbinte; salata și iaurtul alături. || Mix the meat with the egg, garlic and herbs and bake the meatballs for 20 minutes at 200°C; soak the bulgur in boiling water; salad and yogurt on the side.
Tranzit: 150 g carne la grătar; 1 salată cu cereale || 150 g grilled meat; 1 grain salad
## Curcan cu cartofi dulci și salată verde || Turkey with sweet potato and green salad
- Piept de curcan — 150 g
- Cartofi dulci — 200 g
- Salată verde — 80 g
- Roșii — 100 g
- Ulei de măsline — 8 g
- Boia, rozmarin, lămâie
Preparare: Cartofii dulci tăiați felii, copți cu boia și rozmarin 25 de minute la 200°C; curcanul la tigaie; salata cu ulei și lămâie. || Slice the sweet potatoes and roast with paprika and rosemary for 25 minutes at 200°C; pan-fry the turkey; dress the salad with oil and lemon.
Tranzit: 150 g curcan la grătar; 1 cartof dulce copt; salată || 150 g grilled turkey; 1 baked sweet potato; salad
## Supă de roșii cu năut și pâine || Tomato soup with chickpeas and bread
- Roșii în conservă — 300 g
- Năut, conservă — 120 g
- Ceapă — 50 g
- Morcovi — 50 g
- Iaurt grecesc 2% — 80 g
- Pâine integrală — 40 g
- Ulei de măsline — 8 g
- Usturoi, busuioc, chimion
Preparare: Ceapa, morcovul și usturoiul călite, roșiile și apă, 15 minute, pasate; năutul adăugat întreg și încălzit; iaurtul deasupra. || Soften the onion, carrot and garlic, add the tomatoes and water for 15 minutes and blend; add the whole chickpeas and heat through; yogurt on top.
Tranzit: 1 supă de roșii; 1 salată cu năut; 1 felie pâine || 1 tomato soup; 1 chickpea salad; 1 slice of bread
## Mușchiuleț de porc cu piure de cartofi și fasole verde || Pork tenderloin with mashed potatoes and green beans
- Mușchiuleț de porc — 150 g
- Cartofi — 200 g
- Lapte 1,5% — 50 ml
- Fasole verde — 150 g
- Ulei de măsline — 5 g
- Usturoi, cimbru
Preparare: Cartofii fierți și pasați cu laptele; fasolea fiartă 5 minute; mușchiulețul la tigaie, apoi 10 minute la cuptor. || Boil and mash the potatoes with the milk; boil the green beans for 5 minutes; sear the pork and finish it in the oven for 10 minutes.
Tranzit: 150 g carne la grătar; 1 piure; legume || 150 g grilled meat; 1 mash; vegetables
## Salată de hrișcă cu ton și legume || Buckwheat salad with tuna and vegetables
- Hrișcă — 50 g
- Ton în apă — 120 g
- Roșii — 100 g
- Castraveți — 100 g
- Ceapă roșie — 30 g
- Ulei de măsline — 8 g
- Mărar, lămâie
Preparare: Hrișca fiartă 15 minute și răcită; amestecată cu tonul, legumele tăiate, uleiul, lămâia și mărarul. || Boil the buckwheat for 15 minutes and let it cool; toss with the tuna, chopped vegetables, oil, lemon and dill.
Tranzit: 1 conservă de ton; 1 salată cu cereale || 1 can of tuna; 1 grain salad
## Fasole albă cu curcan și roșii || White beans with turkey and tomatoes
- Fasole albă, conservă — 150 g
- Carne tocată de curcan — 120 g
- Roșii în conservă — 150 g
- Ceapă — 50 g
- Ardei gras — 60 g
- Ulei de măsline — 8 g
- Cimbru, boia, usturoi
Preparare: Carnea rumenită cu ceapa și ardeiul, apoi roșiile, fasolea și cimbrul, 20 de minute la foc mic. || Brown the meat with the onion and pepper, then add the tomatoes, beans and thyme and simmer for 20 minutes.
Tranzit: 150 g carne la grătar; 1 conservă de fasole || 150 g grilled meat; 1 can of beans
## Shakshuka verde cu spanac și feta || Green shakshuka with spinach and feta
- Ouă — 3 buc
- Spanac — 150 g
- Dovlecei — 120 g
- Praz — 60 g
- Brânză feta — 25 g
- Pâine integrală — 50 g
- Ulei de măsline — 8 g
- Usturoi, chimion
Preparare: Prazul și dovleceii călite în ulei, apoi spanacul până se înmoaie; faci gropițe, spargi ouăle și le lași acoperite 6 minute; feta deasupra. || Soften the leek and courgette in the oil, then wilt the spinach; make wells, crack in the eggs and cook covered for 6 minutes; feta on top.
Tranzit: 2–3 ouă fierte; spanac sau salată; 1 felie pâine || 2–3 boiled eggs; spinach or salad; 1 slice of bread
## Pui cu curry de legume și orez || Chicken with vegetable curry and rice
- Piept de pui — 140 g
- Orez basmati, crud — 45 g
- Conopidă — 120 g
- Mazăre verde — 50 g
- Roșii în conservă — 100 g
- Iaurt grecesc 2% — 80 g
- Ulei de măsline — 8 g
- Curry, ghimbir, usturoi
Preparare: Puiul rumenit cu condimentele, apoi conopida, roșiile și puțină apă, 15 minute; mazărea la final; de pe foc, iaurtul amestecat; orezul alături. || Brown the chicken with the spices, add the cauliflower, tomatoes and a little water for 15 minutes; peas at the end; off the heat, stir in the yogurt; rice on the side.
Tranzit: 1 porție de orez cu pui; 1 iaurt || 1 portion of chicken rice; 1 yogurt
## Salată de paste cu somon și mazăre || Pasta salad with salmon and peas
- Paste integrale — 55 g
- Somon — 120 g
- Mazăre verde — 60 g
- Rucola — 30 g
- Iaurt grecesc 0% — 50 g
- Lămâie, mărar
Preparare: Pastele fierte, mazărea fiartă 3 minute, somonul copt și rupt bucăți; totul cu rucola și sosul de iaurt cu lămâie și mărar. || Cook the pasta, boil the peas for 3 minutes, bake and flake the salmon; toss with the rocket and a yogurt dressing with lemon and dill.
Tranzit: 1 conservă de somon; 1 salată de paste || 1 can of salmon; 1 pasta salad
## Ardei umpluți cu linte și orez || Peppers stuffed with lentils and rice
- Ardei gras — 200 g
- Linte, crudă — 40 g
- Orez basmati, crud — 30 g
- Ceapă — 50 g
- Roșii în conservă — 150 g
- Iaurt grecesc 2% — 100 g
- Ulei de măsline — 5 g
- Mărar, cimbru
Preparare: Lintea fiartă 10 minute, amestecată cu orezul crud, ceapa călită și ierburile; ardeii umpluți, copți acoperiți pe sosul de roșii 50 de minute la 190°C; iaurt alături. || Boil the lentils for 10 minutes and mix with the raw rice, softened onion and herbs; stuff the peppers and bake covered on the tomato sauce for 50 minutes at 190°C; yogurt on the side.
Tranzit: 1 porție de ardei umpluți; 1 iaurt || 1 portion of stuffed peppers; 1 yogurt
## Pui cu cușcuș, dovlecei și mentă || Chicken with couscous, courgette and mint
- Piept de pui — 150 g
- Cușcuș — 50 g
- Dovlecei — 150 g
- Roșii cherry — 100 g
- Ulei de măsline — 8 g
- Mentă, lămâie, chimion
Preparare: Cușcușul hidratat cu apă fierbinte; dovleceii la grătar; puiul cu chimion la tigaie; totul cu roșiile, menta, uleiul și lămâia. || Soak the couscous in boiling water; grill the courgettes; pan-fry the chicken with cumin; toss everything with the tomatoes, mint, oil and lemon.
Tranzit: 150 g pui la grătar; 1 salată cu cușcuș || 150 g grilled chicken; 1 couscous salad
## Somon cu cartofi dulci și broccoli || Salmon with sweet potato and broccoli
- Somon — 130 g
- Cartofi dulci — 180 g
- Broccoli — 150 g
- Ulei de măsline — 5 g
- Lămâie, usturoi
Preparare: Cartofii dulci tăiați cuburi, copți 20 de minute la 200°C; adaugi somonul și broccoli pe aceeași tavă încă 12–15 minute. || Cube and roast the sweet potatoes for 20 minutes at 200°C; add the salmon and broccoli to the same tray for 12–15 more minutes.
Tranzit: 1 conservă de somon; 1 cartof dulce copt; legume || 1 can of salmon; 1 baked sweet potato; vegetables
## Bol cu tofu, orez și varză roșie || Tofu, rice and red cabbage bowl
- Tofu — 160 g
- Orez basmati, crud — 45 g
- Varză roșie — 100 g
- Morcovi — 60 g
- Edamame — 50 g
- Sos de soia, ghimbir, lime, susan
Preparare: Tofu-ul cubulețe, copt 20 de minute la 200°C sau rumenit în tigaie; orezul fiert; varza și morcovul tăiate fin, cu lime și sos de soia. || Cube the tofu and bake for 20 minutes at 200°C or pan-fry; cook the rice; finely shred the cabbage and carrot and dress with lime and soy sauce.
Tranzit: 1 bol cu tofu și legume || 1 tofu and vegetable bowl
# CINĂ
## Ciorbă de pește cu legume || Romanian fish soup with vegetables
- Pește alb — 160 g
- Cartofi — 100 g
- Morcovi — 60 g
- Ardei gras — 60 g
- Ceapă — 40 g
- Roșii în conservă — 100 g
- Leuștean, borș, lămâie
Preparare: Legumele fierte 20 de minute; peștele bucăți, pus în ultimele 8 minute, fără să amesteci prea mult; borșul și leușteanul la final. || Simmer the vegetables for 20 minutes; add the fish pieces for the last 8 minutes without stirring too much; finish with borș and lovage.
Tranzit: 1 supă de pește; 1 felie pâine || 1 fish soup; 1 slice of bread
## Pui cu ciuperci și spanac la tigaie || Pan-fried chicken with mushrooms and spinach
- Piept de pui — 150 g
- Ciuperci — 150 g
- Spanac — 100 g
- Smântână 12% — 30 g
- Ulei de măsline — 5 g
- Usturoi, cimbru
Preparare: Puiul rumenit și scos; ciupercile cu usturoi și cimbru în aceeași tigaie, apoi spanacul și smântâna; puiul pus înapoi 3 minute. || Brown the chicken and set it aside; cook the mushrooms with garlic and thyme in the same pan, then the spinach and sour cream; return the chicken for 3 minutes.
Tranzit: 150 g pui la grătar; salată verde || 150 g grilled chicken; green salad
## Păstrăv cu legume la cuptor și lămâie || Baked trout with vegetables and lemon
- Păstrăv — 180 g
- Dovlecei — 120 g
- Ardei gras — 100 g
- Ceapă roșie — 40 g
- Ulei de măsline — 8 g
- Lămâie, usturoi, cimbru
Preparare: Legumele tăiate, coapte 15 minute la 200°C; peștele cu lămâie și cimbru pus deasupra, încă 15 minute. || Roast the chopped vegetables for 15 minutes at 200°C; lay the fish with lemon and thyme on top for 15 more minutes.
Tranzit: 1 conservă de pește; legume la grătar || 1 can of fish; grilled vegetables
## Omletă cu dovlecel și brânză feta || Courgette and feta omelette
- Ouă — 2 buc
- Albuș de ou — 100 g
- Dovlecei — 150 g
- Brânză feta — 25 g
- Roșii — 100 g
- Ulei de măsline — 5 g
- Mărar, mentă
Preparare: Dovlecelul ras și stors, călit 3 minute; ouăle bătute cu albușul, feta și ierburile, turnate peste; acoperit, 6 minute la foc mic. || Grate and squeeze the courgette and sauté for 3 minutes; pour over the eggs whisked with the whites, feta and herbs; cover and cook gently for 6 minutes.
Tranzit: 2–3 ouă fierte; 1 brânză mică; roșii || 2–3 boiled eggs; 1 small cheese; tomatoes
## Curcan tocat cu varză și roșii || Turkey mince with cabbage and tomatoes
- Carne tocată de curcan — 140 g
- Varză — 200 g
- Roșii în conservă — 120 g
- Ceapă — 40 g
- Ulei de măsline — 5 g
- Cimbru, boia, mărar
Preparare: Carnea rumenită cu ceapa, apoi varza tocată și roșiile, acoperit, 20 de minute; mărar la final. || Brown the meat with the onion, add the shredded cabbage and tomatoes and cook covered for 20 minutes; dill at the end.
Tranzit: 150 g carne la grătar; salată de varză || 150 g grilled meat; cabbage salad
## Somon cu fasole verde și roșii cherry || Salmon with green beans and cherry tomatoes
- Somon — 130 g
- Fasole verde — 150 g
- Roșii cherry — 120 g
- Ulei de măsline — 3 g
- Usturoi, lămâie, busuioc
Preparare: Fasolea fiartă 5 minute; pe tavă cu roșiile și somonul, cu ulei, usturoi și lămâie, 15 minute la 200°C. || Boil the green beans for 5 minutes; put them on a tray with the tomatoes and salmon, with the oil, garlic and lemon, for 15 minutes at 200°C.
Tranzit: 1 conservă de somon; legume || 1 can of salmon; vegetables
## Vită cu ardei și ceapă la tigaie || Beef with peppers and onion
- Mușchi de vită — 140 g
- Ardei gras — 150 g
- Ceapă — 60 g
- Salată verde — 60 g
- Ulei de măsline — 8 g
- Boia, usturoi, cimbru
Preparare: Vita tăiată fâșii, la foc mare 2 minute; ardeiul și ceapa 4 minute; salata alături. || Sear the beef strips over high heat for 2 minutes; add the pepper and onion for 4 minutes; salad on the side.
Tranzit: 150 g vită la grătar; legume || 150 g grilled beef; vegetables
## Tocăniță de năut cu spanac și ou || Chickpea and spinach stew with egg
- Năut, conservă — 120 g
- Spanac — 150 g
- Roșii în conservă — 150 g
- Ceapă — 40 g
- Ouă — 2 buc
- Ulei de măsline — 5 g
- Chimion, boia, usturoi
Preparare: Ceapa și condimentele călite, roșiile și năutul 10 minute, spanacul până se înmoaie; ouăle fierte tăiate deasupra. || Soften the onion with the spices, add the tomatoes and chickpeas for 10 minutes, then wilt the spinach; top with halved boiled eggs.
Tranzit: 2 ouă fierte; 1 salată cu năut || 2 boiled eggs; 1 chickpea salad
## Cod cu piure de conopidă și spanac || Cod with cauliflower mash and spinach
- Cod — 180 g
- Conopidă — 250 g
- Spanac — 80 g
- Lapte 1,5% — 50 ml
- Ulei de măsline — 5 g
- Lămâie, nucșoară
Preparare: Conopida fiartă și pasată cu laptele și nucșoara; codul la tigaie 3–4 minute pe fiecare parte; spanacul călit 1 minut. || Boil the cauliflower and mash with the milk and nutmeg; pan-fry the cod for 3–4 minutes per side; wilt the spinach for 1 minute.
Tranzit: 1 conservă de pește; legume || 1 can of fish; vegetables
## Salată de vită cu rucola și parmezan || Beef salad with rocket and parmesan
- Mușchi de vită — 130 g
- Rucola — 60 g
- Roșii cherry — 120 g
- Parmezan — 10 g
- Cartofi — 120 g
- Ulei de măsline — 8 g
- Oțet balsamic, piper
Preparare: Vita la tigaie, lăsată 5 minute, feliată subțire; peste rucola și roșii, cu parmezan, ulei și oțet; cartofii fierți alături. || Sear the beef, rest it for 5 minutes and slice thinly; arrange over the rocket and tomatoes with parmesan, oil and vinegar; boiled potatoes on the side.
Tranzit: 150 g vită la grătar; salată verde || 150 g grilled beef; green salad
## Pui la cuptor cu legume de rădăcină || Roast chicken with root vegetables
- Pulpă de pui fără piele — 150 g
- Morcovi — 100 g
- Păstârnac — 100 g
- Ceapă roșie — 50 g
- Ulei de măsline — 8 g
- Rozmarin, cimbru, usturoi
Preparare: Legumele tăiate bucăți, cu ulei și ierburi, puse în tavă cu puiul; coapte 35 de minute la 200°C. || Cut the vegetables into chunks, toss with the oil and herbs and roast with the chicken for 35 minutes at 200°C.
Tranzit: 150 g pui la grătar; legume gătite || 150 g grilled chicken; cooked vegetables
## Supă cremă de linte roșie cu morcov || Red lentil and carrot soup
- Linte roșie, crudă — 60 g
- Morcovi — 120 g
- Ceapă — 50 g
- Iaurt grecesc 2% — 100 g
- Ulei de măsline — 5 g
- Chimion, ghimbir, lămâie
Preparare: Ceapa și morcovul călite, lintea și apă, 20 de minute, apoi pasate; iaurtul și lămâia la servire. || Soften the onion and carrot, add the lentils and water for 20 minutes, then blend; serve with yogurt and lemon.
Tranzit: 1 supă de linte; 1 iaurt grecesc || 1 lentil soup; 1 Greek yogurt
## Creveți cu roșii, usturoi și fasole albă || Prawns with tomatoes, garlic and white beans
- Creveți — 180 g
- Fasole albă, conservă — 100 g
- Roșii în conservă — 150 g
- Spanac — 60 g
- Ulei de măsline — 8 g
- Usturoi, fulgi de chili, pătrunjel
Preparare: Usturoiul și chili în ulei, roșiile 8 minute, apoi fasolea și creveții, 3–4 minute; spanacul și pătrunjelul la final. || Warm the garlic and chilli in the oil, add the tomatoes for 8 minutes, then the beans and prawns for 3–4 minutes; spinach and parsley at the end.
Tranzit: 1 salată cu creveți; 1 conservă de fasole || 1 prawn salad; 1 can of beans
## Ouă la cuptor cu ardei și roșii || Baked eggs with peppers and tomatoes
- Ouă — 3 buc
- Ardei gras — 120 g
- Roșii în conservă — 150 g
- Ceapă — 40 g
- Brânză feta — 20 g
- Ulei de măsline — 5 g
- Boia, chimion
Preparare: Ceapa și ardeiul călite, roșiile 10 minute; ouăle sparte în sos, feta deasupra, 8–10 minute la 190°C. || Soften the onion and pepper, add the tomatoes for 10 minutes; crack the eggs into the sauce, add the feta and bake for 8–10 minutes at 190°C.
Tranzit: 2–3 ouă fierte; legume crude || 2–3 boiled eggs; raw vegetables
## Pui cu broccoli și caju la wok || Chicken stir-fry with broccoli and cashews
- Piept de pui — 140 g
- Broccoli — 150 g
- Ardei gras — 80 g
- Caju — 15 g
- Ulei de măsline — 5 g
- Sos de soia, ghimbir, usturoi
Preparare: Puiul fâșii, la foc mare 4 minute, apoi legumele 3 minute, cu sos de soia și ghimbir; caju deasupra. || Stir-fry the chicken strips over high heat for 4 minutes, add the vegetables for 3 minutes with soy sauce and ginger; cashews on top.
Tranzit: 150 g pui la grătar; legume || 150 g grilled chicken; vegetables
## Salată grecească cu ton || Greek salad with tuna
- Ton în apă — 120 g
- Roșii — 150 g
- Castraveți — 120 g
- Ardei gras — 60 g
- Ceapă roșie — 30 g
- Brânză feta — 25 g
- Măsline — 15 g
- Ulei de măsline — 5 g
- Oregano
Preparare: Legumele tăiate mare, cu tonul, feta, măslinele, uleiul și oregano. || Chop the vegetables roughly and toss with the tuna, feta, olives, oil and oregano.
Tranzit: 1 conservă de ton; 1 salată grecească || 1 can of tuna; 1 Greek salad
## Ficat de pui cu ceapă și salată de varză || Chicken livers with onion and cabbage salad
- Ficat de pui — 150 g
- Ceapă — 80 g
- Varză — 150 g
- Morcovi — 50 g
- Ulei de măsline — 8 g
- Cimbru, oțet, mărar
Preparare: Ceapa călită până se înmoaie, ficatul adăugat 3–4 minute pe fiecare parte, cu cimbru; varza și morcovul tăiate fin, cu oțet și mărar. || Soften the onion, add the livers for 3–4 minutes per side with thyme; finely shred the cabbage and carrot and dress with vinegar and dill.
Tranzit: 150 g carne la grătar; salată de varză || 150 g grilled meat; cabbage salad
## Biban de mare cu roșii și măsline || Sea bass with tomatoes and olives
- Biban de mare — 180 g
- Roșii cherry — 150 g
- Măsline — 15 g
- Cartofi — 120 g
- Ulei de măsline — 5 g
- Usturoi, oregano, lămâie
Preparare: Peștele pe tavă cu roșiile, măslinele, usturoiul și oregano, 15 minute la 200°C; cartofii fierți alături. || Bake the fish on a tray with the tomatoes, olives, garlic and oregano for 15 minutes at 200°C; boiled potatoes on the side.
Tranzit: 1 conservă de pește; 1 cartof copt || 1 can of fish; 1 baked potato
## Tofu cu ciuperci și spanac || Tofu with mushrooms and spinach
- Tofu — 180 g
- Ciuperci — 150 g
- Spanac — 100 g
- Ulei de măsline — 5 g
- Sos de soia, ghimbir, usturoi, susan
Preparare: Tofu-ul cubulețe, rumenit; ciupercile 5 minute în aceeași tigaie, spanacul la final, cu sos de soia și ghimbir. || Brown the cubed tofu; cook the mushrooms in the same pan for 5 minutes, add the spinach at the end with soy sauce and ginger.
Tranzit: 1 bol cu tofu și legume || 1 tofu and vegetable bowl
## Supă de pui cu legume și tăiței de orez || Chicken soup with vegetables and rice noodles
- Piept de pui — 140 g
- Tăiței de orez, cruzi — 30 g
- Morcovi — 60 g
- Spanac — 60 g
- Ceapă verde — 20 g
- Ghimbir, usturoi, sos de soia, lime
Preparare: Puiul fiert cu ghimbir și usturoi 20 de minute, scos și tăiat; tăițeii și morcovul în supă 4 minute, apoi spanacul și puiul; lime și ceapă verde la servire. || Simmer the chicken with ginger and garlic for 20 minutes, then remove and slice; cook the noodles and carrot in the broth for 4 minutes, add the spinach and chicken; finish with lime and spring onion.
Tranzit: 1 supă de pui; legume || 1 chicken soup; vegetables
## Mușchi de vită cu ciuperci și piure de țelină || Beef with mushrooms and celeriac mash
- Mușchi de vită — 130 g
- Ciuperci — 150 g
- Țelină rădăcină — 200 g
- Lapte 1,5% — 40 ml
- Ulei de măsline — 8 g
- Cimbru, usturoi, piper
Preparare: Țelina fiartă și pasată cu laptele; ciupercile rumenite cu usturoi; vita la tigaie, lăsată 5 minute înainte de feliere. || Boil the celeriac and mash with the milk; brown the mushrooms with garlic; sear the beef and rest it for 5 minutes before slicing.
Tranzit: 150 g vită la grătar; legume || 150 g grilled beef; vegetables
## Salată de pui cu fasole neagră și porumb || Chicken salad with black beans and corn
- Piept de pui — 130 g
- Fasole neagră, fiartă — 80 g
- Porumb dulce — 50 g
- Roșii — 100 g
- Salată verde — 60 g
- Avocado — 30 g
- Lime, coriandru, chimion
Preparare: Puiul la grătar, feliat; totul amestecat cu fasolea, porumbul, roșiile, salata și avocado, cu lime și coriandru. || Grill and slice the chicken; toss with the beans, corn, tomatoes, lettuce and avocado, with lime and coriander.
Tranzit: 1 salată cu pui și fasole || 1 chicken and bean salad
## Dovlecei cu carne tocată și iaurt || Courgettes with mince and yogurt
- Carne tocată de vită slabă — 130 g
- Dovlecei — 250 g
- Ceapă — 40 g
- Roșii în conservă — 100 g
- Iaurt grecesc 2% — 80 g
- Ulei de măsline — 5 g
- Mărar, usturoi
Preparare: Carnea rumenită cu ceapa, dovleceii cubulețe și roșiile, 15 minute; iaurtul cu usturoi și mărar deasupra. || Brown the meat with the onion, add the diced courgettes and tomatoes for 15 minutes; top with yogurt mixed with garlic and dill.
Tranzit: 150 g carne la grătar; legume; 1 iaurt || 150 g grilled meat; vegetables; 1 yogurt
# GUSTARE
## Iaurt cu mere și scorțișoară || Yogurt with apple and cinnamon
- Iaurt grecesc 0% — 150 g
- Măr — 120 g
- Scorțișoară
Preparare: Mărul ras sau tăiat cubulețe, peste iaurt, cu scorțișoară. || Grate or dice the apple over the yogurt and sprinkle with cinnamon.
Tranzit: 1 iaurt grecesc; 1 măr || 1 Greek yogurt; 1 apple
# PRÂNZ
## Gulaș de curcan cu cartofi || Turkey goulash with potatoes
- Piept de curcan — 150 g
- Cartofi — 200 g
- Ardei gras — 100 g
- Ceapă — 60 g
- Roșii în conservă — 150 g
- Ulei de măsline — 8 g
- Boia, chimen, usturoi
Preparare: Ceapa călită, boiaua și carnea cuburi, rumenite; roșiile, ardeiul și apă cât să acopere, 20 de minute; cartofii cuburi încă 20 de minute. || Soften the onion, add the paprika and cubed meat and brown; add the tomatoes, pepper and enough water to cover for 20 minutes; add the cubed potatoes for 20 more.
Tranzit: 150 g curcan la grătar; 1 cartof copt; legume || 150 g grilled turkey; 1 baked potato; vegetables
# CINĂ
## Somon cu spanac și ciuperci || Salmon with spinach and mushrooms
- Somon — 130 g
- Spanac — 150 g
- Ciuperci — 120 g
- Ulei de măsline — 3 g
- Usturoi, lămâie
Preparare: Somonul copt 12–15 minute la 200°C; ciupercile rumenite cu usturoi, spanacul adăugat până se înmoaie; lămâie la servire. || Bake the salmon for 12–15 minutes at 200°C; brown the mushrooms with garlic and wilt in the spinach; lemon to serve.
Tranzit: 1 conservă de somon; salată verde || 1 can of salmon; green salad
## Curcan cu dovlecei și roșii la cuptor || Turkey with baked courgettes and tomatoes
- Piept de curcan — 160 g
- Dovlecei — 200 g
- Roșii — 150 g
- Mozzarella — 25 g
- Ulei de măsline — 5 g
- Oregano, usturoi, busuioc
Preparare: Dovleceii și roșiile felii, în tavă cu ulei și oregano, 20 de minute la 200°C; mozzarella deasupra încă 5 minute; curcanul la tigaie. || Slice the courgettes and tomatoes and bake with the oil and oregano for 20 minutes at 200°C; add the mozzarella for 5 more minutes; pan-fry the turkey.
Tranzit: 150 g curcan la grătar; legume la grătar || 150 g grilled turkey; grilled vegetables
`;

// Numele ingredientelor din biblioteca de start, în engleză (aplicația în engleză). Căutarea în bază se face tot pe numele românesc.
const NUME_EN_RETETE = {
  'Iaurt grecesc 2%': 'Greek yogurt 2%', 'Proteină whey': 'Whey protein', 'Afine': 'Blueberries', 'Granola': 'Granola', 'Ouă': 'Eggs',
  'Ceapă verde': 'Spring onion', 'Ardei gras': 'Bell pepper', 'Roșii': 'Tomatoes', 'Sos de roșii': 'Tomato sauce', 'Spanac': 'Spinach',
  'Pâine integrală': 'Wholegrain bread', 'Sare, piper, boia': 'Salt, pepper, paprika', 'Albuș de ou': 'Egg white', 'Ulei de măsline': 'Olive oil',
  'Lipie integrală': 'Wholegrain flatbread', 'Mozzarella': 'Mozzarella', 'Castraveți': 'Cucumbers', 'Brânză de vaci': 'Cottage cheese (quark)',
  'Avocado': 'Avocado', 'Salată verde': 'Lettuce', 'Fulgi de ovăz': 'Rolled oats', 'Semințe de chia': 'Chia seeds', 'Banană': 'Banana',
  'Scorțișoară': 'Cinnamon', 'Caju': 'Cashews', 'Piersici': 'Peaches', 'Făină de ovăz': 'Oat flour', 'Băutură vegetală de migdale': 'Almond drink',
  'Humus': 'Hummus', 'Busuioc, sare, piper': 'Basil, salt, pepper', 'Ricotta': 'Ricotta', 'Fistic': 'Pistachios', 'Miere': 'Honey',
  'Mure': 'Blackberries', 'Nuci': 'Walnuts', 'Vanilie, scorțișoară': 'Vanilla, cinnamon', 'Chefir': 'Kefir', 'Mix de semințe': 'Mixed seeds',
  'Unt de arahide': 'Peanut butter', 'Prune': 'Plums', 'Lapte bătut': 'Buttermilk', 'Măr': 'Apple', 'Pulpă de pui': 'Chicken thigh',
  'Cartofi': 'Potatoes', 'Boia, usturoi, cimbru, rozmarin': 'Paprika, garlic, thyme, rosemary', 'Paste integrale': 'Wholegrain pasta',
  'Creveți': 'Shrimp', 'Pesto': 'Pesto', 'Parmezan': 'Parmesan', 'Usturoi, piper, busuioc': 'Garlic, pepper, basil', 'Mușchi de vită': 'Beef tenderloin',
  'Mălai': 'Cornmeal', 'Ceapă, ardei, roșii pentru sos': 'Onion, pepper, tomatoes for the sauce', 'Boia, foi de dafin, chimen': 'Paprika, bay leaves, caraway',
  'Piept de curcan': 'Turkey breast', 'Iaurt 2%': 'Yogurt 2%', 'Murături, boia, usturoi, cimbru': 'Pickles, paprika, garlic, thyme', 'Linte': 'Lentils',
  'Varză': 'Cabbage', 'Piept de pui': 'Chicken breast', 'Orez': 'Rice', 'Broccoli': 'Broccoli', 'Usturoi': 'Garlic', 'Ton în apă': 'Tuna in water',
  'Năut fiert': 'Cooked chickpeas', 'Pește alb': 'White fish', 'Mușchiuleț de porc': 'Pork tenderloin', 'Carne tocată de vită slabă': 'Lean minced beef',
  'Roșii cherry': 'Cherry tomatoes', 'Busuioc, ierburi de Provence': 'Basil, herbes de Provence', 'Somon': 'Salmon', 'Telemea': 'Feta',
  'Usturoi, oregano': 'Garlic, oregano', 'Quinoa': 'Quinoa', 'Lămâie, sare, piper': 'Lemon, salt, pepper', 'Tofu': 'Tofu', 'Edamame': 'Edamame',
  'Morcovi': 'Carrots', 'Ridichi': 'Radishes', 'Sos de soia, ghimbir, lămâie': 'Soy sauce, ginger, lemon', 'Dovlecei': 'Courgettes',
  'Fasole albă fiartă': 'Cooked white beans', 'Pătrunjel, lămâie': 'Parsley, lemon', 'Vinete': 'Aubergine', 'Conopidă': 'Cauliflower',
  'Smântână 12%': 'Sour cream 12%', 'Ciuperci': 'Mushrooms', 'Brânză cottage': 'Cottage cheese', 'Lapte 1,5%': 'Milk 1.5%', 'Căpșuni': 'Strawberries',
  'Pastramă de curcan': 'Turkey pastrami', 'Pâine de secară': 'Rye bread', 'Zmeură': 'Raspberries', 'Semințe de dovleac': 'Pumpkin seeds',
  'Kiwi': 'Kiwi', 'Migdale': 'Almonds', 'Sare de mare': 'Sea salt', 'Tortilla integrală': 'Wholegrain tortilla', 'Cotlet de porc': 'Pork chop',
  'Fasole verde': 'Green beans', 'Pulpă de vită': 'Beef round', 'Cartofi dulci': 'Sweet potatoes', 'Fasole roșie': 'Kidney beans', 'Ceapă': 'Onion',
  'Chimen, boia, usturoi': 'Caraway, paprika, garlic', 'Lămâie, mărar': 'Lemon, dill', 'Busuioc, usturoi': 'Basil, garlic', 'Bulgur': 'Bulgur',
  'Mărar, usturoi': 'Dill, garlic', 'Cimbru, piper, foi de dafin': 'Thyme, pepper, bay leaves', 'Cod': 'Cod', 'Sos de soia, ghimbir': 'Soy sauce, ginger',
  'Păstrăv': 'Trout', 'Lămâie, usturoi': 'Lemon, garlic', 'Hrișcă': 'Buckwheat', 'Pară': 'Pear', 'Cașcaval': 'Cheese', 'Iaurt grecesc 0%': 'Greek yogurt 0%',
  'Mango': 'Mango', 'Semințe de in': 'Flaxseed', 'Rondele de orez': 'Rice cakes', 'Unt de migdale': 'Almond butter', 'Brânză cottage 2%': 'Cottage cheese 2%',
  'Sparanghel': 'Asparagus', 'Rucola': 'Rocket', 'Mei, crud': 'Millet, raw', 'Portocală': 'Orange', 'Struguri': 'Grapes', 'Ananas': 'Pineapple',
  'Curmale': 'Dates', 'Alune de pădure': 'Hazelnuts', 'Cireșe': 'Cherries', 'Pepene galben': 'Melon', 'Macrou, crud': 'Mackerel, raw',
  'Sfeclă roșie': 'Beetroot', 'Carne tocată de curcan': 'Minced turkey', 'Cușcuș': 'Couscous', 'Orez brun': 'Brown rice', 'Mazăre verde': 'Green peas',
  'Lămâie': 'Lemon', 'Varză de Bruxelles': 'Brussels sprouts', 'Porumb dulce': 'Sweetcorn', 'Hering': 'Herring', 'Praz': 'Leek', 'Dovleac': 'Squash',
  'Varză roșie': 'Red cabbage', 'Chimion, boia': 'Cumin, paprika', 'Salsa de roșii': 'Tomato salsa', 'Mărar, lămâie': 'Dill, lemon',
  'Ghimbir, sos de soia': 'Ginger, soy sauce', 'Măsline': 'Olives', 'Turmeric, sare': 'Turmeric, salt', 'Boia, usturoi praf': 'Paprika, garlic powder',
  'Lămâie, fulgi de chili': 'Lemon, chilli flakes', 'Cafea, gheață': 'Coffee, ice', 'Usturoi, mărar': 'Garlic, dill', 'Lime': 'Lime',
  'Chimion, boia, lime': 'Cumin, paprika, lime', 'Sos de soia, ghimbir, usturoi': 'Soy sauce, ginger, garlic', 'Oregano, lămâie': 'Oregano, lemon',
  'Curry, ghimbir': 'Curry, ginger', 'Chimion, pătrunjel': 'Cumin, parsley', 'Sos de soia, susan': 'Soy sauce, sesame', 'Chimion': 'Cumin', 'Mărar': 'Dill',
  'Boia': 'Paprika', 'Pătrunjel, chimion': 'Parsley, cumin', 'Cimbru, usturoi': 'Thyme, garlic', 'Usturoi, chili': 'Garlic, chilli',
  'Lime, sos de soia, coriandru': 'Lime, soy sauce, coriander', 'Lămâie, oregano': 'Lemon, oregano', 'Chimion, boia, chili': 'Cumin, paprika, chilli',
  'Rozmarin': 'Rosemary', 'Chimion, chili': 'Cumin, chilli', 'Sare, piper': 'Salt, pepper', 'Mentă': 'Mint', 'Sos de soia, chili': 'Soy sauce, chilli',
  'Boia, turmeric': 'Paprika, turmeric', 'Garam masala, usturoi': 'Garam masala, garlic', 'Lămâie, usturoi, muștar': 'Lemon, garlic, mustard',
  'Leuștean, borș': 'Lovage, borș (fermented bran)', 'Usturoi, boia': 'Garlic, paprika', 'Chimion, boia, usturoi': 'Cumin, paprika, garlic', 'Busuioc': 'Basil',
  'Cimbru, foi de dafin': 'Thyme, bay leaves', 'Lime, ghimbir, chili, sos de soia': 'Lime, ginger, chilli, soy sauce', 'Muștar': 'Mustard', 'Cimbru': 'Thyme',
  'Lime, coriandru': 'Lime, coriander', 'Hrean': 'Horseradish', 'Ou de prepeliță, crud': 'Quail egg, raw', 'Somon afumat': 'Smoked salmon',
  'Nuci pecan prăjite': 'Roasted pecans', 'Midii, crude': 'Mussels, raw', 'Usturoi, pătrunjel, chili': 'Garlic, parsley, chilli',
  'Caracatiță, crudă': 'Octopus, raw', 'Lămâie, boia': 'Lemon, paprika', 'Rață fără piele, la cuptor': 'Duck without skin, roasted',
  'Fasole lima, fiartă': 'Lima beans, cooked', 'Căprioară, la cuptor': 'Venison, roasted', 'Cimbru, ienibahar': 'Thyme, allspice',
  'Fasole neagră, fiartă': 'Black beans, cooked', 'Chimion, lime': 'Cumin, lime', 'Prepeliță, gătită': 'Quail, cooked', 'Calamar': 'Squid',
  'Ficat de pui': 'Chicken liver', 'Mentă, lămâie': 'Mint, lemon', 'Ciuperci shiitake': 'Shiitake mushrooms', 'Mistreț, la cuptor': 'Wild boar, roasted',
  'Cimbru, piper': 'Thyme, pepper', 'Boia afumată': 'Smoked paprika', 'Țelină': 'Celery', 'Leuștean': 'Lovage', 'Muștar, mărar': 'Mustard, dill',
  'Miel cuburi pentru tocană sau frigărui, slab, crud': 'Lean diced lamb', 'Carne tocată de miel, crudă': 'Minced lamb', 'Spată de miel, crudă': 'Lamb shoulder',
  'Pulpă de miel, crudă': 'Leg of lamb', 'Cotlet de miel, crud': 'Lamb chop'
};
