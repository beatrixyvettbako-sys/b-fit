// Șabloanele B-Fit (generate din Planuri de Antrenament Personalizate nou.xlsx). Se copiază la Plan nou; nu se salvează în bază.
// Exercițiile au în plus mușchii vizați (muschi) și tipul notării (tip: kg, rep, sec, circuit, min).
const SABLOANE_PLAN = [{"id":"bfit-2-zile","nr_zile":2,"nivel":"incepator","tip":"Full body clasic","focus":"Toate grupele musculare majore","titlu":"Full body clasic · 2 zile pe săptămână","subtitlu":"2 sesiuni / săpt (48-72h pauză) · Toate grupele musculare majore","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Full Body A): Luni sau Marți. Tempo controlat pe coborâre\n- Ziua 2 (Full Body B): Joi sau Vineri. Recuperare 48h după Ziua 1"}],"sesiuni":[{"titlu":"Ziua 1: Full Body A (Focus Glutes, Cvadriceps & Spate)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpile la lățimea umerilor, tibiile verticale sus, bărbia în piept; 1 sec contracție maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Full Body B (Lanț Posterior, Femurali, Spate & Brațe)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Femurali, Cvadriceps, Dorsali, Trapez, Antebraț (priză)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Picioarele la lățimea șoldurilor, bara deasupra mijlocului tălpii, aproape de tibii, privire neutră, abdomenul strâns; împingi podeaua cu toată talpa și strângi fesierii sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Îngenuncheat, sfoara lângă frunte; rulezi coastele spre bazin expirând complet, șoldurile nu se mișcă; revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-2-zile-ciclu","nr_zile":2,"nivel":"incepator","tip":"Full body + Upper/Lower","focus":"Ciclu de 2 săptămâni, alternat","titlu":"Full body + Upper/Lower · 2 zile, ciclu de 2 săptămâni","subtitlu":"2 sesiuni / săpt (48-72h pauză) · Ciclu de 2 săptămâni: Full Body, apoi Upper/Lower","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânilor","continut":"- Săptămâna 1: Full Body A (Luni sau Marți) și Full Body B (Joi sau Vineri)\n- Săptămâna 2: Upper Body A (Luni sau Marți) și Lower Body A (Joi sau Vineri)\n- Apoi ciclul se reia de la Săptămâna 1, cu greutăți puțin mai mari unde execuția a fost corectă"}],"sesiuni":[{"titlu":"Săpt. 1 · Ziua 1: Full Body A (Focus Glutes, Cvadriceps & Spate)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpile la lățimea umerilor, tibiile verticale sus, bărbia în piept; 1 sec contracție maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Săpt. 1 · Ziua 2: Full Body B (Lanț Posterior, Femurali, Spate & Brațe)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Femurali, Cvadriceps, Dorsali, Trapez, Antebraț (priză)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Picioarele la lățimea șoldurilor, bara deasupra mijlocului tălpii, aproape de tibii, privire neutră, abdomenul strâns; împingi podeaua cu toată talpa și strângi fesierii sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Îngenuncheat, sfoara lângă frunte; rulezi coastele spre bazin expirând complet, șoldurile nu se mișcă; revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Săpt. 2 · Ziua 1: Upper Body A (Spate & Brațe + Piept)","exercitii":[{"nr":1,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage spre claviculă ducând coatele în jos și spre spate, apropie ferm omoplații.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, răsucește palma spre exterior la vârf, coatele rămân fixe și orientate spre sol.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele imobilizate, extinde antebrațele în jos și depărtează sfoara spre exterior la final, pauză 1 sec la blocare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Săpt. 2 · Ziua 2: Lower Body A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Vârfuri orientate spre exterior la 15-30°, tempo excentric 3 secunde, pieptul sus și spatele perfect drept pe tot parcursul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Femurali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați pe marginea băncii, tălpi la lățimea umerilor, 1 sec contracție voluntară la extensie maximă, coborâre controlată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Lower-Upper-Lower","focus":"Fesieri, Picioare, Trunchi","titlu":"Lower-Upper-Lower · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt (O zi pauză) · Fesieri, Picioare, Trunchi","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Lower Body A): Luni. Activare optimă a lanțului anterior și fesierilor\n- Ziua 2 (Upper Body & Core): Miercuri. Postură, spate tonifiat și stabilitate centrală\n- Ziua 3 (Lower Body B): Vineri. Hipertrofie gluteală și femurali"}],"sesiuni":[{"titlu":"Ziua 1: Lower Body A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Picioare ușor depărtate peste umeri, vârfuri la exterior 15-30°, coborâre 3 secunde sub paralel, genunchii pe direcția degetelor, spate drept.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Femurali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete de protecție, tibii verticale la extensie completă, bărbia în piept, 1 secundă contracție maximă voluntară la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Pas generos înapoi pentru unghi de 90° la genunchiul anterior, trunchi ușor aplecat în față, împinge puternic în călcâi la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, genunchi aliniați cu axul, blocare 1 secundă la vârf, revenire controlată fără ciocnirea discurilor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori (Gluteus medius)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Trunchi aplecat la 45° cu mâinile pe aparat pentru izolarea fesierului mediu; deschidere amplă, pauză 1-2 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre amplă sub nivelul treptei pentru întinderea gambei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Upper Body & Core (Postură, Spate & Stabilitate)","exercitii":[{"nr":1,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps, Rotunzi (Teres major)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Înclinare ușoară 10-15°, trage bara spre claviculă ducând coatele spre înapoi, apropie ferm omoplații la final, întindere completă la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pieptul sprijinit sau spatele drept, umerii coborâți departe de urechi, trage spre abdomenul inferior și menține 1 sec pe contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la nivelul pieptului, împinge fără smucituri.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor flexate, condu mișcarea cu cotul până la nivelul umerilor; coborâre lentă 2-3 secunde, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coate imobilizate lângă corp, extensie completă și deschidere spre exterior la final, blochează 1 sec pe contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Flexii biceps (gantere, bancă înclinată)","muschi":"Biceps brahial (cap lung), Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele și capul lipite de bancă, alungire musculară maximă la bază, flexie cu supinație completă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul; inițiază mișcarea basculând bazinul spre piept, coborâre lentă și controlată a picioarelor.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 3: Lower Body B (Lanț Posterior & Fesieri Focus)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, bara coboară lipită de coapse și tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (unilateral, cablu)","muschi":"Fesieri (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Sprijin pe omoplați la marginea băncii, tibie verticală la piciorul de lucru, contracție fermă 1 secundă la extensie completă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Femurali (biceps femural, semitendinos, semimembranos)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazin lipit pe bancă; flexie puternică cu 1 sec pauză, tempo de coborâre de 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri, Cvadriceps","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Piciorul activ pe bancă, călcâiul apasă ferm, împinge exclusiv din piciorul superior fără elan de la sol; coborâre lentă 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 15-20 / pic","pauza":"60 sec","indicatii":"Trunchi aplecat la 45°, coloană neutră; du piciorul în spate și ușor spre exterior la 30-45°, strânge tare fesierul la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Russian twist (disc)","muschi":"Oblici interni/externi, Drept abdominal","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Trunchi la 45°, picioare ușor ridicate, rotește umerii dintr-o parte în alta controlând mișcarea exclusiv din tors.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-4-zile","nr_zile":4,"nivel":"intermediar","tip":"Upper/Lower","focus":"Echilibru tren inferior & superior","titlu":"Upper/Lower · 4 zile pe săptămână","subtitlu":"4 sesiuni / săpt (Pauză după 2 zile) · Echilibru tren inferior & superior","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Lower Body A): Luni. Tonifiere tren inferior\n- Ziua 2 (Upper Body A): Marți. Trunchi superior & brațe tonifiate\n- Ziua 3 (Lower Body B): Joi. Izolare gluteală și bicepși femurali\n- Ziua 4 (Upper Body B): Vineri. Deltoizi, piept și definire abdomen"}],"sesiuni":[{"titlu":"Ziua 1: Lower Body A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Vârfuri orientate spre exterior la 15-30°, tempo excentric 3 secunde, pieptul sus și spatele perfect drept pe tot parcursul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Femurali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați pe marginea băncii, tălpi la lățimea umerilor, 1 sec contracție voluntară la extensie maximă, coborâre controlată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Upper Body A (Spate & Brațe + Piept)","exercitii":[{"nr":1,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage spre claviculă ducând coatele în jos și spre spate, apropie ferm omoplații.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe verticale, răsucește palma spre exterior la vârf, coatele rămân fixe și orientate spre sol.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele imobilizate, extinde antebrațele în jos și depărtează sfoara spre exterior la final, pauză 1 sec la blocare.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 3: Lower Body B (Lanț Posterior & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Hip hinge strict, genunchi semi-flexați, bara coboară lipită de coapse și tibii, oprește când șoldul nu mai merge înapoi, contractă fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (unilateral, cablu)","muschi":"Fesieri (gluteul mare, gluteul mijlociu)","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Sprijin omoplați pe bancă, tibie verticală, bărbia în piept, 1 secundă contracție maximă voluntară la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Femurali (biceps femural, semitendinos, semimembranos)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Bazinul și coapsele lipite pe bancă, flexie explozivă, pauză 1 sec la vârf, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri (Gluteus maximus), Cvadriceps","tip":"kg","seturi_repetari":"3 × 12 / picior","pauza":"90-120 sec","indicatii":"Călcâi bine apăsat pe cutie, împinge exclusiv prin piciorul de sus, coborâre lentă de 3 secunde fără impuls din sol.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & superior)","tip":"kg","seturi_repetari":"3 × 15-20 / pic","pauza":"60 sec","indicatii":"Trunchi la 45°, coloană stabilă; duce piciorul spre înapoi și exterior la 30-45° cu genunchiul ușor îndoit; strânge tare fesierul.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 4: Upper Body B (Umeri, Piept, Spate & Core)","exercitii":[{"nr":1,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Condu mișcarea cu cotul, tempo lent 2-3 secunde pe coborâre, izolare fără balansare din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Omoplații fixați, coborâre controlată până la piept, împinge fără a ridica umerii de pe bancă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite la 10-15° și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45°, trage greutatea spre șold conducând prin cot, fără elan din picioare.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul, basculează bazinul în sus aducând genunchii spre piept, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":9,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, bazin în poziție neutră, încordează simultan abdomenul, fesierii și cvadricepsul.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-5-zile","nr_zile":5,"nivel":"avansat","tip":"Avansat","focus":"Maximizare hipertrofie & glutes","titlu":"Fesieri, avansat · 5 zile pe săptămână","subtitlu":"5 sesiuni / săpt (Planificare volum) · Maximizare hipertrofie & glutes","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Lower A): Luni\n- Ziua 2 (Upper Pull): Marți\n- Ziua 3 (Lower B): Joi\n- Ziua 4 (Upper Push & Core): Vineri\n- Ziua 5 (Glute Sculpt, Core & Conditioning / Cardio): Sâmbătă"}],"sesiuni":[{"titlu":"Ziua 1: Lower A (Fesieri & Cvadriceps Focus)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (Gluteus maximus), Femurali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros, tibii verticale la extensie completă, bărbia în piept, 1 sec contracție voluntară maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10-12 / pic","pauza":"90-120 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, extensie completă cu blocare 1 secundă la vârf, revenire lentă și controlată.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 2: Upper Pull (Spate, Deltoid Posterior & Biceps)","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Femurali, Cvadriceps, Dorsali, Trapez, Antebraț (priză)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Bara aproape de tibii, bracing intra-abdominal, extensie completă fără hiperextensie lombară la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage bara spre claviculă, apropie ferm omoplații la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Trunchi la 45°, coloană neutră, trage spre șold conducând mișcarea prin cot, fără elan.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul feței, trage spre tâmple separând capetele sforii și rotind umerii extern.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele drept, brațe verticale, flexie cu rotație spre exterior, alungire maximă la bază.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 3: Lower B (Fesieri & Lanț Posterior)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Retragerea șoldului în spate, spatele drept și omoplații fixați, oprește când șoldul nu mai merge înapoi, contractă fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Bazinul lipit de bancă, flexie explozivă, pauză 1 sec la vârf, revenire în 3 secunde pentru întindere completă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & superior)","tip":"kg","seturi_repetari":"3 × 15-20 / pic","pauza":"60 sec","indicatii":"Trunchi la 45°, coloană stabilă, duce piciorul spre înapoi și exterior la 30-45°, strânge tare fesierul la vârf.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 4: Upper Push & Core (Umeri, Piept & Triceps)","exercitii":[{"nr":1,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Mânere aliniate cu pieptul, omoplați fixați pe spătar, coate la 45-60°, împinge prin contracția pectoralilor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Coate în plan scapular la 30-45°, împinge controlat fără blocarea bruscă a coatelor, fără arcuire lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare / stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite, condu cu cotul până la înălțimea umerilor, tempo lent de 2-3 secunde la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coate imobilizate lângă corp, extinde în jos și depărtează sfoara spre exterior la finalul cursei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul, basculare a bazinului în sus aducând genunchii spre piept, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""}]},
{"titlu":"Ziua 5: Glute Sculpt, Core & Conditioning / Cardio","exercitii":[{"nr":1,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"4 × 20","pauza":"60 sec","indicatii":"Trunchi aplecat la 45°, mâini pe aparat, deschidere amplă, pauză 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Abducții de șold (cablu)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 15 / picior","pauza":"60 sec","indicatii":"Menține corpul rigid, mișcarea se face strict din articulația șoldului; control pe toată traiectoria.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări în mers (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 20 pași","pauza":"90-120 sec","indicatii":"Pas generos, unghi de 90° la genunchi, trunchi ușor aplecat în față, împinge puternic în călcâi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Circuit core","muschi":"Transvers abdominal, Oblici, Drept abdominal","tip":"circuit","seturi_repetari":"3 circuite","pauza":"60 sec","indicatii":"Combinație: Ridicări de omoplat cu minge (2kg), Plank (bazin neutru), Russian Twist (rotește din tors), Crunch (flexie torace).","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Cardio ritmat (bandă)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe","tip":"min","seturi_repetari":"15-20 min","pauza":"","indicatii":"Înclinație 10-12%, viteză 4.5-5.5 km/h, pășește ferm pe toată talpa, menține trunchiul drept fără sprijin pe mânere (Zona 2 aerobică).","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-6-zile","nr_zile":6,"nivel":"avansat","tip":"Push-Pull-Legs","focus":"Fiecare grupă de 2 ori pe săptămână","titlu":"Push-Pull-Legs · 6 zile pe săptămână","subtitlu":"6 sesiuni / săpt (o zi pauză) · Fiecare grupă de 2 ori pe săptămână","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Push A): Luni\n- Ziua 2 (Pull A): Marți\n- Ziua 3 (Legs A): Miercuri\n- Ziua 4 (Push B): Joi\n- Ziua 5 (Pull B): Vineri\n- Ziua 6 (Legs B): Sâmbătă\n- Duminică: pauză completă\n- Pentru clienți cu cel puțin un an de antrenament constant. Dacă somnul sau recuperarea scad, revino la programul de 4 sau 5 zile."}],"sesiuni":[{"titlu":"Ziua 1: Push A (Piept, Umeri & Triceps)","exercitii":[{"nr":1,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite la 10-15° și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Pull A (Spate & Biceps)","exercitii":[{"nr":1,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Îngenuncheat, sfoara lângă frunte; rulezi coastele spre bazin expirând complet, șoldurile nu se mișcă; revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Legs A (Cvadriceps & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Vârfuri orientate spre exterior la 15-30°, tempo excentric 3 secunde, pieptul sus și spatele perfect drept pe tot parcursul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpile la lățimea umerilor, tibiile verticale sus, bărbia în piept; 1 sec contracție maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 4: Push B (Umeri, Piept & Core)","exercitii":[{"nr":1,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flotări la paralele (paralele)","muschi":"Pectorali (inferior), Triceps, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Pornești cu brațele întinse, umerii jos; cobori până la 90° la coate cu trunchiul ușor înclinat înainte, urci fără balans. Dacă nu ies, varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Brațe ușor flexate, condu mișcarea cu cotul până la nivelul umerilor; coborâre lentă 2-3 secunde, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate imobilizate lângă corp, extensie completă și deschidere spre exterior la final, blochează 1 sec pe contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 5: Pull B (Spate, Deltoid Posterior & Biceps)","exercitii":[{"nr":1,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Trunchi înclinat la 10-15°, trage spre claviculă ducând coatele în jos și spre spate, apropie ferm omoplații.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din aplecat (gantere)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Aplecat la 45° din șold, spatele drept, genunchii ușor îndoiți; tragi gantere spre șolduri cu coatele pe lângă corp, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere, bancă înclinată)","muschi":"Biceps brahial (cap lung), Brahial","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Spatele și capul lipite de bancă, alungire musculară maximă la bază, flexie cu supinație completă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Evită balansul; inițiază mișcarea basculând bazinul spre piept, coborâre lentă și controlată a picioarelor.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 6: Legs B (Lanț Posterior & Fesieri)","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, bara coboară lipită de coapse și tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10-12 / pic","pauza":"90-120 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Femurali (biceps femural, semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazin lipit pe bancă; flexie puternică cu 1 sec pauză, tempo de coborâre de 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (aparat, șezut)","muschi":"Gambe (solear), Gastrocnemian","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Suportul pe coapse aproape de genunchi, vârfurile pe treaptă; cobori călcâiele cât permite glezna, 1 sec jos, urci cât mai sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Russian twist (disc)","muschi":"Oblici interni/externi, Drept abdominal","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Trunchi la 45°, picioare ușor ridicate, rotește umerii dintr-o parte în alta controlând mișcarea exclusiv din tors.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-incepator-3-zile","nr_zile":3,"nivel":"incepator","tip":"Full body pentru începători","focus":"Toate grupele mari, pe aparate și cu greutatea corpului","titlu":"Full body pentru începători · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt (o zi pauză între ele) · Toate grupele mari","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Corp întreg A): Luni. Aparate și mișcări de bază, greutăți la care mai ai 2-3 repetări în rezervă\n- Ziua 2 (Corp întreg B): Miercuri. Spate și postură\n- Ziua 3 (Corp întreg C): Vineri. Picioare din lateral, umeri, cardio ușor\n- Primele 4 săptămâni: 2 serii pe exercițiu; apoi 3. Crești greutatea când toate repetările ies curat."}],"sesiuni":[{"titlu":"Ziua 1: Corp întreg A","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Tălpile la lățimea umerilor pe mijlocul platformei, coboară până la 90° la genunchi fără să se ridice bazinul de pe spătar; nu bloca genunchii sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pod fesier (greutatea corpului)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Culcat pe spate, tălpile aproape de fesieri; împinge din călcâie până la linie dreaptă umeri-șold-genunchi, strânge fesierii 2 sec sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni (asistate, aparat)","muschi":"Dorsali mari, Biceps brahial, Romboizi","tip":"kg","seturi_repetari":"2 × 8-10","pauza":"90 sec","indicatii":"Genunchii pe platformă, priză puțin peste lățimea umerilor; tragi pieptul spre bară ducând coatele în jos, cobori complet controlat. Greutatea pusă ajută: cu cât e mai mică, cu atât e mai greu.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Împins la piept (aparat)","muschi":"Pectorali, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Mânerele la nivelul mijlocului pieptului, omoplații lipiți de spătar; împingi fără să blochezi coatele și revii încet până simți întinderea în piept.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Adducții de șold (aparat)","muschi":"Adductori (interiorul coapsei), Fesieri","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, strângi picioarele controlat, 1 sec contracție, revii încet până la o întindere confortabilă, fără să lași greutățile să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"60 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Corp întreg B","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hiperextensii (greutatea corpului)","muschi":"Lanț posterior (Erectori spinali, Fesieri, Femurali)","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Suportul sub oasele bazinului, cobori cu spatele drept și urci până la linie dreaptă cu picioarele, fără să arcuiești spatele peste orizontală.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Pieptul pe suport, tragi mânerele spre abdomen ducând coatele pe lângă corp, strângi omoplații 1 sec, întinzi brațele controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flotări (mâinile pe bancă)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"2 × 8-12","pauza":"60 sec","indicatii":"Mâinile pe marginea băncii puțin mai larg de umeri, corpul o linie dreaptă; cobori pieptul la bancă cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări pentru deltoidul posterior (aparat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Pieptul pe spătar, mânerele la înălțimea umerilor; deschizi brațele larg, cu coatele ușor îndoite, până în linie cu corpul, fără să ridici umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Corp întreg C","exercitii":[{"nr":1,"exercitiu":"Fandări laterale (greutatea corpului)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"60 sec","indicatii":"Pas larg în lateral, șezi pe piciorul care a pășit cu bazinul înapoi, celălalt picior rămâne întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali, Gambe","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Genunchii în dreptul axei aparatului, coapsele fixate; tragi călcâiele sub scaun, 1 sec contracție, revii încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Priză puțin mai largă decât umerii, trunchi ușor înclinat înapoi; tragi bara spre claviculă cu coatele în jos, fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid (anterior, lateral), Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Mânerele la nivelul bărbiei, spatele lipit; împingi deasupra capului fără să blochezi coatele și cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (aparat, șezut)","muschi":"Gambe (solear), Gastrocnemian","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Suportul pe coapse aproape de genunchi, vârfurile pe treaptă; cobori călcâiele cât permite glezna, 1 sec jos, urci cât mai sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (din genunchi)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț, cotul sub umăr, genunchii îndoiți; ridici bazinul în linie cu umerii și îl ții acolo. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Cardio ritmat (eliptică)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe, Umeri","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"Ritm în care poți vorbi în propoziții scurte (efort moderat), postura dreaptă, fără să te sprijini de mânere.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-acasa-3-zile","nr_zile":3,"nivel":"incepator","loc":"acasa","tip":"Acasă cu gantere","focus":"Fără aparate: gantere, o bancă și greutatea corpului","titlu":"Acasă cu gantere · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Doar gantere, o bancă sau un scaun stabil","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Inferior + core): Luni. Picioare și fesieri, pe rând pe fiecare picior\n- Ziua 2 (Superior): Miercuri. Piept, spate, umeri, brațe\n- Ziua 3 (Corp întreg): Vineri. Mișcări mari și forța prizei\n- Când 15 repetări ies ușor, treci la gantere mai grele sau încetinește coborârea la 3 sec."}],"sesiuni":[{"titlu":"Ziua 1: Inferior + core","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni sumo (ganteră)","muschi":"Adductori, Fesieri (gluteul mare), Cvadriceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Picioarele mult mai larg de umeri, vârfurile la 30-45° spre exterior, gantera atârnă între picioare; cobori cu genunchii pe direcția vârfurilor și pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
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
{"nr":3,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/parte","pauza":"60 sec","indicatii":"Mâna și genunchiul pe bancă, spatele drept; tragi gantera spre șold, nu spre umăr, cobori până la întinderea completă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flotări la paralele (la bancă)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Mâinile pe marginea băncii, degetele spre înainte, spatele aproape de bancă; cobori până la 90° la coate, fără să lași umerii să urce spre urechi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mers cu greutăți (gantere)","muschi":"Trapez, Antebraț (priză), Core, Fesieri","tip":"kg","seturi_repetari":"3 × 30-40 m","pauza":"60 sec","indicatii":"Gantere grele în mâini, umerii jos și înapoi, trunchiul drept; pași scurți și controlați, fără să te apleci într-o parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-fesieri-core-2-zile","nr_zile":2,"nivel":"incepator","tip":"Fesieri + Abdomen","focus":"Fesieri, adductori și core, cu accent pe forma corectă","titlu":"Fesieri + Abdomen · 2 zile pe săptămână","subtitlu":"2 sesiuni / săpt (48-72h pauză) · Fesieri, adductori, core","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Fesieri + core A): Luni sau Marți. Împingeri de bazin și genuflexiuni late\n- Ziua 2 (Fesieri + core B): Joi sau Vineri. Mișcări din șold și pe un picior\n- Ultima repetare din fiecare serie trebuie să fie grea, dar cu forma corectă."}],"sesiuni":[{"titlu":"Ziua 1: Fesieri + core A","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90-120 sec","indicatii":"Omoplații pe marginea băncii, burete pe bară, tibiile verticale sus; împingi din călcâie, bărbia în piept, 1 sec contracție, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni sumo (kettlebell)","muschi":"Adductori, Fesieri (gluteul mare), Cvadriceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Picioarele larg, vârfurile spre exterior, kettlebell-ul ținut de coarne între picioare; cobori cu pieptul sus, genunchii spre exterior, urci strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pull-through la cablu (sfoară)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Cu spatele la scripetele jos, sfoara între picioare; împingi bazinul înapoi cu spatele drept, apoi îl aduci înainte strângând fesierii, brațele doar țin sfoara.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri (gluteul mijlociu, gluteul mic)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Ușor aplecat în față pentru accent pe fesieri; deschizi picioarele controlat, 1 sec la capăt, revii fără să lași greutățile să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pallof press (cablu)","muschi":"Core (anti-rotație), Oblici","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"45 sec","indicatii":"În lateral față de scripete, mânerul la piept; împingi brațele drept înainte și ții 2 sec fără ca trunchiul să se rotească, apoi revii. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Fesieri + core B","exercitii":[{"nr":1,"exercitiu":"Kettlebell swing","muschi":"Fesieri (gluteul mare), Femurali, Erectori spinali, Core, Antebraț (priză)","tip":"kg","seturi_repetari":"4 × 15","pauza":"90 sec","indicatii":"Mișcare din șold, nu genuflexiune: kettlebell-ul trece printre picioare cu spatele drept, apoi împingi bazinul înainte exploziv; brațele doar ghidează, până la nivelul pieptului.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri (gluteul mare), Erectori spinali","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Bara lipită de picioare, genunchii ușor îndoiți și ficși; împingi bazinul înapoi până simți întinderea în femurali, spatele drept, urci strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri (gluteul mare), Cvadriceps, Adductori","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Pas lung înapoi, trunchiul ușor aplecat în față pentru fesieri; genunchiul din spate aproape de sol, împingi din călcâiul piciorului din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Adducții de șold (cablu)","muschi":"Adductori (interiorul coapsei)","tip":"kg","seturi_repetari":"3 × 12-15/picior","pauza":"45 sec","indicatii":"Manșeta pe glezna piciorului de lângă scripete, te ții de aparat; aduci piciorul prin fața celuilalt controlat și revii încet. Repetările sunt pe fiecare picior.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hiperextensii (cu disc)","muschi":"Lanț posterior (Fesieri, Erectori spinali, Femurali)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Discul ținut la piept; pentru fesieri: spatele ușor rotunjit, vârfurile spre exterior și urci strângând fesierii, fără să treci de linia dreaptă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Cardio pe intervale (aparat de vâslit)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Dorsali, Spate mijlociu, Femurali, Biceps, Core","tip":"min","seturi_repetari":"20 min","pauza":"","indicatii":"După 3-5 min ușor: 8 runde de 30 sec tare + 90 sec ușor. Împingi întâi din picioare, apoi tragi cu brațele spre abdomen.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Strength","focus":"Mișcările mari cu halteră, puține repetări grele","titlu":"Forță · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Pentru clienți cu tehnica sigură la halteră","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Forță A): Luni. Genuflexiuni și împins la piept\n- Ziua 2 (Forță B): Miercuri. Îndreptări și împins deasupra capului\n- Ziua 3 (Forță C): Vineri. Hip thrust și împins înclinat\n- Pauzele lungi sunt parte din program: la seriile grele, 3-5 minute. Crești greutatea doar când toate seriile ies cu tehnica corectă."}],"sesiuni":[{"titlu":"Ziua 1: Forță A","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Bara pe trapez, respiri adânc și strângi abdomenul înainte de fiecare repetare; cobori cel puțin la paralel cu genunchii pe direcția vârfurilor, urci cu pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (halteră)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Omoplații strânși și coborâți, tălpile pe sol; cobori bara pe mijlocul pieptului cu coatele la 45-70°, împingi în linie ușor spre umeri. Cu partener la seriile grele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Good morning (halteră)","muschi":"Femurali, Erectori spinali, Fesieri","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Bară ușoară pe trapez, genunchii ușor îndoiți; împingi bazinul înapoi cu spatele drept până la aproape orizontal sau până simți întinderea, urci din șold.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări de umeri (halteră)","muschi":"Trapez superior, Antebraț (priză)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Bara în fața coapselor, brațele întinse; ridici umerii drept spre urechi, 1 sec sus, cobori complet; fără rotiri ale umerilor.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pallof press (bandă elastică)","muschi":"Core (anti-rotație), Oblici","tip":"rep","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Banda prinsă lateral la înălțimea pieptului; împingi brațele drept înainte și ții 2 sec fără să te rotești. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Forță B","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Femurali, Cvadriceps, Dorsali, Trapez, Antebraț (priză)","tip":"kg","seturi_repetari":"3 × 5","pauza":"3-5 min","indicatii":"Bara deasupra mijlocului tălpii, spatele drept, abdomenul strâns; împingi podeaua cu picioarele, bara lipită de corp, blochezi sus strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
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
{"nr":7,"exercitiu":"Cardio pe intervale (bicicletă)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"După 3-5 min ușor: 6-8 runde de 30 sec tare + 90 sec ușor, apoi 3 min liniștit. Nu în aceeași zi cu un antrenament greu de picioare.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-aparate-2-zile","nr_zile":2,"nivel":"incepator","tip":"Primii pași pe aparate","focus":"Primele luni la sală, doar pe aparate","titlu":"Primii pași pe aparate · 2 zile pe săptămână","subtitlu":"2 sesiuni / săpt · Aparate ghidate, ușor de învățat","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Aparate A): Luni sau Marți\n- Ziua 2 (Aparate B): Joi sau Vineri, la cel puțin 48h după Ziua 1\n- 2 serii de 10-12 la fiecare aparat (ACSM: 1-3 serii de 8-12 la început). Când faci 12 la ambele serii cu tehnica curată, crești greutatea."}],"sesiuni":[{"titlu":"Ziua 1: Aparate A","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Aparate B","exercitii":[{"nr":1,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare & stretch)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite la 10-15° și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Fluturări pentru deltoidul posterior (aparat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Pieptul pe spătar, mânerele la înălțimea umerilor; deschizi brațele larg, cu coatele ușor îndoite, până în linie cu corpul, fără să ridici umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-corp-acasa-3-zile","nr_zile":3,"nivel":"incepator","loc":"acasa","tip":"Acasă fără echipament","focus":"Acasă, fără echipament: doar greutatea corpului","titlu":"Acasă fără echipament · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Fără echipament, doar un scaun stabil","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Corp întreg A): Luni\n- Ziua 2 (Corp întreg B): Miercuri\n- Ziua 3 (Corp întreg C): Vineri\n- Când toate seriile ies ușor la capătul de sus, treci la varianta mai grea (ex. flotări de pe bancă → din genunchi → complete) sau cobori în 3 sec."}],"sesiuni":[{"titlu":"Ziua 1: Corp întreg A","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (greutatea corpului)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Picioarele la lățimea umerilor, vârfurile ușor spre exterior, brațele întinse înainte; cobori cu șoldurile înapoi și în jos, genunchii pe direcția vârfurilor și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări (mâinile pe bancă)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"60-90 sec","indicatii":"Mâinile pe marginea băncii puțin mai larg de umeri, corpul o linie dreaptă; cobori pieptul la bancă cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pod fesier (greutatea corpului)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"rep","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Culcat pe spate, tălpile aproape de fesieri; împinge din călcâie până la linie dreaptă umeri-șold-genunchi, strânge fesierii 2 sec sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (la sol)","muschi":"Spate (erectori spinali), Fesieri, Trapez mediu","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Culcat pe burtă, brațele întinse înainte, privirea în jos; ridici ușor brațele, pieptul și picioarele câțiva centimetri, strângând fesierii, ții 2 sec și cobori controlat, fără să dai capul pe spate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"3 × 8/parte","pauza":"45 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 20-40s","pauza":"45 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Corp întreg B","exercitii":[{"nr":1,"exercitiu":"Fandări înapoi (greutatea corpului)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"rep","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Faci un pas mare înapoi și cobori până când genunchiul din spate aproape atinge solul; trunchiul drept, genunchiul din față deasupra tălpii; revii împingând din piciorul din față. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări (din genunchi)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60-90 sec","indicatii":"Sprijin pe genunchi, linie dreaptă genunchi-umeri, mâinile sub umeri puțin mai larg; cobori până aproape de sol, coatele la 45°. Când ies toate repetările, treci pe vârfuri.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pod fesier (unilateral)","muschi":"Fesieri (gluteul mare, gluteul mijlociu), Femurali, Core","tip":"rep","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Un picior întins sau ținut la piept, celălalt împinge din călcâi; bazinul rămâne orizontal, fără să cadă pe partea liberă. Toate repetările pe o parte, apoi pe cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"3 × 8/parte","pauza":"45 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fandări laterale (greutatea corpului)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"rep","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Pas larg în lateral, șezi pe piciorul care a pășit cu bazinul înapoi, celălalt picior rămâne întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (din genunchi)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"3 × 20-30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț, cotul sub umăr, genunchii îndoiți; ridici bazinul în linie cu umerii și îl ții acolo. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Corp întreg C","tip_orar":"Full body","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni pe scaun (greutatea corpului)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"rep","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"În fața unui scaun stabil, picioarele la lățimea umerilor; cobori controlat până atingi ușor scaunul cu fesierii, fără să te lași pe el, și te ridici împingând din toată talpa. Brațele înainte pentru echilibru.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări (greutatea corpului)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 5-12","pauza":"90 sec","indicatii":"Mâinile puțin mai larg de umeri, corpul o linie dreaptă de la cap la călcâie; cobori până aproape de sol cu coatele la 45° față de corp, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ridicări pe vârfuri (greutatea corpului)","muschi":"Gambe (gastrocnemian, solear)","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Pe marginea unei trepte, ținându-te de un perete; cobori călcâiele sub nivelul treptei pentru întinderea gambei, urci cât mai sus pe vârfuri, 1 sec sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (la sol)","muschi":"Spate (erectori spinali), Fesieri, Trapez mediu","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Culcat pe burtă, brațele întinse înainte, privirea în jos; ridici ușor brațele, pieptul și picioarele câțiva centimetri, strângând fesierii, ții 2 sec și cobori controlat, fără să dai capul pe spate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mountain climbers","muschi":"Core, Flexorii șoldului, Umeri, Sistem cardiovascular","tip":"sec","seturi_repetari":"3 × 20-30s","pauza":"45 sec","indicatii":"În poziția de flotare, mâinile sub umeri, corpul drept; aduci pe rând genunchii spre piept, într-un ritm susținut, fără să ridici bazinul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank cu atingerea umerilor","muschi":"Core (anti-rotație), Oblici, Umeri","tip":"rep","seturi_repetari":"3 × 8/parte","pauza":"45 sec","indicatii":"În poziția de flotare, picioarele mai depărtate pentru stabilitate; atingi cu o mână umărul opus fără ca bazinul să se rotească, apoi schimbi mâna. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-50-plus-2-zile","nr_zile":2,"nivel":"incepator","tip":"Forță și echilibru","focus":"Forță, echilibru și mișcările de zi cu zi; potrivit și după 50 de ani","titlu":"Forță și echilibru · 2 zile pe săptămână","subtitlu":"2 sesiuni / săpt · Aparate, gantere ușoare și echilibru","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Forță + echilibru A): Luni sau Marți\n- Ziua 2 (Forță + echilibru B): Joi sau Vineri\n- După ACSM / AHA pentru adulții peste 50 de ani: cel puțin 2 zile pe săptămână, 8-10 exerciții pentru grupele mari, 10-15 repetări, plus exerciții de echilibru. În celelalte zile, mers."}],"sesiuni":[{"titlu":"Ziua 1: Forță + echilibru A","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Genuflexiuni pe scaun (greutatea corpului)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"rep","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"În fața unui scaun stabil, picioarele la lățimea umerilor; cobori controlat până atingi ușor scaunul cu fesierii, fără să te lași pe el, și te ridici împingând din toată talpa. Brațele înainte pentru echilibru.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"2 × 6-8/parte","pauza":"45 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Echilibru pe un picior","muschi":"Fesieri (gluteul mijlociu), Gambe, Core","tip":"sec","seturi_repetari":"3 × 15-30s","pauza":"30 sec","indicatii":"Lângă un perete sau un spătar, pentru siguranță; stai pe un picior cu genunchiul ușor îndoit și bazinul drept. Când ține ușor 30 sec, închizi ochii sau stai pe o pernă. Timpul e pe fiecare picior.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Mers cu greutăți (gantere)","muschi":"Trapez, Antebraț (priză), Core, Fesieri","tip":"kg","seturi_repetari":"2 × 20-30 m","pauza":"60 sec","indicatii":"Gantere grele în mâini, umerii jos și înapoi, trunchiul drept; pași scurți și controlați, fără să te apleci într-o parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Forță + echilibru B","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri, Cvadriceps","tip":"kg","seturi_repetari":"2 × 8-10 / picior","pauza":"90 sec","indicatii":"Piciorul activ pe bancă, călcâiul apasă ferm, împinge exclusiv din piciorul superior fără elan de la sol; coborâre lentă 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"60-90 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pod fesier (greutatea corpului)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Culcat pe spate, tălpile aproape de fesieri; împinge din călcâie până la linie dreaptă umeri-șold-genunchi, strânge fesierii 2 sec sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank lateral (din genunchi)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 15-20s","pauza":"45 sec","indicatii":"Sprijin pe antebraț, cotul sub umăr, genunchii îndoiți; ridici bazinul în linie cu umerii și îl ții acolo. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Echilibru pe un picior","muschi":"Fesieri (gluteul mijlociu), Gambe, Core","tip":"sec","seturi_repetari":"3 × 15-30s","pauza":"30 sec","indicatii":"Lângă un perete sau un spătar, pentru siguranță; stai pe un picior cu genunchiul ușor îndoit și bazinul drept. Când ține ușor 30 sec, închizi ochii sau stai pe o pernă. Timpul e pe fiecare picior.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-glute-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Fesieri pe primul loc","focus":"Fesieri pe primul loc, corpul întreg echilibrat","titlu":"Fesieri pe primul loc · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Fesierii de 3 ori pe săptămână","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Fesieri + cvadriceps): Luni\n- Ziua 2 (Trunchi superior + fesieri): Miercuri\n- Ziua 3 (Fesieri + femurali): Vineri\n- Fesierii primesc peste 10 serii pe săptămână, cât recomandă ACSM (2026) pentru creșterea masei musculare."}],"sesiuni":[{"titlu":"Ziua 1: Fesieri + cvadriceps","exercitii":[{"nr":1,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpile la lățimea umerilor, tibiile verticale sus, bărbia în piept; 1 sec contracție maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 30-45s","pauza":"45 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Trunchi superior + fesieri","exercitii":[{"nr":1,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12-15/picior","pauza":"45 sec","indicatii":"Trunchi aplecat la 45°, coloană neutră; du piciorul în spate și ușor spre exterior la 30-45°, strânge tare fesierul la vârf.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Fesieri + femurali","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, bara coboară lipită de coapse și tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (Smith)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Bara pe bazin cu un burete, omoplații pe marginea băncii, tălpile la lățimea umerilor; împingi bazinul până la linie dreaptă umeri-genunchi, bărbia în piept, 1 sec sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri, Cvadriceps","tip":"kg","seturi_repetari":"3 × 10 / picior","pauza":"90 sec","indicatii":"Piciorul activ pe bancă, călcâiul apasă ferm, împinge exclusiv din piciorul superior fără elan de la sol; coborâre lentă 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Femurali (biceps femural, semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Burete pe treimea inferioară a gambei, bazin lipit pe bancă; flexie puternică cu 1 sec pauză, tempo de coborâre de 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (cablu)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 12-15/parte","pauza":"45 sec","indicatii":"Menține corpul rigid, mișcarea se face strict din articulația șoldului; control pe toată traiectoria.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hiperextensii (cu disc)","muschi":"Lanț posterior (Fesieri, Erectori spinali, Femurali)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Discul ținut la piept; pentru fesieri: spatele ușor rotunjit, vârfurile spre exterior și urci strângând fesierii, fără să treci de linia dreaptă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-hipertrofie-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Full body hipertrofie","focus":"Masă musculară pe tot corpul, fiecare grupă de 3 ori","titlu":"Full body hipertrofie · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Corp întreg, 8-15 repetări","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Corp întreg A): Luni\n- Ziua 2 (Corp întreg B): Miercuri\n- Ziua 3 (Corp întreg C): Vineri\n- Fiecare grupă mare primește 9-12 serii pe săptămână (ACSM 2026: cel puțin 10 serii pe mușchi pentru creștere)."}],"sesiuni":[{"titlu":"Ziua 1: Corp întreg A","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"2 min","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90-120 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"60-90 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Îngenuncheat, sfoara lângă frunte; rulezi coastele spre bazin expirând complet, șoldurile nu se mișcă; revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Corp întreg B","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"2 min","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Corp întreg C","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"90-120 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"90 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fluturări la piept (cablu, crossover)","muschi":"Pectorali mari, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Între scripeți, scripeții la înălțimea umerilor, un pas înainte, ușor aplecat; aduci mâinile în arc în fața pieptului cu coatele ușor îndoite, strângi 1 sec și revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps deasupra capului (ganteră)","muschi":"Triceps (capul lung)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Gantera ținută cu ambele mâini deasupra capului, coatele spre înainte și apropiate; cobori în spatele capului, apoi întinzi brațele fără să deschizi coatele.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-express-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Full body rapid","focus":"Corp întreg în 30 de minute, cu superseturi","titlu":"Full body rapid · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · ~30 min, exerciții în perechi","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Express A): Luni\n- Ziua 2 (Express B): Miercuri\n- Ziua 3 (Express C): Vineri\n- Exercițiile merg în perechi (superset): faci primul, treci direct la al doilea, apoi pauza. Perechile lucrează mușchi diferiți, ca să nu pierzi din greutate (Iversen și colab., Sports Medicine 2021)."}],"sesiuni":[{"titlu":"Ziua 1: Express A","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"2 × 30-45s","pauza":"60 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Express B","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps (cablu, bară)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. La scripetele sus, bara dreaptă sau V, coatele lipite de corp; împingi bara în jos până la brațe întinse, fără să ridici coatele, și revii până la 90°.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (cablu)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"La scripetele jos cu bara dreaptă sau EZ, coatele fixe lângă corp; urci până la umeri, strângi 1 sec și cobori controlat până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Express C","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări statice (gantere)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. Un picior înainte, unul înapoi, la lățimea șoldurilor, gantere pe lângă corp; cobori drept în jos până când genunchiul din spate aproape atinge solul și urci fără să muți tălpile. Toate repetările pe un picior, apoi schimbi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat cu o mână (cablu)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/parte","pauza":"90 sec","indicatii":"La scripetele jos sau la mijloc, mânerul într-o mână; tragi cotul pe lângă corp spre șold, fără să rotești trunchiul, și lași brațul să se întindă complet la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pallof press (cablu)","muschi":"Core (anti-rotație), Oblici","tip":"kg","seturi_repetari":"2 × 10/parte","pauza":"15 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. În lateral față de scripete, mânerul la piept; împingi brațele drept înainte și ții 2 sec fără ca trunchiul să se rotească, apoi revii. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-core-15","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Abdomen acasă","focus":"","titlu":"Abdomen acasă","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Abdomen acasă","exercitii":[{"nr":1,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"30 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Crunch (la sol)","muschi":"Drept abdominal, Oblici","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"30 sec","indicatii":"Culcat pe spate, genunchii îndoiți, mâinile la tâmple fără să tragi de cap; ridici omoplații de pe sol rulând coastele spre bazin cu expirare, zona lombară rămâne pe sol, cobori încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"30 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (la sol)","muschi":"Spate (erectori spinali), Fesieri, Trapez mediu","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"30 sec","indicatii":"Culcat pe burtă, brațele întinse înainte, privirea în jos; ridici ușor brațele, pieptul și picioarele câțiva centimetri, strângând fesierii, ții 2 sec și cobori controlat, fără să dai capul pe spate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mountain climbers","muschi":"Core, Flexorii șoldului, Umeri, Sistem cardiovascular","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"30 sec","indicatii":"În poziția de flotare, mâinile sub umeri, corpul drept; aduci pe rând genunchii spre piept, într-un ritm susținut, fără să ridici bazinul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank cu atingerea umerilor","muschi":"Core (anti-rotație), Oblici, Umeri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"30 sec","indicatii":"În poziția de flotare, picioarele mai depărtate pentru stabilitate; atingi cu o mână umărul opus fără ca bazinul să se rotească, apoi schimbi mâna. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-core-sala","nr_zile":1,"antrenament":true,"tip":"Abdomen la sală","focus":"","titlu":"Abdomen la sală","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Abdomen la sală","exercitii":[{"nr":1,"exercitiu":"Roată abdominală (rollout)","muschi":"Drept abdominal, Core profund, Dorsali","tip":"rep","seturi_repetari":"3 × 6-10","pauza":"60 sec","indicatii":"Din genunchi, roata sub umeri, abdomenul și fesierii strânși; rulezi înainte doar cât spatele rămâne drept, fără să cadă zona lombară, și revii trăgând din abdomen.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ridicări de genunchi (atârnat)","muschi":"Drept abdominal inferior, Iliopsoas, Oblici","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Atârnat de bară cu umerii activi, fără balans; ridici genunchii spre piept rulând bazinul în sus, cobori controlat până la picioare întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pallof press (cablu)","muschi":"Core (anti-rotație), Oblici","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"45 sec","indicatii":"În lateral față de scripete, mânerul la piept; împingi brațele drept înainte și ții 2 sec fără ca trunchiul să se rotească, apoi revii. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Îngenuncheat, sfoara lângă frunte; rulezi coastele spre bazin expirând complet, șoldurile nu se mișcă; revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-fesieri-30","nr_zile":1,"antrenament":true,"tip":"Fesieri focus","focus":"","titlu":"Fesieri focus","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Fesieri focus","exercitii":[{"nr":1,"exercitiu":"Hip thrust (Smith)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90 sec","indicatii":"Bara pe bazin cu un burete, omoplații pe marginea băncii, tălpile la lățimea umerilor; împingi bazinul până la linie dreaptă umeri-genunchi, bărbia în piept, 1 sec sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Kickback fesieri (cablu)","muschi":"Fesieri (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12-15/picior","pauza":"45 sec","indicatii":"Trunchi aplecat la 45°, coloană neutră; du piciorul în spate și ușor spre exterior la 30-45°, strânge tare fesierul la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Abducții de șold (aparat)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Apleacă trunchiul înainte la 45°, deschidere largă, menține 1-2 secunde pe contracție maximă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-piept-triceps","nr_zile":1,"antrenament":true,"tip":"Piept + Triceps","focus":"","titlu":"Piept + Triceps","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Piept + Triceps","exercitii":[{"nr":1,"exercitiu":"Împins la piept (Smith)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Banca așezată ca bara să coboare pe mijlocul pieptului, omoplații strânși, tălpile pe sol; cobori controlat până atinge ușor pieptul, coatele la 45-60°, împingi până aproape de brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fluturări la piept (cablu, crossover)","muschi":"Pectorali mari, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Între scripeți, scripeții la înălțimea umerilor, un pas înainte, ușor aplecat; aduci mâinile în arc în fața pieptului cu coatele ușor îndoite, strângi 1 sec și revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flotări (greutatea corpului)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"2 × 8-15","pauza":"60 sec","indicatii":"Mâinile puțin mai larg de umeri, corpul o linie dreaptă de la cap la călcâie; cobori până aproape de sol cu coatele la 45° față de corp, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps (cablu, bară)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"La scripetele sus, bara dreaptă sau V, coatele lipite de corp; împingi bara în jos până la brațe întinse, fără să ridici coatele, și revii până la 90°.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Kickback triceps (ganteră)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"Sprijinit cu o mână și un genunchi pe bancă, brațul de lucru lipit de corp, paralel cu solul; întinzi cotul până la braț drept, ții 1 sec și revii fără să miști umărul.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-spate-biceps","nr_zile":1,"antrenament":true,"tip":"Spate + Brate","focus":"","titlu":"Spate + Brate","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Spate + Brate","exercitii":[{"nr":1,"exercitiu":"Tracțiuni la helcometru (priză îngustă)","muschi":"Dorsali mari, Biceps brahial, Romboizi","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Mânerul în V, palmele față în față, coapsele fixate; tragi mânerul spre partea de sus a pieptului coborând umerii și coatele pe lângă corp, revii până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat cu o mână (cablu)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/parte","pauza":"60-90 sec","indicatii":"La scripetele jos sau la mijloc, mânerul într-o mână; tragi cotul pe lângă corp spre șold, fără să rotești trunchiul, și lași brațul să se întindă complet la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pulldown cu brațele întinse (cablu)","muschi":"Dorsali mari, Triceps (capul lung), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"La scripetele sus, ușor aplecat din șold, brațele întinse cu coatele moi; cobori bara în arc până la coapse doar din umeri, fără să îndoi coatele, și revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (halteră)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"60-90 sec","indicatii":"În picioare, bara prinsă la lățimea umerilor cu palmele în sus, coatele lângă corp; urci bara doar din coate, fără să balansezi trunchiul, și cobori până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps concentrate (ganteră)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"2 × 10-12/braț","pauza":"45 sec","indicatii":"Așezat, cotul sprijinit pe interiorul coapsei; urci gantera spre umăr fără să miști cotul, strângi 1 sec și cobori încet până la braț întins.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-umeri","nr_zile":1,"antrenament":true,"tip":"Umeri","focus":"","titlu":"Umeri","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Umeri","exercitii":[{"nr":1,"exercitiu":"Presă pentru umeri (Arnold, gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Așezat cu spătar, gantere în fața umerilor cu palmele spre tine; împingi în sus rotind palmele înainte, până aproape de brațe întinse, și cobori pe același drum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe ușor flexate, condu mișcarea cu cotul până la nivelul umerilor; coborâre lentă 2-3 secunde, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ridicări frontale (gantere)","muschi":"Deltoid anterior, Pectorali (clavicular)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"În picioare, gantere în fața coapselor, coatele ușor îndoite; ridici brațele înainte până la nivelul umerilor, fără elan din spate, și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări pentru deltoidul posterior (gantere, aplecat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Aplecat aproape orizontal, gantere ușoare, coatele ușor îndoite; ridici brațele lateral până în linie cu umerii, fără elan.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări de umeri (halteră)","muschi":"Trapez superior, Antebraț (priză)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Bara în fața coapselor, brațele întinse; ridici umerii drept spre urechi, 1 sec sus, cobori complet; fără rotiri ale umerilor.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-brate","nr_zile":1,"antrenament":true,"tip":"Brațe","focus":"","titlu":"Brațe","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Brațe","exercitii":[{"nr":1,"exercitiu":"Flexii biceps (cablu)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"La scripetele jos cu bara dreaptă sau EZ, coatele fixe lângă corp; urci până la umeri, strângi 1 sec și cobori controlat până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii triceps deasupra capului (ganteră)","muschi":"Triceps (capul lung)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Gantera ținută cu ambele mâini deasupra capului, coatele spre înainte și apropiate; cobori în spatele capului, apoi întinzi brațele fără să deschizi coatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere, bancă înclinată)","muschi":"Biceps brahial (cap lung), Brahial","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Spatele și capul lipite de bancă, alungire musculară maximă la bază, flexie cu supinație completă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flotări la paralele (la bancă)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"rep","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"Mâinile pe marginea băncii, degetele spre înainte, spatele aproape de bancă; cobori până la 90° la coate, fără să lași umerii să urce spre urechi.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-picioare-sala","nr_zile":1,"antrenament":true,"tip":"Picioare la sală","focus":"","titlu":"Picioare la sală","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Picioare la sală","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni frontale (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Bara pe partea din față a umerilor, coatele sus și înainte, trunchiul cât mai vertical; cobori între genunchi cât poți cu spatele drept și călcâiele pe sol, urci cu coatele sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Presă de picioare (unilateral, aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10-12/picior","pauza":"90 sec","indicatii":"Un singur picior pe mijlocul platformei, celălalt pe sol sau pe cadru; cobori cât poți fără ca bazinul să se ridice de pe spătar și împingi din toată talpa, fără să blochezi genunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, bara coboară lipită de coapse și tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări statice (gantere)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Un picior înainte, unul înapoi, la lățimea șoldurilor, gantere pe lângă corp; cobori drept în jos până când genunchiul din spate aproape atinge solul și urci fără să muți tălpile. Toate repetările pe un picior, apoi schimbi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-picioare-acasa","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Picioare acasă","focus":"","titlu":"Picioare acasă","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Picioare acasă","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (un picior, ganteră)","muschi":"Femurali, Fesieri (gluteul mare, gluteul mijlociu), Core","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Gantera în mâna opusă piciorului de sprijin; împingi bazinul înapoi și ridici piciorul liber în spate, spatele drept, bazinul orizontal; urci strângând fesierul. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60-90 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pod fesier (ganteră)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Gantera ținută pe bazin cu ambele mâini; aceeași mișcare ca podul simplu: împingi din călcâie, 2 sec contracție sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (greutatea corpului)","muschi":"Gambe (gastrocnemian, solear)","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Pe marginea unei trepte, ținându-te de un perete; cobori călcâiele sub nivelul treptei pentru întinderea gambei, urci cât mai sus pe vârfuri, 1 sec sus.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-superior-acasa","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Trunchi superior acasă","focus":"","titlu":"Trunchi superior acasă","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Trunchi superior acasă","exercitii":[{"nr":1,"exercitiu":"Flotări (greutatea corpului)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60-90 sec","indicatii":"Mâinile puțin mai larg de umeri, corpul o linie dreaptă de la cap la călcâie; cobori până aproape de sol cu coatele la 45° față de corp, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat (bandă elastică)","muschi":"Spate mijlociu (Romboizi, Trapez mediu), Dorsali, Biceps","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Banda prinsă de un punct fix la înălțimea pieptului sau trecută pe sub tălpi; tragi capetele spre talie cu coatele pe lângă corp, strângi omoplații 1 sec și revii încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Culcat pe bancă, gantere deasupra pieptului cu palmele față în față, coatele ușor îndoite și fixe; deschizi brațele în arc până simți întinderea în piept, la nivelul umerilor, apoi strângi înapoi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"45 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-hiit-20","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"HIIT acasă","focus":"","titlu":"HIIT acasă","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"HIIT acasă","exercitii":[{"nr":1,"exercitiu":"Jumping jacks","muschi":"Sistem cardiovascular, Gambe, Umeri, Fesieri (gluteul mijlociu), Adductori","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Circuit: 30 sec lucru, 30 sec pauză, exercițiile pe rând, 4 runde. Sari depărtând picioarele și ridicând brațele deasupra capului, apoi revii; aterizezi ușor pe vârfuri. Fără sărituri: faci pas lateral pe rând cu fiecare picior.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (greutatea corpului)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"rep","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Picioarele la lățimea umerilor, vârfurile ușor spre exterior, brațele întinse înainte; cobori cu șoldurile înapoi și în jos, genunchii pe direcția vârfurilor și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Mountain climbers","muschi":"Core, Flexorii șoldului, Umeri, Sistem cardiovascular","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"În poziția de flotare, mâinile sub umeri, corpul drept; aduci pe rând genunchii spre piept, într-un ritm susținut, fără să ridici bazinul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări înapoi (greutatea corpului)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"rep","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Faci un pas mare înapoi și cobori până când genunchiul din spate aproape atinge solul; trunchiul drept, genunchiul din față deasupra tălpii; revii împingând din piciorul din față. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Burpees","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Pectorali, Triceps, Deltoid anterior, Core","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Din picioare cobori cu palmele pe sol, sari (sau pășești) cu picioarele în poziția de flotare, revii cu picioarele la mâini și te ridici, cu o săritură mică. Flotarea e opțională.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Sărituri cu coarda","muschi":"Sistem cardiovascular, Gambe","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Coarda rotită din încheieturi, coatele lângă corp; sărituri mici pe vârfuri, genunchii ușor îndoiți. Fără coardă, imiți mișcarea.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-mobilitate","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Mobility & Stretching","focus":"","titlu":"Mobility & Stretching","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Mobility & Stretching","exercitii":[{"nr":1,"exercitiu":"Pisica-cămila (în patrupedie)","muschi":"Erectori spinali, Spate (coloana toracică), Core","tip":"rep","seturi_repetari":"2 × 8","pauza":"15 sec","indicatii":"În patru labe, mâinile sub umeri, genunchii sub șolduri; rotunjești spatele vertebră cu vertebră cu expirare, apoi cobori pieptul și ridici privirea cu inspirare. Mișcare lentă, fără durere.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Rotații toracice (în patrupedie)","muschi":"Spate (coloana toracică), Oblici, Umeri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"15 sec","indicatii":"În patru labe, o mână la ceafă; rotești cotul spre mâna de sprijin, apoi deschizi spre tavan urmărindu-l cu privirea, bazinul nemișcat. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Întinderea flexorilor șoldului (fandare în genunchi)","muschi":"Flexorii șoldului (iliopsoas), Cvadriceps (drept femural), Fesieri","tip":"sec","seturi_repetari":"2 × 30s","pauza":"15 sec","indicatii":"Un genunchi pe sol (pe o pernă), celălalt picior în față la 90°; strângi fesierul piciorului din spate și împingi ușor bazinul înainte până simți întinderea în fața șoldului, trunchiul drept. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandare cu rotație (world's greatest stretch)","muschi":"Flexorii șoldului, Femurali, Spate (coloana toracică), Fesieri","tip":"rep","seturi_repetari":"2 × 5/parte","pauza":"15 sec","indicatii":"Fandare mare înainte, mâna de aceeași parte cu piciorul din față pe sol; cobori cotul spre gleznă, apoi rotești și ridici brațul spre tavan, privirea după mână. Revii și schimbi partea. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"15 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pod fesier (greutatea corpului)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"rep","seturi_repetari":"2 × 12","pauza":"15 sec","indicatii":"Culcat pe spate, tălpile aproape de fesieri; împinge din călcâie până la linie dreaptă umeri-șold-genunchi, strânge fesierii 2 sec sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-cardio-30","nr_zile":1,"antrenament":true,"tip":"Cardio moderat","focus":"","titlu":"Cardio moderat","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Cardio moderat","exercitii":[{"nr":1,"exercitiu":"Cardio ritmat (bandă)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"Înclinație 10-12%, viteză 4.5-5.5 km/h, pășește ferm pe toată talpa, menține trunchiul drept fără sprijin pe mânere (Zona 2 aerobică).","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Cardio ritmat (eliptică)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe, Umeri","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"Ritm în care poți vorbi în propoziții scurte (efort moderat), postura dreaptă, fără să te sprijini de mânere.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-cardio-intervale","nr_zile":1,"antrenament":true,"tip":"Cardio pe intervale","focus":"","titlu":"Cardio pe intervale","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Cardio pe intervale","exercitii":[{"nr":1,"exercitiu":"Cardio pe intervale (bicicletă)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"După 3-5 min ușor: 6-8 runde de 30 sec tare + 90 sec ușor, apoi 3 min liniștit. Nu în aceeași zi cu un antrenament greu de picioare.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-banda-2-zile","nr_zile":2,"nivel":"incepator","loc":"acasa","tip":"Bandă elastică acasă","focus":"Acasă sau în deplasare, doar cu benzi elastice","titlu":"Bandă elastică acasă · 2 zile pe săptămână","subtitlu":"2 sesiuni / săpt · Un set de benzi elastice (cu mânere și una mică)","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Bandă A): Luni sau Marți\n- Ziua 2 (Bandă B): Joi sau Vineri, la cel puțin 48h după Ziua 1\n- Benzile au rezistențe diferite (ușoară, medie, tare): când faci 15 repetări curate la toate seriile, treci la banda următoare sau scurtezi banda (ACSM: 2-3 zile pe săptămână, toate grupele mari)."}],"sesiuni":[{"titlu":"Ziua 1: Bandă A","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (bandă elastică)","muschi":"Cvadriceps, Fesieri, Adductori, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Calci pe bandă cu tălpile la lățimea umerilor și ții capetele la umeri; cobori cu șoldurile înapoi și genunchii pe direcția vârfurilor, urci împingând prin toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (bandă elastică)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Banda prinsă în spate la înălțimea pieptului (ușă, stâlp) sau trecută pe sub omoplați; împingi înainte până aproape de brațe întinse, coatele la 45°, revii încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat (bandă elastică)","muschi":"Spate mijlociu (Romboizi, Trapez mediu), Dorsali, Biceps","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Banda prinsă de un punct fix la înălțimea pieptului sau trecută pe sub tălpi; tragi capetele spre talie cu coatele pe lângă corp, strângi omoplații 1 sec și revii încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pod fesier (bandă elastică)","muschi":"Fesieri (gluteul mare și mijlociu), Femurali","tip":"rep","seturi_repetari":"2 × 15","pauza":"45 sec","indicatii":"Banda mică deasupra genunchilor, tălpile pe sol aproape de fesieri; ridici bazinul împingând genunchii ușor în afară, ții 1 secundă sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Desfaceri (bandă elastică)","muschi":"Deltoid posterior, Spate mijlociu (Romboizi, Trapez mediu)","tip":"rep","seturi_repetari":"2 × 15","pauza":"45 sec","indicatii":"Brațele întinse în fața pieptului, banda ținută la lățimea umerilor; tragi banda spre piept desfăcând brațele lateral și strângând omoplații, revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Bandă B","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (bandă elastică)","muschi":"Femurali, Fesieri, Lombari (erectori spinali)","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Calci pe bandă, genunchii ușor îndoiți; împingi șoldurile înapoi cu spatele drept până simți întinderea în femurali, revii strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pulldown (bandă elastică)","muschi":"Dorsali, Biceps, Spate mijlociu (Romboizi)","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Banda prinsă sus (ușă, bară); tragi coatele în jos spre coaste, cu pieptul sus și omoplații coborâți, revii controlat până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (bandă elastică)","muschi":"Deltoid anterior și lateral, Triceps, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Calci pe bandă, capetele la nivelul umerilor; împingi deasupra capului fără să arcuiești spatele, abdomenul strâns, cobori controlat la umeri.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Mers lateral (bandă elastică)","muschi":"Fesieri (gluteul mijlociu), Abductori","tip":"rep","seturi_repetari":"2 × 10/parte","pauza":"45 sec","indicatii":"Banda mică deasupra genunchilor sau la glezne, genunchii ușor îndoiți; faci pași laterali scurți păstrând banda întinsă tot timpul și trunchiul nemișcat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (bandă elastică)","muschi":"Biceps, Brahial, Antebrațe","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"Calci pe bandă, coatele lipite de corp; ridici palmele spre umeri fără să balansezi trunchiul, cobori încet până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (bandă elastică)","muschi":"Triceps","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"Banda prinsă sus (ușă) sau ținută cu o mână la piept; întinzi brațul în jos sau deasupra capului mișcând doar antebrațul, cotul rămâne fix.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-gantere-acasa-4-zile","nr_zile":4,"nivel":"intermediar","loc":"acasa","tip":"Acasă cu gantere, Upper/Lower","focus":"Acasă, cu gantere: trunchiul superior și picioarele pe zile separate","titlu":"Acasă cu gantere, Upper/Lower · 4 zile pe săptămână","subtitlu":"4 sesiuni / săpt · Gantere și o bancă sau un scaun stabil","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Picioare A): Luni\n- Ziua 2 (Superior A): Marți\n- Ziua 3 (Picioare B): Joi\n- Ziua 4 (Superior B): Vineri\n- Fiecare grupă de 2 ori pe săptămână, cu cel puțin 48h între ele (NSCA). Cu gantere fixe, crești întâi repetările până la capătul intervalului, apoi treci la ganterele următoare."}],"sesiuni":[{"titlu":"Ziua 1: Picioare A","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 8-10/picior","pauza":"60-90 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pod fesier (ganteră)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Gantera ținută pe bazin cu ambele mâini; aceeași mișcare ca podul simplu: împingi din călcâie, 2 sec contracție sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (un picior, ganteră)","muschi":"Gambe","tip":"kg","seturi_repetari":"3 × 12/picior","pauza":"45 sec","indicatii":"Pe un picior, cu vârful pe o treaptă și ganteră în mâna aceleiași părți; cobori călcâiul sub treaptă, urci cât de sus poți, 1 secundă sus. Cu cealaltă mână te ții.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"3 × 8/parte","pauza":"45 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Superior A","exercitii":[{"nr":1,"exercitiu":"Împins la piept la sol (gantere)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Pe spate, genunchii îndoiți; cobori ganterele până ating ușor solul cu tricepsul, coatele la 45°, apoi împingi deasupra pieptului. Bun acasă, fără bancă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pullover (ganteră)","muschi":"Dorsali, Pectorali, Triceps (capul lung)","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Pe spate (bancă sau sol), ganteră ținută cu ambele mâini deasupra pieptului; cobori în arc în spatele capului cu coatele ușor îndoite, până simți întinderea, și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps deasupra capului (ganteră)","muschi":"Triceps (capul lung)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Gantera ținută cu ambele mâini deasupra capului, coatele spre înainte și apropiate; cobori în spatele capului, apoi întinzi brațele fără să deschizi coatele.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Picioare B","exercitii":[{"nr":1,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60-90 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (un picior, ganteră)","muschi":"Femurali, Fesieri (gluteul mare, gluteul mijlociu), Core","tip":"kg","seturi_repetari":"3 × 8/picior","pauza":"60 sec","indicatii":"Gantera în mâna opusă piciorului de sprijin; împingi bazinul înapoi și ridici piciorul liber în spate, spatele drept, bazinul orizontal; urci strângând fesierul. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Genuflexiuni sumo (ganteră)","muschi":"Adductori, Fesieri (gluteul mare), Cvadriceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"60-90 sec","indicatii":"Picioarele mult mai larg de umeri, vârfurile la 30-45° spre exterior, gantera atârnă între picioare; cobori cu genunchii pe direcția vârfurilor și pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri, Cvadriceps","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Piciorul activ pe bancă, călcâiul apasă ferm, împinge exclusiv din piciorul superior fără elan de la sol; coborâre lentă 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fandări laterale (ganteră)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"kg","seturi_repetari":"2 × 8/parte","pauza":"60 sec","indicatii":"Gantera ținută la piept; pas larg în lateral, bazinul înapoi, genunchiul pe direcția vârfului, piciorul celălalt întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"2 × 20-30s/parte","pauza":"45 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 4: Superior B","exercitii":[{"nr":1,"exercitiu":"Flotări (greutatea corpului)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60 sec","indicatii":"Mâinile puțin mai larg de umeri, corpul o linie dreaptă de la cap la călcâie; cobori până aproape de sol cu coatele la 45° față de corp, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din aplecat (gantere)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Aplecat la 45° din șold, spatele drept, genunchii ușor îndoiți; tragi gantere spre șolduri cu coatele pe lângă corp, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (Arnold, gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10","pauza":"60-90 sec","indicatii":"Așezat cu spătar, gantere în fața umerilor cu palmele spre tine; împingi în sus rotind palmele înainte, până aproape de brațe întinse, și cobori pe același drum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări pentru deltoidul posterior (gantere, aplecat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Aplecat aproape orizontal, gantere ușoare, coatele ușor îndoite; ridici brațele lateral până în linie cu umerii, fără elan.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (gantere)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"45 sec","indicatii":"Brațe verticale, rotește palma spre tavan la urcare, menține coatele fixe fără a le împinge înainte; întindere completă la bază.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Kickback triceps (ganteră)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Sprijinit cu o mână și un genunchi pe bancă, brațul de lucru lipit de corp, paralel cu solul; întinzi cotul până la braț drept, ții 1 sec și revii fără să miști umărul.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-calistenie-3-zile","nr_zile":3,"nivel":"intermediar","loc":"acasa","tip":"Calistenie acasă","focus":"Fără echipament, pentru cine a trecut de exercițiile de bază","titlu":"Calistenie acasă · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Doar un scaun stabil și un perete","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Picioare unilateral): Luni\n- Ziua 2 (Superior + core): Miercuri\n- Ziua 3 (Circuit): Vineri\n- Fără greutăți, progresia vine din variante mai grele (picioarele mai sus, pe un picior), din tempo mai lent și din repetări în plus."}],"sesiuni":[{"titlu":"Ziua 1: Picioare unilateral","exercitii":[{"nr":1,"exercitiu":"Fandări bulgărești (greutatea corpului)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"rep","seturi_repetari":"3 × 10-12/picior","pauza":"60 sec","indicatii":"Piciorul din spate cu vârful pe un scaun, cel din față la un pas mare; cobori vertical până aproape de sol, genunchiul din față pe direcția vârfului, urci prin călcâi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni pe un picior (pe scaun)","muschi":"Cvadriceps, Fesieri (gluteul mijlociu), Core","tip":"rep","seturi_repetari":"3 × 6-8/picior","pauza":"60 sec","indicatii":"În fața unui scaun, pe un picior, celălalt întins înainte; cobori controlat până atingi scaunul, fără să te lași greu, și urci pe același picior. Brațele înainte pentru echilibru.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pod fesier (unilateral)","muschi":"Fesieri (gluteul mare, gluteul mijlociu), Femurali, Core","tip":"rep","seturi_repetari":"3 × 12/picior","pauza":"45 sec","indicatii":"Un picior întins sau ținut la piept, celălalt împinge din călcâi; bazinul rămâne orizontal, fără să cadă pe partea liberă. Toate repetările pe o parte, apoi pe cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări laterale (greutatea corpului)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"rep","seturi_repetari":"3 × 10/parte","pauza":"45 sec","indicatii":"Pas larg în lateral, șezi pe piciorul care a pășit cu bazinul înapoi, celălalt picior rămâne întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Genuflexiune izometrică la perete","muschi":"Cvadriceps, Fesieri","tip":"sec","seturi_repetari":"3 × 30-45s","pauza":"45 sec","indicatii":"Spatele lipit de perete, cobori până când coapsele sunt aproape paralele cu solul, genunchii deasupra gleznelor; ții poziția respirând normal.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (greutatea corpului)","muschi":"Gambe (gastrocnemian, solear)","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Pe marginea unei trepte, ținându-te de un perete; cobori călcâiele sub nivelul treptei pentru întinderea gambei, urci cât mai sus pe vârfuri, 1 sec sus.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Superior + core","exercitii":[{"nr":1,"exercitiu":"Flotări declinate (picioarele pe scaun)","muschi":"Pectorali (partea superioară), Deltoid anterior, Triceps, Core","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"60 sec","indicatii":"Vârfurile pe un scaun stabil, mâinile puțin mai larg de umeri; corpul drept, cobori pieptul spre sol cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări pike (greutatea corpului)","muschi":"Deltoid anterior, Triceps, Trapez superior","tip":"rep","seturi_repetari":"3 × 6-10","pauza":"60 sec","indicatii":"Din flotare, ridici bazinul ca un „V” întors; cobori creștetul spre sol între mâini îndoind coatele, împingi înapoi. Mai greu: picioarele pe un scaun.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ridicări Y-T-W (la sol)","muschi":"Trapez mediu și inferior, Deltoid posterior, Spate mijlociu (Romboizi)","tip":"rep","seturi_repetari":"3 × 5","pauza":"45 sec","indicatii":"Pe burtă, fruntea pe un prosop; ridici brațele pe rând în formă de Y, T și W, cu degetele mari în sus și omoplații strânși, câte 2 secunde sus. O repetare = Y + T + W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flotări diamant (greutatea corpului)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 6-10","pauza":"60 sec","indicatii":"Mâinile apropiate sub piept, degetele mari și arătătoarele formând un romb; cobori cu coatele lipite de corp, împingi. Mai ușor: din genunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Superman (la sol)","muschi":"Spate (erectori spinali), Fesieri, Trapez mediu","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Culcat pe burtă, brațele întinse înainte, privirea în jos; ridici ușor brațele, pieptul și picioarele câțiva centimetri, strângând fesierii, ții 2 sec și cobori controlat, fără să dai capul pe spate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hollow hold (la sol)","muschi":"Abdomen (drept abdominal), Flexorii șoldului","tip":"sec","seturi_repetari":"3 × 20-30s","pauza":"45 sec","indicatii":"Pe spate, lipești zona lombară de sol, ridici umerii și picioarele întinse câțiva centimetri; ții fără ca spatele să se dezlipească. Mai ușor: genunchii îndoiți.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Circuit","tip_orar":"Full body","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni cu săritură (greutatea corpului)","muschi":"Cvadriceps, Fesieri, Gambe","tip":"rep","seturi_repetari":"3 × 10","pauza":"","indicatii":"Circuit: exercițiile pe rând, fără pauză între ele; 90 sec pauză după fiecare rundă, 3 runde. Cobori într-o genuflexiune pe jumătate, sari exploziv în sus și aterizezi moale pe vârfuri, cu genunchii îndoiți, direct în următoarea repetare.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări (greutatea corpului)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"","indicatii":"Mâinile puțin mai larg de umeri, corpul o linie dreaptă de la cap la călcâie; cobori până aproape de sol cu coatele la 45° față de corp, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări cu săritură (greutatea corpului)","muschi":"Cvadriceps, Fesieri, Gambe","tip":"rep","seturi_repetari":"3 × 8/picior","pauza":"","indicatii":"Din fandare, sari și schimbi picioarele în aer, aterizezi moale în fandare pe celălalt picior, trunchiul drept. Mai ușor: fandări alternative fără săritură.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Plank cu atingerea umerilor","muschi":"Core (anti-rotație), Oblici, Umeri","tip":"rep","seturi_repetari":"3 × 10/parte","pauza":"","indicatii":"În poziția de flotare, picioarele mai depărtate pentru stabilitate; atingi cu o mână umărul opus fără ca bazinul să se rotească, apoi schimbi mâna. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mountain climbers","muschi":"Core, Flexorii șoldului, Umeri, Sistem cardiovascular","tip":"sec","seturi_repetari":"3 × 30s","pauza":"","indicatii":"În poziția de flotare, mâinile sub umeri, corpul drept; aduci pe rând genunchii spre piept, într-un ritm susținut, fără să ridici bazinul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Burpees","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Pectorali, Triceps, Deltoid anterior, Core","tip":"sec","seturi_repetari":"3 × 8","pauza":"90 sec","indicatii":"Din picioare cobori cu palmele pe sol, sari (sau pășești) cu picioarele în poziția de flotare, revii cu picioarele la mâini și te ridici, cu o săritură mică. Flotarea e opțională.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-fesieri-acasa-3-zile","nr_zile":3,"nivel":"intermediar","loc":"acasa","tip":"Fesieri acasă","focus":"Fesieri pe primul loc, acasă, cu gantere și bandă elastică","titlu":"Fesieri acasă · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Gantere, bandă elastică mică, o bancă sau un scaun","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Fesieri + cvadriceps): Luni\n- Ziua 2 (Superior + fesieri): Miercuri\n- Ziua 3 (Fesieri + femurali): Vineri\n- Fesierii lucrează 3 zile, din unghiuri diferite (genuflexiune, pod, balans de șold, pas lateral); trunchiul superior o zi, ca să rămână echilibrat."}],"sesiuni":[{"titlu":"Ziua 1: Fesieri + cvadriceps","exercitii":[{"nr":1,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 8-10/picior","pauza":"90 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (goblet, ganteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Gantera ținută vertical la piept, coatele în jos; cobori între genunchi cu pieptul sus și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pod fesier (ganteră)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Gantera ținută pe bazin cu ambele mâini; aceeași mișcare ca podul simplu: împingi din călcâie, 2 sec contracție sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up pe bancă (gantere)","muschi":"Fesieri, Cvadriceps","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Piciorul activ pe bancă, călcâiul apasă ferm, împinge exclusiv din piciorul superior fără elan de la sol; coborâre lentă 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mers lateral (bandă elastică)","muschi":"Fesieri (gluteul mijlociu), Abductori","tip":"rep","seturi_repetari":"3 × 10/parte","pauza":"45 sec","indicatii":"Banda mică deasupra genunchilor sau la glezne, genunchii ușor îndoiți; faci pași laterali scurți păstrând banda întinsă tot timpul și trunchiul nemișcat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Superior + fesieri","exercitii":[{"nr":1,"exercitiu":"Împins la piept la sol (gantere)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pe spate, genunchii îndoiți; cobori ganterele până ating ușor solul cu tricepsul, coatele la 45°, apoi împingi deasupra pieptului. Bun acasă, fără bancă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Desfaceri (bandă elastică)","muschi":"Deltoid posterior, Spate mijlociu (Romboizi, Trapez mediu)","tip":"rep","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Brațele întinse în fața pieptului, banda ținută la lățimea umerilor; tragi banda spre piept desfăcând brațele lateral și strângând omoplații, revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pod fesier (bandă elastică)","muschi":"Fesieri (gluteul mare și mijlociu), Femurali","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Banda mică deasupra genunchilor, tălpile pe sol aproape de fesieri; ridici bazinul împingând genunchii ușor în afară, ții 1 secundă sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Fesieri + femurali","tip_orar":"Fesieri","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pod fesier (unilateral)","muschi":"Fesieri (gluteul mare, gluteul mijlociu), Femurali, Core","tip":"rep","seturi_repetari":"3 × 10-12/picior","pauza":"60 sec","indicatii":"Un picior întins sau ținut la piept, celălalt împinge din călcâi; bazinul rămâne orizontal, fără să cadă pe partea liberă. Toate repetările pe o parte, apoi pe cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Îndreptări românești (un picior, ganteră)","muschi":"Femurali, Fesieri (gluteul mare, gluteul mijlociu), Core","tip":"kg","seturi_repetari":"3 × 8/picior","pauza":"60 sec","indicatii":"Gantera în mâna opusă piciorului de sprijin; împingi bazinul înapoi și ridici piciorul liber în spate, spatele drept, bazinul orizontal; urci strângând fesierul. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fandări laterale (ganteră)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"kg","seturi_repetari":"2 × 8/parte","pauza":"60 sec","indicatii":"Gantera ținută la piept; pas larg în lateral, bazinul înapoi, genunchiul pe direcția vârfului, piciorul celălalt întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Superman (la sol)","muschi":"Spate (erectori spinali), Fesieri, Trapez mediu","tip":"rep","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Culcat pe burtă, brațele întinse înainte, privirea în jos; ridici ușor brațele, pieptul și picioarele câțiva centimetri, strângând fesierii, ții 2 sec și cobori controlat, fără să dai capul pe spate.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-cardio-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Forță + cardio","focus":"Forță și condiție fizică în aceeași ședință","titlu":"Forță + cardio · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · 4-5 exerciții de forță, apoi 15-20 min cardio","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Forță + cardio A): Luni\n- Ziua 2 (Forță + cardio B): Miercuri\n- Ziua 3 (Forță + cardio C): Vineri\n- Forța întâi, cardio la final, ca să nu obosești înainte de greutăți. 3 × 15-20 min de cardio ajung la jumătate din cele 150 de minute pe săptămână recomandate de ACSM; restul, mers sau alt cardio în zilele libere."}],"sesiuni":[{"titlu":"Ziua 1: Forță + cardio A","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (Smith)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Bara pe bazin cu un burete, omoplații pe marginea băncii, tălpile la lățimea umerilor; împingi bazinul până la linie dreaptă umeri-genunchi, bărbia în piept, 1 sec sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Cardio pe intervale (bicicletă)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"După 3-5 min ușor: 6-8 runde de 30 sec tare + 90 sec ușor, apoi 3 min liniștit. Nu în aceeași zi cu un antrenament greu de picioare.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Forță + cardio B","exercitii":[{"nr":1,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 10","pauza":"90 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni la helcometru (priză îngustă)","muschi":"Dorsali mari, Biceps brahial, Romboizi","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Mânerul în V, palmele față în față, coapsele fixate; tragi mânerul spre partea de sus a pieptului coborând umerii și coatele pe lângă corp, revii până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări în mers (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60-90 sec","indicatii":"Pas generos, unghi de 90° la genunchi, trunchi ușor aplecat în față, împinge puternic în călcâi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Cardio ritmat (eliptică)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe, Umeri","tip":"min","seturi_repetari":"20 min","pauza":"","indicatii":"Ritm în care poți vorbi în propoziții scurte (efort moderat), postura dreaptă, fără să te sprijini de mânere.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Forță + cardio C","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat cu o mână (cablu)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/parte","pauza":"60 sec","indicatii":"La scripetele jos sau la mijloc, mânerul într-o mână; tragi cotul pe lângă corp spre șold, fără să rotești trunchiul, și lași brațul să se întindă complet la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Flotări (mâinile pe bancă)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"60 sec","indicatii":"Mâinile pe marginea băncii puțin mai larg de umeri, corpul o linie dreaptă; cobori pieptul la bancă cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Kettlebell swing","muschi":"Fesieri (gluteul mare), Femurali, Erectori spinali, Core, Antebraț (priză)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Mișcare din șold, nu genuflexiune: kettlebell-ul trece printre picioare cu spatele drept, apoi împingi bazinul înainte exploziv; brațele doar ghidează, până la nivelul pieptului.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"2 × 30-45s","pauza":"45 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Cardio pe intervale (aparat de vâslit)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Dorsali, Spate mijlociu, Femurali, Biceps, Core","tip":"min","seturi_repetari":"12-15 min","pauza":"","indicatii":"După 3-5 min ușor: 8 runde de 30 sec tare + 90 sec ușor. Împingi întâi din picioare, apoi tragi cu brațele spre abdomen.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-ppl-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Push-Pull-Legs","focus":"Împins, tras și picioare, fiecare cu ziua lui","titlu":"Push-Pull-Legs · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Halteră, gantere, cabluri și aparate","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Push): Luni\n- Ziua 2 (Pull): Miercuri\n- Ziua 3 (Legs): Vineri\n- Fiecare grupă o dată pe săptămână, cu mai multe serii pe ședință. Exercițiul mare al zilei e primul, cu pauze mai lungi (2-3 min) și repetări puține; restul, 8-15 repetări."}],"sesiuni":[{"titlu":"Ziua 1: Push","exercitii":[{"nr":1,"exercitiu":"Împins la piept (halteră)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Omoplații strânși și coborâți, tălpile pe sol; cobori bara pe mijlocul pieptului cu coatele la 45-70°, împingi în linie ușor spre umeri. Cu partener la seriile grele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45-60 sec","indicatii":"Brațe ușor flexate, condu mișcarea cu cotul până la nivelul umerilor; coborâre lentă 2-3 secunde, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flotări la paralele (la bancă)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Mâinile pe marginea băncii, degetele spre înainte, spatele aproape de bancă; cobori până la 90° la coate, fără să lași umerii să urce spre urechi.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Pull","exercitii":[{"nr":1,"exercitiu":"Ramat T-bar (aparat)","muschi":"Spate (Dorsali, Romboizi), Trapez mediu, Biceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Pieptul sprijinit (dacă aparatul are suport) sau spatele drept la 45°; tragi mânerele spre abdomen strângând omoplații, cobori până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni (asistate, aparat)","muschi":"Dorsali mari, Biceps brahial, Romboizi","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Genunchii pe platformă, priză puțin peste lățimea umerilor; tragi pieptul spre bară ducând coatele în jos, cobori complet controlat. Greutatea pusă ajută: cu cât e mai mică, cu atât e mai greu.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"60-90 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (halteră)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"60 sec","indicatii":"În picioare, bara prinsă la lățimea umerilor cu palmele în sus, coatele lângă corp; urci bara doar din coate, fără să balansezi trunchiul, și cobori până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii ciocan (cablu, sfoară)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"La scripetele jos cu sfoara, palmele față în față; urci cu coatele fixe lângă corp și cobori încet.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Legs","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori, Core","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Bara pe trapez, respiri adânc și strângi abdomenul înainte de fiecare repetare; cobori cel puțin la paralel cu genunchii pe direcția vârfurilor, urci cu pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, bara coboară lipită de coapse și tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Evită balansul; inițiază mișcarea basculând bazinul spre piept, coborâre lentă și controlată a picioarelor.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-upper-lower-avansat-4-zile","nr_zile":4,"nivel":"avansat","tip":"Upper/Lower avansat","focus":"O zi de forță și una de volum pentru fiecare jumătate a corpului","titlu":"Upper/Lower avansat · 4 zile pe săptămână","subtitlu":"4 sesiuni / săpt · Halteră, gantere, cabluri și aparate","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Lower forță): Luni\n- Ziua 2 (Upper forță): Marți\n- Ziua 3 (Lower volum): Joi\n- Ziua 4 (Upper volum): Vineri\n- Zilele de forță: puține repetări (4-6) cu greutate mare și pauze lungi; zilele de volum: 8-15 repetări cu pauze mai scurte. Avansații au nevoie de ambele (ACSM: 1-6 repetări pentru forță, 6-12 pentru masă)."}],"sesiuni":[{"titlu":"Ziua 1: Lower forță","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori, Core","tip":"kg","seturi_repetari":"4 × 4-6","pauza":"3 min","indicatii":"Bara pe trapez, respiri adânc și strângi abdomenul înainte de fiecare repetare; cobori cel puțin la paralel cu genunchii pe direcția vârfurilor, urci cu pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (halteră)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Hip hinge strict, împinge șoldul în spate, genunchi ușor flexați, bara coboară lipită de coapse și tibii, contracție voluntară a fesierilor la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 8/picior","pauza":"90 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Femurali (biceps femural, semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"60-90 sec","indicatii":"Burete pe treimea inferioară a gambei, bazin lipit pe bancă; flexie puternică cu 1 sec pauză, tempo de coborâre de 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări pe vârfuri (aparat)","muschi":"Gambe (Gastrocnemian, Solear)","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"60 sec","indicatii":"Coborâre completă sub nivelul treptei, pauză 1 sec jos, contracție maximă 1 sec sus pe degetul mare.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Roată abdominală (rollout)","muschi":"Drept abdominal, Core profund, Dorsali","tip":"rep","seturi_repetari":"3 × 8-10","pauza":"60 sec","indicatii":"Din genunchi, roata sub umeri, abdomenul și fesierii strânși; rulezi înainte doar cât spatele rămâne drept, fără să cadă zona lombară, și revii trăgând din abdomen.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Upper forță","exercitii":[{"nr":1,"exercitiu":"Împins la piept (halteră)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"4 × 4-6","pauza":"3 min","indicatii":"Omoplații strânși și coborâți, tălpile pe sol; cobori bara pe mijlocul pieptului cu coatele la 45-70°, împingi în linie ușor spre umeri. Cu partener la seriile grele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Tracțiuni (cu greutate)","muschi":"Dorsali, Biceps, Spate mijlociu (Romboizi)","tip":"kg","seturi_repetari":"4 × 5-8","pauza":"2-3 min","indicatii":"Greutate la centură sau ganteră între glezne; din atârnat complet, tragi până trece bărbia de bară, fără balans, cobori controlat. Doar după 8+ tracțiuni curate fără greutate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (halteră)","muschi":"Deltoid (anterior, lateral), Triceps, Core","tip":"kg","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"În picioare, bara pe claviculă, fesierii și abdomenul strânși; împingi bara drept în sus trecând capul ușor înainte sub ea, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Împins cu priză îngustă (halteră)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 8","pauza":"90 sec","indicatii":"Mâinile la lățimea umerilor, omoplații strânși; cobori bara pe partea de jos a pieptului cu coatele aproape de corp, împingi până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (gantere, bancă înclinată)","muschi":"Biceps brahial (cap lung), Brahial","tip":"kg","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Spatele și capul lipite de bancă, alungire musculară maximă la bază, flexie cu supinație completă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Lower volum","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni frontale (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Bara pe partea din față a umerilor, coatele sus și înainte, trunchiul cât mai vertical; cobori între genunchi cât poți cu spatele drept și călcâiele pe sol, urci cu coatele sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpile la lățimea umerilor, tibiile verticale sus, bărbia în piept; 1 sec contracție maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (unilateral, aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10-12/picior","pauza":"60-90 sec","indicatii":"Un singur picior pe mijlocul platformei, celălalt pe sol sau pe cadru; cobori cât poți fără ca bazinul să se ridice de pe spătar și împingi din toată talpa, fără să blochezi genunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank Copenhaga","muschi":"Adductori, Oblici, Core","tip":"sec","seturi_repetari":"3 × 20-30s/parte","pauza":"45 sec","indicatii":"Plank lateral pe antebraț, piciorul de sus pe o bancă (de la genunchi, mai ușor, sau de la gleznă); ridici bazinul în linie dreaptă și ții. Pe ambele părți.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 4: Upper volum","exercitii":[{"nr":1,"exercitiu":"Împins pe bancă înclinată (gantere)","muschi":"Pectorali mari (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90 sec","indicatii":"Omoplații fixați pe bancă, coatele la 45-60° față de trunchi, coborâre controlată până la piept, împinge fără a desprinde umerii la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fluturări la piept (cablu, crossover)","muschi":"Pectorali mari, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Între scripeți, scripeții la înălțimea umerilor, un pas înainte, ușor aplecat; aduci mâinile în arc în fața pieptului cu coatele ușor îndoite, strângi 1 sec și revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"4 × 12-20","pauza":"45 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps (cablu, sfoară)","muschi":"Triceps brahial (toate capetele)","tip":"kg","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Coatele lipite de trunchi și imobilizate, extinde complet în jos depărtând sfoara spre exterior la final; blochează tricepsul 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-full-body-avansat-3-zile","nr_zile":3,"nivel":"avansat","tip":"Full body avansat","focus":"Tot corpul de 3 ori, cu o zi grea, una medie și una de volum","titlu":"Full body avansat · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Halteră, gantere, cabluri și aparate","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Greu): Luni\n- Ziua 2 (Mediu): Miercuri\n- Ziua 3 (Volum): Vineri\n- Intensitatea se schimbă de la o zi la alta (periodizare ondulatorie, NSCA): ziua grea 5 repetări, ziua medie 6-10, ziua de volum 10-15. Pentru avansații care au doar 3 zile."}],"sesiuni":[{"titlu":"Ziua 1: Greu","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3 min","indicatii":"Bara pe trapez, respiri adânc și strângi abdomenul înainte de fiecare repetare; cobori cel puțin la paralel cu genunchii pe direcția vârfurilor, urci cu pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (halteră)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"4 × 5","pauza":"3 min","indicatii":"Omoplații strânși și coborâți, tălpile pe sol; cobori bara pe mijlocul pieptului cu coatele la 45-70°, împingi în linie ușor spre umeri. Cu partener la seriile grele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 6","pauza":"2 min","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"3 × 8","pauza":"90 sec","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpile la lățimea umerilor, tibiile verticale sus, bărbia în piept; 1 sec contracție maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări de picioare (paralele)","muschi":"Drept abdominal inferior, Iliopsoas","tip":"rep","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Evită balansul; inițiază mișcarea basculând bazinul spre piept, coborâre lentă și controlată a picioarelor.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Mediu","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Femurali, Cvadriceps, Dorsali, Trapez, Antebraț (priză)","tip":"kg","seturi_repetari":"3 × 5","pauza":"3 min","indicatii":"Picioarele la lățimea șoldurilor, bara deasupra mijlocului tălpii, aproape de tibii, privire neutră, abdomenul strâns; împingi podeaua cu toată talpa și strângi fesierii sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Presă pentru umeri (halteră)","muschi":"Deltoid (anterior, lateral), Triceps, Core","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"În picioare, bara pe claviculă, fesierii și abdomenul strânși; împingi bara drept în sus trecând capul ușor înainte sub ea, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni (greutatea corpului)","muschi":"Dorsali mari, Biceps brahial, Romboizi, Core","tip":"rep","seturi_repetari":"4 × 6-10","pauza":"2 min","indicatii":"Pornești din atârnat cu brațele întinse și umerii activi, urci până trece bărbia de bară, fără balans; dacă nu ies toate repetările, termini cu varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări în mers (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Pas generos, unghi de 90° la genunchi, trunchi ușor aplecat în față, împinge puternic în călcâi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flotări la paralele (paralele)","muschi":"Pectorali (inferior), Triceps, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Pornești cu brațele întinse, umerii jos; cobori până la 90° la coate cu trunchiul ușor înclinat înainte, urci fără balans. Dacă nu ies, varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pallof press (cablu)","muschi":"Core (anti-rotație), Oblici","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"45 sec","indicatii":"În lateral față de scripete, mânerul la piept; împingi brațele drept înainte și ții 2 sec fără ca trunchiul să se rotească, apoi revii. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Volum","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni frontale (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 10","pauza":"2 min","indicatii":"Bara pe partea din față a umerilor, coatele sus și înainte, trunchiul cât mai vertical; cobori între genunchi cât poți cu spatele drept și călcâiele pe sol, urci cu coatele sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (halteră)","muschi":"Pectorali (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 10","pauza":"90 sec","indicatii":"Banca la 30°, omoplații strânși; cobori bara sub claviculă, coatele la 45-60°, împingi fără să desprinzi umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat T-bar (aparat)","muschi":"Spate (Dorsali, Romboizi), Trapez mediu, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pieptul sprijinit (dacă aparatul are suport) sau spatele drept la 45°; tragi mânerele spre abdomen strângând omoplații, cobori până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 12","pauza":"90 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fluturări laterale (cablu)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Brațe ușor flexate, condu mișcarea cu cotul până la nivelul umerilor; coborâre lentă 2-3 secunde, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (cablu)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"La scripetele jos cu bara dreaptă sau EZ, coatele fixe lângă corp; urci până la umeri, strângi 1 sec și cobori controlat până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Extensii triceps (cablu, bară)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. La scripetele sus, bara dreaptă sau V, coatele lipite de corp; împingi bara în jos până la brațe întinse, fără să ridici coatele, și revii până la 90°.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-avansat-4-zile","nr_zile":4,"nivel":"avansat","tip":"Forță avansat","focus":"Genuflexiuni, împins, îndreptări și presă: câte o zi fiecare","titlu":"Forță avansat · 4 zile pe săptămână","subtitlu":"4 sesiuni / săpt · Halteră, rastel de genuflexiuni, aparate","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Genuflexiuni): Luni\n- Ziua 2 (Împins): Marți\n- Ziua 3 (Îndreptări): Joi\n- Ziua 4 (Presă): Vineri\n- Primul exercițiu e cel principal: 3-5 repetări grele, cu 3-5 minute pauză (NSCA: forța cere sub 6 repetări și pauze lungi). Restul ajută exercițiul principal, cu 6-12 repetări. Doar cu tehnica deja sigură."}],"sesiuni":[{"titlu":"Ziua 1: Genuflexiuni","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (halteră)","muschi":"Cvadriceps, Fesieri (gluteul mare), Adductori, Core","tip":"kg","seturi_repetari":"5 × 3-5","pauza":"3-5 min","indicatii":"Bara pe trapez, respiri adânc și strângi abdomenul înainte de fiecare repetare; cobori cel puțin la paralel cu genunchii pe direcția vârfurilor, urci cu pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni cu pauză (halteră)","muschi":"Cvadriceps, Fesieri, Adductori, Core","tip":"kg","seturi_repetari":"3 × 4","pauza":"3 min","indicatii":"Ca genuflexiunea cu halteră, dar ții 2 secunde jos, cu tot corpul încordat, fără să te relaxezi, apoi urci exploziv. Cu 10-20% mai ușor decât genuflexiunea obișnuită.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Flexii femurali (aparat, culcat)","muschi":"Femurali (biceps femural, semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Burete pe treimea inferioară a gambei, bazin lipit pe bancă; flexie puternică cu 1 sec pauză, tempo de coborâre de 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ridicări de genunchi (atârnat)","muschi":"Drept abdominal inferior, Iliopsoas, Oblici","tip":"rep","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Atârnat de bară cu umerii activi, fără balans; ridici genunchii spre piept rulând bazinul în sus, cobori controlat până la picioare întinse.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Împins","exercitii":[{"nr":1,"exercitiu":"Împins la piept (halteră)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"5 × 3-5","pauza":"3-5 min","indicatii":"Omoplații strânși și coborâți, tălpile pe sol; cobori bara pe mijlocul pieptului cu coatele la 45-70°, împingi în linie ușor spre umeri. Cu partener la seriile grele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins cu priză îngustă (halteră)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"kg","seturi_repetari":"3 × 5-6","pauza":"3 min","indicatii":"Mâinile la lățimea umerilor, omoplații strânși; cobori bara pe partea de jos a pieptului cu coatele aproape de corp, împingi până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat din șezut (cablu, mâner V)","muschi":"Spate mijlociu (Romboid, Trapez mediu), Dorsali, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Pieptul sus, spatele drept, trage mânerele spre abdomenul inferior, umerii coborâți departe de urechi, strânge omoplații 1 sec la contracție.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps din culcat (bară EZ)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Culcat pe bancă, bara deasupra umerilor; îndoi doar coatele și cobori bara spre frunte sau puțin în spatele capului, coatele rămân îndreptate spre tavan.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Îndreptări","exercitii":[{"nr":1,"exercitiu":"Îndreptări (halteră)","muschi":"Lanț posterior complet, Fesieri, Femurali, Cvadriceps, Dorsali, Trapez, Antebraț (priză)","tip":"kg","seturi_repetari":"5 × 3","pauza":"3-5 min","indicatii":"Picioarele la lățimea șoldurilor, bara deasupra mijlocului tălpii, aproape de tibii, privire neutră, abdomenul strâns; împingi podeaua cu toată talpa și strângi fesierii sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Good morning (halteră)","muschi":"Femurali, Erectori spinali, Fesieri","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Bară ușoară pe trapez, genunchii ușor îndoiți; împingi bazinul înapoi cu spatele drept până la aproape orizontal sau până simți întinderea, urci din șold.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Tracțiuni (cu greutate)","muschi":"Dorsali, Biceps, Spate mijlociu (Romboizi)","tip":"kg","seturi_repetari":"3 × 5-6","pauza":"2-3 min","indicatii":"Greutate la centură sau ganteră între glezne; din atârnat complet, tragi până trece bărbia de bară, fără balans, cobori controlat. Doar după 8+ tracțiuni curate fără greutate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hiperextensii (cu disc)","muschi":"Lanț posterior (Fesieri, Erectori spinali, Femurali)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Discul ținut la piept; pentru fesieri: spatele ușor rotunjit, vârfurile spre exterior și urci strângând fesierii, fără să treci de linia dreaptă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Mers cu greutăți (gantere)","muschi":"Trapez, Antebraț (priză), Core, Fesieri","tip":"kg","seturi_repetari":"3 × 30-40s","pauza":"90 sec","indicatii":"Gantere grele în mâini, umerii jos și înapoi, trunchiul drept; pași scurți și controlați, fără să te apleci într-o parte.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 4: Presă","exercitii":[{"nr":1,"exercitiu":"Presă pentru umeri (halteră)","muschi":"Deltoid (anterior, lateral), Triceps, Core","tip":"kg","seturi_repetari":"5 × 3-5","pauza":"3 min","indicatii":"În picioare, bara pe claviculă, fesierii și abdomenul strânși; împingi bara drept în sus trecând capul ușor înainte sub ea, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins pe bancă înclinată (halteră)","muschi":"Pectorali (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"Banca la 30°, omoplații strânși; cobori bara sub claviculă, coatele la 45-60°, împingi fără să desprinzi umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cablu, sfoară)","muschi":"Deltoid posterior, Rotatori externi, Trapez","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Scripete la nivelul ochilor, trage spre tâmple separând sfoara și rotind umerii extern; coatele la înălțimea umerilor, contracție 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii biceps (halteră)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"60 sec","indicatii":"În picioare, bara prinsă la lățimea umerilor cu palmele în sus, coatele lângă corp; urci bara doar din coate, fără să balansezi trunchiul, și cobori până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-ppl-upper-lower-5-zile","nr_zile":5,"nivel":"avansat","tip":"Push-Pull-Legs + Upper/Lower","focus":"Fiecare grupă de 2 ori pe săptămână, în 5 zile","titlu":"Push-Pull-Legs + Upper/Lower · 5 zile pe săptămână","subtitlu":"5 sesiuni / săpt · Halteră, gantere, cabluri și aparate","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Push): Luni\n- Ziua 2 (Pull): Marți\n- Ziua 3 (Legs): Miercuri\n- Ziua 4 (Upper): Vineri\n- Ziua 5 (Lower): Sâmbătă\n- Primele trei zile, volum (8-15 repetări); ultimele două, mai grele (5-8 repetări). Joi și duminică, pauză."}],"sesiuni":[{"titlu":"Ziua 1: Push","exercitii":[{"nr":1,"exercitiu":"Împins la piept (gantere)","muschi":"Pectorali mari, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Omoplații retrași și fixați pe bancă, coatele la 45-60°, coborâre controlată până la piept, împinge controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Presă pentru umeri (aparat)","muschi":"Deltoid anterior & lateral, Triceps","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Coatele orientate la 30-45° înainte în plan scapular, împinge controlat fără blocarea coatelor, coborâre lentă 2-3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fluturări la piept (aparat)","muschi":"Pectoral mare (izolare & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Coate ușor îndoite la 10-15° și blocate în acel unghi, apropie conducând cu coatele, 1 sec contracție izometrică.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"45 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps (cablu, bară)","muschi":"Triceps (toate capetele)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Superset cu exercițiul următor: treci la el fără pauză. La scripetele sus, bara dreaptă sau V, coatele lipite de corp; împingi bara în jos până la brațe întinse, fără să ridici coatele, și revii până la 90°.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Extensii triceps deasupra capului (ganteră)","muschi":"Triceps (capul lung)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Gantera ținută cu ambele mâini deasupra capului, coatele spre înainte și apropiate; cobori în spatele capului, apoi întinzi brațele fără să deschizi coatele.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Pull","exercitii":[{"nr":1,"exercitiu":"Tracțiuni (greutatea corpului)","muschi":"Dorsali mari, Biceps brahial, Romboizi, Core","tip":"rep","seturi_repetari":"4 × 6-10","pauza":"2 min","indicatii":"Pornești din atârnat cu brațele întinse și umerii activi, urci până trece bărbia de bară, fără balans; dacă nu ies toate repetările, termini cu varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pulldown cu brațele întinse (cablu)","muschi":"Dorsali mari, Triceps (capul lung), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"La scripetele sus, ușor aplecat din șold, brațele întinse cu coatele moi; cobori bara în arc până la coapse doar din umeri, fără să îndoi coatele, și revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări pentru deltoidul posterior (aparat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Pieptul pe spătar, mânerele la înălțimea umerilor; deschizi brațele larg, cu coatele ușor îndoite, până în linie cu corpul, fără să ridici umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps (gantere, bancă înclinată)","muschi":"Biceps brahial (cap lung), Brahial","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Spatele și capul lipite de bancă, alungire musculară maximă la bază, flexie cu supinație completă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări de umeri (halteră)","muschi":"Trapez superior, Antebraț (priză)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Bara în fața coapselor, brațele întinse; ridici umerii drept spre urechi, 1 sec sus, cobori complet; fără rotiri ale umerilor.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Legs","exercitii":[{"nr":1,"exercitiu":"Hack squat (aparat)","muschi":"Cvadriceps, Fesieri (gluteul mare)","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Spatele lipit de spătar, tălpile la lățimea umerilor pe mijlocul platformei; cobori cât poți cu călcâiele pe platformă, urci fără să blochezi genunchii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări în mers (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"90 sec","indicatii":"Pas generos, unghi de 90° la genunchi, trunchi ușor aplecat în față, împinge puternic în călcâi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Extensii picioare (aparat)","muschi":"Cvadriceps (izolare)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, blocare 1 secundă la vârf, mișcare controlată la coborâre.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii femurali (aparat, șezut)","muschi":"Femurali (semitendinos, semimembranos)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Burete pe treimea inferioară a gambei, bazinul lipit de bancă; flexie explozivă, pauză 1 sec la contracție, revenire lentă în 3 secunde.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ridicări pe vârfuri (aparat, șezut)","muschi":"Gambe (solear), Gastrocnemian","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"45 sec","indicatii":"Suportul pe coapse aproape de genunchi, vârfurile pe treaptă; cobori călcâiele cât permite glezna, 1 sec jos, urci cât mai sus.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 4: Upper","exercitii":[{"nr":1,"exercitiu":"Împins pe bancă înclinată (halteră)","muschi":"Pectorali (clavicular), Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"Banca la 30°, omoplații strânși; cobori bara sub claviculă, coatele la 45-60°, împingi fără să desprinzi umerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat din aplecat (halteră)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Erectori spinali","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"Trunchiul la 30-45° deasupra orizontalei, spatele drept și abdomenul strâns; tragi bara spre buric, coatele pe lângă corp, fără să ridici trunchiul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (Arnold, gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 10","pauza":"90 sec","indicatii":"Așezat cu spătar, gantere în fața umerilor cu palmele spre tine; împingi în sus rotind palmele înainte, până aproape de brațe întinse, și cobori pe același drum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Tracțiuni la helcometru (priză îngustă)","muschi":"Dorsali mari, Biceps brahial, Romboizi","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Mânerul în V, palmele față în față, coapsele fixate; tragi mânerul spre partea de sus a pieptului coborând umerii și coatele pe lângă corp, revii până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flotări la paralele (paralele)","muschi":"Pectorali (inferior), Triceps, Deltoid anterior","tip":"rep","seturi_repetari":"2 × 8-12","pauza":"90 sec","indicatii":"Pornești cu brațele întinse, umerii jos; cobori până la 90° la coate cu trunchiul ușor înclinat înainte, urci fără balans. Dacă nu ies, varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 5: Lower","exercitii":[{"nr":1,"exercitiu":"Îndreptări sumo (halteră)","muschi":"Fesieri, Adductori, Cvadriceps, Femurali, Lombari (erectori spinali)","tip":"kg","seturi_repetari":"4 × 5-6","pauza":"3 min","indicatii":"Tălpile larg, vârfurile în afară, prinzi bara între genunchi; pieptul sus și spatele drept, împingi podeaua cu genunchii în afară până te îndrepți complet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (halteră)","muschi":"Fesieri (gluteul mare), Femurali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Burete gros pe bazin, sprijin pe omoplați la marginea băncii, tălpile la lățimea umerilor, tibiile verticale sus, bărbia în piept; 1 sec contracție maximă la vârf.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Genuflexiuni (Smith)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Picioarele puțin peste lățimea umerilor, vârfuri la 15-30°, coborâre controlată 3 secunde sub paralel, pieptul sus, coloană neutră fără flexie lombară.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Adducții de șold (aparat)","muschi":"Adductori (interiorul coapsei), Fesieri","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Spatele lipit de spătar, strângi picioarele controlat, 1 sec contracție, revii încet până la o întindere confortabilă, fără să lași greutățile să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Abducții de șold (cablu)","muschi":"Fesieri mijlocii & superiori","tip":"kg","seturi_repetari":"3 × 12-15/parte","pauza":"45 sec","indicatii":"Menține corpul rigid, mișcarea se face strict din articulația șoldului; control pe toată traiectoria.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Crunch (cablu)","muschi":"Drept abdominal, Core profund","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Îngenuncheat, sfoara lângă frunte; rulezi coastele spre bazin expirând complet, șoldurile nu se mișcă; revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-gantere-acasa-avansat-4-zile","nr_zile":4,"nivel":"avansat","loc":"acasa","tip":"Acasă cu gantere, avansat","focus":"Acasă, cu gantere: picioare, împins, tras și o zi pe tot corpul","titlu":"Acasă cu gantere, avansat · 4 zile pe săptămână","subtitlu":"4 sesiuni / săpt · Gantere reglabile și o bancă","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Picioare): Luni\n- Ziua 2 (Împins): Marți\n- Ziua 3 (Tras): Joi\n- Ziua 4 (Corp întreg): Sâmbătă\n- Cu greutăți limitate acasă, intensitatea vine din exerciții pe un picior, tempo lent și serii duse aproape de limită (1-2 repetări în rezervă)."}],"sesiuni":[{"titlu":"Ziua 1: Picioare","exercitii":[{"nr":1,"exercitiu":"Fandări bulgărești (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"4 × 8-10/picior","pauza":"90 sec","indicatii":"Trunchi aplecat la 15-20° în față pentru activarea maximă a fesierului; împinge exclusiv prin călcâiul din față.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (gantere)","muschi":"Femurali, Fesieri, Erectori spinali","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Retragerea șoldului în spate (hip hinge), genunchi semi-flexați și ficși, greutatea alunecă lipită de picioare, contracție pe fesieri la revenire.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Genuflexiuni sumo (ganteră)","muschi":"Adductori, Fesieri (gluteul mare), Cvadriceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Tempo 3-1-1: cobori în 3 secunde, o secundă pauză jos, urci normal. Picioarele mult mai larg de umeri, vârfurile la 30-45° spre exterior, gantera atârnă între picioare; cobori cu genunchii pe direcția vârfurilor și pieptul sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pod fesier (unilateral)","muschi":"Fesieri (gluteul mare, gluteul mijlociu), Femurali, Core","tip":"rep","seturi_repetari":"3 × 12/picior","pauza":"60 sec","indicatii":"Un picior întins sau ținut la piept, celălalt împinge din călcâi; bazinul rămâne orizontal, fără să cadă pe partea liberă. Toate repetările pe o parte, apoi pe cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fandări laterale (ganteră)","muschi":"Fesieri (gluteul mijlociu), Adductori, Cvadriceps","tip":"kg","seturi_repetari":"3 × 8/parte","pauza":"60 sec","indicatii":"Gantera ținută la piept; pas larg în lateral, bazinul înapoi, genunchiul pe direcția vârfului, piciorul celălalt întins; împingi din călcâi și revii.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Împins","exercitii":[{"nr":1,"exercitiu":"Împins la piept la sol (gantere)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Pe spate, genunchii îndoiți; cobori ganterele până ating ușor solul cu tricepsul, coatele la 45°, apoi împingi deasupra pieptului. Bun acasă, fără bancă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări declinate (picioarele pe scaun)","muschi":"Pectorali (partea superioară), Deltoid anterior, Triceps, Core","tip":"rep","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Vârfurile pe un scaun stabil, mâinile puțin mai larg de umeri; corpul drept, cobori pieptul spre sol cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (Arnold, gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Așezat cu spătar, gantere în fața umerilor cu palmele spre tine; împingi în sus rotind palmele înainte, până aproape de brațe întinse, și cobori pe același drum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări laterale (gantere)","muschi":"Deltoid lateral","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Brațe ușor îndoite la coate; ridică până la înălțimea umerilor conducând cu coatele; tempo 2-3 secunde pe coborâre, fără balans din trunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Extensii triceps deasupra capului (ganteră)","muschi":"Triceps (capul lung)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Gantera ținută cu ambele mâini deasupra capului, coatele spre înainte și apropiate; cobori în spatele capului, apoi întinzi brațele fără să deschizi coatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flotări diamant (greutatea corpului)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"rep","seturi_repetari":"2 × 8-15","pauza":"60 sec","indicatii":"Mâinile apropiate sub piept, degetele mari și arătătoarele formând un romb; cobori cu coatele lipite de corp, împingi. Mai ușor: din genunchi.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Tras","exercitii":[{"nr":1,"exercitiu":"Ramat din aplecat (gantere)","muschi":"Dorsali, Spate mijlociu (Romboizi, Trapez mediu), Biceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Aplecat la 45° din șold, spatele drept, genunchii ușor îndoiți; tragi gantere spre șolduri cu coatele pe lângă corp, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ramat renegade (gantere)","muschi":"Spate (Dorsali, Romboizi), Core, Deltoid posterior","tip":"kg","seturi_repetari":"3 × 8/parte","pauza":"60-90 sec","indicatii":"În flotare pe gantere, picioarele mai larg pentru stabilitate; tragi o ganteră la șold fără să rotești bazinul, o pui jos, apoi cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pullover (ganteră)","muschi":"Dorsali, Pectorali, Triceps (capul lung)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Pe spate (bancă sau sol), ganteră ținută cu ambele mâini deasupra pieptului; cobori în arc în spatele capului cu coatele ușor îndoite, până simți întinderea, și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fluturări pentru deltoidul posterior (gantere, aplecat)","muschi":"Deltoid posterior, Romboizi, Trapez mediu","tip":"kg","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Aplecat aproape orizontal, gantere ușoare, coatele ușor îndoite; ridici brațele lateral până în linie cu umerii, fără elan.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flexii biceps concentrate (ganteră)","muschi":"Biceps brahial, Brahial","tip":"kg","seturi_repetari":"3 × 10/braț","pauza":"45 sec","indicatii":"Așezat, cotul sprijinit pe interiorul coapsei; urci gantera spre umăr fără să miști cotul, strângi 1 sec și cobori încet până la braț întins.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Flexii ciocan (gantere)","muschi":"Biceps brahial, Brahial, Antebraț (brahioradial)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Palmele față în față tot timpul, coatele lipite de corp; urci fără balans și cobori în 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 4: Corp întreg","exercitii":[{"nr":1,"exercitiu":"Thruster (gantere)","muschi":"Cvadriceps, Fesieri, Deltoid anterior, Triceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Ganterele la umeri; cobori în genuflexiune, iar la urcare folosești avântul ca să le împingi deasupra capului într-o singură mișcare. Cobori la umeri și repeți.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îndreptări românești (un picior, ganteră)","muschi":"Femurali, Fesieri (gluteul mare, gluteul mijlociu), Core","tip":"kg","seturi_repetari":"3 × 8/picior","pauza":"60-90 sec","indicatii":"Gantera în mâna opusă piciorului de sprijin; împingi bazinul înapoi și ridici piciorul liber în spate, spatele drept, bazinul orizontal; urci strângând fesierul. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (gantere)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"kg","seturi_repetari":"3 × 10/picior","pauza":"60 sec","indicatii":"Pas amplu înapoi, genunchi la 90°, trunchi ușor aplecat în față, împinge prin călcâiul piciorului din față fără balans.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat cu o mână (ganteră)","muschi":"Dorsali mari, Spate mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Trunchi stabil la 45° sau paralel cu solul, coloană neutră, trage gantera spre șold, nu spre piept, condu mișcarea prin coate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mers cu greutăți (gantere)","muschi":"Trapez, Antebraț (priză), Core, Fesieri","tip":"kg","seturi_repetari":"3 × 40s","pauza":"60 sec","indicatii":"Gantere grele în mâini, umerii jos și înapoi, trunchiul drept; pași scurți și controlați, fără să te apleci într-o parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hollow hold (la sol)","muschi":"Abdomen (drept abdominal), Flexorii șoldului","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"Pe spate, lipești zona lombară de sol, ridici umerii și picioarele întinse câțiva centimetri; ții fără ca spatele să se dezlipească. Mai ușor: genunchii îndoiți.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-calistenie-avansat-3-zile","nr_zile":3,"nivel":"avansat","loc":"acasa","tip":"Calistenie avansat","focus":"Greutatea corpului, la nivel avansat: variante grele și condiție fizică","titlu":"Calistenie avansat · 3 zile pe săptămână","subtitlu":"3 sesiuni / săpt · Un scaun, un perete, bară de tracțiuni (opțional)","continut_json":{"sectiuni_inceput":[{"titlu":"Organizarea săptămânii","continut":"- Ziua 1 (Împins + picioare): Luni\n- Ziua 2 (Tras + core): Miercuri\n- Ziua 3 (Picioare + condiție): Vineri\n- Treci la acest program când faci ușor 20 de flotări și 15 fandări bulgărești pe picior. Progresia: tempo mai lent, pauze mai scurte, repetări în plus."}],"sesiuni":[{"titlu":"Ziua 1: Împins + picioare","tip_orar":"Full body","exercitii":[{"nr":1,"exercitiu":"Flotări declinate (picioarele pe scaun)","muschi":"Pectorali (partea superioară), Deltoid anterior, Triceps, Core","tip":"rep","seturi_repetari":"4 × 10-15","pauza":"60-90 sec","indicatii":"Vârfurile pe un scaun stabil, mâinile puțin mai larg de umeri; corpul drept, cobori pieptul spre sol cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări pike (greutatea corpului)","muschi":"Deltoid anterior, Triceps, Trapez superior","tip":"rep","seturi_repetari":"4 × 6-10","pauza":"90 sec","indicatii":"Din flotare, ridici bazinul ca un „V” întors; cobori creștetul spre sol între mâini îndoind coatele, împingi înapoi. Mai greu: picioarele pe un scaun.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Genuflexiuni pe un picior (pe scaun)","muschi":"Cvadriceps, Fesieri (gluteul mijlociu), Core","tip":"rep","seturi_repetari":"4 × 6-8/picior","pauza":"90 sec","indicatii":"În fața unui scaun, pe un picior, celălalt întins înainte; cobori controlat până atingi scaunul, fără să te lași greu, și urci pe același picior. Brațele înainte pentru echilibru.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Fandări cu săritură (greutatea corpului)","muschi":"Cvadriceps, Fesieri, Gambe","tip":"rep","seturi_repetari":"3 × 8/picior","pauza":"60 sec","indicatii":"Din fandare, sari și schimbi picioarele în aer, aterizezi moale în fandare pe celălalt picior, trunchiul drept. Mai ușor: fandări alternative fără săritură.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Flotări diamant (greutatea corpului)","muschi":"Triceps, Pectorali, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60 sec","indicatii":"Mâinile apropiate sub piept, degetele mari și arătătoarele formând un romb; cobori cu coatele lipite de corp, împingi. Mai ușor: din genunchi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hollow hold (la sol)","muschi":"Abdomen (drept abdominal), Flexorii șoldului","tip":"sec","seturi_repetari":"3 × 30-40s","pauza":"45 sec","indicatii":"Pe spate, lipești zona lombară de sol, ridici umerii și picioarele întinse câțiva centimetri; ții fără ca spatele să se dezlipească. Mai ușor: genunchii îndoiți.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 2: Tras + core","exercitii":[{"nr":1,"exercitiu":"Tracțiuni (greutatea corpului)","muschi":"Dorsali mari, Biceps brahial, Romboizi, Core","tip":"rep","seturi_repetari":"5 × 5-10","pauza":"2 min","indicatii":"Ai nevoie de o bară de tracțiuni (de ușă); fără ea, faci Ridicări Y-T-W. Pornești din atârnat cu brațele întinse și umerii activi, urci până trece bărbia de bară, fără balans; dacă nu ies toate repetările, termini cu varianta asistată.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Ridicări de genunchi (atârnat)","muschi":"Drept abdominal inferior, Iliopsoas, Oblici","tip":"rep","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Atârnat de bară cu umerii activi, fără balans; ridici genunchii spre piept rulând bazinul în sus, cobori controlat până la picioare întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Superman (la sol)","muschi":"Spate (erectori spinali), Fesieri, Trapez mediu","tip":"rep","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Culcat pe burtă, brațele întinse înainte, privirea în jos; ridici ușor brațele, pieptul și picioarele câțiva centimetri, strângând fesierii, ții 2 sec și cobori controlat, fără să dai capul pe spate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ridicări Y-T-W (la sol)","muschi":"Trapez mediu și inferior, Deltoid posterior, Spate mijlociu (Romboizi)","tip":"rep","seturi_repetari":"3 × 6","pauza":"45 sec","indicatii":"Pe burtă, fruntea pe un prosop; ridici brațele pe rând în formă de Y, T și W, cu degetele mari în sus și omoplații strânși, câte 2 secunde sus. O repetare = Y + T + W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Plank lateral (complet)","muschi":"Oblici, Core, Fesieri (gluteul mijlociu)","tip":"sec","seturi_repetari":"3 × 30-45s/parte","pauza":"45 sec","indicatii":"Sprijin pe antebraț și pe marginea tălpii, corpul o linie dreaptă de la cap la călcâie; bazinul nu coboară. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Mountain climbers","muschi":"Core, Flexorii șoldului, Umeri, Sistem cardiovascular","tip":"sec","seturi_repetari":"3 × 30s","pauza":"30 sec","indicatii":"În poziția de flotare, mâinile sub umeri, corpul drept; aduci pe rând genunchii spre piept, într-un ritm susținut, fără să ridici bazinul.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Ziua 3: Picioare + condiție","exercitii":[{"nr":1,"exercitiu":"Fandări bulgărești (greutatea corpului)","muschi":"Cvadriceps, Fesieri, Adductori","tip":"rep","seturi_repetari":"4 × 12-15/picior","pauza":"60 sec","indicatii":"Tempo 3-1-1: cobori în 3 secunde, o secundă pauză jos, urci normal. Piciorul din spate cu vârful pe un scaun, cel din față la un pas mare; cobori vertical până aproape de sol, genunchiul din față pe direcția vârfului, urci prin călcâi.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pod fesier (unilateral)","muschi":"Fesieri (gluteul mare, gluteul mijlociu), Femurali, Core","tip":"rep","seturi_repetari":"4 × 12-15/picior","pauza":"60 sec","indicatii":"Un picior întins sau ținut la piept, celălalt împinge din călcâi; bazinul rămâne orizontal, fără să cadă pe partea liberă. Toate repetările pe o parte, apoi pe cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Genuflexiuni cu săritură (greutatea corpului)","muschi":"Cvadriceps, Fesieri, Gambe","tip":"rep","seturi_repetari":"4 × 10","pauza":"60 sec","indicatii":"Cobori într-o genuflexiune pe jumătate, sari exploziv în sus și aterizezi moale pe vârfuri, cu genunchii îndoiți, direct în următoarea repetare.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Genuflexiune izometrică la perete","muschi":"Cvadriceps, Fesieri","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"45 sec","indicatii":"Spatele lipit de perete, cobori până când coapsele sunt aproape paralele cu solul, genunchii deasupra gleznelor; ții poziția respirând normal.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Sărituri patinator","muschi":"Cardio, Fesieri (gluteul mijlociu), Cvadriceps","tip":"sec","seturi_repetari":"3 × 30s","pauza":"30 sec","indicatii":"Sari lateral de pe un picior pe celălalt, aterizezi moale cu genunchiul îndoit și celălalt picior trecut în spate. Mai ușor: pas lateral fără săritură.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Burpees","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Pectorali, Triceps, Deltoid anterior, Core","tip":"sec","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Din picioare cobori cu palmele pe sol, sari (sau pășești) cu picioarele în poziția de flotare, revii cu picioarele la mâini și te ridici, cu o săritură mică. Flotarea e opțională.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-postural","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Postural","focus":"","titlu":"Postural","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Postural","exercitii":[{"nr":1,"exercitiu":"Retracția bărbiei (chin tuck)","muschi":"Flexorii profunzi ai gâtului","tip":"rep","seturi_repetari":"2 × 10","pauza":"15 sec","indicatii":"Așezat sau în picioare, privirea înainte; tragi bărbia drept înapoi („bărbie dublă”), fără să apleci capul, ții 3-5 secunde și revii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Îngeri la perete","muschi":"Trapez mediu și inferior, Deltoid posterior, Spate mijlociu (Romboizi)","tip":"rep","seturi_repetari":"2 × 10","pauza":"30 sec","indicatii":"Spatele, capul și brațele (în formă de W) lipite de perete; urci brațele încet în Y fără să se dezlipească, cobori înapoi în W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Desfaceri (bandă elastică)","muschi":"Deltoid posterior, Spate mijlociu (Romboizi, Trapez mediu)","tip":"rep","seturi_repetari":"3 × 15","pauza":"30 sec","indicatii":"Brațele întinse în fața pieptului, banda ținută la lățimea umerilor; tragi banda spre piept desfăcând brațele lateral și strângând omoplații, revii controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ridicări Y-T-W (la sol)","muschi":"Trapez mediu și inferior, Deltoid posterior, Spate mijlociu (Romboizi)","tip":"rep","seturi_repetari":"2 × 5","pauza":"30 sec","indicatii":"Pe burtă, fruntea pe un prosop; ridici brațele pe rând în formă de Y, T și W, cu degetele mari în sus și omoplații strânși, câte 2 secunde sus. O repetare = Y + T + W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Întinderea pectoralilor (în cadrul ușii)","muschi":"Pectorali, Deltoid anterior","tip":"sec","seturi_repetari":"2 × 30s","pauza":"15 sec","indicatii":"Antebrațele pe tocul ușii, coatele la înălțimea umerilor; faci un pas mic înainte până simți întinderea în piept, fără durere, și ții respirând.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Erectori spinali, Fesieri","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"30 sec","indicatii":"În patru labe, spatele drept; întinzi brațul și piciorul opus până în linie cu trunchiul, 2 sec sus, fără să se rotească bazinul, apoi schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Întinderea flexorilor șoldului (fandare în genunchi)","muschi":"Flexorii șoldului (iliopsoas), Cvadriceps (drept femural), Fesieri","tip":"sec","seturi_repetari":"2 × 30s/parte","pauza":"15 sec","indicatii":"Un genunchi pe sol (pe o pernă), celălalt picior în față la 90°; strângi fesierul piciorului din spate și împingi ușor bazinul înainte până simți întinderea în fața șoldului, trunchiul drept. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-cardio-abdomen","nr_zile":1,"antrenament":true,"tip":"Cardio + Abdomen","focus":"","titlu":"Cardio + Abdomen","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Cardio + Abdomen","exercitii":[{"nr":1,"exercitiu":"Mountain climbers","muschi":"Core, Flexorii șoldului, Umeri, Sistem cardiovascular","tip":"sec","seturi_repetari":"3 × 30s","pauza":"30 sec","indicatii":"În poziția de flotare, mâinile sub umeri, corpul drept; aduci pe rând genunchii spre piept, într-un ritm susținut, fără să ridici bazinul.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Russian twist (disc)","muschi":"Oblici interni/externi, Drept abdominal","tip":"kg","seturi_repetari":"3 × 12/parte","pauza":"30 sec","indicatii":"Trunchi la 45°, picioare ușor ridicate, rotește umerii dintr-o parte în alta controlând mișcarea exclusiv din tors.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"3 × 8/parte","pauza":"30 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"3 × 30-45s","pauza":"30 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Cardio pe intervale (aparat de vâslit)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Dorsali, Spate mijlociu, Femurali, Biceps, Core","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"După 3-5 min ușor: 8 runde de 30 sec tare + 90 sec ușor. Împingi întâi din picioare, apoi tragi cu brațele spre abdomen.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Cardio ritmat (bandă)","muschi":"Sistem cardiovascular, Cvadriceps, Fesieri, Femurali, Gambe","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"Înclinație 10-12%, viteză 4.5-5.5 km/h, pășește ferm pe toată talpa, menține trunchiul drept fără sprijin pe mânere (Zona 2 aerobică).","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-incalzire","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Încălzire","focus":"","titlu":"Încălzire","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Încălzire","exercitii":[{"nr":1,"exercitiu":"Jumping jacks","muschi":"Sistem cardiovascular, Gambe, Umeri, Fesieri (gluteul mijlociu), Adductori","tip":"sec","seturi_repetari":"1 × 60s","pauza":"","indicatii":"Fără pauză între exerciții, ritm ușor, 8-10 minute înainte de antrenament. Circuit: 30 sec lucru, 30 sec pauză, exercițiile pe rând, 4 runde. Sari depărtând picioarele și ridicând brațele deasupra capului, apoi revii; aterizezi ușor pe vârfuri. Fără sărituri: faci pas lateral pe rând cu fiecare picior.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Rotații cu brațele","muschi":"Deltoid lateral, Spate (stabilizatorii omoplaților)","tip":"sec","seturi_repetari":"1 × 30s","pauza":"","indicatii":"Brațele întinse lateral; cercuri mici care cresc treptat, înainte, apoi înapoi, cu umerii jos și relaxați.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pisica-cămila (în patrupedie)","muschi":"Erectori spinali, Spate (coloana toracică), Core","tip":"rep","seturi_repetari":"1 × 8","pauza":"","indicatii":"În patru labe, mâinile sub umeri, genunchii sub șolduri; rotunjești spatele vertebră cu vertebră cu expirare, apoi cobori pieptul și ridici privirea cu inspirare. Mișcare lentă, fără durere.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Rotații toracice (în patrupedie)","muschi":"Spate (coloana toracică), Oblici, Umeri","tip":"rep","seturi_repetari":"1 × 6/parte","pauza":"","indicatii":"În patru labe, o mână la ceafă; rotești cotul spre mâna de sprijin, apoi deschizi spre tavan urmărindu-l cu privirea, bazinul nemișcat. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fandare cu rotație (world's greatest stretch)","muschi":"Flexorii șoldului, Femurali, Spate (coloana toracică), Fesieri","tip":"rep","seturi_repetari":"1 × 5/parte","pauza":"","indicatii":"Fandare mare înainte, mâna de aceeași parte cu piciorul din față pe sol; cobori cotul spre gleznă, apoi rotești și ridici brațul spre tavan, privirea după mână. Revii și schimbi partea. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Genuflexiuni (greutatea corpului)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"rep","seturi_repetari":"1 × 12","pauza":"","indicatii":"Picioarele la lățimea umerilor, vârfurile ușor spre exterior, brațele întinse înainte; cobori cu șoldurile înapoi și în jos, genunchii pe direcția vârfurilor și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Pod fesier (greutatea corpului)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"rep","seturi_repetari":"1 × 12","pauza":"","indicatii":"Culcat pe spate, tălpile aproape de fesieri; împinge din călcâie până la linie dreaptă umeri-șold-genunchi, strânge fesierii 2 sec sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Genunchi sus (pe loc)","muschi":"Cardio, Flexorii șoldului, Gambe","tip":"sec","seturi_repetari":"1 × 30s","pauza":"","indicatii":"Alergare pe loc ridicând genunchii la nivelul șoldurilor, pe vârfuri, cu brațele în ritm. Mai ușor: mers pe loc cu genunchii sus.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-revenire","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Revenire și stretching","focus":"","titlu":"Revenire și stretching","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Revenire și stretching","exercitii":[{"nr":1,"exercitiu":"Întinderea cvadricepsului (din picioare)","muschi":"Cvadriceps, Flexorii șoldului","tip":"sec","seturi_repetari":"1 × 30s/parte","pauza":"","indicatii":"Ții fiecare întindere fără să arcuiești, cu respirație lentă, până la o tensiune ușoară, nu durere (ACSM: 10-30 sec pe întindere, cu mușchii calzi). În picioare, ținându-te de perete; prinzi glezna și aduci călcâiul spre fesier, genunchii alăturați și bazinul ușor împins înainte. Pe ambele părți.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Întinderea femuralilor (la sol)","muschi":"Femurali, Gambe","tip":"sec","seturi_repetari":"1 × 30s/parte","pauza":"","indicatii":"Pe spate, un picior întins în sus, ținut cu mâinile sau cu un prosop după gambă; tragi ușor spre tine până simți întinderea în spatele coapsei. Pe ambele părți.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Întinderea fesierilor (figura 4)","muschi":"Fesieri, Rotatorii șoldului","tip":"sec","seturi_repetari":"1 × 30s/parte","pauza":"","indicatii":"Pe spate, glezna unui picior pe genunchiul celuilalt; tragi coapsa de jos spre piept până simți întinderea în fesierul piciorului încrucișat. Pe ambele părți.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Întinderea flexorilor șoldului (fandare în genunchi)","muschi":"Flexorii șoldului (iliopsoas), Cvadriceps (drept femural), Fesieri","tip":"sec","seturi_repetari":"1 × 30s/parte","pauza":"","indicatii":"Un genunchi pe sol (pe o pernă), celălalt picior în față la 90°; strângi fesierul piciorului din spate și împingi ușor bazinul înainte până simți întinderea în fața șoldului, trunchiul drept. Timpul e pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Întinderea gambelor la perete","muschi":"Gambe","tip":"sec","seturi_repetari":"1 × 30s/parte","pauza":"","indicatii":"Mâinile pe perete, un picior în spate cu genunchiul întins și călcâiul pe sol; te apleci spre perete până simți întinderea în gambă. Pe ambele părți.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Întinderea pectoralilor (în cadrul ușii)","muschi":"Pectorali, Deltoid anterior","tip":"sec","seturi_repetari":"1 × 30s","pauza":"","indicatii":"Antebrațele pe tocul ușii, coatele la înălțimea umerilor; faci un pas mic înainte până simți întinderea în piept, fără durere, și ții respirând.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Poziția copilului","muschi":"Spate (Dorsali), Lombari (erectori spinali)","tip":"sec","seturi_repetari":"1 × 45-60s","pauza":"","indicatii":"În genunchi, te așezi pe călcâie și întinzi brațele înainte pe sol, fruntea jos; respiri adânc în spate. Pentru dorsali, mâinile puțin într-o parte, apoi în cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-banda","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Full body cu bandă elastică","focus":"","titlu":"Full body cu bandă elastică","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Full body cu bandă elastică","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (bandă elastică)","muschi":"Cvadriceps, Fesieri, Adductori, Core","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Calci pe bandă cu tălpile la lățimea umerilor și ții capetele la umeri; cobori cu șoldurile înapoi și genunchii pe direcția vârfurilor, urci împingând prin toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (bandă elastică)","muschi":"Pectorali, Triceps, Deltoid anterior","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Banda prinsă în spate la înălțimea pieptului (ușă, stâlp) sau trecută pe sub omoplați; împingi înainte până aproape de brațe întinse, coatele la 45°, revii încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pulldown (bandă elastică)","muschi":"Dorsali, Biceps, Spate mijlociu (Romboizi)","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Banda prinsă sus (ușă, bară); tragi coatele în jos spre coaste, cu pieptul sus și omoplații coborâți, revii controlat până la brațe întinse.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Îndreptări românești (bandă elastică)","muschi":"Femurali, Fesieri, Lombari (erectori spinali)","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Calci pe bandă, genunchii ușor îndoiți; împingi șoldurile înapoi cu spatele drept până simți întinderea în femurali, revii strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Presă pentru umeri (bandă elastică)","muschi":"Deltoid anterior și lateral, Triceps, Core","tip":"rep","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Calci pe bandă, capetele la nivelul umerilor; împingi deasupra capului fără să arcuiești spatele, abdomenul strâns, cobori controlat la umeri.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Face pull (bandă elastică)","muschi":"Deltoid posterior, Trapez mediu, Rotatori externi","tip":"rep","seturi_repetari":"2 × 15","pauza":"30 sec","indicatii":"Banda prinsă la înălțimea feței; tragi spre frunte cu coatele sus și deschizi mâinile în lateral la final, omoplații strânși, revii încet.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Pallof press (bandă elastică)","muschi":"Core (anti-rotație), Oblici","tip":"rep","seturi_repetari":"2 × 10/parte","pauza":"30 sec","indicatii":"Banda prinsă lateral la înălțimea pieptului; împingi brațele drept înainte și ții 2 sec fără să te rotești. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-fesieri-banda","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Fesieri cu bandă elastică","focus":"","titlu":"Fesieri cu bandă elastică","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Fesieri cu bandă elastică","exercitii":[{"nr":1,"exercitiu":"Pod fesier (bandă elastică)","muschi":"Fesieri (gluteul mare și mijlociu), Femurali","tip":"rep","seturi_repetari":"4 × 15-20","pauza":"45 sec","indicatii":"Banda mică deasupra genunchilor, tălpile pe sol aproape de fesieri; ridici bazinul împingând genunchii ușor în afară, ții 1 secundă sus, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Mers lateral (bandă elastică)","muschi":"Fesieri (gluteul mijlociu), Abductori","tip":"rep","seturi_repetari":"3 × 12/parte","pauza":"30 sec","indicatii":"Banda mică deasupra genunchilor sau la glezne, genunchii ușor îndoiți; faci pași laterali scurți păstrând banda întinsă tot timpul și trunchiul nemișcat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Îndreptări românești (bandă elastică)","muschi":"Femurali, Fesieri, Lombari (erectori spinali)","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Calci pe bandă, genunchii ușor îndoiți; împingi șoldurile înapoi cu spatele drept până simți întinderea în femurali, revii strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Genuflexiuni (bandă elastică)","muschi":"Cvadriceps, Fesieri, Adductori, Core","tip":"rep","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Calci pe bandă cu tălpile la lățimea umerilor și ții capetele la umeri; cobori cu șoldurile înapoi și genunchii pe direcția vârfurilor, urci împingând prin toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Fandări înapoi (greutatea corpului)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"rep","seturi_repetari":"3 × 10/picior","pauza":"45 sec","indicatii":"Faci un pas mare înapoi și cobori până când genunchiul din spate aproape atinge solul; trunchiul drept, genunchiul din față deasupra tălpii; revii împingând din piciorul din față. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pod fesier (unilateral)","muschi":"Fesieri (gluteul mare, gluteul mijlociu), Femurali, Core","tip":"rep","seturi_repetari":"2 × 12/picior","pauza":"30 sec","indicatii":"Un picior întins sau ținut la piept, celălalt împinge din călcâi; bazinul rămâne orizontal, fără să cadă pe partea liberă. Toate repetările pe o parte, apoi pe cealaltă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-deplasare","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Circuit în deplasare","focus":"","titlu":"Circuit în deplasare","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Circuit în deplasare","exercitii":[{"nr":1,"exercitiu":"Genuflexiuni (greutatea corpului)","muschi":"Cvadriceps, Fesieri (gluteul mare), Core","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Circuit: 40 sec lucru, 20 sec pauză, exercițiile pe rând, 4 runde (cam 20 de minute). Merge în orice cameră de hotel. Picioarele la lățimea umerilor, vârfurile ușor spre exterior, brațele întinse înainte; cobori cu șoldurile înapoi și în jos, genunchii pe direcția vârfurilor și călcâiele pe sol, urci împingând din toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Flotări (mâinile pe bancă)","muschi":"Pectorali, Triceps, Deltoid anterior, Core","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Mâinile pe marginea băncii puțin mai larg de umeri, corpul o linie dreaptă; cobori pieptul la bancă cu coatele la 45°, împingi fără să lași bazinul să cadă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Fandări înapoi (greutatea corpului)","muschi":"Fesieri, Cvadriceps, Femurali","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Faci un pas mare înapoi și cobori până când genunchiul din spate aproape atinge solul; trunchiul drept, genunchiul din față deasupra tălpii; revii împingând din piciorul din față. Te poți ține de un perete.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (la sol)","muschi":"Spate (erectori spinali), Fesieri, Trapez mediu","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Culcat pe burtă, brațele întinse înainte, privirea în jos; ridici ușor brațele, pieptul și picioarele câțiva centimetri, strângând fesierii, ții 2 sec și cobori controlat, fără să dai capul pe spate.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pod fesier (greutatea corpului)","muschi":"Fesieri (gluteul mare), Femurali, Core","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Culcat pe spate, tălpile aproape de fesieri; împinge din călcâie până la linie dreaptă umeri-șold-genunchi, strânge fesierii 2 sec sus, fără să arcuiești spatele.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank cu atingerea umerilor","muschi":"Core (anti-rotație), Oblici, Umeri","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"În poziția de flotare, picioarele mai depărtate pentru stabilitate; atingi cu o mână umărul opus fără ca bazinul să se rotească, apoi schimbi mâna. Repetările sunt pe fiecare parte.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Genunchi sus (pe loc)","muschi":"Cardio, Flexorii șoldului, Gambe","tip":"sec","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Alergare pe loc ridicând genunchii la nivelul șoldurilor, pe vârfuri, cu brațele în ritm. Mai ușor: mers pe loc cu genunchii sus.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-kettlebell","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Full body cu kettlebell","focus":"","titlu":"Full body cu kettlebell","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Full body cu kettlebell","exercitii":[{"nr":1,"exercitiu":"Kettlebell swing","muschi":"Fesieri (gluteul mare), Femurali, Erectori spinali, Core, Antebraț (priză)","tip":"kg","seturi_repetari":"4 × 15","pauza":"60 sec","indicatii":"Mișcare din șold, nu genuflexiune: kettlebell-ul trece printre picioare cu spatele drept, apoi împingi bazinul înainte exploziv; brațele doar ghidează, până la nivelul pieptului.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Genuflexiuni (goblet, kettlebell)","muschi":"Cvadriceps, Fesieri, Adductori, Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Kettlebell-ul ținut de coarne la piept, coatele în jos; cobori cu trunchiul drept între genunchi, până cât îți permite mobilitatea, urci prin toată talpa.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Presă pentru umeri (kettlebell)","muschi":"Deltoid anterior și lateral, Triceps, Core","tip":"kg","seturi_repetari":"3 × 8/braț","pauza":"60 sec","indicatii":"Kettlebell-ul la umăr, pe dosul antebrațului; împingi deasupra capului până la braț întins, fără să te apleci lateral, cobori controlat. Pe rând, fiecare braț.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Ramat cu o mână (kettlebell)","muschi":"Dorsali, Spate mijlociu (Romboizi), Biceps","tip":"kg","seturi_repetari":"3 × 10/parte","pauza":"60 sec","indicatii":"Aplecat cu o mână sprijinită (bancă, genunchi), spatele drept; tragi kettlebell-ul spre șold cu cotul aproape de corp, cobori controlat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Îndreptări (kettlebell)","muschi":"Fesieri, Femurali, Lombari (erectori spinali), Cvadriceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Kettlebell-ul între tălpi; cobori cu șoldurile înapoi și spatele drept, îl prinzi cu ambele mâini și te ridici împingând podeaua, strângând fesierii sus.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Genuflexiuni sumo (kettlebell)","muschi":"Adductori, Fesieri (gluteul mare), Cvadriceps","tip":"kg","seturi_repetari":"2 × 15","pauza":"60 sec","indicatii":"Picioarele larg, vârfurile spre exterior, kettlebell-ul ținut de coarne între picioare; cobori cu pieptul sus, genunchii spre exterior, urci strângând fesierii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Core profund, Fesieri, Umeri","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Antebrațe paralele, coate sub umeri, bazin neutru (ușoară retroversie); încordează simultan abdomenul, fesierii și coapsele; respirație constantă.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-full-body-sala","nr_zile":1,"antrenament":true,"tip":"Full body la sală","focus":"","titlu":"Full body la sală","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Full body la sală","exercitii":[{"nr":1,"exercitiu":"Presă de picioare (aparat)","muschi":"Cvadriceps, Fesieri, Femurali","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Tălpi în jumătatea superioară a platformei, coborâre adâncă fără rotunjirea bazinului, nu bloca brusc genunchii la finalul împingerii.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Împins la piept (aparat)","muschi":"Pectoral mare, Deltoid ant, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Mânere aliniate cu linia pieptului, piept deschis, coate la 45-60°, împinge prin pectorali fără blocare bruscă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Tracțiuni la helcometru (priză largă)","muschi":"Dorsali mari, Biceps brahial, Trapez inferior","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Priză pronată la 1.5 lățimea umerilor; trunchi ușor înclinat înapoi (10-15°); trage bara spre claviculă ducând coatele în jos și spre spate; apropie omoplații la final.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (aparat)","muschi":"Fesieri (Gluteus maximus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Sprijin omoplați, tibii verticale la vârf, bărbia în piept, 1 secundă contracție maximă voluntară, coborâre lentă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Ramat din șezut (aparat)","muschi":"Dorsali, Romboid, Trapez mijlociu, Deltoid posterior, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Trage mânerele spre abdomenul inferior, umerii coborâți, strânge omoplații la contracție 1 secundă.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Presă pentru umeri (gantere)","muschi":"Deltoid anterior și lateral, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Spătar la 75-80°, abdomenul încordat pentru protecția lombară; împinge deasupra capului fără arcuirea spatelui; coboară până la nivelul bărbiei.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Dead bug","muschi":"Core (drept abdominal, transvers abdominal)","tip":"rep","seturi_repetari":"2 × 8/parte","pauza":"45 sec","indicatii":"Culcat pe spate, brațele spre tavan, genunchii la 90°; întinzi brațul și piciorul opus cu zona lombară lipită de sol, expiri, revii și schimbi partea.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}}];

// Aceleași șabloane în engleză (aceleași id-uri și structură), folosite când limba e EN
const SABLOANE_PLAN_EN = [{"id":"bfit-2-zile","nr_zile":2,"nivel":"incepator","tip":"Classic Full Body","focus":"All major muscle groups","titlu":"Classic Full Body · 2 days per week","subtitlu":"2 sessions / week (48-72h rest) · All major muscle groups","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Full Body A): Monday or Tuesday. Controlled tempo on the way down\n- Day 2 (Full Body B): Thursday or Friday. 48h recovery after Day 1"}],"sesiuni":[{"titlu":"Day 1: Full Body A (Focus Glutes, Quads & Back)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal squeeze at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Full Body B (Posterior Chain, Hamstrings, Back & Arms)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings, Quadriceps, Lats, Traps, Forearms (grip)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Feet hip-width apart, bar over mid-foot close to the shins, neutral gaze, core braced; push the floor away with the whole foot and squeeze the glutes at the top, without overarching the back.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Kneeling, rope by your forehead; curl your ribs toward your pelvis while fully exhaling, hips stay still; return under control.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-2-zile-ciclu","nr_zile":2,"nivel":"incepator","tip":"Full Body + Upper/Lower","focus":"2-week cycle, alternating","titlu":"Full Body + Upper/Lower · 2 days, 2-week cycle","subtitlu":"2 sessions / week (48-72h rest) · 2-week cycle: Full Body, then Upper/Lower","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Week 1: Full Body A (Monday or Tuesday) and Full Body B (Thursday or Friday)\n- Week 2: Upper Body A (Monday or Tuesday) and Lower Body A (Thursday or Friday)\n- Then the cycle restarts from Week 1, with slightly heavier weights where the form was correct"}],"sesiuni":[{"titlu":"Wk 1 · Day 1: Full Body A (Focus Glutes, Quads & Back)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal squeeze at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Wk 1 · Day 2: Full Body B (Posterior Chain, Hamstrings, Back & Arms)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings, Quadriceps, Lats, Traps, Forearms (grip)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Feet hip-width apart, bar over mid-foot close to the shins, neutral gaze, core braced; push the floor away with the whole foot and squeeze the glutes at the top, without overarching the back.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Kneeling, rope by your forehead; curl your ribs toward your pelvis while fully exhaling, hips stay still; return under control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Wk 2 · Day 1: Upper Body A (Back & Arms + Chest)","exercitii":[{"nr":1,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull to the collarbone driving the elbows down and back, squeeze the shoulder blades firmly.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, twist the palm outward at the top, elbows stay fixed and pointing to the floor.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed, extend the forearms down and spread the rope outward at the end, 1 sec pause at lockout.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Wk 2 · Day 2: Lower Body A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Toes pointed out 15-30°, 3-second eccentric tempo, chest up and back perfectly straight throughout.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades on the edge of the bench, feet shoulder-width apart, 1 sec voluntary contraction at full extension, controlled descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Lower-Upper-Lower","focus":"Glutes, Legs, Upper body","titlu":"Lower-Upper-Lower · 3 days per week","subtitlu":"3 sessions / week (One rest day) · Glutes, Legs, Upper body","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower Body A): Monday. Optimal activation of the anterior chain and glutes\n- Day 2 (Upper Body & Core): Wednesday. Posture, toned back and core stability\n- Day 3 (Lower Body B): Friday. Glute and hamstring hypertrophy"}],"sesiuni":[{"titlu":"Day 1: Lower Body A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, 3-second descent below parallel, knees tracking over the toes, back straight.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Protective pad, shins vertical at full extension, chin tucked, 1 second maximal voluntary contraction at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Take a generous step back for a 90° angle at the front knee, torso leaning slightly forward, drive hard through the heel on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, knees aligned with the pivot, 1 second hold at the top, controlled return without clanking the plates.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper, Gluteus medius)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Torso leaning 45° with hands on the machine to isolate the glute medius; open wide, 1-2 sec pause at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Deep descent below step level to stretch the calves, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper Body & Core (Posture, Back & Stability)","exercitii":[{"nr":1,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps, Teres major","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Slight lean back 10-15°, pull the bar to the collarbone driving the elbows back, squeeze the shoulder blades firmly at the end, full stretch on the return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Chest supported or back straight, shoulders down away from the ears, pull to the lower abdomen and hold 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to chest level, press without jerking.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent, lead the movement with the elbow up to shoulder height; slow 2-3 second descent, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed by the body, full extension and spread outward at the end, hold 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Biceps curl (dumbbells, incline bench)","muschi":"Biceps brachii (long head), Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back and head against the bench, maximal stretch at the bottom, curl with full supination at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging; start the movement by tilting the pelvis toward the chest, lower the legs slowly and with control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Lower Body B (Posterior Chain & Glutes Focus)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down along the thighs and shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (single-leg, cable)","muschi":"Glutes (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Shoulder blades on the edge of the bench, working shin vertical, firm 1 second contraction at full extension.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (biceps femoris, semitendinosus, semimembranosus)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; powerful curl with a 1 sec pause, 3-second lowering tempo.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes, Quadriceps","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Working foot on the bench, heel pressing firmly, push only through the top leg with no push-off from the floor; slow 3-second descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 15-20 / leg","pauza":"60 sec","indicatii":"Torso leaning 45°, neutral spine; move the leg back and slightly out at 30-45°, squeeze the glute hard at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Russian twist (plate)","muschi":"Internal/external obliques, Rectus abdominis","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Torso at 45°, feet slightly raised, rotate the shoulders side to side controlling the movement only from the torso.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-4-zile","nr_zile":4,"nivel":"intermediar","tip":"Upper/Lower Split","focus":"Lower & upper body balance","titlu":"Upper/Lower Split · 4 days per week","subtitlu":"4 sessions / week (Rest after 2 days) · Lower & upper body balance","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower Body A): Monday. Lower body toning\n- Day 2 (Upper Body A): Tuesday. Toned upper body & arms\n- Day 3 (Lower Body B): Thursday. Glute and hamstring isolation\n- Day 4 (Upper Body B): Friday. Delts, chest and ab definition"}],"sesiuni":[{"titlu":"Day 1: Lower Body A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Toes pointed out 15-30°, 3-second eccentric tempo, chest up and back perfectly straight throughout.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades on the edge of the bench, feet shoulder-width apart, 1 sec voluntary contraction at full extension, controlled descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper Body A (Back & Arms + Chest)","exercitii":[{"nr":1,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull to the collarbone driving the elbows down and back, squeeze the shoulder blades firmly.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms vertical, twist the palm outward at the top, elbows stay fixed and pointing to the floor.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed, extend the forearms down and spread the rope outward at the end, 1 sec pause at lockout.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Lower Body B (Posterior Chain & Glutes)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Strict hip hinge, knees slightly bent, the bar slides down along the thighs and shins, stop when the hips can't go back any further, squeeze the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (single-leg, cable)","muschi":"Glutes (gluteus maximus, gluteus medius)","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Shoulder blades on the bench, shin vertical, chin tucked, 1 second maximal voluntary contraction at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (biceps femoris, semitendinosus, semimembranosus)","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Hips and thighs pressed to the bench, explosive curl, 1 sec pause at the top, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes (Gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 12 / leg","pauza":"90-120 sec","indicatii":"Heel pressed firmly into the box, push only through the top leg, slow 3-second descent with no push-off from the floor.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & upper)","tip":"kg","seturi_repetari":"3 × 15-20 / leg","pauza":"60 sec","indicatii":"Torso at 45°, stable spine; move the leg back and out at 30-45° with the knee slightly bent; squeeze the glute hard.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Upper Body B (Shoulders, Chest, Back & Core)","exercitii":[{"nr":1,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Lead the movement with the elbow, slow 2-3 second tempo on the way down, isolation with no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Shoulder blades pinned, controlled descent to the chest, press without lifting the shoulders off the bench at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent at 10-15° and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso stable at 45°, pull the weight toward the hip leading with the elbow, no momentum from the legs.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":8,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging, tilt the pelvis up bringing the knees toward the chest, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":9,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, pelvis in neutral position, tighten abs, glutes and quads at the same time.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},{"id":"bfit-5-zile","nr_zile":5,"nivel":"avansat","tip":"Advanced","focus":"Maximum hypertrophy & glutes","titlu":"Advanced Glute Split · 5 days per week","subtitlu":"5 sessions / week (Volume planning) · Maximum hypertrophy & glutes","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower A): Monday\n- Day 2 (Upper Pull): Tuesday\n- Day 3 (Lower B): Thursday\n- Day 4 (Upper Push & Core): Friday\n- Day 5 (Glute Sculpt, Core & Conditioning / Cardio): Saturday"}],"sesiuni":[{"titlu":"Day 1: Lower A (Glutes & Quads Focus)","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (Gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad, shins vertical at full extension, chin tucked, 1 sec maximal voluntary contraction at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12 / leg","pauza":"90-120 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (Rectus femoris, Vastus)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, full extension with a 1 second hold at the top, slow and controlled return.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper Pull (Back, Rear Delts & Biceps)","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings, Quadriceps, Lats, Traps, Forearms (grip)","tip":"kg","seturi_repetari":"4 × 8","pauza":"90-120 sec","indicatii":"Bar close to the shins, intra-abdominal bracing, full extension without lumbar hyperextension at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull the bar to the collarbone, squeeze the shoulder blades firmly at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Back straight, pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Torso at 45°, neutral spine, pull toward the hip leading with the elbow, no momentum.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at face level, pull toward the temples splitting the rope ends and rotating the shoulders outward.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back straight, arms vertical, curl with outward rotation, maximal stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Lower B (Glutes & Posterior Chain)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Push the hips back, back straight and shoulder blades set, stop when the hips can't go back any further, squeeze the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"60 sec","indicatii":"Hips pressed to the bench, explosive curl, 1 sec pause at the top, 3-second return for a full stretch.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & upper)","tip":"kg","seturi_repetari":"3 × 15-20 / leg","pauza":"60 sec","indicatii":"Torso at 45°, stable spine, move the leg back and out at 30-45°, squeeze the glute hard at the top.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Upper Push & Core (Shoulders, Chest & Triceps)","exercitii":[{"nr":1,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Handles aligned with the chest, shoulder blades pinned to the backrest, elbows at 45-60°, press by contracting the pecs.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Elbows in the scapular plane at 30-45°, press with control without snapping the elbows locked, no lumbar arching.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation / stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent, lead with the elbow up to shoulder height, slow 2-3 second tempo on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows fixed by the body, extend down and spread the rope outward at the end of the movement.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":7,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging, tilt the pelvis up bringing the knees toward the chest, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 5: Glute Sculpt, Core & Conditioning / Cardio","exercitii":[{"nr":1,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"4 × 20","pauza":"60 sec","indicatii":"Torso leaning 45°, hands on the machine, open wide, 1-2 second pause at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":2,"exercitiu":"Hip abduction (cable)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 15 / leg","pauza":"60 sec","indicatii":"Keep the body rigid, the movement comes strictly from the hip joint; control through the full range.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":3,"exercitiu":"Walking lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 20 steps","pauza":"90-120 sec","indicatii":"Generous step, 90° angle at the knee, torso leaning slightly forward, drive hard through the heel.","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":4,"exercitiu":"Core circuit","muschi":"Transverse abdominis, Obliques, Rectus abdominis","tip":"circuit","seturi_repetari":"3 circuits","pauza":"60 sec","indicatii":"Combo: Ball crunches (2kg), Plank (neutral pelvis), Russian Twist (rotate from the torso), Crunch (torso flexion).","greutate_kg":"","seturi_finalizate":"","status":""},{"nr":5,"exercitiu":"Steady cardio (treadmill)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves","tip":"min","seturi_repetari":"15-20 min","pauza":"","indicatii":"Incline 10-12%, speed 4.5-5.5 km/h, step firmly on the whole foot, keep the torso upright without holding the handles (aerobic Zone 2).","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-6-zile","nr_zile":6,"nivel":"avansat","tip":"Push-Pull-Legs","focus":"Each muscle group twice a week","titlu":"Push-Pull-Legs · 6 days per week","subtitlu":"6 sessions / week (one rest day) · Each muscle group twice a week","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Push A): Monday\n- Day 2 (Pull A): Tuesday\n- Day 3 (Legs A): Wednesday\n- Day 4 (Push B): Thursday\n- Day 5 (Pull B): Friday\n- Day 6 (Legs B): Saturday\n- Sunday: full rest\n- For clients with at least one year of consistent training. If sleep or recovery drops, go back to the 4 or 5 day program."}],"sesiuni":[{"titlu":"Day 1: Push A (Chest, Shoulders & Triceps)","exercitii":[{"nr":1,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent at 10-15° and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Pull A (Back & Biceps)","exercitii":[{"nr":1,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Kneeling, rope by your forehead; curl your ribs toward your pelvis while fully exhaling, hips stay still; return under control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Legs A (Quads & Glutes)","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes, Adductors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Toes pointed out 15-30°, 3-second eccentric tempo, chest up and back perfectly straight throughout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal squeeze at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Push B (Shoulders, Chest & Core)","exercitii":[{"nr":1,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3-4 × 10-12","pauza":"90-120 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Dips (parallel bars)","muschi":"Chest (lower), Triceps, Front delts","tip":"rep","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Start with straight arms, shoulders down; lower to 90° at the elbows with the torso leaning slightly forward, press up without swinging. If too hard, use the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Arms slightly bent, lead the movement with the elbow up to shoulder height; slow 2-3 second descent, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows fixed by the body, full extension and spread outward at the end, hold 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"60 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 5: Pull B (Back, Rear Delts & Biceps)","exercitii":[{"nr":1,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Torso leaning 10-15°, pull to the collarbone driving the elbows down and back, squeeze the shoulder blades firmly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"90-120 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bent-over row (dumbbells)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90-120 sec","indicatii":"Hinged to 45° at the hips, flat back, knees soft; row the dumbbells toward the hips with the elbows close, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (dumbbells, incline bench)","muschi":"Biceps brachii (long head), Brachialis","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Back and head against the bench, maximal stretch at the bottom, curl with full supination at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Avoid swinging; start the movement by tilting the pelvis toward the chest, lower the legs slowly and with control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 6: Legs B (Posterior Chain & Glutes)","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down along the thighs and shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90-120 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12 / leg","pauza":"90-120 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (biceps femoris, semitendinosus, semimembranosus)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; powerful curl with a 1 sec pause, 3-second lowering tempo.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (machine, seated)","muschi":"Calves (soleus), Gastrocnemius","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Pad on the thighs near the knees, balls of the feet on the step; lower the heels as far as the ankle allows, 1 sec at the bottom, rise as high as possible.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Russian twist (plate)","muschi":"Internal/external obliques, Rectus abdominis","tip":"kg","seturi_repetari":"3 × 20","pauza":"60 sec","indicatii":"Torso at 45°, feet slightly raised, rotate the shoulders side to side controlling the movement only from the torso.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-incepator-3-zile","nr_zile":3,"nivel":"incepator","tip":"Beginner Full Body","focus":"All major muscle groups, on machines and bodyweight","titlu":"Beginner Full Body · 3 days per week","subtitlu":"3 sessions / week (a rest day in between) · All major muscle groups","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Full Body A): Monday. Machines and basic movements, weights that leave 2-3 reps in reserve\n- Day 2 (Full Body B): Wednesday. Back and posture\n- Day 3 (Full Body C): Friday. Lateral leg work, shoulders, light cardio\n- First 4 weeks: 2 sets per exercise; then 3. Increase the weight when all reps are clean."}],"sesiuni":[{"titlu":"Day 1: Full Body A","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Feet shoulder-width in the middle of the platform, lower to 90° at the knees without the pelvis lifting off the pad; do not lock the knees at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Glute bridge (bodyweight)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Lying on your back, feet close to the glutes; drive through the heels to a straight shoulder-hip-knee line, squeeze the glutes 2 sec at the top without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pull-up (assisted, machine)","muschi":"Lats, Biceps, Rhomboids","tip":"kg","seturi_repetari":"2 × 8-10","pauza":"90 sec","indicatii":"Knees on the pad, grip slightly wider than the shoulders; pull the chest toward the bar driving the elbows down, lower fully under control. The weight assists you: the less weight, the harder it is.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Chest press (machine)","muschi":"Chest, Front delts, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Handles at mid-chest level, shoulder blades against the pad; press without locking the elbows and return slowly until you feel the stretch in the chest.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip adduction (machine)","muschi":"Adductors (inner thigh), Glutes","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Back against the pad, squeeze the legs together under control, 1 sec hold, return slowly to a comfortable stretch without letting the stack drop.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"60 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Full Body B","exercitii":[{"nr":1,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Back extension (bodyweight)","muschi":"Posterior chain (Spinal erectors, Glutes, Hamstrings)","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Pad just below the hip bones, lower with a straight back and rise to a straight line with the legs, without arching past horizontal.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Chest on the pad, pull the handles toward the stomach with the elbows close to the body, squeeze the shoulder blades 1 sec, extend the arms under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Push-up (hands on bench)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"2 × 8-12","pauza":"60 sec","indicatii":"Hands on the bench edge slightly wider than the shoulders, body in one straight line; lower the chest to the bench with elbows at 45°, press up without the hips sagging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Reverse fly (machine)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Chest against the pad, handles at shoulder height; open the arms wide, elbows slightly bent, until in line with the body, without shrugging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Full Body C","exercitii":[{"nr":1,"exercitiu":"Lateral lunge (bodyweight)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"60 sec","indicatii":"Take a wide step to the side, sit back onto the stepping leg while the other stays straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings, Calves","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Knees in line with the machine pivot, thighs locked in; pull the heels under the seat, 1 sec squeeze, return slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps, Lower traps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Grip a little wider than the shoulders, torso leaning back slightly; pull the bar to the collarbone driving the elbows down, no swinging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Shoulder press (machine)","muschi":"Shoulders (front, side delts), Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Handles at chin level, back against the pad; press overhead without locking the elbows and lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (machine, seated)","muschi":"Calves (soleus), Gastrocnemius","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Pad on the thighs near the knees, balls of the feet on the step; lower the heels as far as the ankle allows, 1 sec at the bottom, rise as high as possible.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (from knees)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Rest on the forearm, elbow under the shoulder, knees bent; lift the hips in line with the shoulders and hold. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Steady cardio (elliptical)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves, Shoulders","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"A pace where you can speak in short sentences (moderate effort), upright posture, without leaning on the handles.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-acasa-3-zile","nr_zile":3,"nivel":"incepator","loc":"acasa","tip":"Home Dumbbells","focus":"No machines: dumbbells, a bench and bodyweight","titlu":"Home Dumbbells · 3 days per week","subtitlu":"3 sessions / week · Only dumbbells, a bench or a sturdy chair","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower + core): Monday. Legs and glutes, one leg at a time\n- Day 2 (Upper): Wednesday. Chest, back, shoulders, arms\n- Day 3 (Full Body): Friday. Big movements and grip strength\n- When 15 reps feel easy, move to heavier dumbbells or slow the lowering to 3 sec."}],"sesiuni":[{"titlu":"Day 1: Lower + core","exercitii":[{"nr":1,"exercitiu":"Sumo squat (dumbbell)","muschi":"Adductors, Glutes (gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Feet well wider than the shoulders, toes out 30-45°, dumbbell hanging between the legs; sit down with the knees tracking the toes and the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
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
{"nr":3,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/side","pauza":"60 sec","indicatii":"Hand and knee on the bench, flat back; pull the dumbbell toward the hip, not the shoulder, lower to a full stretch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Dips (bench)","muschi":"Triceps, Chest, Front delts","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Hands on the bench edge, fingers forward, back close to the bench; lower to 90° at the elbows without the shoulders rising to the ears.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Farmer's walk (dumbbells)","muschi":"Traps, Forearm (grip), Core, Glutes","tip":"kg","seturi_repetari":"3 × 30-40 m","pauza":"60 sec","indicatii":"Heavy dumbbells in hand, shoulders down and back, tall torso; short, controlled steps without leaning to one side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-fesieri-core-2-zile","nr_zile":2,"nivel":"incepator","tip":"Glutes + Abs","focus":"Glutes, adductors and core, with a focus on good form","titlu":"Glutes + Abs · 2 days per week","subtitlu":"2 sessions / week (48-72h rest) · Glutes, adductors, core","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Glutes + core A): Monday or Tuesday. Hip thrusts and wide squats\n- Day 2 (Glutes + core B): Thursday or Friday. Hip hinges and single-leg work\n- The last rep of each set should be hard, but with good form."}],"sesiuni":[{"titlu":"Day 1: Glutes + core A","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90-120 sec","indicatii":"Shoulder blades on the bench edge, pad on the bar, shins vertical at the top; drive through the heels, chin tucked, 1 sec squeeze, no back arch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Sumo squat (kettlebell)","muschi":"Adductors, Glutes (gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Wide stance, toes out, kettlebell held by the horns between the legs; sit down with the chest up, knees out, stand up squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Cable pull-through (rope)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Back to the low pulley, rope between the legs; push the hips back with a flat back, then drive them forward squeezing the glutes, arms only hold the rope.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (gluteus medius, gluteus minimus)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Lean slightly forward for glute focus; open the legs under control, 1 sec at the end, return without letting the stack drop.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pallof press (cable)","muschi":"Core (anti-rotation), Obliques","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"45 sec","indicatii":"Side-on to the pulley, handle at the chest; press the arms straight out and hold 2 sec without the torso rotating, then return. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Glutes + core B","exercitii":[{"nr":1,"exercitiu":"Kettlebell swing","muschi":"Glutes (gluteus maximus), Hamstrings, Spinal erectors, Core, Forearms (grip)","tip":"kg","seturi_repetari":"4 × 15","pauza":"90 sec","indicatii":"A hip hinge, not a squat: the kettlebell swings between the legs with a flat back, then snap the hips forward; the arms only guide it to chest height.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes (gluteus maximus), Spinal erectors","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Bar close to the legs, knees soft and fixed; push the hips back until you feel the hamstring stretch, flat back, stand up squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes (gluteus maximus), Quadriceps, Adductors","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"Long step back, torso leaning slightly forward for the glutes; back knee close to the floor, push through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip adduction (cable)","muschi":"Adductors (inner thigh)","tip":"kg","seturi_repetari":"3 × 12-15/leg","pauza":"45 sec","indicatii":"Cuff on the ankle nearest the pulley, hold the machine; bring the leg across in front of the other under control and return slowly. Reps are per leg.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Back extension (with plate)","muschi":"Posterior chain (Glutes, Spinal erectors, Hamstrings)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Hold the plate at the chest; for glute focus: upper back slightly rounded, toes turned out, rise by squeezing the glutes, never past a straight line.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Interval cardio (rower)","muschi":"Cardiovascular system, Quadriceps, Glutes, Lats, Mid back, Hamstrings, Biceps, Core","tip":"min","seturi_repetari":"20 min","pauza":"","indicatii":"After 3-5 min easy: 8 rounds of 30 sec hard + 90 sec easy. Drive with the legs first, then pull the arms to the stomach.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Strength","focus":"Big barbell lifts, few heavy reps","titlu":"Strength · 3 days per week","subtitlu":"3 sessions / week · For clients with solid barbell technique","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Strength A): Monday. Squat and bench press\n- Day 2 (Strength B): Wednesday. Deadlift and overhead press\n- Day 3 (Strength C): Friday. Hip thrust and incline press\n- Long rests are part of the program: 3-5 minutes on heavy sets. Increase the weight only when every set is done with good technique."}],"sesiuni":[{"titlu":"Day 1: Strength A","exercitii":[{"nr":1,"exercitiu":"Squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Bar on the upper back, take a deep breath and brace before each rep; descend at least to parallel with the knees tracking the toes, drive up with the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (barbell)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"4 × 5","pauza":"3-5 min","indicatii":"Shoulder blades pinched and down, feet on the floor; lower the bar to mid-chest with elbows at 45-70°, press back slightly toward the shoulders. Use a spotter on heavy sets.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 6","pauza":"2-3 min","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Good morning (barbell)","muschi":"Hamstrings, Spinal erectors, Glutes","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Light bar on the upper back, knees soft; push the hips back with a flat back to near horizontal or until you feel the stretch, rise from the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Shrug (barbell)","muschi":"Upper traps, Forearm (grip)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Bar in front of the thighs, arms straight; lift the shoulders straight up to the ears, 1 sec hold, lower fully; no rolling.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pallof press (resistance band)","muschi":"Core (anti-rotation), Obliques","tip":"rep","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Band anchored to the side at chest height; press the arms straight out and hold 2 sec without rotating. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Strength B","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings, Quadriceps, Lats, Traps, Forearms (grip)","tip":"kg","seturi_repetari":"3 × 5","pauza":"3-5 min","indicatii":"Bar over mid-foot, flat back, braced core; push the floor away, keep the bar against the body, lock out by squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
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
{"nr":7,"exercitiu":"Interval cardio (bike)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"After 3-5 min easy: 6-8 rounds of 30 sec hard + 90 sec easy, then 3 min cool-down. Not on the same day as a heavy leg session.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-aparate-2-zile","nr_zile":2,"nivel":"incepator","tip":"First Steps on Machines","focus":"Your first months in the gym, machines only","titlu":"First Steps on Machines · 2 days per week","subtitlu":"2 sessions / week · Guided machines, easy to learn","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Machines A): Monday or Tuesday\n- Day 2 (Machines B): Thursday or Friday, at least 48h after Day 1\n- 2 sets of 10-12 on each machine (ACSM: 1-3 sets of 8-12 to start). When you hit 12 on both sets with clean form, add weight."}],"sesiuni":[{"titlu":"Day 1: Machines A","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Machines B","exercitii":[{"nr":1,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"90 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60-90 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation & stretch)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent at 10-15° and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Reverse fly (machine)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Chest against the pad, handles at shoulder height; open the arms wide, elbows slightly bent, until in line with the body, without shrugging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-corp-acasa-3-zile","nr_zile":3,"nivel":"incepator","loc":"acasa","tip":"Home Bodyweight","focus":"At home, no equipment: bodyweight only","titlu":"Home Bodyweight · 3 days per week","subtitlu":"3 sessions / week · No equipment, just a sturdy chair","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Full Body A): Monday\n- Day 2 (Full Body B): Wednesday\n- Day 3 (Full Body C): Friday\n- When every set is easy at the top of the range, move to the harder version (e.g. bench push-ups → knee → full) or lower over 3 sec."}],"sesiuni":[{"titlu":"Day 1: Full Body A","exercitii":[{"nr":1,"exercitiu":"Squat (bodyweight)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Feet shoulder-width, toes slightly out, arms reaching forward; sit the hips back and down, knees tracking the toes and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Push-up (hands on bench)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"60-90 sec","indicatii":"Hands on the bench edge slightly wider than the shoulders, body in one straight line; lower the chest to the bench with elbows at 45°, press up without the hips sagging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Glute bridge (bodyweight)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"rep","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Lying on your back, feet close to the glutes; drive through the heels to a straight shoulder-hip-knee line, squeeze the glutes 2 sec at the top without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (floor)","muschi":"Back (spinal erectors), Glutes, Mid traps","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Lying face down, arms reaching forward, eyes down; lift the arms, chest and legs a few centimetres while squeezing the glutes, hold 2 sec and lower under control, without tipping the head back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"3 × 8/side","pauza":"45 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 20-40s","pauza":"45 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Full Body B","exercitii":[{"nr":1,"exercitiu":"Reverse lunge (bodyweight)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"rep","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"Take a long step back and lower until the back knee nearly touches the floor; torso upright, front knee over the foot; return by pushing through the front leg. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Push-up (from knees)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60-90 sec","indicatii":"On your knees, straight knee-to-shoulder line, hands slightly wider than the shoulders; lower close to the floor, elbows at 45°. When all reps are easy, move to your toes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Glute bridge (single-leg)","muschi":"Glutes (gluteus maximus, gluteus medius), Hamstrings, Core","tip":"rep","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"One leg straight or hugged to the chest, the other drives through the heel; keep the pelvis level without dropping on the free side. All reps on one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"3 × 8/side","pauza":"45 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral lunge (bodyweight)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"rep","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Take a wide step to the side, sit back onto the stepping leg while the other stays straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (from knees)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"3 × 20-30s","pauza":"45 sec","indicatii":"Rest on the forearm, elbow under the shoulder, knees bent; lift the hips in line with the shoulders and hold. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Full Body C","tip_orar":"Full body","exercitii":[{"nr":1,"exercitiu":"Chair squat (bodyweight)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"rep","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"In front of a sturdy chair, feet shoulder-width; lower under control until you lightly touch the seat, without sitting down, and stand up pushing through the whole foot. Arms forward for balance.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Push-up (bodyweight)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 5-12","pauza":"90 sec","indicatii":"Hands slightly wider than the shoulders, body in a straight line from head to heels; lower close to the floor with the elbows at 45° to the body, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Calf raise (bodyweight)","muschi":"Calves (gastrocnemius, soleus)","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"On the edge of a step, holding a wall; lower the heels below the step to stretch the calves, rise as high as you can on the toes, 1 sec at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (floor)","muschi":"Back (spinal erectors), Glutes, Mid traps","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Lying face down, arms reaching forward, eyes down; lift the arms, chest and legs a few centimetres while squeezing the glutes, hold 2 sec and lower under control, without tipping the head back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mountain climbers","muschi":"Core, Hip flexors, Shoulders, Cardiovascular system","tip":"sec","seturi_repetari":"3 × 20-30s","pauza":"45 sec","indicatii":"In a push-up position, hands under the shoulders, body straight; drive the knees toward the chest one at a time at a steady pace, without lifting the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank shoulder taps","muschi":"Core (anti-rotation), Obliques, Shoulders","tip":"rep","seturi_repetari":"3 × 8/side","pauza":"45 sec","indicatii":"In a push-up position, feet wider for stability; tap the opposite shoulder with one hand without the hips rotating, then switch. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-50-plus-2-zile","nr_zile":2,"nivel":"incepator","tip":"Strength & Balance","focus":"Strength, balance and everyday movement; also suits people over 50","titlu":"Strength & Balance · 2 days per week","subtitlu":"2 sessions / week · Machines, light dumbbells and balance","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Strength + balance A): Monday or Tuesday\n- Day 2 (Strength + balance B): Thursday or Friday\n- Following ACSM / AHA for adults over 50: at least 2 days a week, 8-10 exercises for the major muscle groups, 10-15 reps, plus balance exercises. On the other days, walk."}],"sesiuni":[{"titlu":"Day 1: Strength + balance A","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Chair squat (bodyweight)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"rep","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"In front of a sturdy chair, feet shoulder-width; lower under control until you lightly touch the seat, without sitting down, and stand up pushing through the whole foot. Arms forward for balance.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"2 × 6-8/side","pauza":"45 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Single-leg balance","muschi":"Glutes (gluteus medius), Calves, Core","tip":"sec","seturi_repetari":"3 × 15-30s","pauza":"30 sec","indicatii":"Next to a wall or chair back, for safety; stand on one leg with the knee soft and the hips level. When 30 sec is easy, close your eyes or stand on a cushion. Time is per leg.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Farmer's walk (dumbbells)","muschi":"Traps, Forearm (grip), Core, Glutes","tip":"kg","seturi_repetari":"2 × 20-30 m","pauza":"60 sec","indicatii":"Heavy dumbbells in hand, shoulders down and back, tall torso; short, controlled steps without leaning to one side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Strength + balance B","exercitii":[{"nr":1,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"90 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes, Quadriceps","tip":"kg","seturi_repetari":"2 × 8-10 / picior","pauza":"90 sec","indicatii":"Working foot on the bench, heel pressing firmly, push only through the top leg with no push-off from the floor; slow 3-second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"60-90 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Glute bridge (bodyweight)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Lying on your back, feet close to the glutes; drive through the heels to a straight shoulder-hip-knee line, squeeze the glutes 2 sec at the top without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Side plank (from knees)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 15-20s","pauza":"45 sec","indicatii":"Rest on the forearm, elbow under the shoulder, knees bent; lift the hips in line with the shoulders and hold. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"Single-leg balance","muschi":"Glutes (gluteus medius), Calves, Core","tip":"sec","seturi_repetari":"3 × 15-30s","pauza":"30 sec","indicatii":"Next to a wall or chair back, for safety; stand on one leg with the knee soft and the hips level. When 30 sec is easy, close your eyes or stand on a cushion. Time is per leg.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-glute-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Glutes First","focus":"Glutes first, a balanced full body","titlu":"Glutes First · 3 days per week","subtitlu":"3 sessions / week · Glutes 3 times a week","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Glutes + quads): Monday\n- Day 2 (Upper body + glutes): Wednesday\n- Day 3 (Glutes + hamstrings): Friday\n- The glutes get over 10 sets a week, as ACSM (2026) recommends for muscle growth."}],"sesiuni":[{"titlu":"Day 1: Glutes + quads","exercitii":[{"nr":1,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal squeeze at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 30-45s","pauza":"45 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper body + glutes","exercitii":[{"nr":1,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12-15/leg","pauza":"45 sec","indicatii":"Torso leaning 45°, neutral spine; move the leg back and slightly out at 30-45°, squeeze the glute hard at the top.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Glutes + hamstrings","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down along the thighs and shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (Smith)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Bar on the hips with a pad, shoulder blades on the bench edge, feet shoulder-width; drive the hips up to a straight shoulder-to-knee line, chin tucked, 1 sec at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes, Quadriceps","tip":"kg","seturi_repetari":"3 × 10 / picior","pauza":"90 sec","indicatii":"Working foot on the bench, heel pressing firmly, push only through the top leg with no push-off from the floor; slow 3-second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (biceps femoris, semitendinosus, semimembranosus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; powerful curl with a 1 sec pause, 3-second lowering tempo.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip abduction (cable)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 12-15/side","pauza":"45 sec","indicatii":"Keep the body rigid, the movement comes strictly from the hip joint; control through the full range.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Back extension (with plate)","muschi":"Posterior chain (Glutes, Spinal erectors, Hamstrings)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Hold the plate at the chest; for glute focus: upper back slightly rounded, toes turned out, rise by squeezing the glutes, never past a straight line.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-hipertrofie-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Full Body for Muscle","focus":"Muscle on the whole body, each group 3 times","titlu":"Full Body for Muscle · 3 days per week","subtitlu":"3 sessions / week · Full body, 8-15 reps","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Full Body A): Monday\n- Day 2 (Full Body B): Wednesday\n- Day 3 (Full Body C): Friday\n- Each major muscle group gets 9-12 sets a week (ACSM 2026: at least 10 sets per muscle for growth)."}],"sesiuni":[{"titlu":"Day 1: Full Body A","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"2 min","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90-120 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"60-90 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Kneeling, rope by your forehead; curl your ribs toward your pelvis while fully exhaling, hips stay still; return under control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Full Body B","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"2 min","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Full Body C","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"90-120 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"90 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Chest fly (cable crossover)","muschi":"Chest, Front delts","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Between the pulleys, set at shoulder height, one step forward, slight lean; bring the hands together in an arc in front of the chest with soft elbows, squeeze 1 sec and return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Overhead triceps extension (dumbbell)","muschi":"Triceps (long head)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Hold the dumbbell overhead with both hands, elbows forward and close; lower behind the head, then extend without flaring the elbows.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-express-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Quick Full Body","focus":"Full body in 30 minutes, with supersets","titlu":"Quick Full Body · 3 days per week","subtitlu":"3 sessions / week · ~30 min, exercises in pairs","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Express A): Monday\n- Day 2 (Express B): Wednesday\n- Day 3 (Express C): Friday\n- Exercises come in pairs (supersets): do the first, go straight to the second, then rest. Each pair works different muscles, so the weights do not drop (Iversen et al., Sports Medicine 2021)."}],"sesiuni":[{"titlu":"Day 1: Express A","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"2 × 30-45s","pauza":"60 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Express B","exercitii":[{"nr":1,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Triceps pushdown (cable, bar)","muschi":"Triceps","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. At the high pulley, straight or V bar, elbows pinned to your sides; push the bar down to straight arms without lifting the elbows, and return to 90°.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Biceps curl (cable)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"At the low pulley with a straight or EZ bar, elbows fixed by your sides; curl up to the shoulders, squeeze 1 sec and lower under control to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Express C","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Split squat (dumbbells)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. One foot forward, one back, hip-width apart, dumbbells at your sides; lower straight down until the back knee nearly touches the floor and stand up without moving the feet. All reps on one leg, then switch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"One-arm row (cable)","muschi":"Lats, Mid back, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/side","pauza":"90 sec","indicatii":"At the low or mid pulley, handle in one hand; drive the elbow back along the body toward the hip without twisting the torso, and let the arm reach fully on the way back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Pallof press (cable)","muschi":"Core (anti-rotation), Obliques","tip":"kg","seturi_repetari":"2 × 10/side","pauza":"15 sec","indicatii":"Superset with the next exercise: move to it without rest. Side-on to the pulley, handle at the chest; press the arms straight out and hold 2 sec without the torso rotating, then return. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-core-15","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Home abs","focus":"","titlu":"Home abs","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Home abs","exercitii":[{"nr":1,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"30 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Crunch (floor)","muschi":"Rectus abdominis, Obliques","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"30 sec","indicatii":"Lying on your back, knees bent, hands by the temples without pulling the head; lift the shoulder blades off the floor by curling the ribs toward the pelvis as you exhale, lower back stays down, lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"30 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (floor)","muschi":"Back (spinal erectors), Glutes, Mid traps","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"30 sec","indicatii":"Lying face down, arms reaching forward, eyes down; lift the arms, chest and legs a few centimetres while squeezing the glutes, hold 2 sec and lower under control, without tipping the head back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mountain climbers","muschi":"Core, Hip flexors, Shoulders, Cardiovascular system","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"30 sec","indicatii":"In a push-up position, hands under the shoulders, body straight; drive the knees toward the chest one at a time at a steady pace, without lifting the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank shoulder taps","muschi":"Core (anti-rotation), Obliques, Shoulders","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"30 sec","indicatii":"In a push-up position, feet wider for stability; tap the opposite shoulder with one hand without the hips rotating, then switch. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-core-sala","nr_zile":1,"antrenament":true,"tip":"Gym abs","focus":"","titlu":"Gym abs","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Gym abs","exercitii":[{"nr":1,"exercitiu":"Ab wheel rollout","muschi":"Rectus abdominis, Deep core, Lats","tip":"rep","seturi_repetari":"3 × 6-10","pauza":"60 sec","indicatii":"From the knees, wheel under the shoulders, abs and glutes braced; roll forward only as far as the back stays flat, without the lower back sagging, and pull back with the abs.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hanging knee raise","muschi":"Lower abs, Hip flexors, Obliques","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Hanging from the bar with active shoulders, no swinging; raise the knees toward the chest by curling the pelvis up, lower under control to straight legs.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pallof press (cable)","muschi":"Core (anti-rotation), Obliques","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"45 sec","indicatii":"Side-on to the pulley, handle at the chest; press the arms straight out and hold 2 sec without the torso rotating, then return. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Kneeling, rope by your forehead; curl your ribs toward your pelvis while fully exhaling, hips stay still; return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-fesieri-30","nr_zile":1,"antrenament":true,"tip":"Glute session","focus":"","titlu":"Glute session","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Glute session","exercitii":[{"nr":1,"exercitiu":"Hip thrust (Smith)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90 sec","indicatii":"Bar on the hips with a pad, shoulder blades on the bench edge, feet shoulder-width; drive the hips up to a straight shoulder-to-knee line, chin tucked, 1 sec at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Glute kickback (cable)","muschi":"Glutes (Gluteus maximus & medius)","tip":"kg","seturi_repetari":"3 × 12-15/leg","pauza":"45 sec","indicatii":"Torso leaning 45°, neutral spine; move the leg back and slightly out at 30-45°, squeeze the glute hard at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip abduction (machine)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"60 sec","indicatii":"Lean the torso forward to 45°, open wide, hold 1-2 seconds at peak contraction.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-piept-triceps","nr_zile":1,"antrenament":true,"tip":"Chest + Triceps","focus":"","titlu":"Chest + Triceps","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Chest + Triceps","exercitii":[{"nr":1,"exercitiu":"Bench press (Smith)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Set the bench so the bar lowers to mid-chest, shoulder blades squeezed, feet on the floor; lower under control until it lightly touches the chest, elbows at 45-60°, press until the arms are almost straight.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Chest fly (cable crossover)","muschi":"Chest, Front delts","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Between the pulleys, set at shoulder height, one step forward, slight lean; bring the hands together in an arc in front of the chest with soft elbows, squeeze 1 sec and return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Push-up (bodyweight)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"2 × 8-15","pauza":"60 sec","indicatii":"Hands slightly wider than the shoulders, body in a straight line from head to heels; lower close to the floor with the elbows at 45° to the body, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Triceps pushdown (cable, bar)","muschi":"Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"At the high pulley, straight or V bar, elbows pinned to your sides; push the bar down to straight arms without lifting the elbows, and return to 90°.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Triceps kickback (dumbbell)","muschi":"Triceps","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"One hand and one knee on a bench, working upper arm against the body, parallel to the floor; straighten the elbow fully, hold 1 sec and return without moving the shoulder.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-spate-biceps","nr_zile":1,"antrenament":true,"tip":"Back + Arms","focus":"","titlu":"Back + Arms","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Back + Arms","exercitii":[{"nr":1,"exercitiu":"Lat pulldown (close grip)","muschi":"Lats, Biceps, Rhomboids","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"V-handle, palms facing, thighs locked in; pull the handle to the upper chest by driving the shoulders down and the elbows by your sides, return to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"One-arm row (cable)","muschi":"Lats, Mid back, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/side","pauza":"60-90 sec","indicatii":"At the low or mid pulley, handle in one hand; drive the elbow back along the body toward the hip without twisting the torso, and let the arm reach fully on the way back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Straight-arm pulldown (cable)","muschi":"Lats, Triceps (long head), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"At the high pulley, slight hip hinge, arms straight with soft elbows; sweep the bar down to the thighs from the shoulders only, without bending the elbows, and return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (barbell)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"60-90 sec","indicatii":"Standing, bar at shoulder width with palms up, elbows by your sides; curl the bar from the elbows only, without swinging the torso, and lower to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Concentration curl (dumbbell)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"2 × 10-12/arm","pauza":"45 sec","indicatii":"Seated, elbow braced against the inner thigh; curl the dumbbell toward the shoulder without moving the elbow, squeeze 1 sec and lower slowly to a straight arm.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-umeri","nr_zile":1,"antrenament":true,"tip":"Shoulders","focus":"","titlu":"Shoulders","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Shoulders","exercitii":[{"nr":1,"exercitiu":"Shoulder press (Arnold, dumbbells)","muschi":"Front and side delts, Triceps","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Seated with back support, dumbbells in front of the shoulders with palms facing you; press up while turning the palms forward, to almost straight arms, and lower along the same path.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms slightly bent, lead the movement with the elbow up to shoulder height; slow 2-3 second descent, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Front raise (dumbbells)","muschi":"Front delts, Upper chest","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Standing, dumbbells in front of the thighs, elbows slightly bent; raise the arms forward to shoulder height without swinging from the back, and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Reverse fly (dumbbells, bent-over)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Hinged almost horizontal, light dumbbells, elbows slightly bent; raise the arms out to shoulder height, no momentum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Shrug (barbell)","muschi":"Upper traps, Forearm (grip)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Bar in front of the thighs, arms straight; lift the shoulders straight up to the ears, 1 sec hold, lower fully; no rolling.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-brate","nr_zile":1,"antrenament":true,"tip":"Arms","focus":"","titlu":"Arms","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Arms","exercitii":[{"nr":1,"exercitiu":"Biceps curl (cable)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"At the low pulley with a straight or EZ bar, elbows fixed by your sides; curl up to the shoulders, squeeze 1 sec and lower under control to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Overhead triceps extension (dumbbell)","muschi":"Triceps (long head)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Hold the dumbbell overhead with both hands, elbows forward and close; lower behind the head, then extend without flaring the elbows.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (dumbbells, incline bench)","muschi":"Biceps brachii (long head), Brachialis","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Back and head against the bench, maximal stretch at the bottom, curl with full supination at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dips (bench)","muschi":"Triceps, Chest, Front delts","tip":"rep","seturi_repetari":"2 × 10-15","pauza":"60 sec","indicatii":"Hands on the bench edge, fingers forward, back close to the bench; lower to 90° at the elbows without the shoulders rising to the ears.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-picioare-sala","nr_zile":1,"antrenament":true,"tip":"Gym legs","focus":"","titlu":"Gym legs","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Gym legs","exercitii":[{"nr":1,"exercitiu":"Front squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Bar resting on the front of the shoulders, elbows high and forward, torso as upright as possible; squat down between the knees as deep as you can with a flat back and heels down, drive up keeping the elbows high.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Leg press (single-leg, machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12/leg","pauza":"90 sec","indicatii":"One foot in the middle of the platform, the other on the floor or frame; lower as far as you can without the hips lifting off the pad and press through the whole foot without locking the knee.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down along the thighs and shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Split squat (dumbbells)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"One foot forward, one back, hip-width apart, dumbbells at your sides; lower straight down until the back knee nearly touches the floor and stand up without moving the feet. All reps on one leg, then switch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-picioare-acasa","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Home legs","focus":"","titlu":"Home legs","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Home legs","exercitii":[{"nr":1,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (single-leg, dumbbell)","muschi":"Hamstrings, Glutes (gluteus maximus, gluteus medius), Core","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"Dumbbell in the hand opposite the standing leg; hinge the hips back as the free leg rises behind you, flat back, hips square; stand up by squeezing the glute. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60-90 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Glute bridge (dumbbell)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Hold the dumbbell on the hips with both hands; same movement as the basic bridge: drive through the heels, 2 sec squeeze at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (bodyweight)","muschi":"Calves (gastrocnemius, soleus)","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"On the edge of a step, holding a wall; lower the heels below the step to stretch the calves, rise as high as you can on the toes, 1 sec at the top.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-superior-acasa","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Home upper body","focus":"","titlu":"Home upper body","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Home upper body","exercitii":[{"nr":1,"exercitiu":"Push-up (bodyweight)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60-90 sec","indicatii":"Hands slightly wider than the shoulders, body in a straight line from head to heels; lower close to the floor with the elbows at 45° to the body, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Row (resistance band)","muschi":"Mid back (Rhomboids, Mid traps), Lats, Biceps","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Band anchored at chest height or looped under the feet; pull the ends toward the waist with the elbows close, squeeze the shoulder blades 1 sec and return slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Chest fly (dumbbells)","muschi":"Chest, Front delts","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Lying on a bench, dumbbells over the chest with palms facing, elbows slightly bent and fixed; open the arms in an arc until you feel the stretch in the chest, at shoulder level, then squeeze back up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"45 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-hiit-20","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Home HIIT","focus":"","titlu":"Home HIIT","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Home HIIT","exercitii":[{"nr":1,"exercitiu":"Jumping jacks","muschi":"Cardiovascular system, Calves, Shoulders, Glutes (gluteus medius), Adductors","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Circuit: 30 sec work, 30 sec rest, exercises in order, 4 rounds. Jump the feet apart while raising the arms overhead, then back; land softly on the balls of the feet. No-jump option: step out to the side one leg at a time.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Squat (bodyweight)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"rep","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Feet shoulder-width, toes slightly out, arms reaching forward; sit the hips back and down, knees tracking the toes and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Mountain climbers","muschi":"Core, Hip flexors, Shoulders, Cardiovascular system","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"In a push-up position, hands under the shoulders, body straight; drive the knees toward the chest one at a time at a steady pace, without lifting the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Reverse lunge (bodyweight)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"rep","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Take a long step back and lower until the back knee nearly touches the floor; torso upright, front knee over the foot; return by pushing through the front leg. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Burpees","muschi":"Cardiovascular system, Quadriceps, Glutes, Chest, Triceps, Front delts, Core","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"From standing, squat to put the hands down, jump (or step) the feet back to a push-up position, bring them back to the hands and stand up with a small jump. The push-up is optional.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Jump rope","muschi":"Cardiovascular system, Calves","tip":"sec","seturi_repetari":"4 × 30s","pauza":"30 sec","indicatii":"Turn the rope from the wrists, elbows close to the body; small hops on the balls of the feet, knees soft. Without a rope, mimic the movement.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-mobilitate","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Mobility & Stretching","focus":"","titlu":"Mobility & Stretching","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Mobility & Stretching","exercitii":[{"nr":1,"exercitiu":"Cat-cow (quadruped)","muschi":"Spinal erectors, Upper back (thoracic spine), Core","tip":"rep","seturi_repetari":"2 × 8","pauza":"15 sec","indicatii":"On all fours, hands under the shoulders, knees under the hips; round the back one vertebra at a time as you exhale, then drop the chest and lift the gaze as you inhale. Slow, pain-free movement.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Thoracic rotation (quadruped)","muschi":"Upper back (thoracic spine), Obliques, Shoulders","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"15 sec","indicatii":"On all fours, one hand behind the head; rotate the elbow toward the supporting hand, then open it toward the ceiling following it with your eyes, hips still. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Hip flexor stretch (half-kneeling lunge)","muschi":"Hip flexors (iliopsoas), Quadriceps (rectus femoris), Glutes","tip":"sec","seturi_repetari":"2 × 30s","pauza":"15 sec","indicatii":"One knee on the floor (on a pad), the other foot forward at 90°; squeeze the glute of the back leg and shift the hips gently forward until you feel the stretch at the front of the hip, torso upright. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"World's greatest stretch","muschi":"Hip flexors, Hamstrings, Upper back (thoracic spine), Glutes","tip":"rep","seturi_repetari":"2 × 5/side","pauza":"15 sec","indicatii":"Long lunge forward, the hand on the same side as the front foot on the floor; drop the elbow toward the ankle, then rotate and reach the arm to the ceiling, eyes on the hand. Return and switch. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"15 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Glute bridge (bodyweight)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"rep","seturi_repetari":"2 × 12","pauza":"15 sec","indicatii":"Lying on your back, feet close to the glutes; drive through the heels to a straight shoulder-hip-knee line, squeeze the glutes 2 sec at the top without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-cardio-30","nr_zile":1,"antrenament":true,"tip":"Steady cardio","focus":"","titlu":"Steady cardio","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Steady cardio","exercitii":[{"nr":1,"exercitiu":"Steady cardio (treadmill)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"Incline 10-12%, speed 4.5-5.5 km/h, step firmly on the whole foot, keep the torso upright without holding the handles (aerobic Zone 2).","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Steady cardio (elliptical)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves, Shoulders","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"A pace where you can speak in short sentences (moderate effort), upright posture, without leaning on the handles.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-cardio-intervale","nr_zile":1,"antrenament":true,"tip":"Interval cardio","focus":"","titlu":"Interval cardio","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Interval cardio","exercitii":[{"nr":1,"exercitiu":"Interval cardio (bike)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"After 3-5 min easy: 6-8 rounds of 30 sec hard + 90 sec easy, then 3 min cool-down. Not on the same day as a heavy leg session.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-banda-2-zile","nr_zile":2,"nivel":"incepator","loc":"acasa","tip":"Home Resistance Bands","focus":"At home or travelling, resistance bands only","titlu":"Home Resistance Bands · 2 days per week","subtitlu":"2 sessions / week · A set of resistance bands (with handles and a mini band)","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Bands A): Monday or Tuesday\n- Day 2 (Bands B): Thursday or Friday, at least 48h after Day 1\n- Bands come in different resistances (light, medium, heavy): when you hit 15 clean reps on every set, move to the next band or shorten the band (ACSM: 2-3 days per week, all major muscle groups)."}],"sesiuni":[{"titlu":"Day 1: Bands A","exercitii":[{"nr":1,"exercitiu":"Squat (resistance band)","muschi":"Quadriceps, Glutes, Adductors, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Stand on the band with feet shoulder-width and hold the ends at the shoulders; sit the hips back with the knees tracking over the toes, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (resistance band)","muschi":"Chest, Triceps, Front delts","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Band anchored behind you at chest height (door, post) or wrapped under the shoulder blades; press forward until the arms are almost straight, elbows at 45°, return slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Row (resistance band)","muschi":"Mid back (Rhomboids, Mid traps), Lats, Biceps","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Band anchored at chest height or looped under the feet; pull the ends toward the waist with the elbows close, squeeze the shoulder blades 1 sec and return slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Glute bridge (resistance band)","muschi":"Glutes (gluteus maximus and medius), Hamstrings","tip":"rep","seturi_repetari":"2 × 15","pauza":"45 sec","indicatii":"Mini band just above the knees, feet on the floor close to the glutes; lift the hips while pushing the knees slightly out, hold 1 second at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Band pull-apart (resistance band)","muschi":"Rear delts, Mid back (Rhomboids, Mid traps)","tip":"rep","seturi_repetari":"2 × 15","pauza":"45 sec","indicatii":"Arms straight in front of the chest, band held shoulder-width; pull the band to the chest by spreading the arms out and squeezing the shoulder blades, return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Bands B","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (resistance band)","muschi":"Hamstrings, Glutes, Lower back (erectors)","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Stand on the band, knees slightly bent; push the hips back with a flat back until you feel the stretch in the hamstrings, return by squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Lat pulldown (resistance band)","muschi":"Lats, Biceps, Mid back (Rhomboids)","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Band anchored high (door, bar); pull the elbows down to the ribs with the chest up and shoulder blades down, return under control to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (resistance band)","muschi":"Delts (front, side), Triceps, Core","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"60 sec","indicatii":"Stand on the band, ends at shoulder level; press overhead without arching the back, abs braced, lower under control to the shoulders.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral band walk (resistance band)","muschi":"Glutes (gluteus medius), Abductors","tip":"rep","seturi_repetari":"2 × 10/side","pauza":"45 sec","indicatii":"Mini band above the knees or at the ankles, knees slightly bent; take short side steps keeping the band tense the whole time and the torso still.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (resistance band)","muschi":"Biceps, Brachialis, Forearms","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"Stand on the band, elbows tucked to the sides; curl the hands to the shoulders without swinging the torso, lower slowly to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Triceps extension (resistance band)","muschi":"Triceps","tip":"rep","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"Band anchored high (door) or held with one hand at the chest; straighten the arm down or overhead moving only the forearm, elbow stays still.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"2 × 20-30s","pauza":"45 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-gantere-acasa-4-zile","nr_zile":4,"nivel":"intermediar","loc":"acasa","tip":"Home Dumbbells Upper/Lower","focus":"At home with dumbbells: upper body and legs on separate days","titlu":"Home Dumbbells Upper/Lower · 4 days per week","subtitlu":"4 sessions / week · Dumbbells and a bench or sturdy chair","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Legs A): Monday\n- Day 2 (Upper A): Tuesday\n- Day 3 (Legs B): Thursday\n- Day 4 (Upper B): Friday\n- Each muscle group twice a week, at least 48h apart (NSCA). With fixed dumbbells, first add reps up to the top of the range, then move to the next pair."}],"sesiuni":[{"titlu":"Day 1: Legs A","exercitii":[{"nr":1,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 8-10/leg","pauza":"60-90 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Glute bridge (dumbbell)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Hold the dumbbell on the hips with both hands; same movement as the basic bridge: drive through the heels, 2 sec squeeze at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Single-leg calf raise (dumbbell)","muschi":"Calves","tip":"kg","seturi_repetari":"3 × 12/leg","pauza":"45 sec","indicatii":"On one leg, toes on a step and a dumbbell in the same-side hand; lower the heel below the step, rise as high as you can, 1 second at the top. Hold on with the other hand.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"3 × 8/side","pauza":"45 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper A","exercitii":[{"nr":1,"exercitiu":"Floor press (dumbbells)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"On your back, knees bent; lower the dumbbells until the upper arms lightly touch the floor, elbows at 45°, then press over the chest. Good at home, no bench needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pullover (dumbbell)","muschi":"Lats, Chest, Triceps (long head)","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"On your back (bench or floor), dumbbell held with both hands over the chest; lower it in an arc behind the head with slightly bent elbows until you feel a stretch, then return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Overhead triceps extension (dumbbell)","muschi":"Triceps (long head)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Hold the dumbbell overhead with both hands, elbows forward and close; lower behind the head, then extend without flaring the elbows.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Legs B","exercitii":[{"nr":1,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60-90 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (single-leg, dumbbell)","muschi":"Hamstrings, Glutes (gluteus maximus, gluteus medius), Core","tip":"kg","seturi_repetari":"3 × 8/leg","pauza":"60 sec","indicatii":"Dumbbell in the hand opposite the standing leg; hinge the hips back as the free leg rises behind you, flat back, hips square; stand up by squeezing the glute. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Sumo squat (dumbbell)","muschi":"Adductors, Glutes (gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"60-90 sec","indicatii":"Feet well wider than the shoulders, toes out 30-45°, dumbbell hanging between the legs; sit down with the knees tracking the toes and the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes, Quadriceps","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"Working foot on the bench, heel pressing firmly, push only through the top leg with no push-off from the floor; slow 3-second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral lunge (dumbbell)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"kg","seturi_repetari":"2 × 8/side","pauza":"60 sec","indicatii":"Dumbbell held at the chest; wide step to the side, hips back, knee tracking the toes, other leg straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"2 × 20-30s/side","pauza":"45 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Upper B","exercitii":[{"nr":1,"exercitiu":"Push-up (bodyweight)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60 sec","indicatii":"Hands slightly wider than the shoulders, body in a straight line from head to heels; lower close to the floor with the elbows at 45° to the body, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Bent-over row (dumbbells)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Hinged to 45° at the hips, flat back, knees soft; row the dumbbells toward the hips with the elbows close, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (Arnold, dumbbells)","muschi":"Front and side delts, Triceps","tip":"kg","seturi_repetari":"3 × 10","pauza":"60-90 sec","indicatii":"Seated with back support, dumbbells in front of the shoulders with palms facing you; press up while turning the palms forward, to almost straight arms, and lower along the same path.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Reverse fly (dumbbells, bent-over)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Hinged almost horizontal, light dumbbells, elbows slightly bent; raise the arms out to shoulder height, no momentum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Biceps curl (dumbbells)","muschi":"Biceps brachii, Brachialis","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"45 sec","indicatii":"Arms vertical, turn the palm toward the ceiling on the way up, keep the elbows fixed without pushing them forward; full stretch at the bottom.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Triceps kickback (dumbbell)","muschi":"Triceps","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"One hand and one knee on a bench, working upper arm against the body, parallel to the floor; straighten the elbow fully, hold 1 sec and return without moving the shoulder.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-calistenie-3-zile","nr_zile":3,"nivel":"intermediar","loc":"acasa","tip":"Home Calisthenics","focus":"No equipment, for those past the basic exercises","titlu":"Home Calisthenics · 3 days per week","subtitlu":"3 sessions / week · Just a sturdy chair and a wall","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Single-leg legs): Monday\n- Day 2 (Upper + core): Wednesday\n- Day 3 (Circuit): Friday\n- Without weights, progress comes from harder variations (feet higher, single leg), slower tempo and extra reps."}],"sesiuni":[{"titlu":"Day 1: Single-leg legs","exercitii":[{"nr":1,"exercitiu":"Bulgarian split squat (bodyweight)","muschi":"Quadriceps, Glutes, Adductors","tip":"rep","seturi_repetari":"3 × 10-12/leg","pauza":"60 sec","indicatii":"Back foot with the toes on a chair, front foot a big step ahead; lower straight down close to the floor, front knee over the toes, drive up through the heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Single-leg box squat (chair)","muschi":"Quadriceps, Glutes (gluteus medius), Core","tip":"rep","seturi_repetari":"3 × 6-8/leg","pauza":"60 sec","indicatii":"In front of a chair, on one leg with the other straight ahead; lower under control until you touch the chair, without dropping onto it, and stand up on the same leg. Arms forward for balance.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Glute bridge (single-leg)","muschi":"Glutes (gluteus maximus, gluteus medius), Hamstrings, Core","tip":"rep","seturi_repetari":"3 × 12/leg","pauza":"45 sec","indicatii":"One leg straight or hugged to the chest, the other drives through the heel; keep the pelvis level without dropping on the free side. All reps on one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral lunge (bodyweight)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"rep","seturi_repetari":"3 × 10/side","pauza":"45 sec","indicatii":"Take a wide step to the side, sit back onto the stepping leg while the other stays straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Wall sit","muschi":"Quadriceps, Glutes","tip":"sec","seturi_repetari":"3 × 30-45s","pauza":"45 sec","indicatii":"Back flat against the wall, slide down until the thighs are almost parallel to the floor, knees over the ankles; hold the position breathing normally.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Calf raise (bodyweight)","muschi":"Calves (gastrocnemius, soleus)","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"On the edge of a step, holding a wall; lower the heels below the step to stretch the calves, rise as high as you can on the toes, 1 sec at the top.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper + core","exercitii":[{"nr":1,"exercitiu":"Decline push-up (feet on a chair)","muschi":"Chest (upper), Front delts, Triceps, Core","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"60 sec","indicatii":"Toes on a sturdy chair, hands slightly wider than the shoulders; body straight, lower the chest towards the floor with the elbows at 45°, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pike push-up (bodyweight)","muschi":"Delts (front), Triceps, Upper traps","tip":"rep","seturi_repetari":"3 × 6-10","pauza":"60 sec","indicatii":"From a push-up position, lift the hips into an upside-down \"V\"; lower the top of the head towards the floor between the hands, push back up. Harder: feet on a chair.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Prone Y-T-W raise (floor)","muschi":"Mid and lower traps, Rear delts, Mid back (Rhomboids)","tip":"rep","seturi_repetari":"3 × 5","pauza":"45 sec","indicatii":"Face down, forehead on a towel; lift the arms in turn into a Y, T and W shape, thumbs up and shoulder blades squeezed, 2 seconds at the top. One rep = Y + T + W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Diamond push-up (bodyweight)","muschi":"Triceps, Chest, Front delts","tip":"rep","seturi_repetari":"3 × 6-10","pauza":"60 sec","indicatii":"Hands close together under the chest, thumbs and index fingers forming a diamond; lower with the elbows close to the body, push up. Easier: from the knees.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Superman (floor)","muschi":"Back (spinal erectors), Glutes, Mid traps","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Lying face down, arms reaching forward, eyes down; lift the arms, chest and legs a few centimetres while squeezing the glutes, hold 2 sec and lower under control, without tipping the head back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hollow hold (floor)","muschi":"Abs (rectus abdominis), Hip flexors","tip":"sec","seturi_repetari":"3 × 20-30s","pauza":"45 sec","indicatii":"On your back, press the lower back into the floor, lift the shoulders and straight legs a few inches; hold without the back lifting off. Easier: knees bent.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Circuit","tip_orar":"Full body","exercitii":[{"nr":1,"exercitiu":"Jump squat (bodyweight)","muschi":"Quadriceps, Glutes, Calves","tip":"rep","seturi_repetari":"3 × 10","pauza":"","indicatii":"Circuit: exercises in order with no rest between them; 90 sec rest after each round, 3 rounds. Lower into a half squat, jump explosively up and land softly on the balls of the feet with bent knees, straight into the next rep.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Push-up (bodyweight)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"","indicatii":"Hands slightly wider than the shoulders, body in a straight line from head to heels; lower close to the floor with the elbows at 45° to the body, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Jump lunge (bodyweight)","muschi":"Quadriceps, Glutes, Calves","tip":"rep","seturi_repetari":"3 × 8/leg","pauza":"","indicatii":"From a lunge, jump and switch legs in the air, land softly in a lunge on the other leg, torso upright. Easier: alternating lunges without the jump.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Plank shoulder taps","muschi":"Core (anti-rotation), Obliques, Shoulders","tip":"rep","seturi_repetari":"3 × 10/side","pauza":"","indicatii":"In a push-up position, feet wider for stability; tap the opposite shoulder with one hand without the hips rotating, then switch. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Mountain climbers","muschi":"Core, Hip flexors, Shoulders, Cardiovascular system","tip":"sec","seturi_repetari":"3 × 30s","pauza":"","indicatii":"In a push-up position, hands under the shoulders, body straight; drive the knees toward the chest one at a time at a steady pace, without lifting the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Burpees","muschi":"Cardiovascular system, Quadriceps, Glutes, Chest, Triceps, Front delts, Core","tip":"sec","seturi_repetari":"3 × 8","pauza":"90 sec","indicatii":"From standing, squat to put the hands down, jump (or step) the feet back to a push-up position, bring them back to the hands and stand up with a small jump. The push-up is optional.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-fesieri-acasa-3-zile","nr_zile":3,"nivel":"intermediar","loc":"acasa","tip":"Glutes at Home","focus":"Glutes first, at home, with dumbbells and a resistance band","titlu":"Glutes at Home · 3 days per week","subtitlu":"3 sessions / week · Dumbbells, mini band, a bench or chair","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Glutes + quads): Monday\n- Day 2 (Upper + glutes): Wednesday\n- Day 3 (Glutes + hamstrings): Friday\n- Glutes train 3 days, from different angles (squat, bridge, hinge, side steps); upper body once, to stay balanced."}],"sesiuni":[{"titlu":"Day 1: Glutes + quads","exercitii":[{"nr":1,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 8-10/leg","pauza":"90 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Squat (goblet, dumbbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Hold the dumbbell vertically at the chest, elbows down; sit down between the knees with the chest up and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Glute bridge (dumbbell)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Hold the dumbbell on the hips with both hands; same movement as the basic bridge: drive through the heels, 2 sec squeeze at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Step-up (dumbbells)","muschi":"Glutes, Quadriceps","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"Working foot on the bench, heel pressing firmly, push only through the top leg with no push-off from the floor; slow 3-second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral band walk (resistance band)","muschi":"Glutes (gluteus medius), Abductors","tip":"rep","seturi_repetari":"3 × 10/side","pauza":"45 sec","indicatii":"Mini band above the knees or at the ankles, knees slightly bent; take short side steps keeping the band tense the whole time and the torso still.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper + glutes","exercitii":[{"nr":1,"exercitiu":"Floor press (dumbbells)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"On your back, knees bent; lower the dumbbells until the upper arms lightly touch the floor, elbows at 45°, then press over the chest. Good at home, no bench needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Band pull-apart (resistance band)","muschi":"Rear delts, Mid back (Rhomboids, Mid traps)","tip":"rep","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Arms straight in front of the chest, band held shoulder-width; pull the band to the chest by spreading the arms out and squeezing the shoulder blades, return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Glute bridge (resistance band)","muschi":"Glutes (gluteus maximus and medius), Hamstrings","tip":"rep","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Mini band just above the knees, feet on the floor close to the glutes; lift the hips while pushing the knees slightly out, hold 1 second at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Glutes + hamstrings","tip_orar":"Fesieri","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Glute bridge (single-leg)","muschi":"Glutes (gluteus maximus, gluteus medius), Hamstrings, Core","tip":"rep","seturi_repetari":"3 × 10-12/leg","pauza":"60 sec","indicatii":"One leg straight or hugged to the chest, the other drives through the heel; keep the pelvis level without dropping on the free side. All reps on one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Romanian deadlift (single-leg, dumbbell)","muschi":"Hamstrings, Glutes (gluteus maximus, gluteus medius), Core","tip":"kg","seturi_repetari":"3 × 8/leg","pauza":"60 sec","indicatii":"Dumbbell in the hand opposite the standing leg; hinge the hips back as the free leg rises behind you, flat back, hips square; stand up by squeezing the glute. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral lunge (dumbbell)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"kg","seturi_repetari":"2 × 8/side","pauza":"60 sec","indicatii":"Dumbbell held at the chest; wide step to the side, hips back, knee tracking the toes, other leg straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Superman (floor)","muschi":"Back (spinal erectors), Glutes, Mid traps","tip":"rep","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Lying face down, arms reaching forward, eyes down; lift the arms, chest and legs a few centimetres while squeezing the glutes, hold 2 sec and lower under control, without tipping the head back.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-cardio-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Strength + Cardio","focus":"Strength and fitness in the same session","titlu":"Strength + Cardio · 3 days per week","subtitlu":"3 sessions / week · 4-5 strength exercises, then 15-20 min cardio","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Strength + cardio A): Monday\n- Day 2 (Strength + cardio B): Wednesday\n- Day 3 (Strength + cardio C): Friday\n- Strength first, cardio at the end, so you are not tired before the weights. 3 × 15-20 min of cardio covers half of the 150 weekly minutes recommended by ACSM; the rest, walking or other cardio on rest days."}],"sesiuni":[{"titlu":"Day 1: Strength + cardio A","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (Smith)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Bar on the hips with a pad, shoulder blades on the bench edge, feet shoulder-width; drive the hips up to a straight shoulder-to-knee line, chin tucked, 1 sec at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Interval cardio (bike)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves","tip":"min","seturi_repetari":"15 min","pauza":"","indicatii":"After 3-5 min easy: 6-8 rounds of 30 sec hard + 90 sec easy, then 3 min cool-down. Not on the same day as a heavy leg session.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Strength + cardio B","exercitii":[{"nr":1,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 10","pauza":"90 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Lat pulldown (close grip)","muschi":"Lats, Biceps, Rhomboids","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"V-handle, palms facing, thighs locked in; pull the handle to the upper chest by driving the shoulders down and the elbows by your sides, return to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Walking lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60-90 sec","indicatii":"Generous step, 90° angle at the knee, torso leaning slightly forward, drive hard through the heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Steady cardio (elliptical)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves, Shoulders","tip":"min","seturi_repetari":"20 min","pauza":"","indicatii":"A pace where you can speak in short sentences (moderate effort), upright posture, without leaning on the handles.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Strength + cardio C","exercitii":[{"nr":1,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90-120 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"One-arm row (cable)","muschi":"Lats, Mid back, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12/side","pauza":"60 sec","indicatii":"At the low or mid pulley, handle in one hand; drive the elbow back along the body toward the hip without twisting the torso, and let the arm reach fully on the way back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Push-up (hands on bench)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"60 sec","indicatii":"Hands on the bench edge slightly wider than the shoulders, body in one straight line; lower the chest to the bench with elbows at 45°, press up without the hips sagging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Kettlebell swing","muschi":"Glutes (gluteus maximus), Hamstrings, Spinal erectors, Core, Forearms (grip)","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"A hip hinge, not a squat: the kettlebell swings between the legs with a flat back, then snap the hips forward; the arms only guide it to chest height.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"2 × 30-45s","pauza":"45 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Interval cardio (rower)","muschi":"Cardiovascular system, Quadriceps, Glutes, Lats, Mid back, Hamstrings, Biceps, Core","tip":"min","seturi_repetari":"12-15 min","pauza":"","indicatii":"After 3-5 min easy: 8 rounds of 30 sec hard + 90 sec easy. Drive with the legs first, then pull the arms to the stomach.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-ppl-3-zile","nr_zile":3,"nivel":"intermediar","tip":"Push-Pull-Legs","focus":"Push, pull and legs, each on its own day","titlu":"Push-Pull-Legs · 3 days per week","subtitlu":"3 sessions / week · Barbell, dumbbells, cables and machines","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Push): Monday\n- Day 2 (Pull): Wednesday\n- Day 3 (Legs): Friday\n- Each muscle group once a week, with more sets per session. The day’s main lift comes first, with longer rests (2-3 min) and fewer reps; the rest, 8-15 reps."}],"sesiuni":[{"titlu":"Day 1: Push","exercitii":[{"nr":1,"exercitiu":"Chest press (barbell)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Shoulder blades pinched and down, feet on the floor; lower the bar to mid-chest with elbows at 45-70°, press back slightly toward the shoulders. Use a spotter on heavy sets.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45-60 sec","indicatii":"Arms slightly bent, lead the movement with the elbow up to shoulder height; slow 2-3 second descent, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Dips (bench)","muschi":"Triceps, Chest, Front delts","tip":"rep","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Hands on the bench edge, fingers forward, back close to the bench; lower to 90° at the elbows without the shoulders rising to the ears.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Pull","exercitii":[{"nr":1,"exercitiu":"T-bar row (machine)","muschi":"Back (Lats, Rhomboids), Mid traps, Biceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Chest supported (if the machine has a pad) or back flat at 45°; pull the handles to the stomach squeezing the shoulder blades, lower to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pull-up (assisted, machine)","muschi":"Lats, Biceps, Rhomboids","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Knees on the pad, grip slightly wider than the shoulders; pull the chest toward the bar driving the elbows down, lower fully under control. The weight assists you: the less weight, the harder it is.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"60-90 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (barbell)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"60 sec","indicatii":"Standing, bar at shoulder width with palms up, elbows by your sides; curl the bar from the elbows only, without swinging the torso, and lower to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hammer curl (cable, rope)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"At the low pulley with the rope, palms facing; curl up with the elbows fixed at the sides and lower slowly.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Legs","exercitii":[{"nr":1,"exercitiu":"Squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors, Core","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Bar on the upper back, take a deep breath and brace before each rep; descend at least to parallel with the knees tracking the toes, drive up with the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down along the thighs and shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Avoid swinging; start the movement by tilting the pelvis toward the chest, lower the legs slowly and with control.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-upper-lower-avansat-4-zile","nr_zile":4,"nivel":"avansat","tip":"Advanced Upper/Lower","focus":"One strength day and one volume day for each half of the body","titlu":"Advanced Upper/Lower · 4 days per week","subtitlu":"4 sessions / week · Barbell, dumbbells, cables and machines","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Lower strength): Monday\n- Day 2 (Upper strength): Tuesday\n- Day 3 (Lower volume): Thursday\n- Day 4 (Upper volume): Friday\n- Strength days: few reps (4-6) with heavy weight and long rests; volume days: 8-15 reps with shorter rests. Advanced lifters need both (ACSM: 1-6 reps for strength, 6-12 for size)."}],"sesiuni":[{"titlu":"Day 1: Lower strength","exercitii":[{"nr":1,"exercitiu":"Squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors, Core","tip":"kg","seturi_repetari":"4 × 4-6","pauza":"3 min","indicatii":"Bar on the upper back, take a deep breath and brace before each rep; descend at least to parallel with the knees tracking the toes, drive up with the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (barbell)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2-3 min","indicatii":"Strict hip hinge, push the hips back, knees slightly bent, the bar slides down along the thighs and shins, voluntary glute contraction on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 8/leg","pauza":"90 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (biceps femoris, semitendinosus, semimembranosus)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"60-90 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; powerful curl with a 1 sec pause, 3-second lowering tempo.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Calf raise (machine)","muschi":"Calves (Gastrocnemius, Soleus)","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"60 sec","indicatii":"Full descent below step level, 1 sec pause at the bottom, 1 sec peak contraction at the top on the big toe.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Ab wheel rollout","muschi":"Rectus abdominis, Deep core, Lats","tip":"rep","seturi_repetari":"3 × 8-10","pauza":"60 sec","indicatii":"From the knees, wheel under the shoulders, abs and glutes braced; roll forward only as far as the back stays flat, without the lower back sagging, and pull back with the abs.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Upper strength","exercitii":[{"nr":1,"exercitiu":"Chest press (barbell)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"4 × 4-6","pauza":"3 min","indicatii":"Shoulder blades pinched and down, feet on the floor; lower the bar to mid-chest with elbows at 45-70°, press back slightly toward the shoulders. Use a spotter on heavy sets.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pull-up (weighted)","muschi":"Lats, Biceps, Mid back (Rhomboids)","tip":"kg","seturi_repetari":"4 × 5-8","pauza":"2-3 min","indicatii":"Weight on a belt or a dumbbell between the ankles; from a dead hang, pull until the chin clears the bar, no swinging, lower under control. Only after 8+ clean bodyweight pull-ups.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (barbell)","muschi":"Shoulders (front, side delts), Triceps, Core","tip":"kg","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"Standing, bar on the collarbones, glutes and abs tight; press straight up, moving the head slightly through under the bar, no back arch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Close-grip bench press (barbell)","muschi":"Triceps, Chest, Front delts","tip":"kg","seturi_repetari":"3 × 8","pauza":"90 sec","indicatii":"Hands shoulder-width, shoulder blades squeezed; lower the bar to the lower chest with the elbows close to the body, press to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Biceps curl (dumbbells, incline bench)","muschi":"Biceps brachii (long head), Brachialis","tip":"kg","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Back and head against the bench, maximal stretch at the bottom, curl with full supination at the top.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Lower volume","exercitii":[{"nr":1,"exercitiu":"Front squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Bar resting on the front of the shoulders, elbows high and forward, torso as upright as possible; squat down between the knees as deep as you can with a flat back and heels down, drive up keeping the elbows high.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal squeeze at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Leg press (single-leg, machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12/leg","pauza":"60-90 sec","indicatii":"One foot in the middle of the platform, the other on the floor or frame; lower as far as you can without the hips lifting off the pad and press through the whole foot without locking the knee.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Copenhagen plank","muschi":"Adductors, Obliques, Core","tip":"sec","seturi_repetari":"3 × 20-30s/side","pauza":"45 sec","indicatii":"Side plank on the forearm, top leg on a bench (at the knee, easier, or at the ankle); lift the hips into a straight line and hold. Both sides.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Upper volume","exercitii":[{"nr":1,"exercitiu":"Incline press (dumbbells)","muschi":"Pectoralis major (clavicular), Front deltoid, Triceps","tip":"kg","seturi_repetari":"4 × 8-12","pauza":"90 sec","indicatii":"Shoulder blades pinned to the bench, elbows at 45-60° from the torso, controlled descent to the chest, press without lifting the shoulders at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"4 × 10-12","pauza":"90 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Chest fly (cable crossover)","muschi":"Chest, Front delts","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Between the pulleys, set at shoulder height, one step forward, slight lean; bring the hands together in an arc in front of the chest with soft elbows, squeeze 1 sec and return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"4 × 12-20","pauza":"45 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Triceps pushdown (cable, rope)","muschi":"Triceps brachii (all heads)","tip":"kg","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Elbows tucked to the torso and fixed, extend fully down spreading the rope outward at the end; hold the triceps for 1 sec.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-full-body-avansat-3-zile","nr_zile":3,"nivel":"avansat","tip":"Advanced Full Body","focus":"Full body 3 times, with a heavy, a medium and a volume day","titlu":"Advanced Full Body · 3 days per week","subtitlu":"3 sessions / week · Barbell, dumbbells, cables and machines","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Heavy): Monday\n- Day 2 (Medium): Wednesday\n- Day 3 (Volume): Friday\n- Intensity changes from day to day (undulating periodization, NSCA): heavy day 5 reps, medium day 6-10, volume day 10-15. For advanced lifters with only 3 days."}],"sesiuni":[{"titlu":"Day 1: Heavy","exercitii":[{"nr":1,"exercitiu":"Squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors, Core","tip":"kg","seturi_repetari":"4 × 5","pauza":"3 min","indicatii":"Bar on the upper back, take a deep breath and brace before each rep; descend at least to parallel with the knees tracking the toes, drive up with the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (barbell)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"4 × 5","pauza":"3 min","indicatii":"Shoulder blades pinched and down, feet on the floor; lower the bar to mid-chest with elbows at 45-70°, press back slightly toward the shoulders. Use a spotter on heavy sets.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 6","pauza":"2 min","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"3 × 8","pauza":"90 sec","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal squeeze at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Leg raises (parallel bars)","muschi":"Lower rectus abdominis, Iliopsoas","tip":"rep","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Avoid swinging; start the movement by tilting the pelvis toward the chest, lower the legs slowly and with control.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Medium","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings, Quadriceps, Lats, Traps, Forearms (grip)","tip":"kg","seturi_repetari":"3 × 5","pauza":"3 min","indicatii":"Feet hip-width apart, bar over mid-foot close to the shins, neutral gaze, core braced; push the floor away with the whole foot and squeeze the glutes at the top, without overarching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Shoulder press (barbell)","muschi":"Shoulders (front, side delts), Triceps, Core","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"Standing, bar on the collarbones, glutes and abs tight; press straight up, moving the head slightly through under the bar, no back arch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pull-up (bodyweight)","muschi":"Lats, Biceps, Rhomboids, Core","tip":"rep","seturi_repetari":"4 × 6-10","pauza":"2 min","indicatii":"Start from a dead hang with active shoulders, pull until the chin clears the bar, no swinging; if you cannot finish all reps, complete them with the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Walking lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"Generous step, 90° angle at the knee, torso leaning slightly forward, drive hard through the heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Dips (parallel bars)","muschi":"Chest (lower), Triceps, Front delts","tip":"rep","seturi_repetari":"3 × 8-12","pauza":"90 sec","indicatii":"Start with straight arms, shoulders down; lower to 90° at the elbows with the torso leaning slightly forward, press up without swinging. If too hard, use the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Pallof press (cable)","muschi":"Core (anti-rotation), Obliques","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"45 sec","indicatii":"Side-on to the pulley, handle at the chest; press the arms straight out and hold 2 sec without the torso rotating, then return. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Volume","exercitii":[{"nr":1,"exercitiu":"Front squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 10","pauza":"2 min","indicatii":"Bar resting on the front of the shoulders, elbows high and forward, torso as upright as possible; squat down between the knees as deep as you can with a flat back and heels down, drive up keeping the elbows high.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (barbell)","muschi":"Chest (upper), Front delts, Triceps","tip":"kg","seturi_repetari":"3 × 10","pauza":"90 sec","indicatii":"Bench at 30°, shoulder blades pinched; lower the bar just below the collarbone, elbows at 45-60°, press without lifting the shoulders.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"T-bar row (machine)","muschi":"Back (Lats, Rhomboids), Mid traps, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Chest supported (if the machine has a pad) or back flat at 45°; pull the handles to the stomach squeezing the shoulder blades, lower to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 12","pauza":"90 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral raise (cable)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Arms slightly bent, lead the movement with the elbow up to shoulder height; slow 2-3 second descent, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Biceps curl (cable)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"At the low pulley with a straight or EZ bar, elbows fixed by your sides; curl up to the shoulders, squeeze 1 sec and lower under control to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Triceps pushdown (cable, bar)","muschi":"Triceps","tip":"kg","seturi_repetari":"2 × 12-15","pauza":"45 sec","indicatii":"Superset with the next exercise: move to it without rest. At the high pulley, straight or V bar, elbows pinned to your sides; push the bar down to straight arms without lifting the elbows, and return to 90°.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-forta-avansat-4-zile","nr_zile":4,"nivel":"avansat","tip":"Advanced Strength","focus":"Squat, bench, deadlift and press: one day each","titlu":"Advanced Strength · 4 days per week","subtitlu":"4 sessions / week · Barbell, squat rack, machines","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Squat): Monday\n- Day 2 (Bench): Tuesday\n- Day 3 (Deadlift): Thursday\n- Day 4 (Press): Friday\n- The first exercise is the main lift: 3-5 heavy reps with 3-5 minutes of rest (NSCA: strength needs under 6 reps and long rests). The rest support the main lift, with 6-12 reps. Only with solid technique."}],"sesiuni":[{"titlu":"Day 1: Squat","exercitii":[{"nr":1,"exercitiu":"Squat (barbell)","muschi":"Quadriceps, Glutes (gluteus maximus), Adductors, Core","tip":"kg","seturi_repetari":"5 × 3-5","pauza":"3-5 min","indicatii":"Bar on the upper back, take a deep breath and brace before each rep; descend at least to parallel with the knees tracking the toes, drive up with the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pause squat (barbell)","muschi":"Quadriceps, Glutes, Adductors, Core","tip":"kg","seturi_repetari":"3 × 4","pauza":"3 min","indicatii":"Like the barbell squat, but hold 2 seconds at the bottom with the whole body tight, without relaxing, then drive up. 10-20% lighter than your normal squat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg curl (machine, lying)","muschi":"Hamstrings (biceps femoris, semitendinosus, semimembranosus)","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; powerful curl with a 1 sec pause, 3-second lowering tempo.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hanging knee raise","muschi":"Lower abs, Hip flexors, Obliques","tip":"rep","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Hanging from the bar with active shoulders, no swinging; raise the knees toward the chest by curling the pelvis up, lower under control to straight legs.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Bench","exercitii":[{"nr":1,"exercitiu":"Chest press (barbell)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"5 × 3-5","pauza":"3-5 min","indicatii":"Shoulder blades pinched and down, feet on the floor; lower the bar to mid-chest with elbows at 45-70°, press back slightly toward the shoulders. Use a spotter on heavy sets.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Close-grip bench press (barbell)","muschi":"Triceps, Chest, Front delts","tip":"kg","seturi_repetari":"3 × 5-6","pauza":"3 min","indicatii":"Hands shoulder-width, shoulder blades squeezed; lower the bar to the lower chest with the elbows close to the body, press to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Seated row (cable, V-handle)","muschi":"Mid back (Rhomboids, Middle trapezius), Lats, Rear delts, Biceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Chest up, back straight, pull the handles to the lower abdomen, shoulders down away from the ears, squeeze the shoulder blades for 1 sec at the contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lying triceps extension (EZ bar)","muschi":"Triceps (all heads)","tip":"kg","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"Lying on a bench, bar above the shoulders; bend only the elbows lowering the bar toward the forehead or just behind the head, elbows stay pointing up.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Deadlift","exercitii":[{"nr":1,"exercitiu":"Deadlift (barbell)","muschi":"Full posterior chain, Glutes, Hamstrings, Quadriceps, Lats, Traps, Forearms (grip)","tip":"kg","seturi_repetari":"5 × 3","pauza":"3-5 min","indicatii":"Feet hip-width apart, bar over mid-foot close to the shins, neutral gaze, core braced; push the floor away with the whole foot and squeeze the glutes at the top, without overarching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Good morning (barbell)","muschi":"Hamstrings, Spinal erectors, Glutes","tip":"kg","seturi_repetari":"3 × 8","pauza":"2 min","indicatii":"Light bar on the upper back, knees soft; push the hips back with a flat back to near horizontal or until you feel the stretch, rise from the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Pull-up (weighted)","muschi":"Lats, Biceps, Mid back (Rhomboids)","tip":"kg","seturi_repetari":"3 × 5-6","pauza":"2-3 min","indicatii":"Weight on a belt or a dumbbell between the ankles; from a dead hang, pull until the chin clears the bar, no swinging, lower under control. Only after 8+ clean bodyweight pull-ups.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Back extension (with plate)","muschi":"Posterior chain (Glutes, Spinal erectors, Hamstrings)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Hold the plate at the chest; for glute focus: upper back slightly rounded, toes turned out, rise by squeezing the glutes, never past a straight line.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Farmer's walk (dumbbells)","muschi":"Traps, Forearm (grip), Core, Glutes","tip":"kg","seturi_repetari":"3 × 30-40s","pauza":"90 sec","indicatii":"Heavy dumbbells in hand, shoulders down and back, tall torso; short, controlled steps without leaning to one side.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Press","exercitii":[{"nr":1,"exercitiu":"Shoulder press (barbell)","muschi":"Shoulders (front, side delts), Triceps, Core","tip":"kg","seturi_repetari":"5 × 3-5","pauza":"3 min","indicatii":"Standing, bar on the collarbones, glutes and abs tight; press straight up, moving the head slightly through under the bar, no back arch.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Incline press (barbell)","muschi":"Chest (upper), Front delts, Triceps","tip":"kg","seturi_repetari":"3 × 6-8","pauza":"2 min","indicatii":"Bench at 30°, shoulder blades pinched; lower the bar just below the collarbone, elbows at 45-60°, press without lifting the shoulders.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Face pull (cable, rope)","muschi":"Rear deltoid, External rotators, Trapezius","tip":"kg","seturi_repetari":"3 × 15","pauza":"60 sec","indicatii":"Pulley at eye level, pull toward the temples splitting the rope and rotating the shoulders outward; elbows at shoulder height, 1 sec contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Biceps curl (barbell)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"60 sec","indicatii":"Standing, bar at shoulder width with palms up, elbows by your sides; curl the bar from the elbows only, without swinging the torso, and lower to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-ppl-upper-lower-5-zile","nr_zile":5,"nivel":"avansat","tip":"Push-Pull-Legs + Upper/Lower","focus":"Each muscle group twice a week, in 5 days","titlu":"Push-Pull-Legs + Upper/Lower · 5 days per week","subtitlu":"5 sessions / week · Barbell, dumbbells, cables and machines","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Push): Monday\n- Day 2 (Pull): Tuesday\n- Day 3 (Legs): Wednesday\n- Day 4 (Upper): Friday\n- Day 5 (Lower): Saturday\n- The first three days are volume (8-15 reps); the last two heavier (5-8 reps). Thursday and Sunday off."}],"sesiuni":[{"titlu":"Day 1: Push","exercitii":[{"nr":1,"exercitiu":"Chest press (dumbbells)","muschi":"Pectoralis major, Front deltoid, Triceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90-120 sec","indicatii":"Shoulder blades retracted and pinned to the bench, elbows at 45-60°, controlled descent to the chest, press with control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Shoulder press (machine)","muschi":"Front & lateral deltoid, Triceps","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Elbows angled 30-45° forward in the scapular plane, press with control without locking the elbows, slow 2-3 second descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Chest fly (machine)","muschi":"Pectoralis major (isolation & stretch)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Elbows slightly bent at 10-15° and locked at that angle, bring together leading with the elbows, 1 sec isometric contraction.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"45 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Triceps pushdown (cable, bar)","muschi":"Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Superset with the next exercise: move to it without rest. At the high pulley, straight or V bar, elbows pinned to your sides; push the bar down to straight arms without lifting the elbows, and return to 90°.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Overhead triceps extension (dumbbell)","muschi":"Triceps (long head)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Hold the dumbbell overhead with both hands, elbows forward and close; lower behind the head, then extend without flaring the elbows.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Pull","exercitii":[{"nr":1,"exercitiu":"Pull-up (bodyweight)","muschi":"Lats, Biceps, Rhomboids, Core","tip":"rep","seturi_repetari":"4 × 6-10","pauza":"2 min","indicatii":"Start from a dead hang with active shoulders, pull until the chin clears the bar, no swinging; if you cannot finish all reps, complete them with the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Straight-arm pulldown (cable)","muschi":"Lats, Triceps (long head), Core","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"At the high pulley, slight hip hinge, arms straight with soft elbows; sweep the bar down to the thighs from the shoulders only, without bending the elbows, and return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Reverse fly (machine)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Chest against the pad, handles at shoulder height; open the arms wide, elbows slightly bent, until in line with the body, without shrugging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Biceps curl (dumbbells, incline bench)","muschi":"Biceps brachii (long head), Brachialis","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Back and head against the bench, maximal stretch at the bottom, curl with full supination at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Shrug (barbell)","muschi":"Upper traps, Forearm (grip)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Bar in front of the thighs, arms straight; lift the shoulders straight up to the ears, 1 sec hold, lower fully; no rolling.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Legs","exercitii":[{"nr":1,"exercitiu":"Hack squat (machine)","muschi":"Quadriceps, Glutes (gluteus maximus)","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Back flat against the pad, feet shoulder-width mid-platform; descend as deep as you can with the heels down, drive up without locking the knees.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"2 min","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Walking lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"90 sec","indicatii":"Generous step, 90° angle at the knee, torso leaning slightly forward, drive hard through the heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Leg extension (machine)","muschi":"Quadriceps (isolation)","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back pressed against the backrest, 1 second hold at the top, controlled movement on the way down.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Leg curl (machine, seated)","muschi":"Hamstrings (Semitendinosus, Semimembranosus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Pad on the lower third of the calf, hips pressed to the bench; explosive curl, 1 sec pause at the contraction, slow 3-second return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Calf raise (machine, seated)","muschi":"Calves (soleus), Gastrocnemius","tip":"kg","seturi_repetari":"4 × 12-15","pauza":"45 sec","indicatii":"Pad on the thighs near the knees, balls of the feet on the step; lower the heels as far as the ankle allows, 1 sec at the bottom, rise as high as possible.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Upper","exercitii":[{"nr":1,"exercitiu":"Incline press (barbell)","muschi":"Chest (upper), Front delts, Triceps","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"Bench at 30°, shoulder blades pinched; lower the bar just below the collarbone, elbows at 45-60°, press without lifting the shoulders.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Bent-over row (barbell)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Spinal erectors","tip":"kg","seturi_repetari":"4 × 6-8","pauza":"2 min","indicatii":"Torso 30-45° above horizontal, flat back and braced core; row the bar to the navel, elbows close, without lifting the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (Arnold, dumbbells)","muschi":"Front and side delts, Triceps","tip":"kg","seturi_repetari":"3 × 10","pauza":"90 sec","indicatii":"Seated with back support, dumbbells in front of the shoulders with palms facing you; press up while turning the palms forward, to almost straight arms, and lower along the same path.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lat pulldown (close grip)","muschi":"Lats, Biceps, Rhomboids","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"V-handle, palms facing, thighs locked in; pull the handle to the upper chest by driving the shoulders down and the elbows by your sides, return to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Dips (parallel bars)","muschi":"Chest (lower), Triceps, Front delts","tip":"rep","seturi_repetari":"2 × 8-12","pauza":"90 sec","indicatii":"Start with straight arms, shoulders down; lower to 90° at the elbows with the torso leaning slightly forward, press up without swinging. If too hard, use the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"2 × 12","pauza":"45 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 5: Lower","exercitii":[{"nr":1,"exercitiu":"Sumo deadlift (barbell)","muschi":"Glutes, Adductors, Quadriceps, Hamstrings, Lower back (erectors)","tip":"kg","seturi_repetari":"4 × 5-6","pauza":"3 min","indicatii":"Wide stance, toes out, grip the bar inside the knees; chest up and back flat, push the floor away with the knees out until you are fully upright.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hip thrust (barbell)","muschi":"Glutes (gluteus maximus), Hamstrings","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"2 min","indicatii":"Thick pad on the hips, shoulder blades on the edge of the bench, feet shoulder-width apart, shins vertical at the top, chin tucked; 1 sec maximal squeeze at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Squat (Smith)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Feet slightly wider than shoulders, toes out 15-30°, controlled 3-second descent below parallel, chest up, neutral spine with no lumbar flexion.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip adduction (machine)","muschi":"Adductors (inner thigh), Glutes","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60 sec","indicatii":"Back against the pad, squeeze the legs together under control, 1 sec hold, return slowly to a comfortable stretch without letting the stack drop.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Hip abduction (cable)","muschi":"Glutes (medius & upper)","tip":"kg","seturi_repetari":"3 × 12-15/side","pauza":"45 sec","indicatii":"Keep the body rigid, the movement comes strictly from the hip joint; control through the full range.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Crunch (cable)","muschi":"Rectus abdominis, Deep core","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Kneeling, rope by your forehead; curl your ribs toward your pelvis while fully exhaling, hips stay still; return under control.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-gantere-acasa-avansat-4-zile","nr_zile":4,"nivel":"avansat","loc":"acasa","tip":"Advanced Home Dumbbells","focus":"At home with dumbbells: legs, push, pull and a full-body day","titlu":"Advanced Home Dumbbells · 4 days per week","subtitlu":"4 sessions / week · Adjustable dumbbells and a bench","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Legs): Monday\n- Day 2 (Push): Tuesday\n- Day 3 (Pull): Thursday\n- Day 4 (Full body): Saturday\n- With limited weights at home, intensity comes from single-leg work, slow tempo and sets taken close to failure (1-2 reps in reserve)."}],"sesiuni":[{"titlu":"Day 1: Legs","exercitii":[{"nr":1,"exercitiu":"Bulgarian split squat (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"4 × 8-10/leg","pauza":"90 sec","indicatii":"Torso leaning 15-20° forward for maximal glute activation; push only through the front heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (dumbbells)","muschi":"Hamstrings, Glutes, Spinal erectors","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Push the hips back (hip hinge), knees slightly bent and fixed, weight slides close to the legs, squeeze the glutes on the way up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Sumo squat (dumbbell)","muschi":"Adductors, Glutes (gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"3 × 12-15","pauza":"60-90 sec","indicatii":"Tempo 3-1-1: lower for 3 seconds, pause 1 second at the bottom, come up normally. Feet well wider than the shoulders, toes out 30-45°, dumbbell hanging between the legs; sit down with the knees tracking the toes and the chest up.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Glute bridge (single-leg)","muschi":"Glutes (gluteus maximus, gluteus medius), Hamstrings, Core","tip":"rep","seturi_repetari":"3 × 12/leg","pauza":"60 sec","indicatii":"One leg straight or hugged to the chest, the other drives through the heel; keep the pelvis level without dropping on the free side. All reps on one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Lateral lunge (dumbbell)","muschi":"Glutes (gluteus medius), Adductors, Quadriceps","tip":"kg","seturi_repetari":"3 × 8/side","pauza":"60 sec","indicatii":"Dumbbell held at the chest; wide step to the side, hips back, knee tracking the toes, other leg straight; push through the heel to return.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Push","exercitii":[{"nr":1,"exercitiu":"Floor press (dumbbells)","muschi":"Chest, Triceps, Front delts","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"On your back, knees bent; lower the dumbbells until the upper arms lightly touch the floor, elbows at 45°, then press over the chest. Good at home, no bench needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Decline push-up (feet on a chair)","muschi":"Chest (upper), Front delts, Triceps, Core","tip":"rep","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Toes on a sturdy chair, hands slightly wider than the shoulders; body straight, lower the chest towards the floor with the elbows at 45°, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Shoulder press (Arnold, dumbbells)","muschi":"Front and side delts, Triceps","tip":"kg","seturi_repetari":"3 × 8-10","pauza":"90 sec","indicatii":"Seated with back support, dumbbells in front of the shoulders with palms facing you; press up while turning the palms forward, to almost straight arms, and lower along the same path.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Lateral raise (dumbbells)","muschi":"Lateral deltoid","tip":"kg","seturi_repetari":"3 × 15-20","pauza":"45 sec","indicatii":"Arms slightly bent at the elbows; raise to shoulder height leading with the elbows; 2-3 second tempo on the way down, no swinging from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Overhead triceps extension (dumbbell)","muschi":"Triceps (long head)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"Hold the dumbbell overhead with both hands, elbows forward and close; lower behind the head, then extend without flaring the elbows.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Diamond push-up (bodyweight)","muschi":"Triceps, Chest, Front delts","tip":"rep","seturi_repetari":"2 × 8-15","pauza":"60 sec","indicatii":"Hands close together under the chest, thumbs and index fingers forming a diamond; lower with the elbows close to the body, push up. Easier: from the knees.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Pull","exercitii":[{"nr":1,"exercitiu":"Bent-over row (dumbbells)","muschi":"Lats, Mid back (Rhomboids, Mid traps), Biceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Hinged to 45° at the hips, flat back, knees soft; row the dumbbells toward the hips with the elbows close, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Renegade row (dumbbells)","muschi":"Back (Lats, Rhomboids), Core, Rear delts","tip":"kg","seturi_repetari":"3 × 8/side","pauza":"60-90 sec","indicatii":"In a push-up position on the dumbbells, feet wider for stability; row one dumbbell to the hip without rotating the hips, put it down, then the other.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Pullover (dumbbell)","muschi":"Lats, Chest, Triceps (long head)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60 sec","indicatii":"On your back (bench or floor), dumbbell held with both hands over the chest; lower it in an arc behind the head with slightly bent elbows until you feel a stretch, then return.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Reverse fly (dumbbells, bent-over)","muschi":"Rear delts, Rhomboids, Mid traps","tip":"kg","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Hinged almost horizontal, light dumbbells, elbows slightly bent; raise the arms out to shoulder height, no momentum.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Concentration curl (dumbbell)","muschi":"Biceps, Brachialis","tip":"kg","seturi_repetari":"3 × 10/arm","pauza":"45 sec","indicatii":"Seated, elbow braced against the inner thigh; curl the dumbbell toward the shoulder without moving the elbow, squeeze 1 sec and lower slowly to a straight arm.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hammer curl (dumbbells)","muschi":"Biceps, Brachialis, Forearm (brachioradialis)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"45 sec","indicatii":"Palms facing each other throughout, elbows tucked in; curl up without swinging and lower over 2-3 sec.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 4: Full body","exercitii":[{"nr":1,"exercitiu":"Thruster (dumbbells)","muschi":"Quadriceps, Glutes, Front delts, Triceps","tip":"kg","seturi_repetari":"4 × 8-10","pauza":"90 sec","indicatii":"Dumbbells at the shoulders; squat down, and as you stand use the drive to press them overhead in one movement. Lower to the shoulders and repeat.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Romanian deadlift (single-leg, dumbbell)","muschi":"Hamstrings, Glutes (gluteus maximus, gluteus medius), Core","tip":"kg","seturi_repetari":"3 × 8/leg","pauza":"60-90 sec","indicatii":"Dumbbell in the hand opposite the standing leg; hinge the hips back as the free leg rises behind you, flat back, hips square; stand up by squeezing the glute. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Reverse lunges (dumbbells)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"kg","seturi_repetari":"3 × 10/leg","pauza":"60 sec","indicatii":"Big step back, knee at 90°, torso leaning slightly forward, drive through the heel of the front foot without swinging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"One-arm row (dumbbell)","muschi":"Lats, Mid back, Rear deltoid, Biceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Torso stable at 45° or parallel to the floor, neutral spine, pull the dumbbell toward the hip, not the chest, lead with the elbow.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Farmer's walk (dumbbells)","muschi":"Traps, Forearm (grip), Core, Glutes","tip":"kg","seturi_repetari":"3 × 40s","pauza":"60 sec","indicatii":"Heavy dumbbells in hand, shoulders down and back, tall torso; short, controlled steps without leaning to one side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hollow hold (floor)","muschi":"Abs (rectus abdominis), Hip flexors","tip":"sec","seturi_repetari":"3 × 30s","pauza":"45 sec","indicatii":"On your back, press the lower back into the floor, lift the shoulders and straight legs a few inches; hold without the back lifting off. Easier: knees bent.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-calistenie-avansat-3-zile","nr_zile":3,"nivel":"avansat","loc":"acasa","tip":"Advanced Calisthenics","focus":"Bodyweight at an advanced level: hard variations and conditioning","titlu":"Advanced Calisthenics · 3 days per week","subtitlu":"3 sessions / week · A chair, a wall, pull-up bar (optional)","continut_json":{"sectiuni_inceput":[{"titlu":"Weekly schedule","continut":"- Day 1 (Push + legs): Monday\n- Day 2 (Pull + core): Wednesday\n- Day 3 (Legs + conditioning): Friday\n- Move to this program when 20 push-ups and 15 Bulgarian split squats per leg feel easy. Progress: slower tempo, shorter rests, extra reps."}],"sesiuni":[{"titlu":"Day 1: Push + legs","tip_orar":"Full body","exercitii":[{"nr":1,"exercitiu":"Decline push-up (feet on a chair)","muschi":"Chest (upper), Front delts, Triceps, Core","tip":"rep","seturi_repetari":"4 × 10-15","pauza":"60-90 sec","indicatii":"Toes on a sturdy chair, hands slightly wider than the shoulders; body straight, lower the chest towards the floor with the elbows at 45°, push up without letting the hips sag.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Pike push-up (bodyweight)","muschi":"Delts (front), Triceps, Upper traps","tip":"rep","seturi_repetari":"4 × 6-10","pauza":"90 sec","indicatii":"From a push-up position, lift the hips into an upside-down \"V\"; lower the top of the head towards the floor between the hands, push back up. Harder: feet on a chair.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Single-leg box squat (chair)","muschi":"Quadriceps, Glutes (gluteus medius), Core","tip":"rep","seturi_repetari":"4 × 6-8/leg","pauza":"90 sec","indicatii":"In front of a chair, on one leg with the other straight ahead; lower under control until you touch the chair, without dropping onto it, and stand up on the same leg. Arms forward for balance.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Jump lunge (bodyweight)","muschi":"Quadriceps, Glutes, Calves","tip":"rep","seturi_repetari":"3 × 8/leg","pauza":"60 sec","indicatii":"From a lunge, jump and switch legs in the air, land softly in a lunge on the other leg, torso upright. Easier: alternating lunges without the jump.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Diamond push-up (bodyweight)","muschi":"Triceps, Chest, Front delts","tip":"rep","seturi_repetari":"3 × 8-15","pauza":"60 sec","indicatii":"Hands close together under the chest, thumbs and index fingers forming a diamond; lower with the elbows close to the body, push up. Easier: from the knees.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Hollow hold (floor)","muschi":"Abs (rectus abdominis), Hip flexors","tip":"sec","seturi_repetari":"3 × 30-40s","pauza":"45 sec","indicatii":"On your back, press the lower back into the floor, lift the shoulders and straight legs a few inches; hold without the back lifting off. Easier: knees bent.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 2: Pull + core","exercitii":[{"nr":1,"exercitiu":"Pull-up (bodyweight)","muschi":"Lats, Biceps, Rhomboids, Core","tip":"rep","seturi_repetari":"5 × 5-10","pauza":"2 min","indicatii":"You need a pull-up bar (doorway); without one, do Prone Y-T-W raises. Start from a dead hang with active shoulders, pull until the chin clears the bar, no swinging; if you cannot finish all reps, complete them with the assisted version.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hanging knee raise","muschi":"Lower abs, Hip flexors, Obliques","tip":"rep","seturi_repetari":"3 × 10-15","pauza":"60 sec","indicatii":"Hanging from the bar with active shoulders, no swinging; raise the knees toward the chest by curling the pelvis up, lower under control to straight legs.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Superman (floor)","muschi":"Back (spinal erectors), Glutes, Mid traps","tip":"rep","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Lying face down, arms reaching forward, eyes down; lift the arms, chest and legs a few centimetres while squeezing the glutes, hold 2 sec and lower under control, without tipping the head back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Prone Y-T-W raise (floor)","muschi":"Mid and lower traps, Rear delts, Mid back (Rhomboids)","tip":"rep","seturi_repetari":"3 × 6","pauza":"45 sec","indicatii":"Face down, forehead on a towel; lift the arms in turn into a Y, T and W shape, thumbs up and shoulder blades squeezed, 2 seconds at the top. One rep = Y + T + W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Side plank (full)","muschi":"Obliques, Core, Glutes (gluteus medius)","tip":"sec","seturi_repetari":"3 × 30-45s/side","pauza":"45 sec","indicatii":"Rest on the forearm and the edge of the foot, body straight from head to heels; do not let the hips drop. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Mountain climbers","muschi":"Core, Hip flexors, Shoulders, Cardiovascular system","tip":"sec","seturi_repetari":"3 × 30s","pauza":"30 sec","indicatii":"In a push-up position, hands under the shoulders, body straight; drive the knees toward the chest one at a time at a steady pace, without lifting the hips.","greutate_kg":"","seturi_finalizate":"","status":""}]},{"titlu":"Day 3: Legs + conditioning","exercitii":[{"nr":1,"exercitiu":"Bulgarian split squat (bodyweight)","muschi":"Quadriceps, Glutes, Adductors","tip":"rep","seturi_repetari":"4 × 12-15/leg","pauza":"60 sec","indicatii":"Tempo 3-1-1: lower for 3 seconds, pause 1 second at the bottom, come up normally. Back foot with the toes on a chair, front foot a big step ahead; lower straight down close to the floor, front knee over the toes, drive up through the heel.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Glute bridge (single-leg)","muschi":"Glutes (gluteus maximus, gluteus medius), Hamstrings, Core","tip":"rep","seturi_repetari":"4 × 12-15/leg","pauza":"60 sec","indicatii":"One leg straight or hugged to the chest, the other drives through the heel; keep the pelvis level without dropping on the free side. All reps on one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Jump squat (bodyweight)","muschi":"Quadriceps, Glutes, Calves","tip":"rep","seturi_repetari":"4 × 10","pauza":"60 sec","indicatii":"Lower into a half squat, jump explosively up and land softly on the balls of the feet with bent knees, straight into the next rep.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Wall sit","muschi":"Quadriceps, Glutes","tip":"sec","seturi_repetari":"3 × 45-60s","pauza":"45 sec","indicatii":"Back flat against the wall, slide down until the thighs are almost parallel to the floor, knees over the ankles; hold the position breathing normally.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Skater jumps","muschi":"Cardio, Glutes (gluteus medius), Quadriceps","tip":"sec","seturi_repetari":"3 × 30s","pauza":"30 sec","indicatii":"Jump sideways from one leg to the other, land softly with the knee bent and the other leg crossed behind. Easier: side step without the jump.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Burpees","muschi":"Cardiovascular system, Quadriceps, Glutes, Chest, Triceps, Front delts, Core","tip":"sec","seturi_repetari":"3 × 10","pauza":"60 sec","indicatii":"From standing, squat to put the hands down, jump (or step) the feet back to a push-up position, bring them back to the hands and stand up with a small jump. The push-up is optional.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-postural","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Posture","focus":"","titlu":"Posture","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Posture","exercitii":[{"nr":1,"exercitiu":"Chin tuck","muschi":"Deep neck flexors","tip":"rep","seturi_repetari":"2 × 10","pauza":"15 sec","indicatii":"Seated or standing, eyes forward; draw the chin straight back (\"double chin\") without tilting the head, hold 3-5 seconds and release.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Wall angels","muschi":"Mid and lower traps, Rear delts, Mid back (Rhomboids)","tip":"rep","seturi_repetari":"2 × 10","pauza":"30 sec","indicatii":"Back, head and arms (in a W shape) against the wall; slide the arms up slowly into a Y without them coming off, lower back into the W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Band pull-apart (resistance band)","muschi":"Rear delts, Mid back (Rhomboids, Mid traps)","tip":"rep","seturi_repetari":"3 × 15","pauza":"30 sec","indicatii":"Arms straight in front of the chest, band held shoulder-width; pull the band to the chest by spreading the arms out and squeezing the shoulder blades, return under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Prone Y-T-W raise (floor)","muschi":"Mid and lower traps, Rear delts, Mid back (Rhomboids)","tip":"rep","seturi_repetari":"2 × 5","pauza":"30 sec","indicatii":"Face down, forehead on a towel; lift the arms in turn into a Y, T and W shape, thumbs up and shoulder blades squeezed, 2 seconds at the top. One rep = Y + T + W.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Doorway chest stretch","muschi":"Chest, Front delts","tip":"sec","seturi_repetari":"2 × 30s","pauza":"15 sec","indicatii":"Forearms on the door frame, elbows at shoulder height; take a small step forward until you feel the stretch in the chest, without pain, and hold while breathing.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Bird dog","muschi":"Core, Spinal erectors, Glutes","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"30 sec","indicatii":"On all fours, flat back; reach the opposite arm and leg in line with the torso, hold 2 sec, without the pelvis rotating, then switch sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Hip flexor stretch (half-kneeling lunge)","muschi":"Hip flexors (iliopsoas), Quadriceps (rectus femoris), Glutes","tip":"sec","seturi_repetari":"2 × 30s/side","pauza":"15 sec","indicatii":"One knee on the floor (on a pad), the other foot forward at 90°; squeeze the glute of the back leg and shift the hips gently forward until you feel the stretch at the front of the hip, torso upright. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-cardio-abdomen","nr_zile":1,"antrenament":true,"tip":"Cardio + Abs","focus":"","titlu":"Cardio + Abs","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Cardio + Abs","exercitii":[{"nr":1,"exercitiu":"Mountain climbers","muschi":"Core, Hip flexors, Shoulders, Cardiovascular system","tip":"sec","seturi_repetari":"3 × 30s","pauza":"30 sec","indicatii":"In a push-up position, hands under the shoulders, body straight; drive the knees toward the chest one at a time at a steady pace, without lifting the hips.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Russian twist (plate)","muschi":"Internal/external obliques, Rectus abdominis","tip":"kg","seturi_repetari":"3 × 12/side","pauza":"30 sec","indicatii":"Torso at 45°, feet slightly raised, rotate the shoulders side to side controlling the movement only from the torso.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"3 × 8/side","pauza":"30 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"3 × 30-45s","pauza":"30 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Interval cardio (rower)","muschi":"Cardiovascular system, Quadriceps, Glutes, Lats, Mid back, Hamstrings, Biceps, Core","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"After 3-5 min easy: 8 rounds of 30 sec hard + 90 sec easy. Drive with the legs first, then pull the arms to the stomach.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Steady cardio (treadmill)","muschi":"Cardiovascular system, Quadriceps, Glutes, Hamstrings, Calves","tip":"min","seturi_repetari":"10 min","pauza":"","indicatii":"Incline 10-12%, speed 4.5-5.5 km/h, step firmly on the whole foot, keep the torso upright without holding the handles (aerobic Zone 2).","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-incalzire","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Warm-up","focus":"","titlu":"Warm-up","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Warm-up","exercitii":[{"nr":1,"exercitiu":"Jumping jacks","muschi":"Cardiovascular system, Calves, Shoulders, Glutes (gluteus medius), Adductors","tip":"sec","seturi_repetari":"1 × 60s","pauza":"","indicatii":"No rest between exercises, easy pace, 8-10 minutes before training. Circuit: 30 sec work, 30 sec rest, exercises in order, 4 rounds. Jump the feet apart while raising the arms overhead, then back; land softly on the balls of the feet. No-jump option: step out to the side one leg at a time.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Arm circles","muschi":"Delts, Back (shoulder blade stabilisers)","tip":"sec","seturi_repetari":"1 × 30s","pauza":"","indicatii":"Arms straight out to the sides; small circles growing gradually, forwards, then backwards, with the shoulders down and relaxed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Cat-cow (quadruped)","muschi":"Spinal erectors, Upper back (thoracic spine), Core","tip":"rep","seturi_repetari":"1 × 8","pauza":"","indicatii":"On all fours, hands under the shoulders, knees under the hips; round the back one vertebra at a time as you exhale, then drop the chest and lift the gaze as you inhale. Slow, pain-free movement.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Thoracic rotation (quadruped)","muschi":"Upper back (thoracic spine), Obliques, Shoulders","tip":"rep","seturi_repetari":"1 × 6/side","pauza":"","indicatii":"On all fours, one hand behind the head; rotate the elbow toward the supporting hand, then open it toward the ceiling following it with your eyes, hips still. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"World's greatest stretch","muschi":"Hip flexors, Hamstrings, Upper back (thoracic spine), Glutes","tip":"rep","seturi_repetari":"1 × 5/side","pauza":"","indicatii":"Long lunge forward, the hand on the same side as the front foot on the floor; drop the elbow toward the ankle, then rotate and reach the arm to the ceiling, eyes on the hand. Return and switch. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Squat (bodyweight)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"rep","seturi_repetari":"1 × 12","pauza":"","indicatii":"Feet shoulder-width, toes slightly out, arms reaching forward; sit the hips back and down, knees tracking the toes and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Glute bridge (bodyweight)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"rep","seturi_repetari":"1 × 12","pauza":"","indicatii":"Lying on your back, feet close to the glutes; drive through the heels to a straight shoulder-hip-knee line, squeeze the glutes 2 sec at the top without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":8,"exercitiu":"High knees","muschi":"Cardio, Hip flexors, Calves","tip":"sec","seturi_repetari":"1 × 30s","pauza":"","indicatii":"Run in place bringing the knees up to hip height, on the balls of the feet, arms in rhythm. Easier: march in place with high knees.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-revenire","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Cool-down & Stretching","focus":"","titlu":"Cool-down & Stretching","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Cool-down & Stretching","exercitii":[{"nr":1,"exercitiu":"Standing quad stretch","muschi":"Quadriceps, Hip flexors","tip":"sec","seturi_repetari":"1 × 30s/side","pauza":"","indicatii":"Hold each stretch without bouncing, breathing slowly, to mild tension, not pain (ACSM: 10-30 sec per stretch, with warm muscles). Standing, holding the wall; grab the ankle and bring the heel to the glute, knees together and hips slightly forward. Both sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Hamstring stretch (floor)","muschi":"Hamstrings, Calves","tip":"sec","seturi_repetari":"1 × 30s/side","pauza":"","indicatii":"On your back, one leg straight up, held with the hands or a towel behind the calf; gently pull it towards you until you feel the stretch behind the thigh. Both sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Figure-4 glute stretch","muschi":"Glutes, Hip rotators","tip":"sec","seturi_repetari":"1 × 30s/side","pauza":"","indicatii":"On your back, one ankle over the opposite knee; pull the bottom thigh towards the chest until you feel the stretch in the glute of the crossed leg. Both sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip flexor stretch (half-kneeling lunge)","muschi":"Hip flexors (iliopsoas), Quadriceps (rectus femoris), Glutes","tip":"sec","seturi_repetari":"1 × 30s/side","pauza":"","indicatii":"One knee on the floor (on a pad), the other foot forward at 90°; squeeze the glute of the back leg and shift the hips gently forward until you feel the stretch at the front of the hip, torso upright. Time is per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Wall calf stretch","muschi":"Calves","tip":"sec","seturi_repetari":"1 × 30s/side","pauza":"","indicatii":"Hands on the wall, one leg back with the knee straight and the heel down; lean into the wall until you feel the stretch in the calf. Both sides.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Doorway chest stretch","muschi":"Chest, Front delts","tip":"sec","seturi_repetari":"1 × 30s","pauza":"","indicatii":"Forearms on the door frame, elbows at shoulder height; take a small step forward until you feel the stretch in the chest, without pain, and hold while breathing.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Child's pose","muschi":"Back (Lats), Lower back (erectors)","tip":"sec","seturi_repetari":"1 × 45-60s","pauza":"","indicatii":"Kneeling, sit back on the heels and reach the arms forward on the floor, forehead down; breathe deeply into the back. For the lats, walk the hands slightly to one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-banda","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Full Body with Bands","focus":"","titlu":"Full Body with Bands","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Full Body with Bands","exercitii":[{"nr":1,"exercitiu":"Squat (resistance band)","muschi":"Quadriceps, Glutes, Adductors, Core","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Stand on the band with feet shoulder-width and hold the ends at the shoulders; sit the hips back with the knees tracking over the toes, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (resistance band)","muschi":"Chest, Triceps, Front delts","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Band anchored behind you at chest height (door, post) or wrapped under the shoulder blades; press forward until the arms are almost straight, elbows at 45°, return slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Lat pulldown (resistance band)","muschi":"Lats, Biceps, Mid back (Rhomboids)","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Band anchored high (door, bar); pull the elbows down to the ribs with the chest up and shoulder blades down, return under control to straight arms.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Romanian deadlift (resistance band)","muschi":"Hamstrings, Glutes, Lower back (erectors)","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Stand on the band, knees slightly bent; push the hips back with a flat back until you feel the stretch in the hamstrings, return by squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Shoulder press (resistance band)","muschi":"Delts (front, side), Triceps, Core","tip":"rep","seturi_repetari":"3 × 12","pauza":"45 sec","indicatii":"Stand on the band, ends at shoulder level; press overhead without arching the back, abs braced, lower under control to the shoulders.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Face pull (resistance band)","muschi":"Rear delts, Mid traps, External rotators","tip":"rep","seturi_repetari":"2 × 15","pauza":"30 sec","indicatii":"Band anchored at face height; pull towards the forehead with the elbows high and spread the hands apart at the end, shoulder blades squeezed, return slowly.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Pallof press (resistance band)","muschi":"Core (anti-rotation), Obliques","tip":"rep","seturi_repetari":"2 × 10/side","pauza":"30 sec","indicatii":"Band anchored to the side at chest height; press the arms straight out and hold 2 sec without rotating. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-fesieri-banda","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Glutes with Bands","focus":"","titlu":"Glutes with Bands","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Glutes with Bands","exercitii":[{"nr":1,"exercitiu":"Glute bridge (resistance band)","muschi":"Glutes (gluteus maximus and medius), Hamstrings","tip":"rep","seturi_repetari":"4 × 15-20","pauza":"45 sec","indicatii":"Mini band just above the knees, feet on the floor close to the glutes; lift the hips while pushing the knees slightly out, hold 1 second at the top, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Lateral band walk (resistance band)","muschi":"Glutes (gluteus medius), Abductors","tip":"rep","seturi_repetari":"3 × 12/side","pauza":"30 sec","indicatii":"Mini band above the knees or at the ankles, knees slightly bent; take short side steps keeping the band tense the whole time and the torso still.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Romanian deadlift (resistance band)","muschi":"Hamstrings, Glutes, Lower back (erectors)","tip":"rep","seturi_repetari":"3 × 12-15","pauza":"45 sec","indicatii":"Stand on the band, knees slightly bent; push the hips back with a flat back until you feel the stretch in the hamstrings, return by squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Squat (resistance band)","muschi":"Quadriceps, Glutes, Adductors, Core","tip":"rep","seturi_repetari":"3 × 15","pauza":"45 sec","indicatii":"Stand on the band with feet shoulder-width and hold the ends at the shoulders; sit the hips back with the knees tracking over the toes, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Reverse lunge (bodyweight)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"rep","seturi_repetari":"3 × 10/leg","pauza":"45 sec","indicatii":"Take a long step back and lower until the back knee nearly touches the floor; torso upright, front knee over the foot; return by pushing through the front leg. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Glute bridge (single-leg)","muschi":"Glutes (gluteus maximus, gluteus medius), Hamstrings, Core","tip":"rep","seturi_repetari":"2 × 12/leg","pauza":"30 sec","indicatii":"One leg straight or hugged to the chest, the other drives through the heel; keep the pelvis level without dropping on the free side. All reps on one side, then the other.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-deplasare","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Travel Circuit","focus":"","titlu":"Travel Circuit","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Travel Circuit","exercitii":[{"nr":1,"exercitiu":"Squat (bodyweight)","muschi":"Quadriceps, Glutes (gluteus maximus), Core","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Circuit: 40 sec work, 20 sec rest, exercises in order, 4 rounds (about 20 minutes). Works in any hotel room. Feet shoulder-width, toes slightly out, arms reaching forward; sit the hips back and down, knees tracking the toes and heels down, stand up pushing through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Push-up (hands on bench)","muschi":"Chest, Triceps, Front delts, Core","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Hands on the bench edge slightly wider than the shoulders, body in one straight line; lower the chest to the bench with elbows at 45°, press up without the hips sagging.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Reverse lunge (bodyweight)","muschi":"Glutes, Quadriceps, Hamstrings","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Take a long step back and lower until the back knee nearly touches the floor; torso upright, front knee over the foot; return by pushing through the front leg. Hold a wall if needed.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Superman (floor)","muschi":"Back (spinal erectors), Glutes, Mid traps","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Lying face down, arms reaching forward, eyes down; lift the arms, chest and legs a few centimetres while squeezing the glutes, hold 2 sec and lower under control, without tipping the head back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Glute bridge (bodyweight)","muschi":"Glutes (gluteus maximus), Hamstrings, Core","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Lying on your back, feet close to the glutes; drive through the heels to a straight shoulder-hip-knee line, squeeze the glutes 2 sec at the top without arching the back.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Plank shoulder taps","muschi":"Core (anti-rotation), Obliques, Shoulders","tip":"rep","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"In a push-up position, feet wider for stability; tap the opposite shoulder with one hand without the hips rotating, then switch. Reps are per side.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"High knees","muschi":"Cardio, Hip flexors, Calves","tip":"sec","seturi_repetari":"4 × 40s","pauza":"20 sec","indicatii":"Run in place bringing the knees up to hip height, on the balls of the feet, arms in rhythm. Easier: march in place with high knees.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-kettlebell","nr_zile":1,"antrenament":true,"loc":"acasa","tip":"Kettlebell Full Body","focus":"","titlu":"Kettlebell Full Body","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Kettlebell Full Body","exercitii":[{"nr":1,"exercitiu":"Kettlebell swing","muschi":"Glutes (gluteus maximus), Hamstrings, Spinal erectors, Core, Forearms (grip)","tip":"kg","seturi_repetari":"4 × 15","pauza":"60 sec","indicatii":"A hip hinge, not a squat: the kettlebell swings between the legs with a flat back, then snap the hips forward; the arms only guide it to chest height.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Goblet squat (kettlebell)","muschi":"Quadriceps, Glutes, Adductors, Core","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Kettlebell held by the horns at the chest, elbows down; sit down with an upright torso between the knees, as deep as your mobility allows, stand up through the whole foot.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Overhead press (kettlebell)","muschi":"Delts (front, side), Triceps, Core","tip":"kg","seturi_repetari":"3 × 8/arm","pauza":"60 sec","indicatii":"Kettlebell at the shoulder, resting on the back of the forearm; press overhead to a straight arm without leaning sideways, lower under control. One arm at a time.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"One-arm row (kettlebell)","muschi":"Lats, Mid back (Rhomboids), Biceps","tip":"kg","seturi_repetari":"3 × 10/side","pauza":"60 sec","indicatii":"Bent over with one hand supported (bench, knee), flat back; row the kettlebell to the hip with the elbow close to the body, lower under control.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Deadlift (kettlebell)","muschi":"Glutes, Hamstrings, Lower back (erectors), Quadriceps","tip":"kg","seturi_repetari":"3 × 12","pauza":"60 sec","indicatii":"Kettlebell between the feet; hinge down with the hips back and a flat back, grab it with both hands and stand up by pushing the floor away, squeezing the glutes at the top.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Sumo squat (kettlebell)","muschi":"Adductors, Glutes (gluteus maximus), Quadriceps","tip":"kg","seturi_repetari":"2 × 15","pauza":"60 sec","indicatii":"Wide stance, toes out, kettlebell held by the horns between the legs; sit down with the chest up, knees out, stand up squeezing the glutes.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Plank","muschi":"Deep core, Glutes, Shoulders","tip":"sec","seturi_repetari":"2 × 30s","pauza":"45 sec","indicatii":"Forearms parallel, elbows under shoulders, neutral pelvis (slight posterior tilt); tighten abs, glutes and thighs at the same time; breathe steadily.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}},
{"id":"bfit-a-full-body-sala","nr_zile":1,"antrenament":true,"tip":"Gym Full Body","focus":"","titlu":"Gym Full Body","subtitlu":"","continut_json":{"sectiuni_inceput":[],"sesiuni":[{"titlu":"Gym Full Body","exercitii":[{"nr":1,"exercitiu":"Leg press (machine)","muschi":"Quadriceps, Glutes, Hamstrings","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Feet on the upper half of the platform, deep descent without rounding the pelvis, don't snap the knees locked at the end of the push.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":2,"exercitiu":"Chest press (machine)","muschi":"Pectoralis major, Front delt, Triceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Handles aligned with the chest line, chest open, elbows at 45-60°, press through the pecs without snapping into lockout.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":3,"exercitiu":"Lat pulldown (wide grip)","muschi":"Lats, Biceps brachii, Lower trapezius","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Overhand grip at 1.5× shoulder width; torso leaning slightly back (10-15°); pull the bar to the collarbone driving the elbows down and back; squeeze the shoulder blades at the end.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":4,"exercitiu":"Hip thrust (machine)","muschi":"Glutes (Gluteus maximus)","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"90 sec","indicatii":"Shoulder blades supported, shins vertical at the top, chin tucked, 1 second maximal voluntary contraction, slow descent.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":5,"exercitiu":"Seated row (machine)","muschi":"Lats, Rhomboids, Middle trapezius, Rear delts, Biceps","tip":"kg","seturi_repetari":"3 × 10-12","pauza":"60-90 sec","indicatii":"Pull the handles to the lower abdomen, shoulders down, squeeze the shoulder blades at the contraction for 1 second.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":6,"exercitiu":"Shoulder press (dumbbells)","muschi":"Front and lateral deltoid, Triceps","tip":"kg","seturi_repetari":"2 × 10-12","pauza":"60 sec","indicatii":"Backrest at 75-80°, abs tight to protect the lower back; press overhead without arching the back; lower to chin level.","greutate_kg":"","seturi_finalizate":"","status":""},
{"nr":7,"exercitiu":"Dead bug","muschi":"Core (rectus abdominis, transverse abdominis)","tip":"rep","seturi_repetari":"2 × 8/side","pauza":"45 sec","indicatii":"On your back, arms to the ceiling, knees at 90°; extend the opposite arm and leg with the lower back pressed into the floor, breathe out, return and switch sides.","greutate_kg":"","seturi_finalizate":"","status":""}]}],"sectiuni_final":[],"nota_subsol":""}}];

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
Preparare: Fierbi ouăle 8-10 minute și le feliezi. Întinzi brânza pe lipie, adaugi avocado, ardeiul și salata, apoi rulezi strâns. || Boil the eggs for 8-10 minutes and slice them. Spread the cheese on the flatbread, add the avocado, pepper and lettuce, then roll it up tightly.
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
Preparare: Tai piersicile cuburi și le pui peste iaurt, cu caju deasupra. || Dice the peaches, add them to the yogurt and top with the cashews.
Tranzit: 300 ml chefir; 15 g caju; 1 piersică || 300 ml kefir; 15 g cashews; 1 peach
## Ouă fierte cu pâine și legume crocante || Boiled eggs with bread and crunchy vegetables
- Ouă — 2 buc
- Pâine integrală — 35 g
- Castraveți — 100 g
Preparare: Fierbi ouăle 8-10 minute, le răcești în apă rece și le cureți. Le servești cu pâinea și castraveții tăiați bețe. || Boil the eggs for 8-10 minutes, cool them in cold water and peel. Serve with the bread and cucumber sticks.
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
Preparare: Prăjești pâinea, întinzi humusul și pui roșiile feliate, busuiocul, sarea și piperul. || Toast the bread, spread the hummus and top with sliced tomatoes, basil, salt and pepper.
Tranzit: 1 sandviș integral cu hummus; 1 roșie || 1 wholegrain hummus sandwich; 1 tomato
## Toast cu ricotta, fistic și miere || Toast with ricotta, pistachios and honey
- Pâine integrală — 50 g
- Ricotta — 50 g
- Fistic — 10 g
- Miere — 10 g
Preparare: Prăjești pâinea, întinzi ricotta, presari fisticul tocat și adaugi mierea la final. || Toast the bread, spread the ricotta, sprinkle with chopped pistachios and finish with the honey.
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
Preparare: Tai piersicile, le amesteci cu chefirul (sau le mixezi) și presari semințele. || Chop the peaches, stir them into the kefir (or blend) and sprinkle with the seeds.
Tranzit: 1 sticlă de ayran (300 ml); 1 banană mică || 1 bottle of ayran (300 ml); 1 small banana
## Iaurt cu unt de arahide și prune || Yogurt with peanut butter and plums
- Iaurt grecesc 2% — 150 g
- Unt de arahide — 12 g
- Prune — 100 g
Preparare: Amesteci untul de arahide în iaurt până se omogenizează și adaugi prunele tăiate. || Stir the peanut butter into the yogurt until smooth and add the chopped plums.
Tranzit: 150 g iaurt grecesc; 15 g caju; 2 prune || 150 g Greek yogurt; 15 g cashews; 2 plums
## Lapte bătut cu caju și măr || Buttermilk with cashews and apple
- Lapte bătut — 250 ml
- Caju — 15 g
- Măr — 100 g
Preparare: Bei laptele bătut rece, cu mărul feliat și caju alături. || Serve the buttermilk cold, with the sliced apple and cashews on the side.
Tranzit: 250 ml lapte bătut; 15 g caju || 250 ml buttermilk; 15 g cashews
## Avocado toast pe lipie || Avocado toast on flatbread
- Lipie integrală — 30 g
- Avocado — 45 g
- Ouă — 1 buc
- Roșii — 80 g
Preparare: Fierbi oul 8-10 minute. Pasezi avocado cu sare și piper, îl întinzi pe lipia încălzită și adaugi roșiile și oul feliat. || Boil the egg for 8-10 minutes. Mash the avocado with salt and pepper, spread it on the warmed flatbread and add the tomatoes and sliced egg.
Tranzit: 1 iaurt de băut simplu; 1 piersică || 1 plain drinking yogurt; 1 peach
## Brânză de vaci cu fructe || Cottage cheese with fruit
- Brânză de vaci — 150 g
- Afine — 100 g
Preparare: Pui afinele peste brânza de vaci și amesteci ușor. || Add the blueberries to the cottage cheese and stir gently.
Tranzit: 1 cutie de brânză de vaci; 1 măr || 1 tub of cottage cheese; 1 apple
## Măr cu unt de arahide || Apple with peanut butter
- Măr — 150 g
- Unt de arahide — 15 g
Preparare: Tai mărul felii și îl servești cu untul de arahide. || Slice the apple and serve with the peanut butter.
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
Preparare: Fierbi pastele. Călești creveții cu usturoi 3-4 minute, până devin roz și opaci, apoi îi amesteci cu pastele, pesto și 2 linguri din apa de la paste. Parmezanul la final. || Cook the pasta. Sauté the prawns with garlic for 3-4 minutes until pink and opaque, then toss with the pasta, pesto and 2 tablespoons of pasta water. Finish with the Parmesan.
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
- Piept de curcan, crud — 170 g
- Iaurt 2% — 55 g
- Cartofi — 225 g
- Murături, boia, usturoi, cimbru
Preparare: Curcanul marinat în iaurt și condimente, la cuptor sau pe grătar; piureul cu puțină apă de la fiert. || Turkey marinated in yogurt and spices, baked or grilled; mash made with a little of the cooking water.
Tranzit: 150 g piept de curcan la grătar; salată; 1 lipie integrală || 150 g grilled turkey breast; salad; 1 wholegrain flatbread
## Curcan cu linte și salată de varză || Turkey with lentils and cabbage salad
- Piept de curcan, crud — 150 g
- Linte — 45 g
- Ulei de măsline — 10 g
- Varză — 150 g
- Ardei gras — 50 g
Preparare: Fierbi lintea 20-25 de minute. Gătești curcanul la grătar 5-6 minute pe fiecare parte, până e pătruns. Amesteci varza și ardeiul tăiate fin cu uleiul. || Simmer the lentils for 20-25 minutes. Grill the turkey for 5-6 minutes per side until cooked through. Toss the finely sliced cabbage and pepper with the oil.
Tranzit: 150 g piept de curcan la grătar; salată mare de varză; 1 lipie integrală mică || 150 g grilled turkey breast; large cabbage salad; 1 small wholegrain flatbread
## Pui cu orez și broccoli || Chicken with rice and broccoli
- Piept de pui — 150 g
- Orez alb, crud — 45 g
- Ulei de măsline — 10 g
- Broccoli — 200 g
- Usturoi
Preparare: Fierbi orezul și gătești broccoli la abur 5-6 minute. Rumenești puiul feliat în ulei cu usturoi 7-8 minute, până e pătruns, și servești împreună. || Cook the rice and steam the broccoli for 5-6 minutes. Brown the sliced chicken in the oil with garlic for 7-8 minutes until cooked through, then serve together.
Tranzit: 150 g piept de pui la grătar; 3–4 linguri de orez; legume la grătar || 150 g grilled chicken breast; 3–4 tablespoons of rice; grilled vegetables
## Bowl cu ton și năut || Tuna and chickpea bowl
- Ton în apă — 130 g
- Năut fiert — 100 g
- Ulei de măsline — 10 g
- Roșii — 90 g
- Castraveți — 90 g
Preparare: Scurgi tonul și năutul, adaugi roșiile și castraveții tăiați cuburi și amesteci cu uleiul. || Drain the tuna and chickpeas, add the diced tomatoes and cucumbers and toss with the oil.
Tranzit: 1 conservă de ton; 1 conservă mică de năut; roșii cherry || 1 can of tuna; 1 small can of chickpeas; cherry tomatoes
## Pește alb cu cartofi copți || White fish with baked potatoes
- Pește alb — 170 g
- Cartofi — 160 g
- Ulei de măsline — 10 g
- Roșii — 100 g
- Castraveți — 100 g
Preparare: Coci cartofii tăiați sferturi 35 de minute la 200°C, cu jumătate din ulei. Adaugi peștele în tavă în ultimele 12-15 minute. Servești cu salată de roșii și castraveți. || Roast the potato wedges for 35 minutes at 200°C with half the oil. Add the fish to the tray for the last 12-15 minutes. Serve with a tomato and cucumber salad.
Tranzit: 1 conservă de ton; 1 cartof copt; salată asortată || 1 can of tuna; 1 baked potato; mixed salad
## Mușchiuleț de porc cu cartof copt || Pork tenderloin with baked potato
- Mușchiuleț de porc, crud — 150 g
- Cartofi — 150 g
- Ulei de măsline — 10 g
- Roșii — 100 g
- Castraveți — 100 g
Preparare: Coci cartofii 40 de minute la 200°C. Rumenești mușchiulețul în ulei, apoi îl dai la cuptor 15-20 de minute, până e pătruns. Îl lași 5 minute înainte să-l feliezi. Salata alături. || Bake the potatoes for 40 minutes at 200°C. Sear the tenderloin in the oil, then roast for 15-20 minutes until cooked through. Rest for 5 minutes before slicing. Serve with the salad.
Tranzit: 150 g fâșii de porc la caserolă; 1 lipie integrală; roșii cherry || 150 g pork strips in a container; 1 wholegrain flatbread; cherry tomatoes
## Tocăniță de vită cu orez || Beef stew with rice
- Carne tocată de vită slabă — 140 g
- Orez alb, crud — 40 g
- Ulei de măsline — 10 g
- Roșii — 100 g
- Ardei gras — 100 g
Preparare: Rumenești carnea în ulei 6-7 minute, adaugi ardeiul și roșiile tăiate și fierbi acoperit 20 de minute. Servești cu orezul fiert. || Brown the mince in the oil for 6-7 minutes, add the chopped pepper and tomatoes and simmer covered for 20 minutes. Serve with the cooked rice.
Tranzit: 150 g friptură de vită slabă; 1 lipie integrală; roșii cherry || 150 g lean roast beef; 1 wholegrain flatbread; cherry tomatoes
## Penne cu roșii și pui || Penne with tomatoes and chicken
- Paste integrale — 50 g
- Piept de pui — 120 g
- Roșii cherry — 150 g
- Sos de roșii — 80 g
- Busuioc, ierburi de Provence
Preparare: Fierbi pastele. Rumenești puiul feliat 7-8 minute într-o tigaie antiaderentă, adaugi roșiile cherry și sosul, mai fierbi 5 minute și amesteci cu pastele și ierburile. || Cook the pasta. Brown the sliced chicken in a non-stick pan for 7-8 minutes, add the cherry tomatoes and sauce, simmer for 5 minutes and toss with the pasta and herbs.
Tranzit: 1 salată cu pui; 1 lipie integrală || 1 chicken salad; 1 wholegrain flatbread
# CINĂ
## Paste cu somon, roșii și telemea || Pasta with salmon, tomatoes and feta
- Somon — 140 g
- Paste integrale — 55 g
- Telemea — 25 g
- Roșii cherry — 100 g
- Spanac — 50 g
- Usturoi, oregano
Preparare: Coci somonul 12-15 minute la 200°C. Fierbi pastele. Înăbuși roșiile și spanacul cu usturoi 3-4 minute, adaugi pastele și somonul rupt bucăți, apoi telemeaua. || Bake the salmon for 12-15 minutes at 200°C. Cook the pasta. Soften the tomatoes and spinach with garlic for 3-4 minutes, add the pasta and flaked salmon, then the cheese.
Tranzit: 1 conservă de somon; 1 lipie integrală; roșii cherry || 1 can of salmon; 1 wholegrain flatbread; cherry tomatoes
## Salată de creveți cu quinoa și avocado || Shrimp salad with quinoa and avocado
- Creveți — 150 g
- Quinoa — 30 g
- Avocado — 50 g
- Castraveți — 100 g
- Roșii — 150 g
- Salată verde — 70 g
- Lămâie, sare, piper
Preparare: Fierbi quinoa 15 minute și o lași la răcit. Gătești creveții 3-4 minute, până devin roz. Amesteci totul cu legumele, avocado și zeama de lămâie. || Simmer the quinoa for 15 minutes and let it cool. Cook the prawns for 3-4 minutes until pink. Toss everything with the vegetables, avocado and lemon juice.
Tranzit: 1 salată cu creveți; 1 pâine integrală mică || 1 shrimp salad; 1 small wholegrain bread roll
## Poke bowl cu tofu și edamame || Poke bowl with tofu and edamame
- Tofu — 100 g
- Edamame — 50 g
- Quinoa — 20 g
- Morcovi — 50 g
- Ardei gras — 50 g
- Ridichi — 50 g
- Sos de soia, ghimbir, lămâie
Preparare: Fierbi quinoa 15 minute și edamame 5 minute. Rumenești tofu cuburi 6-8 minute într-o tigaie antiaderentă. Așezi totul în bol cu legumele tăiate fin și sosul de soia cu ghimbir. || Simmer the quinoa for 15 minutes and the edamame for 5. Brown the diced tofu in a non-stick pan for 6-8 minutes. Arrange in a bowl with the finely sliced vegetables and the soy and ginger sauce.
Tranzit: 1 salată cu tofu sau năut; 1 lipie integrală || 1 tofu or chickpea salad; 1 wholegrain flatbread
## Dovlecei spiralați cu ton și fasole albă || Courgette noodles with tuna and white beans
- Ton în apă — 100 g
- Dovlecei — 300 g
- Fasole albă fiartă — 50 g
- Pătrunjel, lămâie
Preparare: Tai dovleceii spirale și îi gătești 2-3 minute în tigaie. Adaugi fasolea și tonul scurs, încălzești 2 minute și termini cu pătrunjel și lămâie. || Spiralise the courgettes and cook for 2-3 minutes in a pan. Add the beans and drained tuna, warm for 2 minutes and finish with parsley and lemon.
Tranzit: 1 conservă de ton; 1 conservă mică de fasole albă; castraveți || 1 can of tuna; 1 small can of white beans; cucumbers
## Pește alb cu legume coapte || White fish with roasted vegetables
- Pește alb — 180 g
- Vinete — 125 g
- Conopidă — 125 g
- Ulei de măsline — 10 g
- Smântână 12% — 30 g
Preparare: Coci vinetele și conopida cu uleiul 25 de minute la 200°C. Adaugi peștele în ultimele 12-15 minute. Smântâna o pui la servire. || Roast the aubergine and cauliflower with the oil for 25 minutes at 200°C. Add the fish for the last 12-15 minutes. Serve with the sour cream.
Tranzit: 1 conservă de ton; 1 pungă de salată verde; 1 lipie integrală || 1 can of tuna; 1 bag of lettuce; 1 wholegrain flatbread
## Creveți cu ciuperci și mămăligă || Shrimp with mushrooms and polenta
- Creveți — 180 g
- Ciuperci — 150 g
- Ulei de măsline — 5 g
- Mălai — 40 g
- Smântână 12% — 30 g
Preparare: Fierbi mălaiul în apă cu sare 15-20 de minute, amestecând. Călești ciupercile în ulei 6 minute, adaugi creveții 3-4 minute și termini cu smântâna. || Cook the cornmeal in salted water for 15-20 minutes, stirring. Sauté the mushrooms in the oil for 6 minutes, add the prawns for 3-4 minutes and finish with the sour cream.
Tranzit: 200 g brânză de vaci; 1 lipie integrală; ardei gras și castraveți || 200 g cottage cheese; 1 wholegrain flatbread; bell pepper and cucumbers
## Pui cu fasole și varză || Chicken with beans and cabbage
- Piept de pui — 150 g
- Fasole albă fiartă — 110 g
- Ulei de măsline — 10 g
- Varză — 150 g
Preparare: Rumenești puiul feliat în jumătate din ulei 7-8 minute, până e pătruns. Călești varza tăiată fin în restul de ulei 10 minute și adaugi fasolea la final, cât se încălzește. || Brown the sliced chicken in half the oil for 7-8 minutes until cooked through. Sauté the finely sliced cabbage in the remaining oil for 10 minutes and add the beans at the end to warm through.
Tranzit: 1 conservă mică de fasole albă; 1 conservă de piept de pui; roșii cherry || 1 small can of white beans; 1 can of chicken breast; cherry tomatoes
## Wrap cald cu ton și mozzarella || Warm tuna and mozzarella wrap
- Lipie integrală — 45 g
- Ton în apă — 120 g
- Mozzarella — 30 g
- Ardei gras — 50 g
- Salată verde — 50 g
Preparare: Pui tonul scurs, mozzarella și ardeiul pe lipie, rulezi și încălzești 2-3 minute pe fiecare parte într-o tigaie antiaderentă. Adaugi salata la servire. || Place the drained tuna, mozzarella and pepper on the flatbread, roll up and heat for 2-3 minutes per side in a non-stick pan. Serve with the lettuce.
Tranzit: 1 lipie integrală; 1 conservă de ton; 30 g mozzarella; castraveți || 1 wholegrain flatbread; 1 can of tuna; 30 g mozzarella; cucumbers
## Mușchi de vită cu legume || Beef tenderloin with vegetables
- Mușchi de vită — 150 g
- Ciuperci — 100 g
- Ardei gras — 75 g
- Dovlecei — 75 g
- Ulei de măsline — 10 g
- Smântână 12% — 30 g
Preparare: Gătești mușchiul 3-4 minute pe fiecare parte, după cât de făcut îl vrei, și îl lași 5 minute. Călești legumele în ulei 8 minute. Smântâna alături. || Cook the beef for 3-4 minutes per side, to your liking, and rest for 5 minutes. Sauté the vegetables in the oil for 8 minutes. Serve with the sour cream.
Tranzit: 150 g friptură de vită rece; salată verde; 1 lipie integrală || 150 g cold roast beef; lettuce; 1 wholegrain flatbread
## Chiftele de vită la cuptor || Baked beef meatballs
- Carne tocată de vită slabă — 140 g
- Conopidă — 125 g
- Ciuperci — 125 g
- Ulei de măsline — 10 g
- Smântână 12% — 30 g
Preparare: Condimentezi carnea, formezi chiftele și le coci 18-20 de minute la 200°C, până sunt pătrunse. Conopida și ciupercile, cu uleiul, în aceeași tavă. Smântâna la servire. || Season the mince, shape into meatballs and bake for 18-20 minutes at 200°C until cooked through, with the cauliflower, mushrooms and oil on the same tray. Serve with the sour cream.
Tranzit: 150 g friptură de vită slabă; salată asortată; 1 lipie integrală || 150 g lean roast beef; mixed salad; 1 wholegrain flatbread
# GUSTARE
## Iaurt grecesc cu miere și nuci || Greek yogurt with honey and walnuts
- Iaurt grecesc 2% — 170 g
- Miere — 10 g
- Nuci — 10 g
Preparare: Pui mierea și nucile sparte peste iaurt. || Top the yogurt with the honey and chopped walnuts.
Tranzit: 1 iaurt grecesc; 1 pumn de nuci || 1 Greek yogurt; 1 handful of nuts
## Ouă fierte cu castravete și pâine || Boiled eggs with cucumber and bread
- Ouă — 2 buc
- Castraveți — 150 g
- Pâine integrală — 25 g
Preparare: Fierbi ouăle 8-10 minute și le servești cu castravetele feliat și pâinea. || Boil the eggs for 8-10 minutes and serve with the sliced cucumber and bread.
Tranzit: 2 ouă fierte; 1 castravete || 2 boiled eggs; 1 cucumber
## Brânză cottage cu roșii || Cottage cheese with tomatoes
- Brânză cottage — 150 g
- Roșii — 100 g
- Pâine integrală — 30 g
Preparare: Pui brânza cottage pe pâine, cu roșiile feliate, sare și piper. || Spread the cottage cheese on the bread and top with sliced tomatoes, salt and pepper.
Tranzit: 1 caserolă de brânză cottage; roșii cherry || 1 tub of cottage cheese; cherry tomatoes
## Humus cu legume crocante || Hummus with crunchy vegetables
- Humus — 60 g
- Morcovi — 80 g
- Castraveți — 80 g
- Ardei gras — 60 g
Preparare: Tai legumele bețe și le servești cu humusul. || Cut the vegetables into sticks and serve with the hummus.
Tranzit: 1 cutie mică de humus; legume tăiate la caserolă || 1 small tub of hummus; chopped vegetables in a container
## Banană cu unt de arahide || Banana with peanut butter
- Banană — 100 g
- Unt de arahide — 12 g
Preparare: Tai banana felii și pui untul de arahide deasupra. || Slice the banana and top with the peanut butter.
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
Preparare: Amesteci chefirul cu ovăzul, lași 10 minute să se înmoaie și adaugi căpșunile. || Mix the kefir with the oats, leave for 10 minutes to soften and add the strawberries.
Tranzit: 1 sticlă de chefir; 1 măr || 1 bottle of kefir; 1 apple
## Mozzarella cu roșii și busuioc || Mozzarella with tomatoes and basil
- Mozzarella — 50 g
- Roșii — 150 g
- Ulei de măsline — 3 g
- Busuioc, sare, piper
Preparare: Feliezi mozzarella și roșiile, le așezi alternativ și adaugi uleiul, busuiocul, sarea și piperul. || Slice the mozzarella and tomatoes, layer them and add the oil, basil, salt and pepper.
Tranzit: 1 salată caprese la caserolă || 1 caprese salad in a container
## Sandviș cu pastramă de curcan || Turkey pastrami sandwich
- Pastramă de curcan — 60 g
- Pâine de secară — 40 g
- Castraveți — 80 g
Preparare: Pui pastrama și castraveții feliați între feliile de pâine. || Layer the turkey pastrami and sliced cucumber between the slices of bread.
Tranzit: 1 sandviș cu curcan || 1 turkey sandwich
## Iaurt cu zmeură și semințe || Yogurt with raspberries and seeds
- Iaurt grecesc 2% — 150 g
- Zmeură — 100 g
- Semințe de dovleac — 10 g
Preparare: Pui zmeura și semințele peste iaurt. || Top the yogurt with the raspberries and seeds.
Tranzit: 1 iaurt cu fructe; 1 pumn de semințe || 1 fruit yogurt; 1 handful of seeds
## Kiwi cu migdale || Kiwi with almonds
- Kiwi — 150 g
- Migdale — 15 g
Preparare: Cureți și tai kiwi, iar migdalele le mănânci alături. || Peel and slice the kiwi and serve with the almonds.
Tranzit: 2 kiwi; 1 pumn de migdale || 2 kiwis; 1 handful of almonds
## Edamame cu sare de mare || Edamame with sea salt
- Edamame — 120 g
- Sare de mare
Preparare: Fierbi edamame 5 minute în apă cu sare, le scurgi și presari sarea de mare. || Boil the edamame for 5 minutes in salted water, drain and sprinkle with sea salt.
Tranzit: 1 punguță de edamame || 1 small bag of edamame
# MIC DEJUN
## Omletă cu ciuperci și spanac || Omelette with mushrooms and spinach
- Ouă — 2 buc
- Albuș de ou — 60 g
- Ciuperci — 100 g
- Spanac — 50 g
- Pâine integrală — 35 g
- Ulei de măsline — 5 g
Preparare: Călești ciupercile în ulei 5 minute, adaugi spanacul 1 minut, apoi ouăle bătute cu albușul. Gătești acoperit, la foc mic, 4-5 minute. Pâinea alături. || Sauté the mushrooms in the oil for 5 minutes, add the spinach for 1 minute, then the eggs beaten with the egg white. Cook covered over low heat for 4-5 minutes. Serve with the bread.
Tranzit: 2–3 ouă fierte; 1 felie pâine integrală || 2–3 boiled eggs; 1 slice of wholegrain bread
## Sandviș cu ou și avocado || Egg and avocado sandwich
- Pâine de secară — 60 g
- Ouă — 2 buc
- Avocado — 40 g
- Roșii — 60 g
Preparare: Fierbi ouăle 8-10 minute. Pasezi avocado pe pâine și adaugi ouăle și roșiile feliate. || Boil the eggs for 8-10 minutes. Mash the avocado onto the bread and top with the sliced eggs and tomatoes.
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
Preparare: Întinzi brânza pe pâine și pui roșiile și castraveții feliați deasupra. || Spread the cottage cheese on the bread and top with the sliced tomatoes and cucumbers.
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
Preparare: Faci jumări din ouă într-o tigaie antiaderentă, 2-3 minute. Le pui pe tortilla încălzită, cu pastrama și ardeiul, apoi rulezi. || Scramble the eggs in a non-stick pan for 2-3 minutes. Spoon onto the warmed tortilla with the pastrami and pepper, then roll up.
Tranzit: 1 wrap cu curcan de la magazin || 1 shop-bought turkey wrap
# PRÂNZ
## Pui cu quinoa și legume || Chicken with quinoa and vegetables
- Piept de pui — 150 g
- Quinoa — 50 g
- Dovlecei — 100 g
- Ardei gras — 80 g
- Ulei de măsline — 10 g
Preparare: Fierbi quinoa 15 minute. Rumenești puiul cuburi în ulei 7-8 minute, până e pătruns, adaugi dovleceii și ardeiul încă 5 minute și amesteci cu quinoa. || Simmer the quinoa for 15 minutes. Brown the diced chicken in the oil for 7-8 minutes until cooked through, add the courgettes and pepper for another 5 minutes and mix with the quinoa.
Tranzit: 150 g piept de pui la grătar; 1 salată cu quinoa || 150 g grilled chicken breast; 1 quinoa salad
## Cotlet de porc cu fasole verde și cartofi || Pork chop with green beans and potatoes
- Cotlet de porc — 140 g
- Cartofi — 150 g
- Fasole verde — 150 g
- Ulei de măsline — 5 g
Preparare: Fierbi cartofii 20 de minute și fasolea verde 6-8 minute. Gătești cotletul în ulei 5-6 minute pe fiecare parte, până e pătruns. || Boil the potatoes for 20 minutes and the green beans for 6-8 minutes. Cook the chop in the oil for 5-6 minutes per side until cooked through.
Tranzit: 150 g friptură de porc la caserolă; salată || 150 g roast pork in a container; salad
## Vită cu cartofi dulci și broccoli || Beef with sweet potatoes and broccoli
- Pulpă de vită — 150 g
- Cartofi dulci — 200 g
- Broccoli — 150 g
- Ulei de măsline — 8 g
Preparare: Coci cartofii dulci cuburi, cu jumătate din ulei, 25-30 de minute la 200°C. Gătești carnea feliată subțire 3-4 minute în restul de ulei. Broccoli la abur, 5-6 minute. || Roast the diced sweet potatoes with half the oil for 25-30 minutes at 200°C. Cook the thinly sliced beef for 3-4 minutes in the remaining oil. Steam the broccoli for 5-6 minutes.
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
- Piept de curcan, crud — 140 g
- Paste integrale — 60 g
- Broccoli — 150 g
- Parmezan — 10 g
- Ulei de măsline — 5 g
Preparare: Fierbi pastele și adaugi broccoli în ultimele 5 minute. Rumenești curcanul feliat în ulei 7-8 minute, până e pătruns. Amesteci totul cu parmezanul. || Cook the pasta, adding the broccoli for the last 5 minutes. Brown the sliced turkey in the oil for 7-8 minutes until cooked through. Toss everything with the Parmesan.
Tranzit: 150 g piept de curcan la grătar; 1 salată de paste || 150 g grilled turkey breast; 1 pasta salad
## Somon cu cartofi și salată verde || Salmon with potatoes and green salad
- Somon — 140 g
- Cartofi — 200 g
- Salată verde — 80 g
- Ulei de măsline — 5 g
- Lămâie, mărar
Preparare: Coci somonul cu lămâie și mărar 12-15 minute la 200°C. Fierbi cartofii 20 de minute. Salata cu uleiul, alături. || Bake the salmon with lemon and dill for 12-15 minutes at 200°C. Boil the potatoes for 20 minutes. Serve with the dressed lettuce.
Tranzit: 1 conservă de somon; 1 cartof copt; salată || 1 can of salmon; 1 baked potato; salad
## Paste integrale cu ton și roșii || Wholegrain pasta with tuna and tomatoes
- Paste integrale — 60 g
- Ton în apă — 120 g
- Roșii cherry — 150 g
- Ulei de măsline — 8 g
- Busuioc, usturoi
Preparare: Fierbi pastele. Călești usturoiul și roșiile în ulei 5 minute, adaugi tonul scurs și pastele, apoi busuiocul. || Cook the pasta. Soften the garlic and tomatoes in the oil for 5 minutes, add the drained tuna and pasta, then the basil.
Tranzit: 1 salată de paste cu ton || 1 tuna pasta salad
## Pui cu bulgur și salată de castraveți || Chicken with bulgur and cucumber salad
- Piept de pui — 150 g
- Bulgur — 50 g
- Castraveți — 150 g
- Iaurt grecesc 2% — 50 g
- Mărar, usturoi
Preparare: Hidratezi bulgurul în apă clocotită 12-15 minute, acoperit. Gătești puiul la grătar 5-6 minute pe fiecare parte, până e pătruns. Amesteci castraveții cu iaurtul, mărarul și usturoiul. || Soak the bulgur in boiling water, covered, for 12-15 minutes. Grill the chicken for 5-6 minutes per side until cooked through. Mix the cucumbers with the yogurt, dill and garlic.
Tranzit: 150 g piept de pui la grătar; 1 lipie integrală; castraveți || 150 g grilled chicken breast; 1 wholegrain flatbread; cucumbers
## Porc cu varză călită || Pork with braised cabbage
- Mușchiuleț de porc, crud — 150 g
- Varză — 250 g
- Sos de roșii — 80 g
- Pâine integrală — 40 g
- Ulei de măsline — 8 g
- Cimbru, piper, foi de dafin
Preparare: Călești varza în ulei 10 minute, adaugi sosul de roșii și condimentele și fierbi acoperit 20 de minute. Gătești mușchiulețul feliat 4-5 minute pe fiecare parte, până e pătruns. Pâinea alături. || Sauté the cabbage in the oil for 10 minutes, add the tomato sauce and spices and simmer covered for 20 minutes. Cook the sliced tenderloin for 4-5 minutes per side until cooked through. Serve with the bread.
Tranzit: 150 g friptură de porc; salată de varză; 1 felie pâine integrală || 150 g roast pork; cabbage salad; 1 slice of wholegrain bread
# CINĂ
## Omletă cu legume și mozzarella || Omelette with vegetables and mozzarella
- Ouă — 3 buc
- Ardei gras — 80 g
- Ciuperci — 80 g
- Mozzarella — 25 g
- Ulei de măsline — 5 g
Preparare: Călești ardeiul și ciupercile în ulei 6 minute, adaugi ouăle bătute și gătești la foc mic 4-5 minute. Mozzarella deasupra în ultimul minut, acoperit. || Sauté the pepper and mushrooms in the oil for 6 minutes, add the beaten eggs and cook over low heat for 4-5 minutes. Add the mozzarella for the last minute, covered.
Tranzit: 3 ouă fierte; legume tăiate la caserolă || 3 boiled eggs; chopped vegetables in a container
## Salată de pui cu avocado || Chicken salad with avocado
- Piept de pui — 130 g
- Avocado — 50 g
- Salată verde — 80 g
- Roșii — 100 g
- Ulei de măsline — 5 g
- Lămâie, sare, piper
Preparare: Gătești puiul la grătar 5-6 minute pe fiecare parte, până e pătruns, și îl feliezi. Îl pui peste salată, roșii și avocado, cu ulei și lămâie. || Grill the chicken for 5-6 minutes per side until cooked through, then slice. Serve over the lettuce, tomatoes and avocado with the oil and lemon.
Tranzit: 1 salată cu pui de la magazin || 1 shop-bought chicken salad
## Curcan cu legume la cuptor || Turkey with roasted vegetables
- Piept de curcan, crud — 150 g
- Dovlecei — 150 g
- Ardei gras — 100 g
- Ceapă — 50 g
- Cartofi — 120 g
- Ulei de măsline — 8 g
Preparare: Tai cartofii și legumele cuburi, le amesteci cu uleiul și le coci 20 de minute la 200°C. Adaugi curcanul cuburi și mai coci 18-20 de minute, până e pătruns. || Dice the potatoes and vegetables, toss with the oil and roast for 20 minutes at 200°C. Add the diced turkey and roast for another 18-20 minutes until cooked through.
Tranzit: 150 g piept de curcan la grătar; legume la grătar || 150 g grilled turkey breast; grilled vegetables
## Cod cu cartofi dulci și spanac || Cod with sweet potatoes and spinach
- Cod, crud — 180 g
- Cartofi dulci — 150 g
- Spanac — 80 g
- Ulei de măsline — 8 g
Preparare: Coci cartofii dulci, cu jumătate din ulei, 25-30 de minute la 200°C. Adaugi codul în ultimele 12 minute. Spanacul îl călești 2 minute în restul de ulei. || Roast the sweet potatoes with half the oil for 25-30 minutes at 200°C. Add the cod for the last 12 minutes. Wilt the spinach for 2 minutes in the remaining oil.
Tranzit: 1 conservă de ton; 1 cartof copt; salată verde || 1 can of tuna; 1 baked potato; green salad
## Salată de ton cu ou și fasole albă || Tuna salad with egg and white beans
- Ton în apă — 100 g
- Ouă — 1 buc
- Fasole albă fiartă — 80 g
- Salată verde — 80 g
- Roșii — 80 g
- Ulei de măsline — 5 g
Preparare: Fierbi oul 8-10 minute. Amesteci tonul scurs, fasolea, salata și roșiile cu uleiul și pui oul tăiat sferturi deasupra. || Boil the egg for 8-10 minutes. Toss the drained tuna, beans, lettuce and tomatoes with the oil and top with the quartered egg.
Tranzit: 1 conservă de ton; 1 conservă mică de fasole albă; roșii cherry || 1 can of tuna; 1 small can of white beans; cherry tomatoes
## Tofu cu orez și legume la wok || Tofu with rice and stir-fried vegetables
- Tofu — 150 g
- Orez alb, crud — 40 g
- Ardei gras — 80 g
- Morcovi — 50 g
- Broccoli — 80 g
- Ulei de măsline — 5 g
- Sos de soia, ghimbir
Preparare: Fierbi orezul. Rumenești tofu cuburi în ulei 6-8 minute, adaugi legumele feliate subțire încă 5 minute, la foc mare, apoi sosul de soia și ghimbirul. || Cook the rice. Brown the diced tofu in the oil for 6-8 minutes, add the thinly sliced vegetables for another 5 minutes over high heat, then the soy sauce and ginger.
Tranzit: 1 salată cu tofu sau năut; 1 lipie integrală || 1 tofu or chickpea salad; 1 wholegrain flatbread
## Vită cu ciuperci, dovlecei și orez || Beef with mushrooms, courgettes and rice
- Pulpă de vită — 140 g
- Orez alb, crud — 40 g
- Dovlecei — 100 g
- Ciuperci — 100 g
- Ulei de măsline — 5 g
Preparare: Fierbi orezul. Rumenești carnea feliată subțire în ulei 3-4 minute și o scoți. Călești ciupercile și dovleceii 6-7 minute, apoi pui carnea la loc. || Cook the rice. Brown the thinly sliced beef in the oil for 3-4 minutes and set aside. Sauté the mushrooms and courgettes for 6-7 minutes, then return the beef to the pan.
Tranzit: 150 g friptură de vită; salată verde || 150 g roast beef; green salad
## Cotlet de porc cu salată de varză || Pork chop with cabbage salad
- Cotlet de porc — 140 g
- Varză — 150 g
- Morcovi — 50 g
- Pâine integrală — 40 g
- Ulei de măsline — 5 g
Preparare: Gătești cotletul la grătar 5-6 minute pe fiecare parte, până e pătruns. Amesteci varza și morcovii tăiați fin cu uleiul și puțină sare. Pâinea alături. || Grill the chop for 5-6 minutes per side until cooked through. Toss the finely sliced cabbage and carrots with the oil and a little salt. Serve with the bread.
Tranzit: 150 g friptură de porc slabă; salată de varză || 150 g lean roast pork; cabbage salad
## Păstrăv cu broccoli și cartofi || Trout with broccoli and potatoes
- Păstrăv, crud — 180 g
- Broccoli — 150 g
- Cartofi — 120 g
- Ulei de măsline — 5 g
- Lămâie, usturoi
Preparare: Coci cartofii, cu uleiul, 30 de minute la 200°C. Adaugi păstrăvul cu lămâie și usturoi în ultimele 15 minute. Broccoli la abur, 5-6 minute. || Roast the potatoes with the oil for 30 minutes at 200°C. Add the trout with lemon and garlic for the last 15 minutes. Steam the broccoli for 5-6 minutes.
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
Preparare: Amesteci iaurtul cu ovăzul și semințele, lași 10 minute să se înmoaie și pui mango cuburi deasupra. || Mix the yogurt with the oats and seeds, leave for 10 minutes to soften and top with the diced mango.
Tranzit: 1 iaurt grecesc; 1 fruct; 1 pumn de semințe || 1 Greek yogurt; 1 piece of fruit; 1 handful of seeds
## Rondele de orez cu unt de migdale și cottage || Rice cakes with almond butter and cottage cheese
- Rondele de orez — 25 g
- Unt de migdale — 15 g
- Brânză cottage 2% — 150 g
- Banană — 80 g
Preparare: Întinzi untul de migdale pe rondele, pui banana feliată și servești cu brânza cottage alături. || Spread the almond butter on the rice cakes, top with the sliced banana and serve with the cottage cheese.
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
Preparare: Fierbi oul 8-10 minute. Pui telemeaua, oul feliat, roșiile și castraveții între feliile de pâine. || Boil the egg for 8-10 minutes. Layer the cheese, sliced egg, tomatoes and cucumbers between the slices of bread.
Tranzit: 1 sandviș cu brânză din pâine integrală; 1 ou fiert; roșii cherry || 1 wholegrain cheese sandwich; 1 boiled egg; cherry tomatoes
# GUSTARE
## Pară cu cottage și nuci || Pear with cottage cheese and walnuts
- Brânză cottage 2% — 120 g
- Pară — 120 g
- Nuci — 10 g
Preparare: Tai para cuburi, o pui peste brânza cottage și presari nucile. || Dice the pear, add it to the cottage cheese and sprinkle with the walnuts.
Tranzit: 1 iaurt proteic; 1 pară || 1 protein yogurt; 1 pear
## Brânză de vaci cu struguri || Cottage cheese with grapes
- Brânză de vaci — 120 g
- Struguri — 100 g
Preparare: Tai strugurii în jumătate și îi amesteci cu brânza de vaci. || Halve the grapes and mix them with the cottage cheese.
Tranzit: 1 iaurt proteic; 1 ciorchine mic de struguri || 1 protein yogurt; 1 small bunch of grapes
## Iaurt cu ananas || Yogurt with pineapple
- Iaurt grecesc 0% — 200 g
- Ananas — 120 g
Preparare: Tai ananasul cuburi și îl pui peste iaurt. || Dice the pineapple and add it to the yogurt.
Tranzit: 1 iaurt grecesc; 1 caserolă de ananas || 1 Greek yogurt; 1 tub of pineapple
## Iaurt cu curmale și alune || Yogurt with dates and hazelnuts
- Iaurt grecesc 2% — 150 g
- Curmale — 25 g
- Alune de pădure — 10 g
Preparare: Tai curmalele fără sâmburi, le amesteci în iaurt și presari alunele tocate. || Chop the pitted dates, stir into the yogurt and sprinkle with the chopped hazelnuts.
Tranzit: 1 iaurt grecesc; 2 curmale; 1 pumn mic de alune || 1 Greek yogurt; 2 dates; 1 small handful of hazelnuts
## Rondele de orez cu humus și pastramă || Rice cakes with hummus and pastrami
- Rondele de orez — 20 g
- Humus — 30 g
- Pastramă de curcan — 50 g
Preparare: Întinzi humusul pe rondele și pui pastrama deasupra. || Spread the hummus on the rice cakes and top with the pastrami.
Tranzit: 1 pachet mic de pastramă de curcan; 2 rondele de orez || 1 small pack of turkey pastrami; 2 rice cakes
## Iaurt cu cireșe || Yogurt with cherries
- Iaurt grecesc 2% — 170 g
- Cireșe — 120 g
Preparare: Scoți sâmburii cireșelor și le pui peste iaurt. || Pit the cherries and add them to the yogurt.
Tranzit: 1 iaurt grecesc; 1 caserolă de cireșe || 1 Greek yogurt; 1 tub of cherries
## Pepene galben cu telemea || Melon with feta
- Pepene galben — 200 g
- Telemea — 40 g
- Pâine integrală — 25 g
Preparare: Tai pepenele cuburi, sfărâmi telemeaua deasupra și servești cu pâinea. || Dice the melon, crumble the cheese on top and serve with the bread.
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
Preparare: Fierbi orezul brun 25-30 de minute. Rumenești puiul cuburi în ulei 7-8 minute, până e pătruns, adaugi morcovii și mazărea încă 6-7 minute și amesteci cu orezul. || Cook the brown rice for 25-30 minutes. Brown the diced chicken in the oil for 7-8 minutes until cooked through, add the carrots and peas for another 6-7 minutes and mix with the rice.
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
- Piept de curcan, crud — 150 g
- Orez brun — 50 g
- Varză de Bruxelles — 120 g
- Ulei de măsline — 5 g
Preparare: Fierbi orezul brun 25-30 de minute. Coci varza de Bruxelles tăiată în jumătate, cu uleiul, 20-25 de minute la 200°C. Gătești curcanul la grătar 5-6 minute pe fiecare parte, până e pătruns. || Cook the brown rice for 25-30 minutes. Roast the halved Brussels sprouts with the oil for 20-25 minutes at 200°C. Grill the turkey for 5-6 minutes per side until cooked through.
Tranzit: 150 g piept de curcan la grătar; 3–4 linguri de orez; legume la grătar || 150 g grilled turkey breast; 3–4 tablespoons of rice; grilled vegetables
## Tortilla cu pui, porumb și fasole || Tortilla with chicken, corn and beans
- Tortilla integrală — 60 g
- Piept de pui — 130 g
- Porumb dulce — 50 g
- Fasole roșie — 50 g
- Ardei gras — 60 g
- Salată verde — 40 g
Preparare: Rumenești puiul feliat cu ardeiul într-o tigaie antiaderentă 7-8 minute, până e pătruns. Adaugi porumbul și fasolea fiartă 2 minute, pui totul pe tortilla cu salata și rulezi. || Brown the sliced chicken with the pepper in a non-stick pan for 7-8 minutes until cooked through. Add the sweetcorn and cooked beans for 2 minutes, spoon onto the tortilla with the lettuce and roll up.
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
Preparare: Fierbi cartofii 20 de minute și îi tai cuburi. Îi amesteci cu ceapa tăiată fin și castraveții și pui heringul deasupra. || Boil the potatoes for 20 minutes and dice them. Mix with the finely sliced onion and cucumbers and top with the herring.
Tranzit: 1 conservă de pește; 1 cartof copt; salată || 1 can of fish; 1 baked potato; salad
## Salată cu ton, porumb și rucola || Salad with tuna, corn and rocket
- Ton în apă — 130 g
- Porumb dulce — 50 g
- Rucola — 50 g
- Roșii cherry — 100 g
- Ulei de măsline — 5 g
- Pâine integrală — 30 g
Preparare: Scurgi tonul și porumbul, le amesteci cu rucola, roșiile și uleiul. Pâinea alături. || Drain the tuna and sweetcorn and toss with the rocket, tomatoes and oil. Serve with the bread.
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
Preparare: Înăbuși prazul tăiat fin 6-7 minute într-o tigaie antiaderentă, cu puțină apă. Adaugi ouăle bătute cu albușul și telemeaua și gătești acoperit 5 minute. Pâinea alături. || Soften the finely sliced leek for 6-7 minutes in a non-stick pan with a little water. Add the eggs beaten with the egg white and the cheese and cook covered for 5 minutes. Serve with the bread.
Tranzit: 2–3 ouă fierte; 1 bucată de telemea; legume crude || 2–3 boiled eggs; 1 piece of feta; raw vegetables
## Salată de vită cu varză roșie și cușcuș || Beef salad with red cabbage and couscous
- Mușchi de vită — 130 g
- Varză roșie — 120 g
- Cușcuș — 40 g
- Ulei de măsline — 5 g
Preparare: Hidratezi cușcușul în apă clocotită 5 minute, acoperit. Gătești mușchiul 3-4 minute pe fiecare parte, îl lași 5 minute și îl feliezi. Amesteci varza tăiată fin cu uleiul și cușcușul. || Soak the couscous in boiling water, covered, for 5 minutes. Cook the beef for 3-4 minutes per side, rest for 5 minutes and slice. Toss the finely sliced cabbage with the oil and couscous.
Tranzit: 150 g vită la grătar; 1 salată de varză || 150 g grilled beef; 1 cabbage salad
## Curcan cu sfeclă coaptă și telemea || Turkey with roasted beetroot and feta
- Piept de curcan, crud — 150 g
- Sfeclă roșie — 150 g
- Telemea — 25 g
- Rucola — 40 g
Preparare: Coci sfecla învelită în folie 50-60 de minute la 200°C (sau folosești sfeclă gata coaptă). Gătești curcanul la grătar 5-6 minute pe fiecare parte, până e pătruns. Servești cu rucola și telemeaua. || Bake the beetroot wrapped in foil for 50-60 minutes at 200°C (or use ready-cooked beetroot). Grill the turkey for 5-6 minutes per side until cooked through. Serve with the rocket and cheese.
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
Preparare: Amesteci chia în iaurt, lași 10 minute și adaugi kiwi feliat și granola. || Stir the chia into the yogurt, leave for 10 minutes and add the sliced kiwi and granola.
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
Preparare: Pui murele și migdalele tocate peste iaurt. || Top the yogurt with the blackberries and chopped almonds.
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
Preparare: Fierbi edamame 5 minute în apă cu sare, le scurgi și adaugi zeama de lămâie și fulgii de chili. || Boil the edamame for 5 minutes in salted water, drain and add the lemon juice and chilli flakes.
Tranzit: 1 pachet de edamame || 1 pack of edamame
## Măr cu brânză cottage și scorțișoară || Apple with cottage cheese and cinnamon
- Măr — 150 g
- Brânză cottage 2% — 120 g
- Scorțișoară
Preparare: Tai mărul cuburi, îl pui peste brânza cottage și presari scorțișoară. || Dice the apple, add it to the cottage cheese and sprinkle with cinnamon.
Tranzit: 1 iaurt proteic; 1 măr || 1 protein yogurt; 1 apple
## Shake de cafea proteic || Protein coffee shake
- Lapte 1,5% — 250 g
- Proteină whey — 25 g
- Cafea, gheață
Preparare: Pui laptele, pudra proteică, cafeaua răcită și gheața în blender și mixezi 30 de secunde. || Blend the milk, protein powder, cooled coffee and ice for 30 seconds.
Tranzit: 1 shake proteic gata făcut || 1 ready-to-drink protein shake
## Ou fiert cu ridichi și pâine de secară || Boiled egg with radishes and rye
- Ouă — 2 buc
- Ridichi — 80 g
- Pâine de secară — 25 g
Preparare: Fierbi ouăle 8-10 minute și le servești cu ridichile feliate și pâinea. || Boil the eggs for 8-10 minutes and serve with the sliced radishes and bread.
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
Preparare: Tai mango cuburi, îl pui peste iaurt și adaugi coajă rasă și zeamă de lime. || Dice the mango, add it to the yogurt and finish with lime zest and juice.
Tranzit: 1 iaurt grecesc; 1 caserolă de mango || 1 Greek yogurt; 1 tub of mango
## Rondele de orez cu ricotta și căpșuni || Rice cakes with ricotta and strawberries
- Rondele de orez — 20 g
- Ricotta — 60 g
- Căpșuni — 80 g
Preparare: Întinzi ricotta pe rondele și pui căpșunile feliate deasupra. || Spread the ricotta on the rice cakes and top with the sliced strawberries.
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
Preparare: Amesteci brânza cu ardeiul cuburi și ceapa verde tocată și o servești pe pâine. || Mix the cheese with the diced pepper and chopped spring onion and serve on the bread.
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
- Cod, crud — 160 g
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
- Piept de curcan, crud — 150 g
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
- Păstrăv, crud — 160 g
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
Preparare: Amesteci iaurtul cu ovăzul și semințele, lași 10 minute și adaugi afinele. || Mix the yogurt with the oats and seeds, leave for 10 minutes and add the blueberries.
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
Preparare: Prăjești pâinea, întinzi untul de arahide și pui banana feliată. Iaurtul alături. || Toast the bread, spread the peanut butter and top with the sliced banana. Serve with the yogurt.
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
Preparare: Tai pepenele felii și îl înfășori în pastramă. || Slice the melon and wrap it in the pastrami.
Tranzit: 1 caserolă de pepene; 1 pachet mic de pastramă || 1 tub of melon; 1 small pack of turkey ham
## Iaurt cu piersici și granola || Yogurt with peaches and granola
- Iaurt grecesc 2% — 150 g
- Piersici — 100 g
- Granola — 20 g
Preparare: Tai piersicile cuburi, le pui peste iaurt și adaugi granola chiar înainte să mănânci. || Dice the peaches, add them to the yogurt and top with the granola just before eating.
Tranzit: 1 iaurt grecesc; 1 fruct || 1 Greek yogurt; 1 fruit
## Lapte bătut cu fulgi de ovăz și mure || Buttermilk with oats and blackberries
- Lapte bătut — 250 g
- Fulgi de ovăz — 20 g
- Mure — 70 g
Preparare: Amesteci laptele bătut cu ovăzul, lași 10 minute și adaugi murele. || Mix the buttermilk with the oats, leave for 10 minutes and add the blackberries.
Tranzit: 1 lapte bătut; 1 fruct || 1 buttermilk; 1 fruit
## Ou fiert cu avocado || Boiled egg with avocado
- Ouă — 2 buc
- Avocado — 40 g
- Sare, piper
Preparare: Fierbi ouăle 8-10 minute, le tai în jumătate și le servești cu avocado, sare și piper. || Boil the eggs for 8-10 minutes, halve them and serve with the avocado, salt and pepper.
Tranzit: 2 ouă fierte; 1 avocado mic || 2 boiled eggs; 1 small avocado
## Ricotta cu pară și miere || Ricotta with pear and honey
- Ricotta — 80 g
- Pară — 120 g
- Miere — 5 g
- Nuci — 5 g
Preparare: Pui para feliată peste ricotta, adaugi mierea și nucile. || Top the ricotta with the sliced pear, honey and walnuts.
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
Preparare: Amesteci iaurtul cu mărarul, usturoiul zdrobit și puțină sare. Tai legumele bețe și le servești cu sosul. || Mix the yogurt with the dill, crushed garlic and a little salt. Cut the vegetables into sticks and serve with the dip.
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
Preparare: Mixezi chefirul cu zmeura sau o adaugi întreagă. || Blend the kefir with the raspberries or add them whole.
Tranzit: 1 chefir; 1 fruct || 1 kefir; 1 fruit
## Mozzarella cu pepene și mentă || Mozzarella with melon and mint
- Mozzarella — 50 g
- Pepene galben — 150 g
- Mentă
Preparare: Tai mozzarella și pepenele cuburi și adaugi frunzele de mentă. || Dice the mozzarella and melon and add the mint leaves.
Tranzit: 1 mozzarella mică; 1 caserolă de pepene || 1 small mozzarella; 1 tub of melon
## Fistic cu portocală || Pistachios with an orange
- Fistic — 15 g
- Portocală — 150 g
Preparare: Cureți portocala și o mănânci cu fisticul alături. || Peel the orange and serve with the pistachios.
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
- Piept de curcan, crud — 100 g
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
- Piept de curcan, crud — 140 g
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
- Mușchiuleț de porc, crud — 140 g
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
Preparare: Fierbi ouăle 8-10 minute. Întinzi humusul pe pâine și pui spanacul și ouăle feliate. || Boil the eggs for 8-10 minutes. Spread the hummus on the bread and top with the spinach and sliced eggs.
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
Preparare: Cureți mandarinele și le mănânci cu caju alături. || Peel the mandarins and serve with the cashews.
Tranzit: 1 pumn de caju; 2 mandarine || 1 handful of cashews; 2 mandarins
## Iaurt grecesc cu miere și fistic || Greek yogurt with honey and pistachios
- Iaurt grecesc 0% — 170 g
- Miere — 7 g
- Fistic — 10 g
Preparare: Pui mierea și fisticul tocat peste iaurt. || Top the yogurt with the honey and chopped pistachios.
Tranzit: 1 iaurt grecesc; 1 pumn mic de fistic || 1 Greek yogurt; 1 small handful of pistachios
## Ardei cu humus || Peppers with hummus
- Ardei gras — 150 g
- Humus — 50 g
Preparare: Tai ardeiul fâșii și îl servești cu humusul. || Slice the pepper into strips and serve with the hummus.
Tranzit: 1 caserolă de humus; 1 ardei || 1 tub of hummus; 1 pepper
## Ou fiert cu castraveți murați și pâine || Boiled egg with pickles and bread
- Ouă — 2 buc
- Castraveți — 80 g
- Pâine de secară — 25 g
Preparare: Fierbi ouăle 8-10 minute și le servești cu castraveții murați și pâinea. || Boil the eggs for 8-10 minutes and serve with the pickled cucumbers and bread.
Tranzit: 2 ouă fierte; 1 felie pâine || 2 boiled eggs; 1 slice of bread
## Brânză cottage cu ananas || Cottage cheese with pineapple
- Brânză cottage 2% — 150 g
- Ananas — 100 g
Preparare: Tai ananasul cuburi și îl amesteci cu brânza cottage. || Dice the pineapple and mix it with the cottage cheese.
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
Preparare: Pui brânza cottage pe rondele și roșiile feliate deasupra. || Spread the cottage cheese on the rice cakes and top with the sliced tomatoes.
Tranzit: 2 rondele de orez; 1 brânză cottage || 2 rice cakes; 1 cottage cheese
## Struguri cu telemea || Grapes with feta
- Struguri — 120 g
- Telemea — 30 g
Preparare: Servești strugurii cu telemeaua tăiată cuburi. || Serve the grapes with the diced cheese.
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
Preparare: Fierbi pastele și, separat, fasolea verde 6-8 minute, apoi le răcești. Le amesteci cu tonul scurs, roșiile și uleiul. || Cook the pasta and, separately, the green beans for 6-8 minutes, then cool. Toss with the drained tuna, tomatoes and oil.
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
Preparare: Fierbi ouăle 8-10 minute. Amesteci fasolea scursă, porumbul, roșiile și ceapa verde cu zeama de lime și coriandrul și pui ouăle tăiate sferturi deasupra. || Boil the eggs for 8-10 minutes. Toss the drained beans, sweetcorn, tomatoes and spring onion with the lime juice and coriander and top with the quartered eggs.
Tranzit: 2 ouă fierte; 1 salată de fasole || 2 boiled eggs; 1 bean salad
## Cod cu piure de mazăre || Cod with pea purée
- Cod, crud — 160 g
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
- Piept de curcan, crud — 140 g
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
- Piept de curcan, crud — 150 g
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
- Piept de curcan, crud — 150 g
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
- Piept de curcan, crud — 160 g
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
- Mușchiuleț de porc, crud — 150 g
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
- Piept de curcan, crud — 150 g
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
- Piept de curcan, crud — 150 g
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
- Mușchiuleț de porc, crud — 150 g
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
- Păstrăv, crud — 180 g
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
- Cod, crud — 180 g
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
- Piept de curcan, crud — 150 g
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
- Piept de curcan, crud — 160 g
- Dovlecei — 200 g
- Roșii — 150 g
- Mozzarella — 25 g
- Ulei de măsline — 5 g
- Oregano, usturoi, busuioc
Preparare: Dovleceii și roșiile felii, în tavă cu ulei și oregano, 20 de minute la 200°C; mozzarella deasupra încă 5 minute; curcanul la tigaie. || Slice the courgettes and tomatoes and bake with the oil and oregano for 20 minutes at 200°C; add the mozzarella for 5 more minutes; pan-fry the turkey.
Tranzit: 150 g curcan la grătar; legume la grătar || 150 g grilled turkey; grilled vegetables
# MIC DEJUN
## Papanași la cuptor cu smântână și afine || Baked papanași with sour cream and blueberries
- Brânză de vaci — 150 g
- Ouă — 1 buc
- Griș — 30 g
- Smântână 12% — 30 g
- Afine — 80 g
- Miere — 10 g
- Coajă de lămâie, vanilie
Preparare: Amesteci brânza cu oul, grișul, coaja de lămâie și vanilia și lași 15 minute. Formezi papanașii și îi coci 20-25 de minute la 180°C, până se rumenesc. Smântâna, afinele și mierea deasupra. || Mix the cheese with the egg, semolina, lemon zest and vanilla and leave for 15 minutes. Shape into small doughnuts and bake for 20-25 minutes at 180°C until golden. Top with the sour cream, blueberries and honey.
## Salată de vinete cu roșii și pâine || Aubergine spread with tomatoes and bread
- Vinete — 250 g
- Ulei de măsline — 10 g
- Ceapă — 20 g
- Roșii — 150 g
- Pâine integrală — 70 g
- Sare, zeamă de lămâie
Preparare: Coci vinetele întregi 35-40 de minute la 220°C, le cureți și le scurgi bine. Le toci, adaugi uleiul, ceapa tocată fin, sare și lămâie. Servești cu pâine și roșii. || Roast the whole aubergines for 35-40 minutes at 220°C, peel and drain well. Chop, then mix in the oil, finely chopped onion, salt and lemon. Serve with the bread and tomatoes.
## Pâine cu fasole bătută și ceapă călită || Bread with mashed beans and fried onions
- Fasole albă fiartă — 150 g
- Ceapă — 60 g
- Ulei de măsline — 8 g
- Pâine integrală — 60 g
- Castraveți — 100 g
- Usturoi, boia, sare
Preparare: Pasezi fasolea caldă cu usturoi, sare și puțină apă. Călești ceapa în ulei 8-10 minute, la final cu boia. Întinzi fasolea pe pâine și pui ceapa deasupra. Castraveții alături. || Mash the warm beans with garlic, salt and a little water. Fry the onion in the oil for 8-10 minutes, adding the paprika at the end. Spread the beans on the bread and top with the onion. Serve with the cucumbers.
# GUSTARE
## Măr copt cu nuci și scorțișoară || Baked apple with walnuts and cinnamon
- Măr — 180 g
- Nuci — 12 g
- Stafide — 10 g
- Scorțișoară
Preparare: Scoți cotorul mărului, îl umpli cu nucile tocate, stafidele și scorțișoara și îl coci 25-30 de minute la 180°C. || Core the apple, fill it with the chopped walnuts, raisins and cinnamon and bake for 25-30 minutes at 180°C.
## Plăcintă cu mere în lipie || Apple pie in flatbread
- Lipie integrală — 40 g
- Măr — 150 g
- Nuci — 8 g
- Scorțișoară
Preparare: Înăbuși mărul ras cu scorțișoara 5 minute, îl pui pe lipie cu nucile tocate, împăturești și rumenești 2-3 minute pe fiecare parte într-o tigaie antiaderentă. || Cook the grated apple with the cinnamon for 5 minutes, spoon onto the flatbread with the chopped walnuts, fold and brown for 2-3 minutes per side in a non-stick pan.
## Salată de sfeclă cu măr și nuci || Beetroot salad with apple and walnuts
- Sfeclă roșie — 150 g
- Măr — 80 g
- Nuci — 10 g
- Ulei de măsline — 4 g
- Oțet, sare
Preparare: Dai pe răzătoare sfecla fiartă sau coaptă și mărul, adaugi uleiul, oțetul și sarea și presari nucile. || Grate the cooked beetroot and the apple, dress with the oil, vinegar and salt and sprinkle with the walnuts.
# PRÂNZ
## Mâncare de mazăre cu pui || Pea stew with chicken
- Piept de pui — 140 g
- Mazăre verde — 180 g
- Morcovi — 60 g
- Ceapă — 40 g
- Pastă de tomate — 15 g
- Ulei de măsline — 8 g
- Pâine integrală — 35 g
- Mărar, sare, piper
Preparare: Rumenești puiul cuburi în ulei 5 minute, adaugi ceapa și morcovii încă 5 minute, apoi mazărea, pasta de tomate și o cană de apă. Fierbi acoperit 20 de minute, până e puiul pătruns. Mărarul la final, pâinea alături. || Brown the diced chicken in the oil for 5 minutes, add the onion and carrots for another 5 minutes, then the peas, tomato paste and a cup of water. Simmer covered for 20 minutes until the chicken is cooked through. Finish with dill and serve with the bread.
## Mâncare de mazăre de post || Vegan pea stew
- Mazăre verde — 250 g
- Morcovi — 80 g
- Ceapă — 50 g
- Pastă de tomate — 20 g
- Ulei de măsline — 12 g
- Pâine integrală — 70 g
- Mărar, sare, piper
Preparare: Călești ceapa și morcovii în ulei 6-7 minute, adaugi mazărea, pasta de tomate și o cană de apă și fierbi acoperit 20 de minute. Mărarul la final, pâinea alături. || Sauté the onion and carrots in the oil for 6-7 minutes, add the peas, tomato paste and a cup of water and simmer covered for 20 minutes. Finish with dill and serve with the bread.
## Iahnie de fasole cu murături || White bean stew with pickles
- Fasole albă fiartă — 250 g
- Ceapă — 60 g
- Morcovi — 50 g
- Pastă de tomate — 20 g
- Ulei de măsline — 10 g
- Pâine integrală — 40 g
- Castraveți — 100 g
- Cimbru, foi de dafin, boia
Preparare: Călești ceapa și morcovii în ulei 7 minute, adaugi fasolea, pasta de tomate, condimentele și o cană de apă și fierbi la foc mic 20 de minute. Servești cu castraveți (proaspeți sau murați) și pâine. || Sauté the onion and carrots in the oil for 7 minutes, add the beans, tomato paste, seasoning and a cup of water and simmer for 20 minutes. Serve with cucumbers (fresh or pickled) and the bread.
## Ghiveci de legume la cuptor || Baked vegetable casserole
- Cartofi — 200 g
- Vinete — 120 g
- Dovlecei — 120 g
- Ardei gras — 80 g
- Morcovi — 60 g
- Roșii în conservă — 150 g
- Ulei de măsline — 12 g
- Pâine integrală — 40 g
- Cimbru, usturoi, sare
Preparare: Tai legumele cuburi, le amesteci cu uleiul, roșiile și condimentele și coci acoperit 45 de minute la 190°C, apoi 15 minute descoperit. Pâinea alături. || Dice the vegetables, toss with the oil, tomatoes and seasoning and bake covered for 45 minutes at 190°C, then 15 minutes uncovered. Serve with the bread.
## Ostropel de pui cu mămăligă || Chicken ostropel with polenta
- Pulpă de pui fără piele — 160 g
- Sos de roșii — 150 g
- Ceapă — 40 g
- Ulei de măsline — 8 g
- Mălai — 45 g
- Usturoi, cimbru, pătrunjel
Preparare: Rumenești puiul în ulei 8 minute și îl scoți. Călești ceapa, adaugi sosul și o cană de apă, pui puiul la loc și fierbi acoperit 25-30 de minute, până e pătruns. Usturoiul și pătrunjelul la final. Mămăliga fiartă 15-20 de minute. || Brown the chicken in the oil for 8 minutes and set aside. Sauté the onion, add the sauce and a cup of water, return the chicken and simmer covered for 25-30 minutes until cooked through. Add the garlic and parsley at the end. Cook the cornmeal for 15-20 minutes.
## Tochitură ușoară de porc cu mămăligă și ou || Light pork tochitură with polenta and egg
- Mușchiuleț de porc, crud — 130 g
- Ceapă — 40 g
- Pastă de tomate — 15 g
- Ulei de măsline — 5 g
- Mălai — 40 g
- Ouă — 1 buc
- Telemea — 15 g
- Usturoi, boia, cimbru
Preparare: Rumenești carnea cuburi în ulei 8 minute, adaugi ceapa, pasta de tomate, condimentele și jumătate de cană de apă și fierbi 15 minute, până e pătrunsă. Mămăliga fiartă 15-20 de minute. Oul ochi în tigaie antiaderentă, telemeaua deasupra. || Brown the diced pork in the oil for 8 minutes, add the onion, tomato paste, seasoning and half a cup of water and simmer for 15 minutes until cooked through. Cook the cornmeal for 15-20 minutes. Fry the egg in a non-stick pan and top with the cheese.
## Musaca de cartofi cu vită || Potato and beef moussaka
- Carne tocată de vită slabă — 130 g
- Cartofi — 220 g
- Ceapă — 40 g
- Sos de roșii — 80 g
- Ouă — 1 buc
- Iaurt 2% — 50 g
- Ulei de măsline — 4 g
- Cimbru, sare, piper
Preparare: Rumenești carnea cu ceapa în ulei 8 minute și adaugi sosul. Pui în tavă straturi de cartofi feliați subțire (fierți 5 minute) și carne, torni oul bătut cu iaurtul și coci 35-40 de minute la 180°C. || Brown the mince with the onion in the oil for 8 minutes and add the sauce. Layer thinly sliced potatoes (parboiled for 5 minutes) with the meat in a dish, pour over the egg beaten with the yogurt and bake for 35-40 minutes at 180°C.
## Varză à la Cluj ușoară || Light Cluj-style cabbage
- Varză murată — 200 g
- Carne tocată de curcan — 130 g
- Orez alb, crud — 35 g
- Smântână 12% — 40 g
- Ceapă — 40 g
- Ulei de măsline — 6 g
- Boia, cimbru, piper
Preparare: Călești varza clătită și stoarsă, în jumătate din ulei, 10 minute. Rumenești carnea cu ceapa în rest 7-8 minute și o amesteci cu orezul fiert pe jumătate. Faci straturi, pui smântâna deasupra și coci 35 de minute la 180°C. || Sauté the rinsed, squeezed cabbage in half the oil for 10 minutes. Brown the mince with the onion in the rest for 7-8 minutes and mix with the half-cooked rice. Layer, top with the sour cream and bake for 35 minutes at 180°C.
## Sarmale de post cu orez și ciuperci || Vegan cabbage rolls with rice and mushrooms
- Varză murată — 200 g
- Orez alb, crud — 55 g
- Ciuperci — 150 g
- Morcovi — 50 g
- Ceapă — 50 g
- Sos de roșii — 100 g
- Ulei de măsline — 12 g
- Cimbru, mărar, foi de dafin
Preparare: Călești ceapa, morcovii și ciupercile tocate în ulei 8 minute, adaugi orezul și mărarul. Împachetezi în foi de varză, pui sosul și apă cât să le acopere și fierbi la foc mic 75-90 de minute. || Sauté the chopped onion, carrots and mushrooms in the oil for 8 minutes, then add the rice and dill. Wrap in cabbage leaves, add the sauce and enough water to cover and simmer for 75-90 minutes.
## Saramură de pește cu mămăligă || Grilled fish in brine with polenta
- Pește alb — 200 g
- Roșii — 150 g
- Ardei gras — 80 g
- Mălai — 50 g
- Ulei de măsline — 8 g
- Usturoi, ardei iute, pătrunjel, sare
Preparare: Gătești peștele, roșiile și ardeiul la grătar, peștele 4-5 minute pe fiecare parte. Faci saramura din apă fierbinte, sare, usturoi, ulei și ardei iute, pui legumele tocate și torni peste pește. Mămăliga fiartă 15-20 de minute. || Grill the fish, tomatoes and pepper, the fish for 4-5 minutes per side. Mix hot water, salt, garlic, oil and chilli into a brine, add the chopped grilled vegetables and pour over the fish. Cook the cornmeal for 15-20 minutes.
## Curry de năut cu orez || Chickpea curry with rice
- Năut fiert — 180 g
- Orez alb, crud — 50 g
- Roșii în conservă — 150 g
- Spanac — 60 g
- Ceapă — 50 g
- Ulei de măsline — 10 g
- Curry, ghimbir, usturoi
Preparare: Călești ceapa cu usturoiul, ghimbirul și curry-ul în ulei 5 minute, adaugi roșiile și năutul și fierbi 15 minute. Spanacul în ultimul minut. Servești cu orezul fiert. || Sauté the onion with the garlic, ginger and curry powder in the oil for 5 minutes, add the tomatoes and chickpeas and simmer for 15 minutes. Add the spinach for the last minute. Serve with the cooked rice.
## Chili de fasole roșie cu orez || Red bean chilli with rice
- Fasole roșie — 180 g
- Orez brun — 45 g
- Roșii în conservă — 200 g
- Ardei gras — 80 g
- Porumb dulce — 50 g
- Ceapă — 40 g
- Ulei de măsline — 8 g
- Chimen, boia, chili
Preparare: Călești ceapa și ardeiul în ulei 6 minute, adaugi condimentele, roșiile, fasolea gata fiartă și porumbul și fierbi 20 de minute. Servești cu orezul fiert. || Sauté the onion and pepper in the oil for 6 minutes, add the seasoning, tomatoes, cooked beans and sweetcorn and simmer for 20 minutes. Serve with the cooked rice.
# CINĂ
## Salată boeuf ușoară cu iaurt || Light beef salad with yogurt
- Pulpă de vită — 100 g
- Cartofi — 120 g
- Morcovi — 60 g
- Mazăre verde — 60 g
- Castraveți — 60 g
- Iaurt grecesc 2% — 80 g
- Ulei de măsline — 5 g
- Muștar, sare, piper
Preparare: Fierbi carnea 60-75 de minute, până e fragedă. Fierbi cartofii, morcovii și mazărea, le răcești și le tai cuburi mici, cu castraveți murați. Legi totul cu iaurtul, muștarul și uleiul. || Simmer the beef for 60-75 minutes until tender. Boil the potatoes, carrots and peas, cool and dice finely with pickled cucumbers. Bind with the yogurt, mustard and oil.
## Salată orientală cu ton || Romanian potato salad with tuna
- Cartofi — 220 g
- Ton în apă — 100 g
- Ouă — 1 buc
- Ceapă roșie — 30 g
- Măsline — 20 g
- Ulei de măsline — 8 g
- Oțet, sare, piper
Preparare: Fierbi cartofii 20 de minute și oul 8-10 minute, le răcești și le tai. Amesteci cu tonul scurs, ceapa feliată, măslinele, uleiul și oțetul. || Boil the potatoes for 20 minutes and the egg for 8-10 minutes, cool and chop. Toss with the drained tuna, sliced onion, olives, oil and vinegar.
## Pilaf cu ciuperci și morcov || Mushroom and carrot pilaf
- Orez alb, crud — 65 g
- Ciuperci — 200 g
- Morcovi — 80 g
- Ceapă — 50 g
- Ulei de măsline — 12 g
- Semințe de dovleac — 15 g
- Pătrunjel, piper
Preparare: Călești ceapa, morcovul și ciupercile în ulei 8-10 minute, adaugi orezul și de două ori și jumătate volumul lui de apă și fierbi acoperit 18 minute. Pătrunjelul și semințele la final. || Sauté the onion, carrot and mushrooms in the oil for 8-10 minutes, add the rice and two and a half times its volume of water and simmer covered for 18 minutes. Finish with the parsley and seeds.
## Paste de post cu ciuperci și roșii || Vegan pasta with mushrooms and tomatoes
- Paste integrale — 70 g
- Ciuperci — 150 g
- Sos de roșii — 150 g
- Linte roșie, crudă — 25 g
- Ulei de măsline — 8 g
- Usturoi, busuioc
Preparare: Călești ciupercile cu usturoi în ulei 7 minute, adaugi sosul, lintea și o cană de apă și fierbi 15 minute. Amesteci cu pastele fierte și busuioc. || Sauté the mushrooms with garlic in the oil for 7 minutes, add the sauce, lentils and a cup of water and simmer for 15 minutes. Toss with the cooked pasta and basil.
## Pulpe de pui cu mujdei și cartofi la cuptor || Chicken thighs with garlic sauce and roast potatoes
- Pulpă de pui fără piele — 170 g
- Cartofi — 200 g
- Varză — 120 g
- Iaurt 2% — 50 g
- Ulei de măsline — 8 g
- Usturoi, boia, cimbru
Preparare: Coci puiul și cartofii, cu uleiul și condimentele, 40-45 de minute la 200°C, până e puiul pătruns. Mujdeiul îl faci din usturoi pisat, iaurt și sare. Salata de varză alături. || Roast the chicken and potatoes with the oil and seasoning for 40-45 minutes at 200°C until the chicken is cooked through. Make the sauce from crushed garlic, yogurt and salt. Serve with the cabbage salad.
`;

// Valorile la 100 g ale ingredientelor din BIBLIOTECA_RETETE_START, luate din alimente_baza (2026-12-19), ca rețetele să apară fără
//   descărcarea bazei (10.000+ de rânduri). Un ingredient nou care lipsește de aici se caută în bază, deci merge, dar mai încet
// nume fără diacritice: [fdc_id, nume, nume_en, kcal, proteine, carbo, grasimi, saturate, zaharuri, fibre, sare, potrivire sigură, portii]
const VALORI_RETETE_START = {
  "iaurt grecesc 2%": [170903,"Iaurt grecesc 2%","Greek yogurt, low fat",73,9.9,3.9,1.9,1.2,3.6,0,0.09,1],
  "proteina whey": [173180,"Proteină whey (pudră)","Whey protein powder",352,78.1,6.2,1.6,0.8,0,3.1,0.39,1],
  "afine": [171711,"Afine","Blueberries",57,0.7,14.5,0.3,0,10,2.4,0,1],
  "granola": [171646,"Granola","Granola",489,13.7,53.9,24.3,4,19.8,8.9,0.07,1],
  "oua": [171287,"Ou întreg, crud","Egg, whole, raw",143,12.6,0.7,9.5,3.1,0.4,0,0.35,1,[{"en":"1 large","g":50,"ro":"1 bucată mare"}]],
  "ceapa verde": [170005,"Ceapă verde","Spring onion",32,1.8,7.3,0.2,0,2.3,2.6,0.04,1],
  "ardei gras": [80020041,"Ardei gras (verde, galben sau roșu), crud","Sweet pepper, green, yellow or red, raw",22.6,0.8,3.5,0.3,0.1,1.5,1.5,0.02,1],
  "rosii": [170457,"Roșii","Tomatoes",18,0.9,3.9,0.2,0,2.6,1.2,0.01,1],
  "sos de rosii": [50005498,"Sos de roșii proaspete","Tomato sauce of fresh tomatoes",111,1,4.4,9.5,0.7,4.4,1.4,0.28,1],
  "spanac": [168462,"Spanac","Spinach",23,2.9,3.6,0.4,0.1,0.4,2.2,0.2,1],
  "paine integrala": [172688,"Pâine integrală","Whole-wheat bread",252,12.4,42.7,3.5,0.7,4.3,6,1.14,1],
  "albus de ou": [172183,"Albuș de ou","Egg white",52,10.9,0.7,0.2,0,0.7,0,0.41,1],
  "ulei de masline": [171413,"Ulei de măsline","Olive oil",884,0,0,100,13.8,0,0,0.01,1],
  "lipie integrala": [174916,"Lipie pita integrală","Whole-wheat pita",262,9.8,55.9,1.7,0.2,2.9,6.1,1.05,1],
  "mozzarella": [170845,"Mozzarella","Mozzarella",299,22.2,2.4,22.1,13.9,0,0,1.22,1],
  "castraveti": [168409,"Castraveți","Cucumber",15,0.7,3.6,0.1,0,1.7,0.5,0.01,1],
  "branza de vaci": [172179,"Brânză de vaci (cottage)","Cottage cheese",98,11.1,3.4,4.3,1.7,2.7,0,0.79,1],
  "avocado": [171705,"Avocado","Avocado",160,2,8.5,14.7,2.1,0.7,6.7,0.02,1],
  "salata verde": [169249,"Salată verde","Lettuce",15,1.4,2.9,0.1,0,0.8,1.3,0.07,1],
  "fulgi de ovaz": [173904,"Fulgi de ovăz","Rolled oats",379,13.2,67.7,6.5,1.1,1,10.1,0.01,1],
  "seminte de chia": [170554,"Semințe de chia","Chia seeds",486,16.5,42.1,30.7,3.3,null,34.4,0.04,1],
  "banana": [173944,"Banană","Banana",89,1.1,22.8,0.3,0.1,12.2,2.6,0,1],
  "caju": [170162,"Caju","Cashews",553,18.2,30.2,43.9,7.8,5.9,3.3,0.03,1],
  "piersici": [169928,"Piersică","Peach",39,0.9,9.5,0.2,0,8.4,1.5,0,1],
  "faina de ovaz": [169741,"Făină de ovăz","Oat flour",404,14.7,65.7,9.1,1.6,0.8,6.5,0.05,1],
  "bautura vegetala de migdale": [174832,"Băutură vegetală de migdale","Almond milk",15,0.4,1.3,1,0.1,0.8,0.2,0.18,1],
  "humus": [174289,"Humus","Hummus",237,7.8,15,17.8,2.6,0.6,5.5,1.06,1],
  "ricotta": [170851,"Ricotta","Ricotta",150,7.5,7.3,10.2,6.4,0.3,0,0.28,1],
  "fistic": [170184,"Fistic","Pistachios",560,20.2,27.2,45.3,5.9,7.7,10.6,0,1],
  "miere": [169640,"Miere","Honey",304,0.3,82.4,0,0,82.1,0.2,0.01,1],
  "mure": [173946,"Mure","Blackberries",43,1.4,9.6,0.5,0,4.9,5.3,0,1],
  "nuci": [170187,"Nuci","Walnuts",654,15.2,13.7,65.2,6.1,2.6,6.7,0.01,1],
  "ciuperci": [169252,"Ciuperci gătite","Mushrooms, cooked",28,2.2,5.3,0.5,0.1,2.3,2.2,0.01,1],
  "paine de secara": [172684,"Pâine de secară","Rye bread",259,8.5,48.3,3.3,0.6,3.9,5.8,1.51,1],
  "lapte 1,5%": [170872,"Lapte 1,5% grăsime","Low-fat milk (1.5%)",42,3.4,5,1,0.6,5.2,0,0.11,1],
  "mar": [171688,"Măr","Apple",52,0.3,13.8,0.2,0,10.4,2.4,0,1],
  "branza cottage": [172182,"Brânză cottage 2%","Cottage cheese 2%",81,10.4,4.8,2.3,1.2,4,0,0.77,1],
  "zmeura": [167755,"Zmeură","Raspberries",52,1.2,11.9,0.7,0,4.4,6.5,0,1],
  "tortilla integrala": [174081,"Tortilla integrală","Whole wheat tortillas",310,9.8,45.9,9.8,4.9,2.4,9.8,1.54,1],
  "pastrama de curcan": [172927,"Pastramă de curcan","Turkey pastrami",139,16.3,3.3,6.2,1.4,3.3,0.1,2.81,1],
  "hrisca": [170286,"Hrișcă","Buckwheat",343,13.2,71.5,3.4,0.7,null,10,0,1],
  "para": [169118,"Pară","Pear",57,0.4,15.2,0.1,0,9.8,3.1,0,1],
  "cascaval": [173414,"Cașcaval / brânză tip cheddar","Cheddar cheese",403,22.9,3.4,33.3,18.9,0.5,0,1.63,1],
  "iaurt grecesc 0%": [170894,"Iaurt grecesc 0%","Greek yogurt 0%",59,10.2,3.6,0.4,0.1,3.2,0,0.09,1],
  "mango": [169910,"Mango","Mango",60,0.8,15,0.4,0.1,13.7,1.6,0,1],
  "seminte de in": [169414,"Semințe de in","Flaxseed",534,18.3,28.9,42.2,3.7,1.6,27.3,0.07,1],
  "rondele de orez": [168107,"Rondele de orez","Rice cakes",392,7.1,81.1,4.3,0.9,0.9,4.2,0.18,1],
  "unt de migdale": [168588,"Unt de migdale","Almond butter",614,21,18.8,55.5,4.2,4.4,10.3,0.02,1],
  "branza cottage 2%": [172182,"Brânză cottage 2%","Cottage cheese 2%",81,10.4,4.8,2.3,1.2,4,0,0.77,1],
  "sparanghel": [168389,"Sparanghel","Asparagus",20,2.2,3.9,0.1,0,1.9,2.1,0.01,1],
  "rucola": [169387,"Rucola","Arugula",25,2.6,3.6,0.7,0.1,2,1.6,0.07,1],
  "mei, crud": [169702,"Mei, crud","Millet, raw",378,11,72.8,4.2,0.7,null,8.5,0.01,1],
  "portocala": [169097,"Portocală","Orange",47,0.9,11.8,0.1,0,9.3,2.4,0,1],
  "migdale": [170567,"Migdale","Almonds",579,21.1,21.6,49.9,3.8,4.3,12.5,0,1],
  "telemea": [173420,"Telemea / brânză feta","Feta cheese",265,14.2,3.9,21.5,13.3,0,0,2.85,1],
  "naut fiert": [50003727,"Năut fiert","Chick pea mature, boiled",151,8.4,17.4,3,0.4,1.4,10.6,0,1],
  "fasole rosie": [173740,"Fasole roșie, fiartă","Kidney beans, cooked",127,8.7,22.8,0.5,0.1,0.3,6.4,0,1],
  "kiwi": [168153,"Kiwi","Kiwi",61,1.1,14.7,0.5,0,9,3,0.01,1],
  "dovleac": [168448,"Dovleac","Pumpkin",26,1,6.5,0.1,0.1,2.8,0.5,0,1],
  "somon": [175168,"Somon, copt","Salmon, baked",206,22.1,0,12.3,2.4,0,0,0.15,1],
  "rosii cherry": [170457,"Roșii","Tomatoes",18,0.9,3.9,0.2,0,2.6,1.2,0.01,0],
  "seminte de dovleac": [170556,"Semințe de dovleac","Pumpkin seeds",559,30.2,10.7,49,8.7,1.4,6,0.02,1],
  "capsuni": [167762,"Căpșuni","Strawberries",32,0.7,7.7,0.3,0,4.9,2,0,1],
  "orez alb, crud": [168877,"Orez alb, crud","White rice, raw",365,7.1,80,0.7,0.2,0.1,1.3,0.01,1],
  "quinoa": [168874,"Quinoa, crudă","Quinoa, uncooked",368,14.1,64.2,6.1,0.7,null,7,0.01,1],
  "tofu": [172475,"Tofu","Tofu",144,17.3,2.8,8.7,1.3,null,2.3,0.04,1],
  "dovlecei": [169291,"Dovlecei","Zucchini",17,1.2,3.1,0.3,0.1,2.5,1,0.02,1],
  "parmezan": [170848,"Parmezan","Parmesan",392,35.8,3.2,25,14.8,0.1,0,2.94,1],
  "iaurt 2%": [80019593,"Iaurt simplu","Yogurt or fermented milk, plain",50.1,3.8,4.3,1.7,1.1,4,0,0.1,1],
  "alune de padure": [170581,"Alune de pădure","Hazelnuts",628,14.9,16.7,60.8,4.5,4.3,9.7,0,1],
  "edamame": [169282,"Edamame (soia verde)","Edamame",147,12.9,11.1,6.8,0.8,null,4.2,0.04,1],
  "unt de arahide": [172470,"Unt de arahide","Peanut butter",598,22.2,22.3,51.4,10.3,10.5,5,0.04,1],
  "malai": [168922,"Mălai alb","White cornmeal",370,7.1,79.5,1.8,0.2,1.6,3.9,0.02,1],
  "smantana 12%": [171256,"Smântână 12%","Sour cream, reduced fat",135,2.9,4.3,12,7.5,0.2,0,0.22,1],
  "ou de prepelita, crud": [172191,"Ou de prepeliță, crud","Egg, quail, whole, fresh, raw",158,13.1,0.4,11.1,3.6,0.4,0,0.35,1],
  "chefir": [170904,"Chefir","Kefir",43,3.8,4.8,1,0.7,4.6,0,0.1,1],
  "somon afumat": [173687,"Somon afumat","Smoked salmon",117,18.3,0,4.3,0.9,0,0,1.68,1],
  "nuci pecan prajite": [170183,"Nuci pecan prăjite","Nuts, pecans, dry roasted added",710,9.5,13.6,74.3,6.3,4.1,9.4,0,1],
  "skyr": [50000772,"Skyr (iaurt islandez strecurat, sub 10% grăsime în s.u.)","Skyr Icelandic style strained yogurt < 10 % fat in dry matter",64,10.4,3.2,0.8,0.5,3.1,0.2,0.08,1],
  "branza feta": [80012066,"Brânză Feta (oaie și capră)","Feta cheese, 70% min. from ewe's milk, 30% min. from goat's milk",284,15.1,0.5,24.3,16.8,0,0.2,2.27,1],
  "gris": [169715,"Griș","Semolina",360,12.7,72.8,1.1,0.1,null,3.9,0,1],
  "ridichi": [169276,"Ridichi","Radishes",16,0.7,3.4,0.1,0,1.9,1.6,0.1,1],
  "caise": [171697,"Caisă","Apricot",48,1.4,11.1,0.4,0,9.2,2,0,1],
  "cacao pudra": [169593,"Cacao pudră","Cocoa powder",228,19.6,57.9,13.7,8.1,1.8,37,0.05,1],
  "fasole neagra, fiarta": [173735,"Fasole neagră, fiartă","Beans, black, mature seeds, cooked, boiled",132,8.9,23.7,0.5,0.1,0.3,8.7,0,1],
  "ceapa rosie": [80020238,"Ceapă roșie, crudă","Red onion, raw",35,1.3,5.6,0.4,0.1,5.2,2.5,null,1],
  "orez basmati, crud": [80009119,"Orez basmati, crud","Rice, basmati, raw",351,7.1,78.4,0.6,0.2,0,1.1,0.03,1],
  "stafide": [168165,"Stafide","Raisins",299,3.3,79.3,0.2,0.1,65.2,4.5,0.07,1],
  "broccoli": [170379,"Broccoli","Broccoli",34,2.8,6.6,0.4,0.1,1.7,2.6,0.08,1],
  "rodie": [169134,"Rodie","Pomegranate",83,1.7,18.7,1.2,0.1,13.7,4,0.01,1],
  "sunca de curcan": [80028964,"Șuncă de curcan, feliată","Cooked ham, from turkey, in slices",99.3,20.9,0,1.7,0.5,0,0.4,1.9,1],
  "prune": [169949,"Prună","Plum",46,0.7,11.4,0.3,0,9.9,1.4,0,1],
  "fasole alba, conserva": [175204,"Fasole albă (conservă)","White beans (canned)",114,7.3,21.2,0.3,0.1,0.3,4.8,0.85,1],
  "ton in apa": [173709,"Ton în apă (conservă)","Canned tuna in water",86,19.4,0,1,0.2,0,0,0.62,1],
  "struguri": [174683,"Struguri","Grapes",69,0.7,18.1,0.2,0.1,15.5,0.9,0.01,1],
  "vinete": [169228,"Vinete","Eggplant",25,1,5.9,0.2,0,3.5,3,0.01,1],
  "ceapa": [170000,"Ceapă","Onion",40,1.1,9.3,0.1,0,4.2,1.7,0.01,1],
  "fasole alba fiarta": [175203,"Fasole albă, fiartă","White beans, cooked",139,9.7,25.1,0.3,0.1,0.3,6.3,0.01,1],
  "mix de seminte": [169414,"Semințe de in","Flaxseed",534,18.3,28.9,42.2,3.7,1.6,27.3,0.07,1],
  "lapte batut": [172225,"Lapte bătut","Buttermilk",62,3.2,4.9,3.3,1.9,4.9,0,0.26,1],
  "pulpa de pui": [80036022,"Pulpă inferioară de pui, crudă","Chicken, drumstick, raw",155,18.1,0,9.2,2.5,0,0,0.27,1],
  "cartofi": [170440,"Cartofi fierți","Boiled potatoes",86,1.7,20,0.1,0,0.9,1.8,0.01,1],
  "paste integrale": [80009870,"Paste integrale, crude","Pasta, dry, wholewheat, raw",353,11.8,67.6,2.2,0.4,1.8,6.1,0.02,1],
  "creveti": [174210,"Creveți, cruzi","Shrimp, raw",71,13.6,0.9,1,0.3,0,0,1.42,1],
  "pesto": [171579,"Pesto","Pesto",418,9.8,10.1,37.6,7.1,6.3,1.8,1.51,1],
  "muschi de vita": [80006116,"Mușchi de vită, crud","Beef, tenderloin, raw",132,21.6,0.2,5,2.1,null,0,0.15,1],
  "piept de curcan, crud": [50001203,"Piept de curcan, fără piele, crud","Turkey breast, without skin, raw",105,24.1,0,1,0.4,0,0,0.12,1],
  "linte": [172420,"Linte, crudă","Lentils, dry",352,24.6,63.4,1.1,0.2,2,10.7,0.01,1],
  "varza": [169975,"Varză albă","White cabbage",25,1.3,5.8,0.1,0,3.2,2.5,0.04,1],
  "piept de pui": [171077,"Piept de pui, crud","Chicken breast, raw",120,22.5,0,2.6,0.6,0,0,0.11,1],
  "peste alb": [173711,"Pește alb, crud","Whitefish, raw",134,19.1,0,5.9,0.9,0,0,0.13,1],
  "muschiulet de porc, crud": [168249,"Mușchiuleț de porc, crud","Pork tenderloin, raw",109,20.9,0,2.2,0.7,0,0,0.13,1],
  "carne tocata de vita slaba": [50001280,"Carne tocată de vită slabă, crudă","Beef mince, lean, raw",115,22,0,3,1.1,0,0,0.17,1],
  "cotlet de porc": [80028100,"Cotlet de porc, crud","Pork, chop, raw",164,19.8,0.4,9.3,3.8,0,0,0.12,1],
  "fasole verde": [80020061,"Fasole verde, crudă","French bean, raw",31.9,1.8,4.1,0.2,0.1,3.3,2.7,0.02,1],
  "pulpa de vita": [171757,"Pulpă de vită, crudă","Top round steak, raw",121,23.6,0,2.9,1.1,0,0,0.14,1],
  "cartofi dulci": [168484,"Cartof dulce fiert","Sweet potato, boiled",76,1.4,17.7,0.1,0,5.7,2.5,0.07,1],
  "bulgur": [170688,"Bulgur, crud","Bulgur, dry",342,12.3,75.9,1.3,0.2,0.4,12.5,0.04,1],
  "macrou, crud": [175119,"Macrou, crud","Atlantic mackerel, raw",205,18.6,0,13.9,3.3,0,0,0.23,1],
  "sfecla rosie": [169145,"Sfeclă roșie","Beetroot",43,1.6,9.6,0.2,0,6.8,2.8,0.2,1],
  "carne tocata de curcan": [171505,"Carne tocată de curcan, crudă","Ground turkey, raw",148,19.7,0,7.7,2,0,0,0.14,1],
  "cuscus": [169699,"Cuscus, crud","Couscous, dry",376,12.8,77.4,0.6,0.1,null,5,0.03,1],
  "orez brun": [169703,"Orez brun, crud","Brown rice, raw",367,7.5,76.2,3.2,0.6,0.7,3.6,0.01,1],
  "mazare verde": [80020072,"Mazăre verde, crudă","Garden peas, raw",81.2,5.4,11.4,0.4,0.1,5.7,5.1,0.01,1],
  "morcovi": [170393,"Morcovi","Carrots",41,0.9,9.6,0.2,0,4.7,2.8,0.17,1],
  "varza de bruxelles": [170383,"Varză de Bruxelles","Brussels sprouts",43,3.4,8.9,0.3,0.1,2.2,3.8,0.06,1],
  "porumb dulce": [169998,"Porumb dulce","Sweet corn",86,3.3,18.7,1.4,0.3,6.3,2,0.04,1],
  "varza rosie": [169977,"Varză roșie","Red cabbage",31,1.4,7.4,0.2,0,3.8,2.1,0.07,1],
  "midii, crude": [174216,"Midii, crude","Mussels, raw",86,11.9,3.7,2.2,0.4,0,0,0.71,1],
  "caracatita, cruda": [174218,"Caracatiță, crudă","Octopus, raw",82,14.9,2.2,1,0.2,0,0,0.57,1],
  "rata fara piele, la cuptor": [172411,"Rață fără piele, la cuptor","Duck, domesticated, meat only, cooked, roasted",201,23.5,0,11.2,4,0,0,0.16,1],
  "fasole lima, fiarta": [174253,"Fasole lima, fiartă","Lima beans, large, mature seeds, cooked, boiled",115,7.8,20.9,0.4,0.1,2.9,7,0.01,1],
  "caprioara, la cuptor": [175085,"Căprioară, la cuptor","Game meat, deer, cooked, roasted",158,30.2,0,3.2,1.2,null,0,0.14,1],
  "miel cuburi pentru tocana sau frigarui, slab, crud": [172508,"Miel cuburi pentru tocană sau frigărui, slab, crud","Lamb, cubed for stew or kabob (leg and shoulder), lean, trimmed to 1/4\" fat, raw",134,20.2,0,5.3,1.9,null,0,0.16,1],
  "carne tocata de miel, cruda": [174370,"Carne tocată de miel, crudă","Ground lamb, raw",282,16.6,0,23.4,10.2,0,0,0.15,1],
  "spata de miel, cruda": [174326,"Spată de miel, crudă","Lamb shoulder, raw",144,19.6,0,6.8,2.4,0,0,0.17,1],
  "telina radacina": [170400,"Țelină rădăcină","Celeriac",42,1.5,9.2,0.3,0.1,1.6,1.8,0.25,1],
  "pasta de tomate": [170459,"Pastă de roșii","Tomato paste",82,4.3,18.9,0.5,0.1,12.2,4.1,0.15,1],
  "pulpa de pui fara piele": [173619,"Pulpă de pui fără piele, crudă","Chicken leg meat, raw",120,19.2,0,4.2,1.1,0,0,0.24,1],
  "naut, conserva": [80020532,"Năut, conservă, scurs","Chick pea, canned, drained",122,6.7,15,2.7,0.3,0.5,5.5,0.54,1],
  "rosii in conserva": [50006609,"Roșii, conservă","Tomato canned",19,1.2,2.5,0.2,0,2.5,0.9,0.22,1],
  "masline": [169096,"Măsline verzi","Green olives",145,1,3.8,15.3,2,0.5,3.3,3.89,1],
  "linte rosie, cruda": [174284,"Linte roșie, crudă","Red lentils, raw",358,23.9,63.1,2.2,0.4,null,10.8,0.02,1],
  "linte, cruda": [172420,"Linte, crudă","Lentils, dry",352,24.6,63.4,1.1,0.2,2,10.7,0.01,1],
  "varza murata": [169279,"Varză murată","Sauerkraut",19,0.9,4.3,0.1,0,1.8,2.9,1.65,1],
  "tempeh": [174272,"Tempeh","Tempeh",192,20.3,7.6,10.8,2.5,null,null,0.02,1],
  "arpacas, crud": [170284,"Arpacaș, crud","Pearl barley, raw",352,9.9,77.7,1.2,0.2,0.8,15.6,0.02,1],
  "dorada": [80027031,"Doradă la cuptor","Gilthead seabream, roasted/baked",148,23.6,0,5.9,1.3,0,0,0.18,1],
  "sardine in ulei, scurse": [80026034,"Sardine în ulei, conservă, scurse","European pilchard or sardine, in oil, canned, drained",217,23.3,0.3,13.7,3.1,0,0,0.88,1],
  "capere": [172238,"Capere","Capers",23,2.4,4.9,0.9,0.2,0.4,3.2,5.87,1],
  "taitei de ou": [169731,"Tăiței cu ou, cruzi","Egg noodles, dry",384,14.2,71.3,4.4,1.2,1.9,3.3,0.05,1],
  "orz": [170283,"Orz decorticat","Barley, hulled",354,12.5,73.5,2.3,0.5,0.8,17.3,0.03,1],
  "pastarnac": [170417,"Păstârnac","Parsnips",75,1.2,18,0.3,0.1,4.8,4.9,0.03,1],
  "praz": [169246,"Praz","Leek",61,1.5,14.2,0.3,0,3.9,1.8,0.05,1],
  "conopida": [169986,"Conopidă","Cauliflower",25,1.9,5,0.3,0.1,1.9,2,0.07,1],
  "cod, crud": [171955,"Cod, crud","Atlantic cod, raw",82,17.8,0,0.7,0.1,0,0,0.14,1],
  "pastrav, crud": [175153,"Păstrăv, crud","Trout, raw",148,20.8,0,6.6,1.1,0,0,0.13,1],
  "hering": [175117,"Hering","Herring",203,23,0,11.6,2.6,0,0,0.29,1],
  "prepelita, gatita": [169902,"Prepeliță, gătită","Quail, cooked, total edible",227,25.1,0,14.1,4,0,0,0.13,1],
  "calamar": [174223,"Calamar, crud","Squid, raw",92,15.6,3.1,1.4,0.4,0,0,0.11,1],
  "ficat de pui": [171061,"Ficat de pui","Chicken liver",167,24.5,0.9,6.5,2.1,0,0,0.19,1],
  "ciuperci shiitake": [169242,"Ciuperci shiitake","Shiitake mushrooms",34,2.2,6.8,0.5,null,2.4,2.5,0.02,1],
  "mistret, la cuptor": [80014003,"Mistreț la cuptor","Wild boar, roasted/baked",153,28.3,0,4.4,1.3,0,0,0.15,1],
  "pulpa de miel, cruda": [174313,"Pulpă de miel, crudă","Leg of lamb, raw",128,20.6,0,4.5,1.6,null,0,0.15,1],
  "cotlet de miel, crud": [172491,"Cotlet de miel, crud","Lamb loin, raw",143,20.9,0,5.9,2.1,null,0,0.17,1],
  "usturoi": [169230,"Usturoi","Garlic",149,6.4,33.1,0.5,0.1,1,2.1,0.04,1],
  "biban de mare": [171948,"Biban de mare, crud","Striped bass, raw",97,17.7,0,2.3,0.5,null,0,0.17,1],
  "halloumi": [50000723,"Halloumi","Halloumi cheese",315,21.5,0.1,25.1,14.8,0,0,1.57,1],
  "taitei de orez, cruzi": [169742,"Tăiței de orez, cruzi","Rice noodles, dry",364,6,80.2,0.6,0.2,0.1,1.6,0.46,1],
  "ananas": [169124,"Ananas","Pineapple",50,0.5,13.1,0.1,0,9.8,1.4,0,1],
  "curmale": [168191,"Curmale","Dates",277,1.8,75,0.1,null,66.5,6.7,0,1],
  "cirese": [171719,"Cireșe","Cherries",63,1.1,16,0.2,0,12.8,2.1,0,1],
  "pepene galben": [169092,"Pepene galben","Cantaloupe",34,0.8,8.2,0.2,0.1,7.9,0.9,0.04,1],
  "susan": [170150,"Susan","Sesame seeds",573,17.7,23.4,49.7,7,0.3,11.8,0.03,1],
  "grepfrut": [174673,"Grepfrut","Grapefruit",42,0.8,10.7,0.1,0,6.9,1.6,0,1],
  "smochine uscate": [174665,"Smochine uscate","Dried figs",249,3.3,63.9,0.9,0.1,47.9,9.8,0.03,1]
};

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
  'Pulpă de miel, crudă': 'Leg of lamb', 'Cotlet de miel, crud': 'Lamb chop',
  'Piept de curcan, crud': 'Turkey breast, raw', 'Mușchiuleț de porc, crud': 'Pork tenderloin, raw', 'Cod, crud': 'Cod, raw', 'Păstrăv, crud': 'Trout, raw',
  'Skyr': 'Skyr', 'Brânză feta': 'Feta', 'Caise': 'Apricots', 'Ceapă roșie': 'Red onion', 'Șuncă de curcan': 'Turkey ham',
  'Fasole albă, conservă': 'White beans, canned', 'Pastă de tomate': 'Tomato paste', 'Pulpă de pui fără piele': 'Skinless chicken thigh',
  'Năut, conservă': 'Chickpeas, canned', 'Roșii în conservă': 'Canned tomatoes', 'Doradă': 'Sea bream', 'Sardine în ulei, scurse': 'Sardines in oil, drained',
  'Tăiței de ou': 'Egg noodles', 'Orz': 'Barley', 'Biban de mare': 'Sea bass',
  // Condimentele, una câte una: combinațiile („Usturoi, boia, mărar”) se compun din ele (numeIngrLimba)
  'Sos de soia': 'Soy sauce', 'Sare': 'Salt', 'Piper': 'Pepper', 'Fulgi de chili': 'Chilli flakes', 'Chili': 'Chilli', 'Ardei iute': 'Hot pepper',
  'Pătrunjel': 'Parsley', 'Coriandru': 'Coriander', 'Oregano': 'Oregano', 'Foi de dafin': 'Bay leaves', 'Chimen': 'Caraway', 'Turmeric': 'Turmeric',
  'Curry': 'Curry', 'Garam masala': 'Garam masala', 'Sumac': 'Sumac', 'Ghimbir': 'Ginger', 'Nucșoară': 'Nutmeg', 'Vanilie': 'Vanilla', 'Susan': 'Sesame',
  'Coajă de lămâie': 'Lemon zest', 'Zeamă de lămâie': 'Lemon juice', 'Oțet': 'Vinegar', 'Oțet balsamic': 'Balsamic vinegar', 'Borș': 'Borș (fermented bran)'
};
