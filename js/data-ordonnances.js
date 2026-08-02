/* =========================================================================
   SPÉCIALITÉS, PATHOLOGIES ET ORDONNANCES (en DCI)
   Adapté depuis "Les premières ordonnances de l'interne" (RHM,R)
   À titre pédagogique uniquement — ne remplace pas le jugement clinique,
   les référentiels officiels ni le RCP/notice de chaque médicament.
   ========================================================================= */

const SPECIALITES = [
  {id:"gastro", nom:"Gastro-entérologie", icone:"🩹", couleur:"#c9a34e"},
  {id:"pneumo", nom:"Pneumologie / ORL", icone:"🫁", couleur:"#e08a8a"},
  {id:"gyneco", nom:"Gynécologie", icone:"🌸", couleur:"#b586d6"},
  {id:"uro", nom:"Urologie", icone:"💧", couleur:"#e0c34e"},
  {id:"douleur", nom:"Douleur", icone:"⚡", couleur:"#7fa8c9"},
  {id:"cardio", nom:"Cardiologie", icone:"❤️", couleur:"#e07a7a"},
  {id:"neuro", nom:"Neurologie / Psychiatrie", icone:"🧠", couleur:"#8a8fbf"},
  {id:"locomoteur", nom:"Appareil locomoteur", icone:"🦴", couleur:"#8fbf8a"},
  {id:"ophtalmo", nom:"Ophtalmologie", icone:"👁️", couleur:"#bfae6a"},
  {id:"dermato", nom:"Dermatologie", icone:"🧴", couleur:"#e0975a"},
  {id:"autres", nom:"Autres (Endocrino / Métabolique)", icone:"⚕️", couleur:"#c9a83f"}
];

const PATHOLOGIES = [
  {id:"constipation", specialite:"gastro", nom:"Constipation"},
  {id:"diarrhee-aigue", specialite:"gastro", nom:"Diarrhée aiguë"},
  {id:"colopathie-fonctionnelle", specialite:"gastro", nom:"Colopathie fonctionnelle"},
  {id:"intoxication-alimentaire", specialite:"gastro", nom:"Intoxication alimentaire"},
  {id:"crise-hemorroidaire", specialite:"gastro", nom:"Crise hémorroïdaire"},
  {id:"rgo", specialite:"gastro", nom:"Reflux gastro-œsophagien (RGO)"},
  {id:"vomissements", specialite:"gastro", nom:"Vomissements"},

  {id:"grippe", specialite:"pneumo", nom:"Grippe"},
  {id:"toux-grasse", specialite:"pneumo", nom:"Toux grasse claire gênante"},
  {id:"crachats-purulents", specialite:"pneumo", nom:"Crachats purulents (pneumonie)"},
  {id:"rhume", specialite:"pneumo", nom:"Rhume (obstruction nasale)"},
  {id:"asthme-benin", specialite:"pneumo", nom:"Asthme bénin (crise légère)"},
  {id:"angine", specialite:"pneumo", nom:"Angine (virale / streptococcique)"},
  {id:"rhinite-allergique", specialite:"pneumo", nom:"Rhinite allergique"},
  {id:"bronchite-aigue", specialite:"pneumo", nom:"Bronchite aiguë (toux, fièvre)"},
  {id:"toux-seche", specialite:"pneumo", nom:"Toux sèche gênante"},

  {id:"douleurs-menstruelles", specialite:"gyneco", nom:"Douleurs menstruelles"},
  {id:"infections-genitales-basses", specialite:"gyneco", nom:"Infections génitales basses"},
  {id:"candidose-vaginale", specialite:"gyneco", nom:"Candidose vaginale"},
  {id:"infections-genitales-hautes", specialite:"gyneco", nom:"Infections génitales hautes"},
  {id:"contraception-oestroprogestatif", specialite:"gyneco", nom:"Contraception (œstroprogestatif)"},
  {id:"contraception-progestatif", specialite:"gyneco", nom:"Contraception (progestatif microdosé)"},
  {id:"supplementation-fer", specialite:"gyneco", nom:"Supplémentation en fer (grossesse)"},

  {id:"ivu-basses", specialite:"uro", nom:"Infections urinaires basses"},
  {id:"colique-nephretique", specialite:"uro", nom:"Colique néphrétique"},
  {id:"pyelonephrite", specialite:"uro", nom:"Pyélonéphrite non compliquée"},

  {id:"douleur-legere-moderee", specialite:"douleur", nom:"Douleur légère à modérée (± fièvre)"},
  {id:"douleur-moderee-severe", specialite:"douleur", nom:"Douleur modérée à sévère"},

  {id:"hta", specialite:"cardio", nom:"Hypertension artérielle"},

  {id:"cephalees-migraine", specialite:"neuro", nom:"Céphalées / crise de migraine"},
  {id:"insomnie-occasionnelle", specialite:"neuro", nom:"Insomnie occasionnelle"},
  {id:"anxiete-courte-duree", specialite:"neuro", nom:"Anxiété (traitement de courte durée)"},

  {id:"lombalgie-entorse", specialite:"locomoteur", nom:"Lombalgie / Entorse bénigne"},
  {id:"douleur-musculaire-tendineuse", specialite:"locomoteur", nom:"Douleur locale musculaire / tendineuse"},
  {id:"varices-mi", specialite:"locomoteur", nom:"Varices des membres inférieurs (insuffisance veino-lymphatique)"},
  {id:"torticolis", specialite:"locomoteur", nom:"Torticolis spasmodique"},

  {id:"conjonctivite-bacterienne", specialite:"ophtalmo", nom:"Conjonctivite bactérienne"},
  {id:"conjonctivite-virale", specialite:"ophtalmo", nom:"Conjonctivite virale"},
  {id:"conjonctivite-allergique", specialite:"ophtalmo", nom:"Conjonctivite allergique"},

  {id:"allergie-cutanee", specialite:"dermato", nom:"Allergie cutanée (urticaire)"},
  {id:"irritation-cutanee-brulure", specialite:"dermato", nom:"Irritation cutanée / petite brûlure"},
  {id:"prevention-plaie", specialite:"dermato", nom:"Prévention infection sur plaie"},
  {id:"amelioration-cicatrices", specialite:"dermato", nom:"Amélioration des cicatrices"},
  {id:"intertrigo", specialite:"dermato", nom:"Intertrigo (mycose inter-orteil / plis)"},
  {id:"mycose-buccale", specialite:"dermato", nom:"Mycose buccale"},
  {id:"aphtes-gingivite", specialite:"dermato", nom:"Aphtes / gingivite"},

  {id:"diabete-obese", specialite:"autres", nom:"Diabète de type 2 (patient obèse)"},
  {id:"diabete-poids-normal", specialite:"autres", nom:"Diabète de type 2 (poids normal)"},
  {id:"hypercholesterolemie", specialite:"autres", nom:"Hypercholestérolémie"}
];

/* Chaque ligne d'ordonnance référence un médicament par son id (voir data-medicaments.js) */
const ORDONNANCES = [
{ pathologie:"constipation", lignes:[
  {med:"lactulose", presentation:"sachet", posologie:"1 sachet x3/j (jusqu'à 3 sachets/j)", quantite:"1 boîte"}
]},
{ pathologie:"diarrhee-aigue", lignes:[
  {med:"diosmectite", presentation:"sachet", posologie:"1 sachet x3/j (doubler la dose au début)", quantite:"1 boîte", alt:"1ère intention"},
  {med:"racecadotril", presentation:"gélule 100 mg", posologie:"1 gélule x3/j avant les repas", quantite:"QSP 5 jours", alt:"alternative"}
]},
{ pathologie:"colopathie-fonctionnelle", lignes:[
  {med:"trimebutine", presentation:"comprimé 100 mg / sirop", posologie:"1 cp ou 1 c.à.s x3/j", quantite:"1 boîte"},
  {med:"phloroglucinol", presentation:"comprimé 80 mg", posologie:"2 cp x3/j", quantite:"1 boîte", alt:"alternative à la trimébutine"},
  {med:"alverine-simeticone", presentation:"capsule", posologie:"1 cp x3/j au début des repas", quantite:"1 boîte"},
  {med:"phloroglucinol", presentation:"association phloroglucinol + siméticone, gélule", posologie:"1 gélule x3/j", quantite:"1 boîte", alt:"si ballonnement + diarrhée prédominants"}
]},
{ pathologie:"intoxication-alimentaire", lignes:[
  {med:"metronidazole", presentation:"comprimé 500 mg", posologie:"1 cp x3/j", quantite:"QSP 7 jours"},
  {note:"+ traitement des troubles du transit + traitement des vomissements associés (voir pathologies correspondantes)"}
]},
{ pathologie:"crise-hemorroidaire", lignes:[
  {med:"titanoreine-topique", presentation:"crème", posologie:"1 application x3/j", quantite:"1 boîte"},
  {med:"diosmine-hesperidine", presentation:"comprimé 500 mg", posologie:"2 cp x3/j pendant 4 jours puis 1 cp x4/j pendant 3 jours", quantite:"QSP 7 jours"},
  {med:"lactulose", presentation:"sachet", posologie:"selon transit", quantite:"1 boîte"}
]},
{ pathologie:"rgo", lignes:[
  {med:"alginate-bicarbonate", presentation:"sirop / sachet", posologie:"2 c.à.c ou 1 sachet x3/j après les repas", quantite:"1 boîte"},
  {med:"omeprazole", presentation:"gélule 20 mg", posologie:"1 gélule/j", quantite:"1 boîte", alt:"en cas d'échec du traitement local"}
]},
{ pathologie:"vomissements", lignes:[
  {med:"metoclopramide", presentation:"comprimé 10 mg / sirop", posologie:"1 cp ou 1 c.à.c x3/j", quantite:"1 boîte", note:"déconseillé chez le moins de 18 ans"},
  {med:"domperidone", presentation:"sirop", posologie:"1 c.à.s x3/j, 15-30 min avant les repas", quantite:"1 flacon", alt:"alternative"}
]},

{ pathologie:"grippe", lignes:[
  {med:"biclotymol-lysozyme-enoxolone", presentation:"comprimé à sucer", posologie:"1 cp x4/j", quantite:"1 boîte"},
  {med:"acide-ascorbique", presentation:"comprimé 500 mg", posologie:"1 à 2 cp/j", quantite:"1 boîte"},
  {med:"oseltamivir", presentation:"gélule 75 mg", posologie:"1 cp x2/j", quantite:"QSP 5 jours", note:"si période de circulation du virus < 2 jours depuis le début des symptômes"}
]},
{ pathologie:"toux-grasse", lignes:[
  {med:"bromhexine", presentation:"sirop", posologie:"1 c.à.s x3/j", quantite:"1 flacon"}
]},
{ pathologie:"crachats-purulents", lignes:[
  {med:"amoxicilline-ac-clavulanique", presentation:"comprimé 1 g", posologie:"1 cp x3/j", quantite:"QSP 10 jours"},
  {med:"erythromycine", presentation:"comprimé 500 mg", posologie:"2 cp x2/j", quantite:"QSP 10 jours", alt:"si allergie aux bêta-lactamines"}
]},
{ pathologie:"rhume", lignes:[
  {med:"triprolidine-pseudoephedrine-paracetamol", presentation:"comprimé", posologie:"1 cp x3/j", quantite:"1 boîte"},
  {med:"serum-sale-isotonique", presentation:"solution nasale", posologie:"2 gouttes dans chaque narine x4/j", quantite:"1 flacon"}
]},
{ pathologie:"asthme-benin", lignes:[
  {med:"salbutamol", presentation:"aérosol doseur 100 µg", posologie:"1 à 2 bouffées à la demande, sans dépasser 8 bouffées/j", quantite:"1 flacon"}
]},
{ pathologie:"angine", lignes:[
  {note:"Angine virale : association Paracétamol + comprimés à sucer antiseptiques (biclotymol + lysozyme + énoxolone)"},
  {med:"benzathine-benzylpenicilline", presentation:"poudre injectable 1,2/0,6 MUI", posologie:"1 injection IM unique", quantite:"N = 1", note:"si angine à streptocoque (A.Strepto) confirmée/suspectée"},
  {med:"phenoxymethylpenicilline", presentation:"comprimé 1 MUI", posologie:"1 cp x3/j", quantite:"10 jours", alt:"alternative orale"},
  {med:"amoxicilline-ac-clavulanique", presentation:"comprimé", posologie:"selon poids/âge", quantite:"selon protocole", alt:"alternative"},
  {med:"erythromycine", presentation:"comprimé", posologie:"selon protocole", quantite:"selon protocole", alt:"si allergie aux bêta-lactamines"},
  {med:"azithromycine", presentation:"comprimé 250 mg", posologie:"1 cp x2/j", quantite:"QSP 3 jours", alt:"si allergie, alternative courte durée"}
]},
{ pathologie:"rhinite-allergique", lignes:[
  {med:"fexofenadine", presentation:"comprimé 180 mg", posologie:"1 cp/j pendant toute la période d'exposition", quantite:"2 boîtes"},
  {med:"dexchlorpheniramine", presentation:"comprimé 2 mg", posologie:"1 cp x3/j", quantite:"3 à 4 jours", alt:"alternative sédative"},
  {med:"promethazine", presentation:"comprimé 25 mg", posologie:"1 cp x4/j", quantite:"3 à 4 jours", alt:"alternative sédative"},
  {med:"fluticasone", presentation:"spray nasal", posologie:"1 pulvérisation/narine/j le matin", quantite:"1 flacon"}
]},
{ pathologie:"bronchite-aigue", lignes:[
  {med:"paracetamol", presentation:"comprimé 1 g", posologie:"1 cp x3/j", quantite:"1 boîte"},
  {note:"+ traitement de la toux associée (voir toux sèche / toux grasse)"}
]},
{ pathologie:"toux-seche", lignes:[
  {med:"oxomemazine", presentation:"sirop", posologie:"1 c.à.s x3/j", quantite:"1 flacon"},
  {med:"sirop-plantes-expectorant", presentation:"sirop", posologie:"1 c.à.s x3/j", quantite:"1 flacon", alt:"alternative"},
  {med:"dextromethorphane", presentation:"sirop", posologie:"1 c.à.c x3/j", quantite:"1 flacon", alt:"alternative"}
]},

{ pathologie:"douleurs-menstruelles", lignes:[
  {med:"phloroglucinol", presentation:"comprimé 80 mg", posologie:"2 cp x3/j", quantite:"1 boîte"}
]},
{ pathologie:"infections-genitales-basses", lignes:[
  {med:"neomycine-polymyxine-nystatine", presentation:"capsule vaginale", posologie:"1 ovule/j le soir", quantite:"QSP 12 jours"}
]},
{ pathologie:"candidose-vaginale", lignes:[
  {med:"econazole", presentation:"ovule 150 mg", posologie:"1 ovule/j le soir", quantite:"QSP 3 jours"}
]},
{ pathologie:"infections-genitales-hautes", lignes:[
  {med:"ciprofloxacine", presentation:"comprimé 500 mg", posologie:"1 cp x2/j", quantite:"QSP 10 jours"}
]},
{ pathologie:"contraception-oestroprogestatif", lignes:[
  {med:"norgestimate-ethinylestradiol", presentation:"comprimé", posologie:"1 comprimé/j à heure fixe pendant 21 jours puis arrêt de 7 jours entre chaque plaquette", quantite:"QSP 3 mois"}
]},
{ pathologie:"contraception-progestatif", lignes:[
  {med:"desogestrel", presentation:"comprimé", posologie:"1 comprimé/j à heure fixe, en continu", quantite:"QSP 3 mois"}
]},
{ pathologie:"supplementation-fer", lignes:[
  {med:"fer-acide-folique", presentation:"comprimé à sucer 100 mg", posologie:"1 cp/j", quantite:"QSP 3 mois"}
]},

{ pathologie:"ivu-basses", lignes:[
  {med:"ciprofloxacine", presentation:"comprimé 500 mg", posologie:"1 cp x2/j", quantite:"QSP 10 jours"},
  {med:"nitroxoline", presentation:"comprimé 100 mg", posologie:"1 cp x3/j", quantite:"1 boîte"},
  {med:"cefixime", presentation:"comprimé 200 mg", posologie:"1 cp x2/j", quantite:"QSP 8 jours", alt:"2ème intention, à adapter à l'antibiogramme de l'ECBU"}
]},
{ pathologie:"colique-nephretique", lignes:[
  {med:"ketoprofene", presentation:"ampoule 100 mg", posologie:"1 injection/j en IM", quantite:"QSP 2 jours"},
  {med:"phloroglucinol", presentation:"comprimé 80 mg", posologie:"2 cp x3/j", quantite:"1 boîte"}
]},
{ pathologie:"pyelonephrite", lignes:[
  {med:"ciprofloxacine", presentation:"comprimé 500 mg", posologie:"1 cp x2/j", quantite:"QSP 10 jours"},
  {med:"metronidazole", presentation:"comprimé 500 mg", posologie:"1 cp x3/j", quantite:"QSP 7 jours"},
  {med:"gentamicine", presentation:"ampoule 80 mg", posologie:"1 injection/j en IM", quantite:"N = 2 à 5", note:"patient à fonction rénale normale uniquement"}
]},

{ pathologie:"douleur-legere-moderee", lignes:[
  {med:"paracetamol", presentation:"comprimé", posologie:"selon poids/âge", quantite:"selon protocole"},
  {med:"acetylsalicylate-lysine", presentation:"sachet-dose", posologie:"selon poids/âge", quantite:"selon protocole", alt:"alternative"},
  {med:"ibuprofene", presentation:"comprimé", posologie:"selon poids/âge", quantite:"selon protocole", alt:"alternative (AINS)"}
]},
{ pathologie:"douleur-moderee-severe", lignes:[
  {med:"tramadol-paracetamol", presentation:"comprimé", posologie:"1 cp x2/j", quantite:"1 boîte"},
  {med:"tramadol", presentation:"comprimé 50 mg", posologie:"1 cp x3/j", quantite:"1 boîte", alt:"alternative"}
]},

{ pathologie:"hta", lignes:[
  {med:"captopril", presentation:"comprimé 25 mg", posologie:"1 cp x2/j (à adapter selon la réponse tensionnelle)", quantite:"1 boîte"},
  {med:"nicardipine", presentation:"comprimé 20 mg", posologie:"1 cp x3/j avant les repas", quantite:"1 boîte", alt:"alternative"},
  {med:"propranolol", presentation:"comprimé 40 mg / LP 160 mg", posologie:"2 cp x2/j (ou 1 cp LP le matin)", quantite:"1 boîte", alt:"alternative"}
]},

{ pathologie:"cephalees-migraine", lignes:[
  {med:"acetylsalicylate-lysine", presentation:"comprimé 1 g (aspirine)", posologie:"1 cp/j", quantite:"1 boîte"},
  {med:"ibuprofene", presentation:"comprimé 200 mg", posologie:"1 cp, à renouveler après 6h si besoin", quantite:"1 boîte", alt:"alternative"},
  {med:"pizotifene", presentation:"comprimé 0,5 mg", posologie:"titration progressive : 1 cp/j (j1-3), 1 cp x2/j (j1-6), puis 1 cp x3/j à partir du 7e jour", quantite:"1 boîte", alt:"en cas d'échec, traitement de fond"},
  {med:"eletriptan", presentation:"comprimé 40 mg", posologie:"1 cp, à renouveler après 2h si besoin (max 2 cp)", quantite:"1 boîte", alt:"traitement de crise en cas d'échec des antalgiques simples"}
]},
{ pathologie:"insomnie-occasionnelle", lignes:[
  {med:"promethazine", presentation:"comprimé 25 mg", posologie:"1/2 cp, 15-30 min avant le coucher", quantite:"1 boîte"},
  {med:"hydroxyzine", presentation:"comprimé 100 mg", posologie:"1 cp le soir avant le coucher", quantite:"1 boîte", alt:"2ème intention"},
  {med:"zolpidem", presentation:"comprimé 10 mg", posologie:"1 cp le soir avant le coucher", quantite:"QSP 2 à 5 jours", alt:"insomnie sévère, cure très courte"}
]},
{ pathologie:"anxiete-courte-duree", lignes:[
  {med:"sulpiride", presentation:"sirop / gélule 50 mg", posologie:"1 c.à.c x3/j (ou 1 gélule/j)", quantite:"1 flacon, max 1 mois"}
]},

{ pathologie:"lombalgie-entorse", lignes:[
  {med:"diclofenac", presentation:"comprimé 50 mg (ou LP 75/100 mg)", posologie:"1 cp x2/j (ou 1 cp LP/j)", quantite:"QSP 5 jours"},
  {med:"ibuprofene", presentation:"comprimé 200 mg", posologie:"1 à 2 cp x3/j", quantite:"1 boîte", alt:"alternative"},
  {med:"ketoprofene", presentation:"gélule LP 100 mg", posologie:"1 cp/j", quantite:"1 boîte", alt:"alternative"},
  {med:"diclofenac", presentation:"pommade (diclofénac ou ibuprofène gel)", posologie:"1 application x3/j", quantite:"1 tube"},
  {med:"omeprazole", presentation:"gélule", posologie:"selon protocole", quantite:"1 boîte", note:"à ajouter si antécédent d'ulcère ou âge > 65 ans (protection gastrique)"}
]},
{ pathologie:"douleur-musculaire-tendineuse", lignes:[
  {med:"algesal-topique", presentation:"crème", posologie:"1 application x3/j", quantite:"1 tube"}
]},
{ pathologie:"varices-mi", lignes:[
  {med:"diosmine-hesperidine", presentation:"comprimé", posologie:"1 cp x2/j au moment des repas", quantite:"1 boîte"}
]},
{ pathologie:"torticolis", lignes:[
  {med:"tolperisone", presentation:"comprimé 150 mg", posologie:"1 cp le soir (jusqu'à x3/j selon besoin)", quantite:"1 boîte"}
]},

{ pathologie:"conjonctivite-bacterienne", lignes:[
  {med:"rifamycine-collyre", presentation:"collyre / pommade", posologie:"1 goutte x4/j", quantite:"QSP 7 jours"},
  {med:"serum-sale-isotonique", presentation:"collyre unidose", posologie:"1 goutte x4/j", quantite:"1 flacon"}
]},
{ pathologie:"conjonctivite-virale", lignes:[
  {med:"picloxydine", presentation:"collyre", posologie:"1 goutte/œil x4/j", quantite:"1 flacon"},
  {med:"serum-sale-isotonique", presentation:"collyre unidose", posologie:"1 goutte x4/j", quantite:"1 flacon"}
]},
{ pathologie:"conjonctivite-allergique", lignes:[
  {med:"acide-n-acetyl-aspartyl-glutamique", presentation:"collyre", posologie:"1 goutte/œil x3-4/j", quantite:"1 flacon"},
  {med:"fexofenadine", presentation:"comprimé 180 mg", posologie:"1 cp/j pendant toute la période d'exposition", quantite:"2 boîtes"}
]},

{ pathologie:"allergie-cutanee", lignes:[
  {med:"fexofenadine", presentation:"comprimé 180 mg", posologie:"1 cp/j pendant toute la période d'exposition", quantite:"2 boîtes"},
  {med:"dexchlorpheniramine", presentation:"comprimé 2 mg", posologie:"1 cp x3/j", quantite:"3 à 4 jours", alt:"alternative"},
  {med:"promethazine", presentation:"comprimé 25 mg", posologie:"1 cp x4/j", quantite:"3 à 4 jours", alt:"alternative"}
]},
{ pathologie:"irritation-cutanee-brulure", lignes:[
  {med:"huile-foie-morue-oxyde-zinc", presentation:"pommade", posologie:"1 application x2 à 3/j", quantite:"1 tube"}
]},
{ pathologie:"prevention-plaie", lignes:[
  {med:"cefalexine", presentation:"comprimé 500 mg", posologie:"2 cp x2/j", quantite:"QSP 10 jours"},
  {med:"pristinamycine", presentation:"comprimé 500 mg", posologie:"2 cp x2/j", quantite:"QSP 10 jours", note:"chez le patient diabétique"}
]},
{ pathologie:"amelioration-cicatrices", lignes:[
  {med:"gel-silicone-cicatrices", presentation:"gel", posologie:"1 application x2/j", quantite:"QSP 2 mois"}
]},
{ pathologie:"intertrigo", lignes:[
  {med:"miconazole", presentation:"crème 2%", posologie:"1 application x2/j", quantite:"QSP 21 jours"},
  {med:"econazole", presentation:"crème 1%", posologie:"1 application x2/j", quantite:"QSP 21 jours", alt:"alternative"}
]},
{ pathologie:"mycose-buccale", lignes:[
  {med:"miconazole", presentation:"gel buccal 2%", posologie:"1 application x2/j", quantite:"1 tube"}
]},
{ pathologie:"aphtes-gingivite", lignes:[
  {med:"salicylate-methyle", presentation:"solution pour bain de bouche", posologie:"1 c.à.s dans 1 verre d'eau, x2 à 3/j (ne pas avaler)", quantite:"1 flacon"}
]},

{ pathologie:"diabete-obese", lignes:[
  {med:"metformine", presentation:"comprimé 500 ou 850 mg", posologie:"1 cp x2 à 3/j (à adapter selon la glycémie)", quantite:"QSP 1 mois"}
]},
{ pathologie:"diabete-poids-normal", lignes:[
  {med:"glimepiride", presentation:"comprimé 1 mg", posologie:"1 cp/j", quantite:"QSP 1 mois"}
]},
{ pathologie:"hypercholesterolemie", lignes:[
  {med:"atorvastatine", presentation:"comprimé 10 mg", posologie:"1 à 2 cp/j", quantite:"QSP 1 mois"},
  {med:"simvastatine", presentation:"comprimé 20 mg", posologie:"1 cp/j le soir", quantite:"QSP 1 mois", alt:"alternative"}
]}
];
