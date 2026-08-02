/* =========================================================================
   BASE DE DONNÉES DES MÉDICAMENTS (DCI)
   Source de départ : "Les premières ordonnances de l'interne" (RHM,R)
   Compilé et enrichi (mécanisme, indications, CI, noms/prix au Maroc à
   titre indicatif) — À VÉRIFIER auprès du Vidal Maroc / notice / pharmacien
   avant toute utilisation clinique. Les prix sont approximatifs (MAD) et
   peuvent avoir changé.
   ========================================================================= */

const MEDICAMENTS = [
  {
    "id": "lactulose",
    "dci": "Lactulose",
    "classe": "Laxatif osmotique (disaccharide de synthèse)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Non absorbé dans l'intestin grêle ; hydrolysé par la flore colique en acides organiques qui augmentent la pression osmotique et acidifient le côlon, stimulant le péristaltisme. En hyperammoniémie, l'acidification du côlon transforme le NH3 en NH4+ non résorbable, ce qui réduit l'ammoniémie.",
    "indications": [
      "Constipation (adulte, enfant, nourrisson)",
      "Encéphalopathie hépatique (prévention et traitement)"
    ],
    "contreIndications": [
      "Maladie inflammatoire chronique de l'intestin (Crohn, RCH)",
      "Occlusion ou pré-occlusion intestinale, perforation digestive",
      "Douleurs abdominales de cause inconnue",
      "Intolérance au galactose/fructose, déficit en Lapp lactase"
    ],
    "grossesse": "compatible",
    "allaitement": "compatible",
    "remarques": "Délai d'action 24-48h. Peut donner ballonnements/flatulences en début de traitement. Sans danger en grossesse/allaitement.",
    "marocNoms": [
      {
        "marque": "Duphalac",
        "labo": "Abbott",
        "presentation": "Sirop/sachets 10 g/15 mL, flacon 200-500 mL",
        "prix": "≈ 45-70 MAD"
      },
      {
        "marque": "Lactum",
        "labo": "Galenica",
        "presentation": "Sirop 200 mL",
        "prix": "≈ 38 MAD"
      },
      {
        "marque": "Lactulose Sothema",
        "labo": "Sothema",
        "presentation": "Flacon 200 mL",
        "prix": "≈ 35 MAD"
      },
      {
        "marque": "LAEVOLAC",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 50 %",
        "prix": "≈ 99.5 MAD"
      },
      {
        "marque": "TRANSILAC",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 50 MG",
        "prix": "≈ 71.4 MAD"
      },
      {
        "marque": "OSMOLAX",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 66 %",
        "prix": "≈ 36 MAD"
      },
      {
        "marque": "LACTULAX",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 50 %",
        "prix": "≈ 37.75 MAD"
      }
    ]
  },
  {
    "id": "diosmectite",
    "dci": "Diosmectite",
    "classe": "Pansement digestif / adsorbant (argile naturelle)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Silicate d'alumine et de magnésium à structure feuilletée qui tapisse la muqueuse digestive, augmente le mucus protecteur et adsorbe toxines, gaz et agents pathogènes sans être absorbé.",
    "indications": [
      "Diarrhée aiguë (adulte et enfant, en complément de la réhydratation)",
      "Douleurs œsogastriques, coliques fonctionnelles (traitement symptomatique)"
    ],
    "contreIndications": [
      "Intolérance au fructose, malabsorption du glucose-galactose, déficit sucrase-isomaltase (sachets contenant du saccharose)"
    ],
    "grossesse": "compatible",
    "allaitement": "compatible",
    "remarques": "Peut ralentir l'absorption d'autres médicaments pris en même temps : espacer de 2h.",
    "marocNoms": [
      {
        "marque": "Smecta",
        "labo": "Ipsen",
        "presentation": "Sachets 3 g, boîte de 30",
        "prix": "≈ 35-45 MAD"
      },
      {
        "marque": "Bedelix",
        "labo": "Ipsen",
        "presentation": "Sachets 3 g (montmorillonite)",
        "prix": "≈ 30 MAD"
      },
      {
        "marque": "Diastop",
        "labo": "Sothema",
        "presentation": "Sachets 3 g",
        "prix": "≈ 28 MAD"
      }
    ]
  },
  {
    "id": "racecadotril",
    "dci": "Racécadotril",
    "classe": "Antisécrétoire intestinal (inhibiteur de l'enképhalinase)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Inhibe l'enképhalinase intestinale, prolongeant l'action des enképhalines endogènes qui réduisent l'hypersécrétion hydro-électrolytique intestinale, sans ralentir le transit (contrairement aux ralentisseurs du transit).",
    "indications": [
      "Diarrhée aiguë de l'adulte et du nourrisson (>3 mois), en complément de la réhydratation"
    ],
    "contreIndications": [
      "Allergie",
      "Allaitement (par prudence)"
    ],
    "grossesse": "deconseille",
    "allaitement": "deconseille",
    "remarques": "N'a pas d'effet constipant ni de risque de distension abdominale contrairement au lopéramide.",
    "marocNoms": [
      {
        "marque": "Tiorfan",
        "labo": "Bioprojet",
        "presentation": "Gélules 100 mg (adulte)",
        "prix": "≈ 45 MAD"
      },
      {
        "marque": "Tiorfan Enfants",
        "labo": "Bioprojet",
        "presentation": "Sachets 30 mg",
        "prix": "≈ 40 MAD"
      },
      {
        "marque": "Hidrasec",
        "labo": "Abbott",
        "presentation": "Gélules 100 mg",
        "prix": "≈ 50 MAD"
      }
    ]
  },
  {
    "id": "trimebutine",
    "dci": "Trimébutine",
    "classe": "Antispasmodique musculotrope à visée digestive",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Agoniste des récepteurs opioïdes périphériques (mu, delta, kappa) du tube digestif ; module la motricité digestive dans les deux sens (effet régulateur : accélère si hypomotricité, ralentit si hypermotricité).",
    "indications": [
      "Colopathie fonctionnelle / syndrome de l'intestin irritable",
      "Troubles fonctionnels digestifs, ballonnements",
      "Reprise du transit post-opératoire (forme injectable)"
    ],
    "contreIndications": [
      "Enfant de moins de 2 ans",
      "Phénylcétonurie (sirop contenant de l'aspartam)"
    ],
    "grossesse": "compatible",
    "allaitement": "compatible",
    "remarques": "Utilisable au cours de la grossesse si besoin. Peut être prescrit lors de l'allaitement pour des courtes durées.",
    "marocNoms": [
      {
        "marque": "Débridat",
        "labo": "Théramex",
        "presentation": "Comprimés 100/200 mg, sirop",
        "prix": "≈ 35-50 MAD"
      },
      {
        "marque": "Trimébutine Zentiva",
        "labo": "Zentiva",
        "presentation": "Comprimés 200 mg",
        "prix": "≈ 30 MAD"
      },
      {
        "marque": "Tribudat",
        "labo": "Hikma",
        "presentation": "Comprimés 100 mg, Suspension",
        "prix": "≈ 32 MAD"
      },
      {
        "marque": "DEBRIDAT",
        "labo": "",
        "presentation": "GRANULE POUR SUSPENSION BUVABLE 0.787 %",
        "prix": "≈ 31 MAD"
      },
      {
        "marque": "INDUCTAN",
        "labo": "",
        "presentation": "SUPPOSITOIRE 100 MG",
        "prix": "≈ 22.4 MAD"
      },
      {
        "marque": "TRIBUTINE 150 MG",
        "labo": "",
        "presentation": "GELULE 150 MG",
        "prix": "≈ 45.9 MAD"
      },
      {
        "marque": "TRIMEDAT",
        "labo": "",
        "presentation": "GELULE 150 MG",
        "prix": "≈ 74.4 MAD"
      },
      {
        "marque": "PROCTOLOG",
        "labo": "",
        "presentation": "CREME RECTALE 5.8 G",
        "prix": "≈ 33.85 MAD"
      },
      {
        "marque": "SPASMYL",
        "labo": "",
        "presentation": "GRANULE POUR SUSPENSION BUVABLE 0.787 %",
        "prix": "≈ 23 MAD"
      }
    ]
  },
  {
    "id": "phloroglucinol",
    "dci": "Phloroglucinol",
    "classe": "Antispasmodique musculotrope (phénol trihydroxylé)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Antispasmodique musculotrope pur, sans effet atropinique, agissant directement sur le muscle lisse (digestif, biliaire, urinaire, utérin) en réduisant les contractions spasmodiques.",
    "indications": [
      "Douleurs spasmodiques digestives",
      "Coliques hépatiques/biliaires",
      "Coliques néphrétiques (en association)",
      "Dysménorrhée (règles douloureuses)",
      "Contractions utérines pendant la grossesse"
    ],
    "contreIndications": [
      "Allergie au blé (hors maladie cœliaque) pour les comprimés contenant de l'amidon de blé"
    ],
    "grossesse": "compatible",
    "allaitement": "compatible",
    "remarques": "Existe en association avec le diméticone (Météoxane) pour un effet supplémentaire anti-flatulent.",
    "marocNoms": [
      {
        "marque": "Spasfon",
        "labo": "Teva",
        "presentation": "Comprimés 80 mg, lyoc, suppo",
        "prix": "≈ 30 MAD"
      },
      {
        "marque": "Phloroglucinol Zentiva",
        "labo": "Zentiva",
        "presentation": "Comprimés 80 mg",
        "prix": "≈ 20 MAD"
      },
      {
        "marque": "Spasmoglucinol",
        "labo": "Cooper",
        "presentation": "Comprimés 80 mg",
        "prix": "≈ 18 MAD"
      },
      {
        "marque": "NEOFORTAN 40MG",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 40 MG",
        "prix": "≈ 40 MAD"
      },
      {
        "marque": "NEALGYL",
        "labo": "",
        "presentation": "COMPRIME ORODISPERSIBLE 80 MG",
        "prix": "≈ 23 MAD"
      },
      {
        "marque": "MEGASFON 80 MG",
        "labo": "",
        "presentation": "COMPRIME ORODISPERSIBLE 80 MG",
        "prix": "≈ 22 MAD"
      },
      {
        "marque": "SPASFON LYOC",
        "labo": "",
        "presentation": "LYOPHILISAT ORAL 80 MG",
        "prix": "≈ 23 MAD"
      }
    ]
  },
  {
    "id": "alverine-simeticone",
    "dci": "Citrate d'alvérine + Siméticone",
    "classe": "Antispasmodique + pansement anti-flatulent",
    "specialite": "Gastro-entérologie",
    "mecanisme": "L'alvérine est un antispasmodique musculotrope qui relâche les muscles lisses digestifs et biliaires ; le siméticone (agent de surface silicone) réduit la tension superficielle des bulles de gaz, facilitant leur élimination (effet anti-mousse).",
    "indications": [
      "Colopathie fonctionnelle avec ballonnements",
      "Douleurs et distension abdominales"
    ],
    "contreIndications": [
      "Allergie aux constituants"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Météospasmyl",
        "labo": "Mayoly Spindler",
        "presentation": "Capsules molles, boîte de 20",
        "prix": "≈ 45-60 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "metronidazole",
    "dci": "Métronidazole",
    "classe": "Antibiotique/antiparasitaire (5-nitro-imidazolé)",
    "specialite": "Gastro-entérologie / Urologie / Gynécologie",
    "mecanisme": "Réduit au niveau intracellulaire (bactéries anaérobies, protozoaires) en dérivés nitroso réactifs qui endommagent l'ADN microbien, entraînant la mort cellulaire. Actif sur anaérobies stricts et certains protozoaires (Giardia, Entamoeba, Trichomonas).",
    "indications": [
      "Amœbose intestinale et extra-intestinale, giardiose, trichomonose",
      "Infections à germes anaérobies (intra-abdominales, gynécologiques, dentaires)",
      "Vaginose bactérienne",
      "Éradication d'Helicobacter pylori (association)"
    ],
    "contreIndications": [
      "Allergie aux imidazolés",
      "Allaitement (déconseillé, goût métallique du lait, passage lacté)",
      "Association à l'alcool (effet antabuse)"
    ],
    "remarques": "Éviter la prise d'alcool pendant et 48h après le traitement.",
    "marocNoms": [
      {
        "marque": "Flagyl",
        "labo": "Sanofi",
        "presentation": "Comprimés 250/500 mg, suspension, ovules, perfusion",
        "prix": "≈ 15-30 MAD (indicatif)"
      },
      {
        "marque": "Métronidazole Cooper/générique",
        "labo": "générique",
        "presentation": "Comprimés 500 mg",
        "prix": "≈ 10-20 MAD (indicatif)"
      },
      {
        "marque": "METROZAL",
        "labo": "",
        "presentation": "OVULE 500 MG",
        "prix": "≈ 28 MAD"
      },
      {
        "marque": "IMIZINE 10%",
        "labo": "",
        "presentation": "PATE DENTAIRE 10 %",
        "prix": "≈ 360 MAD"
      },
      {
        "marque": "ZYRDOL-GYN",
        "labo": "",
        "presentation": "OVULE 500 MG",
        "prix": "≈ 25 MAD"
      },
      {
        "marque": "ZYRDOL 125 MG/5ML",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 25 MG/ML",
        "prix": "≈ 22 MAD"
      },
      {
        "marque": "ROZEX",
        "labo": "",
        "presentation": "GEL 0.75 %",
        "prix": "≈ 101.6 MAD"
      },
      {
        "marque": "ZYRDOL 500 MG/100ML",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 500 MG",
        "prix": "≈ 45 MAD"
      },
      {
        "marque": "GRINZOLE",
        "labo": "",
        "presentation": "PATE DENTAIRE 10 G",
        "prix": "≈ 370 MAD"
      },
      {
        "marque": "METRONIDAZOLE MYLAN",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 500 MG",
        "prix": "≈ 900 MAD"
      },
      {
        "marque": "METRONIDAZOLE BIEFFE MEDITAL",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 500 MG",
        "prix": "≈ 25.75 MAD"
      },
      {
        "marque": "PROMET",
        "labo": "",
        "presentation": "OVULE 500 MG",
        "prix": "≈ 27 MAD"
      }
    ]
  },
  {
    "id": "titanoreine-topique",
    "dci": "Association topique anti-hémorroïdaire (carraghénates, oxyde de titane, oxyde de zinc, lidocaïne selon forme)",
    "classe": "Anti-hémorroïdaire local (protecteur, cicatrisant, +/- anesthésique)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Association de substances protectrices (forment un film sur la muqueuse anale), cicatrisantes (oxyde de zinc) et parfois anesthésique local (selon la présentation) qui soulagent douleur, brûlure et prurit lors des crises hémorroïdaires.",
    "indications": [
      "Crises hémorroïdaires (douleur, prurit, brûlures anales)"
    ],
    "contreIndications": [
      "Allergie aux constituants",
      "Lésion suintante/infectée (avis médical)"
    ],
    "remarques": "Traitement symptomatique de courte durée ; consulter si saignement persistant.",
    "marocNoms": [
      {
        "marque": "Titanoreine",
        "labo": "Bayer",
        "presentation": "Crème et suppositoires, tube 40 g",
        "prix": "≈ 45-60 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "diosmine-hesperidine",
    "dci": "Fraction flavonoïque purifiée micronisée (Diosmine + Hespéridine)",
    "classe": "Veinotonique / vasculoprotecteur",
    "specialite": "Gastro-entérologie / Locomoteur",
    "mecanisme": "Augmente le tonus veineux, améliore le drainage lymphatique et réduit la perméabilité et la fragilité capillaires, diminuant l'inflammation et la stase au niveau veineux et hémorroïdaire.",
    "indications": [
      "Insuffisance veino-lymphatique des membres inférieurs (jambes lourdes, œdèmes)",
      "Crises hémorroïdaires aiguës"
    ],
    "contreIndications": [
      "Aucune contre-indication formelle majeure connue ; prudence en cas d'allergie aux constituants"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Daflon 500 mg",
        "labo": "Servier",
        "presentation": "Comprimés pelliculés, boîte de 30/60",
        "prix": "≈ 55-90 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "alginate-bicarbonate",
    "dci": "Alginate de sodium + Bicarbonate de potassium (± carbonate de calcium)",
    "classe": "Anti-acide d'action locale (topique gastrique)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Au contact de l'acide gastrique, l'alginate forme un gel visqueux (radeau/'raft') qui flotte à la surface du contenu gastrique et empêche mécaniquement le reflux acide dans l'œsophage ; le bicarbonate neutralise localement l'acidité.",
    "indications": [
      "Reflux gastro-œsophagien (RGO), brûlures d'estomac, remontées acides"
    ],
    "contreIndications": [
      "Régime sans sel strict (teneur en sodium)",
      "Insuffisance rénale sévère (selon forme)"
    ],
    "remarques": "À prendre après les repas et au coucher.",
    "marocNoms": [
      {
        "marque": "Gaviscon / Gaviscon Pro",
        "labo": "Reckitt/GSK",
        "presentation": "Sirop, sachets, comprimés à croquer",
        "prix": "≈ 35-60 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "omeprazole",
    "dci": "Oméprazole",
    "classe": "Inhibiteur de la pompe à protons (IPP)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Se concentre dans les canalicules sécrétoires des cellules pariétales gastriques et inhibe de façon irréversible la pompe H+/K+-ATPase, bloquant l'étape finale de la sécrétion d'acide chlorhydrique.",
    "indications": [
      "RGO et œsophagite érosive",
      "Ulcère gastro-duodénal, éradication d'H. pylori (association)",
      "Syndrome de Zollinger-Ellison",
      "Prévention des lésions gastroduodénales sous AINS chez sujets à risque"
    ],
    "contreIndications": [
      "Allergie aux IPP",
      "Association au nelfinavir (contre-indication formelle)",
      "Prudence avec atazanavir/clopidogrel (interactions)"
    ],
    "remarques": "Cure courte en automédication (≤14j) ; au long cours nécessite avis médical (risque d'hypomagnésémie, fractures, carence B12 à long terme).",
    "marocNoms": [
      {
        "marque": "Lomac",
        "labo": "Biopharm",
        "presentation": "Gélules gastro-résistantes 20 mg",
        "prix": "≈ 20-35 MAD (indicatif)"
      },
      {
        "marque": "Mopral / Oméprazole générique",
        "labo": "divers",
        "presentation": "Gélules 10/20/40 mg",
        "prix": "≈ 20-45 MAD (indicatif)"
      },
      {
        "marque": "IXOR",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 10 MG",
        "prix": "≈ 108 MAD"
      },
      {
        "marque": "OMEGEN",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 26 MAD"
      },
      {
        "marque": "OMIZ 20 MG",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 42 MAD"
      },
      {
        "marque": "ALZOLE 20 MG",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 96 MAD"
      },
      {
        "marque": "PROTON",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 190 MAD"
      },
      {
        "marque": "BELMAZOL 20MG",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 22.5 MAD"
      },
      {
        "marque": "OMEPRAL",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 35.2 MAD"
      },
      {
        "marque": "AULCER 20 MG",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 225 MAD"
      },
      {
        "marque": "OEDES",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 99 MAD"
      },
      {
        "marque": "OEDES 20 MG",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 140 MAD"
      },
      {
        "marque": "PROCLOR",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 210 MAD"
      },
      {
        "marque": "PROGAST",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 53.5 MAD"
      },
      {
        "marque": "OEDES 40MG",
        "labo": "",
        "presentation": "LYOPHILISAT POUR SOLUTION INJECTABLE 40 MG",
        "prix": ""
      },
      {
        "marque": "KALEST",
        "labo": "",
        "presentation": "GELULE 20 MG",
        "prix": "≈ 30 MAD"
      },
      {
        "marque": "IPP",
        "labo": "",
        "presentation": "GELULE GASTRO-RESISTANTE 20 MG",
        "prix": "≈ 65 MAD"
      }
    ]
  },
  {
    "id": "metoclopramide",
    "dci": "Métoclopramide",
    "classe": "Antiémétique / prokinétique (antagoniste dopaminergique D2)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Antagoniste des récepteurs dopaminergiques D2 centraux (zone gâchette chémoréceptrice) et périphériques ; augmente la motricité gastro-intestinale haute (accélère la vidange gastrique) et a une action antiémétique centrale.",
    "indications": [
      "Nausées et vomissements (y compris post-chimiothérapie, migraineux)",
      "Reflux avec retard de vidange gastrique"
    ],
    "contreIndications": [
      "Hémorragie, obstruction ou perforation digestive",
      "Antécédent de dyskinésie tardive aux neuroleptiques/métoclopramide",
      "Épilepsie, maladie de Parkinson",
      "Phéochromocytome",
      "Enfant de moins de 1 an"
    ],
    "remarques": "Durée de traitement limitée à 5 jours (restriction européenne, risque d'effets extrapyramidaux).",
    "marocNoms": [
      {
        "marque": "Primperan",
        "labo": "Sanofi",
        "presentation": "Comprimés 10 mg, sirop enfant 2,6 mg/mL",
        "prix": "≈ 15-25 MAD (indicatif)"
      },
      {
        "marque": "PRAMIDOL",
        "labo": "",
        "presentation": "SIROP 0.1 %",
        "prix": "≈ 16.7 MAD"
      },
      {
        "marque": "CLOPRAME",
        "labo": "",
        "presentation": "SOLUTION POUR GOUTTES BUVABLES 0.26 %",
        "prix": "≈ 13.1 MAD"
      },
      {
        "marque": "METAGLIZ",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 10 MG",
        "prix": "≈ 18.8 MAD"
      },
      {
        "marque": "VOMISTOP 0.1 %",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 0.1 %",
        "prix": "≈ 11 MAD"
      },
      {
        "marque": "VOMISTOP 10 MG",
        "labo": "",
        "presentation": "SUPPOSITOIRE 10 MG",
        "prix": "≈ 9 MAD"
      },
      {
        "marque": "DIGESTINE",
        "labo": "",
        "presentation": "GELULE 16 MG",
        "prix": "≈ 46 MAD"
      },
      {
        "marque": "VOMISTOP 20 MG",
        "labo": "",
        "presentation": "SUPPOSITOIRE 20 MG",
        "prix": "≈ 13 MAD"
      }
    ]
  },
  {
    "id": "domperidone",
    "dci": "Dompéridone",
    "classe": "Antiémétique / prokinétique (antagoniste dopaminergique périphérique)",
    "specialite": "Gastro-entérologie",
    "mecanisme": "Antagoniste D2 agissant surtout en périphérie (traverse peu la barrière hémato-encéphalique), accélère la vidange gastrique et a une action antiémétique par la zone gâchette (hors BHE).",
    "indications": [
      "Nausées, vomissements, sensation de plénitude/ballonnement lié à un ralentissement de la vidange gastrique"
    ],
    "contreIndications": [
      "Insuffisance hépatique modérée à sévère",
      "Allongement du QT connu, trouble électrolytique, cardiopathie",
      "Prolactinome",
      "Association aux antifongiques azolés, macrolides (dont clarithromycine), antiprotéases (risque de torsades de pointes)"
    ],
    "remarques": "Traitement limité à 7 jours à la dose minimale efficace (restriction européenne pour risque cardiaque).",
    "marocNoms": [
      {
        "marque": "Motilium",
        "labo": "Janssen-Cilag",
        "presentation": "Sirop 1 mg/mL, comprimés 10 mg",
        "prix": "≈ 25-40 MAD (indicatif)"
      },
      {
        "marque": "NAUSELIUM 10 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 10 MG",
        "prix": "≈ 29 MAD"
      },
      {
        "marque": "DOMPELIUM 1 MG / ML",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 1 MG/ML",
        "prix": "≈ 24.5 MAD"
      },
      {
        "marque": "CINET",
        "labo": "",
        "presentation": "COMPRIME 10 MG",
        "prix": "≈ 17 MAD"
      },
      {
        "marque": "MOTI LYO",
        "labo": "",
        "presentation": "LYOPHILISAT ORAL 10 MG",
        "prix": "≈ 53 MAD"
      },
      {
        "marque": "BIPERIDYS 20MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE SECABLE 20 MG",
        "prix": "≈ 39 MAD"
      },
      {
        "marque": "DOMPELIUM 10 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 10 MG",
        "prix": "≈ 20.6 MAD"
      }
    ]
  },
  {
    "id": "biclotymol-lysozyme-enoxolone",
    "dci": "Biclotymol + Chlorhydrate de lysozyme + Énoxolone",
    "classe": "Antiseptique local ORL (pastille pour la gorge)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Association d'un antiseptique local (biclotymol), d'une enzyme antibactérienne (lysozyme) et d'un anti-inflammatoire local d'origine végétale (énoxolone, dérivé de la réglisse) pour soulager les maux de gorge légers.",
    "indications": [
      "Maux de gorge peu intenses sans fièvre (traitement d'appoint)"
    ],
    "contreIndications": [
      "Enfant de moins de 6 ans (risque de fausse route avec les pastilles)"
    ],
    "remarques": "Traitement purement symptomatique local, ne traite pas une cause bactérienne.",
    "marocNoms": [
      {
        "marque": "Hexalyse",
        "labo": "Sanofi",
        "presentation": "Comprimés à sucer, boîte de 24",
        "prix": "≈ 30-40 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "acide-ascorbique",
    "dci": "Acide ascorbique (Vitamine C)",
    "classe": "Vitamine hydrosoluble",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Cofacteur de nombreuses réactions enzymatiques (synthèse du collagène, hormones, cofacteur antioxydant) ; ses effets sur la fatigue passagère et l'immunité sont surtout un appoint symptomatique.",
    "indications": [
      "Fatigue passagère (asthénie fonctionnelle)",
      "Carence/scorbut (rare)"
    ],
    "contreIndications": [
      "Antécédent de lithiase urinaire (calculs) aux doses >1g/j",
      "Phénylcétonurie pour les formes effervescentes/à croquer contenant de l'aspartam"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Vitamine C UPSA",
        "labo": "UPSA",
        "presentation": "Comprimés effervescents 500 mg/1000 mg",
        "prix": "≈ 25-40 MAD (indicatif)"
      },
      {
        "marque": "VITA C 1000",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 1 G",
        "prix": "≈ 27.7 MAD"
      },
      {
        "marque": "VITA C 1000 SANS SUCRE",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 1 G",
        "prix": "≈ 16.8 MAD"
      }
    ]
  },
  {
    "id": "oseltamivir",
    "dci": "Oseltamivir",
    "classe": "Antiviral (inhibiteur de la neuraminidase)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Inhibe la neuraminidase du virus influenza A et B, enzyme nécessaire à la libération des nouveaux virions à la surface des cellules infectées ; empêche donc la propagation du virus dans les voies respiratoires.",
    "indications": [
      "Traitement de la grippe si débuté tôt (<48h) après le début des symptômes",
      "Prophylaxie post-exposition chez sujets à risque"
    ],
    "contreIndications": [
      "Allergie au produit",
      "Insuffisance rénale sévère (adaptation de dose nécessaire)"
    ],
    "remarques": "Bénéfice clinique modeste si débuté tardivement ; réservé aux formes à risque de complications selon les recommandations locales.",
    "marocNoms": [
      {
        "marque": "Tamiflu",
        "labo": "Roche",
        "presentation": "Gélules 75 mg, boîte de 10",
        "prix": "≈ 250-350 MAD (indicatif)"
      },
      {
        "marque": "GENFLU",
        "labo": "",
        "presentation": "GELULE 75 MG",
        "prix": "≈ 200 MAD"
      }
    ]
  },
  {
    "id": "triprolidine-pseudoephedrine-paracetamol",
    "dci": "Triprolidine + Pseudoéphédrine + Paracétamol",
    "classe": "Antigrippal (antihistaminique H1 + vasoconstricteur + antalgique/antipyrétique)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "La triprolidine (antihistaminique H1 sédatif) assèche les sécrétions nasales ; la pseudoéphédrine (sympathomimétique alpha) est vasoconstrictrice décongestionnante ; le paracétamol apporte l'effet antalgique/antipyrétique du syndrome grippal.",
    "indications": [
      "Rhume, syndrome grippal avec obstruction nasale, fièvre et douleurs associées"
    ],
    "contreIndications": [
      "Enfant de moins de 15 ans",
      "Glaucome par fermeture de l'angle, rétention urinaire (adénome prostatique)",
      "HTA sévère, coronaropathie sévère, antécédent d'AVC",
      "Association aux IMAO non sélectifs ou à un autre vasoconstricteur décongestionnant",
      "Grossesse/allaitement",
      "Insuffisance hépatique"
    ],
    "remarques": "Les vasoconstricteurs oraux sont de plus en plus déconseillés en 1ère intention (effets cardiovasculaires/neurologiques rares mais graves) : privilégier les mesures locales (sérum salé).",
    "marocNoms": [
      {
        "marque": "Rhumafed",
        "labo": "Saidal",
        "presentation": "Comprimés sécables, boîte de 20",
        "prix": "≈ 20-30 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "serum-sale-isotonique",
    "dci": "Chlorure de sodium 0,9 % (sérum physiologique)",
    "classe": "Solution de lavage/nettoyage nasal et oculaire",
    "specialite": "Pneumologie / ORL / Ophtalmologie",
    "mecanisme": "Solution isotonique qui nettoie mécaniquement les sécrétions et fluidifie le mucus nasal (ou nettoie la surface oculaire) sans irriter les muqueuses.",
    "indications": [
      "Nettoyage/désobstruction nasale (rhinite, sinusite)",
      "Hygiène oculaire, rinçage après instillation de collyre"
    ],
    "contreIndications": [
      "Aucune notable"
    ],
    "remarques": "Existe en version hypertonique (eau de mer enrichie) à visée décongestionnante (ex. Marimer sinusite/rhinite).",
    "marocNoms": [
      {
        "marque": "Physiodose / Mercurochrome sérum physiologique",
        "labo": "Gilbert / Mercurochrome",
        "presentation": "Unidoses 5 mL",
        "prix": "≈ 25-40 MAD la boîte (indicatif)"
      },
      {
        "marque": "Marimer (eau de mer 28‰)",
        "labo": "Gilbert",
        "presentation": "Spray nasal 30-100 mL",
        "prix": "≈ 60-90 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "salbutamol",
    "dci": "Salbutamol",
    "classe": "Bêta-2 agoniste de courte durée d'action (bronchodilatateur)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Agoniste sélectif des récepteurs bêta-2 adrénergiques du muscle lisse bronchique, entraînant relâchement et bronchodilatation rapide (délai d'action quelques minutes, durée 4-6h) avec peu d'effet bêta-1 cardiaque aux doses usuelles.",
    "indications": [
      "Traitement de la crise d'asthme et du bronchospasme aigu",
      "Traitement de fond à la demande de l'asthme léger",
      "Prévention du bronchospasme à l'effort"
    ],
    "contreIndications": [
      "Allergie au produit",
      "Prudence en cas de cardiopathie sévère, hyperthyroïdie, diabète mal contrôlé"
    ],
    "remarques": "Ne pas dépasser 8 bouffées/jour sans avis médical ; une consommation croissante signe un asthme mal contrôlé.",
    "marocNoms": [
      {
        "marque": "Ventoline",
        "labo": "GSK",
        "presentation": "Aérosol doseur 100 µg/dose, flacon 200 doses",
        "prix": "≈ 35-50 MAD (indicatif)"
      },
      {
        "marque": "DILATOR",
        "labo": "",
        "presentation": "SOLUTION POUR INHALATION PAR NEBULISEUR 2.5 MG",
        "prix": "≈ 41.2 MAD"
      },
      {
        "marque": "BUTAMYL",
        "labo": "",
        "presentation": "SUPPOSITOIRE 1 MG",
        "prix": "≈ 30.6 MAD"
      },
      {
        "marque": "SALBUMOL",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 0.5 MG/ML",
        "prix": "≈ 25.6 MAD"
      },
      {
        "marque": "BULMOL",
        "labo": "",
        "presentation": "SUSPENSION POUR INHALATION BUCCALE 100 µG",
        "prix": "≈ 45.3 MAD"
      },
      {
        "marque": "BUTOVENT 2 MG",
        "labo": "",
        "presentation": "COMPRIME 2 MG",
        "prix": "≈ 21.9 MAD"
      },
      {
        "marque": "VOLMAX",
        "labo": "",
        "presentation": "COMPRIME LP 4 MG",
        "prix": "≈ 57.6 MAD"
      },
      {
        "marque": "DILATOR ECOSPRAY",
        "labo": "",
        "presentation": "SUSPENSION POUR INHALATION 100 µG",
        "prix": "≈ 55 MAD"
      },
      {
        "marque": "MAGISTRAL",
        "labo": "",
        "presentation": "SUSPENSION POUR INHALATION BUCCALE 100 µG",
        "prix": "≈ 40 MAD"
      },
      {
        "marque": "INALER",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 2 MG/5ML",
        "prix": "≈ 16.3 MAD"
      },
      {
        "marque": "VITAIR",
        "labo": "",
        "presentation": "SUSPENSION POUR INHALATION BUCCALE 100 µG",
        "prix": "≈ 45.3 MAD"
      },
      {
        "marque": "BUTOVENT 4 MG",
        "labo": "",
        "presentation": "COMPRIME SECABLE 4 MG",
        "prix": "≈ 35.1 MAD"
      }
    ]
  },
  {
    "id": "benzathine-benzylpenicilline",
    "dci": "Benzathine benzylpénicilline (Pénicilline G retard)",
    "classe": "Antibiotique bêta-lactamine (pénicilline naturelle, forme retard injectable)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Inhibe la transpeptidase impliquée dans la synthèse du peptidoglycane de la paroi bactérienne des germes Gram+ sensibles (streptocoques), entraînant la lyse bactérienne. Forme injectable à libération lente assurant des taux prolongés (jusqu'à 2-4 semaines).",
    "indications": [
      "Angine streptococcique (dose unique)",
      "Prophylaxie du rhumatisme articulaire aigu et des récidives de glomérulonéphrite post-streptococcique",
      "Érysipèle, syphilis"
    ],
    "contreIndications": [
      "Allergie aux bêta-lactamines/pénicillines",
      "Allaitement (par prudence)"
    ],
    "remarques": "Injection intramusculaire stricte et profonde ; risque de choc anaphylactique, test d'allergie recommandé si antécédent douteux.",
    "marocNoms": [
      {
        "marque": "Extencilline",
        "labo": "Sanofi",
        "presentation": "Poudre + solvant IM 1,2/2,4 MUI",
        "prix": "≈ 40-70 MAD (indicatif)"
      },
      {
        "marque": "Retarciline",
        "labo": "Saidal",
        "presentation": "Poudre pour suspension injectable 600 000-2,4 MUI",
        "prix": "≈ 30-60 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "phenoxymethylpenicilline",
    "dci": "Phénoxyméthylpénicilline (Pénicilline V)",
    "classe": "Antibiotique bêta-lactamine (pénicilline orale)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Identique aux autres pénicillines : inhibition de la synthèse de la paroi bactérienne (transpeptidases/PLP) des germes Gram+ sensibles, effet bactéricide temps-dépendant.",
    "indications": [
      "Angines à streptocoque",
      "Infections cutanées à streptocoque",
      "Prophylaxie du rhumatisme articulaire aigu"
    ],
    "contreIndications": [
      "Allergie aux pénicillines"
    ],
    "remarques": "Prise à distance des repas pour une meilleure absorption ; observance stricte sur 10 jours pour l'angine streptococcique.",
    "marocNoms": [
      {
        "marque": "Orapen / Oracilline",
        "labo": "Sothema/générique",
        "presentation": "Comprimés 1 MUI",
        "prix": "≈ 15-25 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "amoxicilline-ac-clavulanique",
    "dci": "Amoxicilline + Acide clavulanique",
    "classe": "Antibiotique bêta-lactamine à spectre élargi + inhibiteur de bêta-lactamase",
    "specialite": "Pneumologie / ORL / Urologie",
    "mecanisme": "L'amoxicilline inhibe la synthèse de la paroi bactérienne ; l'acide clavulanique inhibe irréversiblement les bêta-lactamases bactériennes, protégeant l'amoxicilline de la dégradation et élargissant le spectre à des germes producteurs de bêta-lactamases (Haemophilus, E. coli, Staph. sensibles...).",
    "indications": [
      "Sinusite, otite moyenne aiguë",
      "Surinfection bronchique / pneumonie communautaire",
      "Infections urinaires, cutanées, dentaires"
    ],
    "contreIndications": [
      "Allergie aux pénicillines/céphalosporines",
      "Antécédent d'ictère/hépatite lors d'une prise antérieure d'amoxicilline-acide clavulanique",
      "Mononucléose infectieuse (risque de rash)"
    ],
    "remarques": "Prise en début de repas pour limiter les troubles digestifs.",
    "marocNoms": [
      {
        "marque": "Augmentin",
        "labo": "GSK",
        "presentation": "Comprimés 1g, sirop, sachets",
        "prix": "≈ 45-70 MAD (indicatif)"
      },
      {
        "marque": "Amoxicilline EG/générique + Ac. clavulanique",
        "labo": "divers",
        "presentation": "Comprimés 1g",
        "prix": "≈ 30-50 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "amoxicilline",
    "dci": "Amoxicilline",
    "classe": "Antibiotique bêta-lactamine (aminopénicilline)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Inhibe les protéines liant la pénicilline (PLP), bloquant la synthèse du peptidoglycane pariétal, entraînant la lyse bactérienne (spectre élargi par rapport à la pénicilline G, actif sur certains Gram-négatifs).",
    "indications": [
      "Infections ORL et respiratoires à germes sensibles",
      "Infections urinaires basses non compliquées",
      "Éradication d'H. pylori (association)"
    ],
    "contreIndications": [
      "Allergie aux pénicillines/bêta-lactamines",
      "Enfant de moins de 6 ans pour certaines formes (poudre avec aspartam - phénylcétonurie)"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Amoxicilline EG / Clamoxyl",
        "labo": "générique/GSK",
        "presentation": "Comprimés dispersibles 1g, sirop",
        "prix": "≈ 20-35 MAD (indicatif)"
      },
      {
        "marque": "DISPAMOX",
        "labo": "",
        "presentation": "COMPRIME DISPERSIBLE 500 MG",
        "prix": "≈ 34.6 MAD"
      },
      {
        "marque": "AMOXIL",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 500 MG",
        "prix": "≈ 38.9 MAD"
      },
      {
        "marque": "NEOMOX",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 28 MAD"
      },
      {
        "marque": "PENAMOX",
        "labo": "",
        "presentation": "GELULE 500 MG",
        "prix": "≈ 52.5 MAD"
      },
      {
        "marque": "DISPAMOX 250 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 18 MAD"
      },
      {
        "marque": "A-GRAM",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 32.7 MAD"
      },
      {
        "marque": "BACTOX",
        "labo": "",
        "presentation": "PREPARATION INJECTABLE 500 MG",
        "prix": "≈ 10.4 MAD"
      },
      {
        "marque": "STARMOX",
        "labo": "",
        "presentation": "COMPRIME DISPERSIBLE 500 MG",
        "prix": "≈ 34.6 MAD"
      },
      {
        "marque": "STREPTOCID",
        "labo": "",
        "presentation": "GELULE 500 MG",
        "prix": "≈ 40.3 MAD"
      },
      {
        "marque": "AMODEX",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 28.9 MAD"
      },
      {
        "marque": "PNEUMOCCID",
        "labo": "",
        "presentation": "COMPRIME DISPERSIBLE 500 MG",
        "prix": "≈ 65.4 MAD"
      },
      {
        "marque": "AXIMYCINE",
        "labo": "",
        "presentation": "POUDRE POUR SOLUTION INJECTABLE 1 G",
        "prix": "≈ 72.7 MAD"
      },
      {
        "marque": "HICONCIL",
        "labo": "",
        "presentation": "GELULE 500 MG",
        "prix": "≈ 66.85 MAD"
      },
      {
        "marque": "OSPAMOX",
        "labo": "",
        "presentation": "COMPRIME DISPERSIBLE 500 MG",
        "prix": "≈ 34.6 MAD"
      },
      {
        "marque": "ALFAMOX",
        "labo": "",
        "presentation": "GELULE 500 MG",
        "prix": "≈ 39.8 MAD"
      },
      {
        "marque": "BIOMOX",
        "labo": "",
        "presentation": "COMPRIME DISPERSIBLE 1 G",
        "prix": "≈ 56.1 MAD"
      },
      {
        "marque": "DISPAMOX 125 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 125 MG",
        "prix": "≈ 12.6 MAD"
      },
      {
        "marque": "AMOXICILLINE LLORENTE",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 28.9 MAD"
      },
      {
        "marque": "DISPAMOX 500 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 500 MG",
        "prix": "≈ 28 MAD"
      }
    ]
  },
  {
    "id": "erythromycine",
    "dci": "Érythromycine",
    "classe": "Antibiotique macrolide",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Se fixe sur la sous-unité 50S du ribosome bactérien et inhibe la translocation peptidique, bloquant la synthèse protéique bactérienne (effet bactériostatique, parfois bactéricide selon la concentration).",
    "indications": [
      "Alternative en cas d'allergie aux bêta-lactamines pour angines, infections cutanées et respiratoires à germes sensibles"
    ],
    "contreIndications": [
      "Allergie aux macrolides",
      "Association aux dérivés de l'ergot de seigle, colchicine, dompéridone, et médicaments allongeant le QT",
      "Allaitement (à éviter en cure)"
    ],
    "remarques": "Nombreuses interactions médicamenteuses (inhibiteur du CYP3A4).",
    "marocNoms": [
      {
        "marque": "Ery 500 mg",
        "labo": "générique",
        "presentation": "Comprimés 500 mg",
        "prix": "≈ 20-35 MAD (indicatif)"
      },
      {
        "marque": "ABBOTICINE",
        "labo": "",
        "presentation": "GRANULE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 26.8 MAD"
      },
      {
        "marque": "ERYACNE",
        "labo": "",
        "presentation": "GEL 4 %",
        "prix": "≈ 66.3 MAD"
      },
      {
        "marque": "ERYTHROCINE",
        "labo": "",
        "presentation": "GRANULE POUR SUSPENSION BUVABLE 500 MG",
        "prix": "≈ 47.6 MAD"
      },
      {
        "marque": "ERYFLUID",
        "labo": "",
        "presentation": "SOLUTION POUR APPLICATION LOCALE 4 %",
        "prix": "≈ 79.25 MAD"
      },
      {
        "marque": "ERY 250 MG",
        "labo": "",
        "presentation": "GRANULE POUR SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 63.5 MAD"
      },
      {
        "marque": "ERYSOL",
        "labo": "",
        "presentation": "GEL 2 %",
        "prix": "≈ 80 MAD"
      },
      {
        "marque": "MACROCID",
        "labo": "",
        "presentation": "COMPRIME 500 MG",
        "prix": "≈ 82.9 MAD"
      },
      {
        "marque": "STIMYCINE",
        "labo": "",
        "presentation": "SOLUTION POUR APPLICATION LOCALE 2.09 %",
        "prix": "≈ 66.4 MAD"
      },
      {
        "marque": "ERY 125 MG",
        "labo": "",
        "presentation": "GRANULE POUR SUSPENSION BUVABLE 125 MG",
        "prix": "≈ 40 MAD"
      }
    ]
  },
  {
    "id": "azithromycine",
    "dci": "Azithromycine",
    "classe": "Antibiotique macrolide (azalide)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Inhibe la synthèse protéique bactérienne par fixation à la sous-unité ribosomale 50S ; demi-vie tissulaire longue permettant des cures courtes (3 jours).",
    "indications": [
      "Angine (alternative en cas d'allergie aux bêta-lactamines)",
      "Sinusite, surinfection bronchique",
      "Infections génitales à Chlamydia"
    ],
    "contreIndications": [
      "Allergie aux macrolides",
      "Insuffisance hépatique sévère",
      "Association aux dérivés de l'ergot, cisapride, colchicine"
    ],
    "remarques": "Cure courte de 3 jours du fait de sa longue demi-vie tissulaire.",
    "marocNoms": [
      {
        "marque": "Binozyt 250 mg",
        "labo": "Sandoz",
        "presentation": "Gélules, boîte de 6",
        "prix": "≈ 45-65 MAD (indicatif)"
      },
      {
        "marque": "Zithromax",
        "labo": "Pfizer",
        "presentation": "Comprimés/sirop",
        "prix": "≈ 60-90 MAD (indicatif)"
      },
      {
        "marque": "AZITHRIX",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 99 MAD"
      },
      {
        "marque": "AZIX",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 79.7 MAD"
      },
      {
        "marque": "UNIZITRO",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 77 MAD"
      },
      {
        "marque": "MACROMAX",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 89 MAD"
      },
      {
        "marque": "AZIMYCINE",
        "labo": "",
        "presentation": "COMPRIME 500 MG",
        "prix": "≈ 66 MAD"
      },
      {
        "marque": "MACROMAX 200MG/5ML",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 60 MAD"
      },
      {
        "marque": "AZIMAX",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 150 MAD"
      },
      {
        "marque": "MAZAX 400 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 400 MG",
        "prix": "≈ 170 MAD"
      },
      {
        "marque": "AZIX 1500 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 80 MAD"
      },
      {
        "marque": "AZILIDE 200 MG/ 5 ML",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 69 MAD"
      },
      {
        "marque": "MAZAX 200 MG / 5 ML",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 61 MAD"
      },
      {
        "marque": "AZIX 900 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 70 MAD"
      },
      {
        "marque": "MAZAX 500 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 60 MAD"
      },
      {
        "marque": "MAZAX 300 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 300 MG",
        "prix": "≈ 128 MAD"
      },
      {
        "marque": "MACROMAX 200 MG/5ML",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 73 MAD"
      },
      {
        "marque": "AZITHROMYCINE WIN 500 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 60 MAD"
      },
      {
        "marque": "AZILIDE 200 MG/5 ML",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 200 MG",
        "prix": "≈ 57 MAD"
      },
      {
        "marque": "MAZAX 100 MG",
        "labo": "",
        "presentation": "POUDRE POUR SUSPENSION BUVABLE 100 MG",
        "prix": "≈ 48 MAD"
      },
      {
        "marque": "AZIBAC",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 60 MAD"
      }
    ]
  },
  {
    "id": "fexofenadine",
    "dci": "Fexofénadine",
    "classe": "Antihistaminique H1 de 2e génération (non sédatif)",
    "specialite": "Pneumologie / ORL / Ophtalmologie / Dermatologie",
    "mecanisme": "Antagoniste sélectif et périphérique des récepteurs H1 de l'histamine, ne traversant pas (ou peu) la barrière hémato-encéphalique, d'où l'absence d'effet sédatif ou atropinique aux doses recommandées.",
    "indications": [
      "Rhinite allergique saisonnière/perannuelle",
      "Urticaire chronique idiopathique"
    ],
    "contreIndications": [
      "Enfant de moins de 12 ans (absence de données suffisantes selon dosage)"
    ],
    "remarques": "Prise unique quotidienne, bon profil de tolérance (pas de somnolence).",
    "marocNoms": [
      {
        "marque": "Telfast 120/180 mg",
        "labo": "Sanofi",
        "presentation": "Comprimés pelliculés",
        "prix": "≈ 45-70 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "dexchlorpheniramine",
    "dci": "Dexchlorphéniramine",
    "classe": "Antihistaminique H1 de 1re génération (sédatif, atropinique)",
    "specialite": "Pneumologie / ORL / Dermatologie",
    "mecanisme": "Antagoniste H1 traversant la barrière hémato-encéphalique, entraînant un effet antiallergique associé à un effet sédatif et anticholinergique (atropinique).",
    "indications": [
      "Manifestations allergiques : rhinite, conjonctivite, urticaire"
    ],
    "contreIndications": [
      "Risque de glaucome par fermeture de l'angle",
      "Risque de rétention urinaire (adénome prostatique)",
      "Enfant de moins de 6 ans"
    ],
    "remarques": "Effet sédatif marqué : prudence conduite/machines, association à l'alcool.",
    "marocNoms": [
      {
        "marque": "Polaramine 2 mg",
        "labo": "MSD/générique",
        "presentation": "Comprimés sécables, sirop",
        "prix": "≈ 15-25 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "promethazine",
    "dci": "Prométhazine",
    "classe": "Antihistaminique H1 (phénothiazine) sédatif",
    "specialite": "Pneumologie / ORL / Neurologie / Dermatologie",
    "mecanisme": "Antihistaminique H1 de la famille des phénothiazines à propriétés antiallergique, sédative (hypnotique) et atropinique par blocage également dopaminergique et muscarinique modéré.",
    "indications": [
      "Manifestations allergiques diverses (rhinite, conjonctivite, urticaire)",
      "Insomnie occasionnelle"
    ],
    "contreIndications": [
      "Allergie au blé (hors maladie cœliaque, selon excipient)",
      "Antécédent d'agranulocytose",
      "Risque de glaucome à angle fermé, rétention urinaire prostatique",
      "Enfant de moins de 15 ans",
      "Allaitement"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Phenergan 25 mg",
        "labo": "UCB/générique",
        "presentation": "Comprimés enrobés, boîte de 20",
        "prix": "≈ 20-30 MAD (indicatif)"
      },
      {
        "marque": "HISTAZINE",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 50 MG",
        "prix": "≈ 9.7 MAD"
      }
    ]
  },
  {
    "id": "fluticasone",
    "dci": "Fluticasone (propionate)",
    "classe": "Corticoïde par voie nasale",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Corticoïde de synthèse à forte activité anti-inflammatoire locale et faible biodisponibilité systémique, réduisant l'inflammation et l'hyperréactivité de la muqueuse nasale.",
    "indications": [
      "Rhinite allergique de l'adulte et de l'enfant >4 ans",
      "Polypose nasale (traitement symptomatique, adulte)"
    ],
    "contreIndications": [
      "Saignement de nez",
      "Herpès buccal ou ophtalmique évolutif",
      "Enfant de moins de 4 ans"
    ],
    "remarques": "Effet retardé de quelques jours ; utilisation régulière (pas seulement à la demande) pour une efficacité optimale.",
    "marocNoms": [
      {
        "marque": "Flixonase",
        "labo": "GSK",
        "presentation": "Spray nasal aqueux, flacon 120 doses",
        "prix": "≈ 60-90 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "bromhexine",
    "dci": "Bromhexine",
    "classe": "Mucolytique/fluidifiant bronchique",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Dépolymérise les mucopolysaccharides acides du mucus bronchique, réduisant sa viscosité et facilitant son évacuation par la toux (expectoration).",
    "indications": [
      "Toux grasse avec difficulté d'expectoration, bronchite aiguë"
    ],
    "contreIndications": [
      "Grossesse et allaitement (déconseillé)"
    ],
    "remarques": "Ne pas associer à un antitussif (risque d'encombrement par blocage du réflexe de toux).",
    "marocNoms": [
      {
        "marque": "Bisolvon",
        "labo": "Boehringer Ingelheim",
        "presentation": "Sirop 8 mg/5 mL, flacon 200 mL",
        "prix": "≈ 35-50 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "oxomemazine",
    "dci": "Oxomémazine",
    "classe": "Antitussif antihistaminique (phénothiazine)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Antihistaminique H1 de la famille des phénothiazines à propriétés antitussive centrale et sédative, utile dans les toux sèches irritatives notamment nocturnes.",
    "indications": [
      "Toux sèche gênante, notamment nocturne"
    ],
    "contreIndications": [
      "Antécédent d'agranulocytose",
      "Risque de glaucome à angle fermé",
      "Risque de rétention urinaire (adénome prostatique)",
      "Enfant de moins de 2 ans"
    ],
    "remarques": "Ne pas associer à un mucolytique/expectorant (illogique sur une toux sèche, et à un autre sédatif).",
    "marocNoms": [
      {
        "marque": "Toplexil",
        "labo": "Sanofi",
        "presentation": "Sirop, flacon 150 mL",
        "prix": "≈ 35-50 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "sirop-plantes-expectorant",
    "dci": "Association de plantes à visée expectorante (sirop à base de plantes)",
    "classe": "Expectorant / antitussif d'origine végétale",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Extraits végétaux (thym, plantain, etc. selon formule) aux propriétés expectorantes et adoucissantes des voies respiratoires ; mécanisme d'action non standardisé, effet essentiellement symptomatique.",
    "indications": [
      "Toux avec encombrement, toux d'irritation légère"
    ],
    "contreIndications": [
      "Selon la formule (vérifier notice) ; en général grossesse/allaitement par prudence"
    ],
    "remarques": "Efficacité clinique peu démontrée par des études robustes ; usage traditionnel.",
    "marocNoms": [
      {
        "marque": "Zecuf",
        "labo": "Pharma 5 (ou équivalent)",
        "presentation": "Sirop, flacon",
        "prix": "≈ 30-45 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "dextromethorphane",
    "dci": "Dextrométhorphane",
    "classe": "Antitussif d'action centrale (non opiacé, non morphinique)",
    "specialite": "Pneumologie / ORL",
    "mecanisme": "Agit sur le centre bulbaire de la toux en élevant le seuil de déclenchement du réflexe tussigène, sans effet analgésique ni dépresseur respiratoire notable aux doses usuelles.",
    "indications": [
      "Toux sèche non productive gênante"
    ],
    "contreIndications": [
      "Toux productive/grasse (contre-indication logique, risque d'encombrement)",
      "Association aux IMAO",
      "Insuffisance respiratoire sévère",
      "Enfant selon l'âge et la forme (vérifier notice)"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Bronchocalm",
        "labo": "Cooper Pharma",
        "presentation": "Sirop, flacon 150 mL",
        "prix": "≈ 30-45 MAD (indicatif)"
      },
      {
        "marque": "AKINDEX SIROP ADULTE",
        "labo": "",
        "presentation": "SIROP 0.133 G",
        "prix": "≈ 31.5 MAD"
      },
      {
        "marque": "DRILL TOUX SÈCHE AD.",
        "labo": "",
        "presentation": "SIROP 15 MG",
        "prix": "≈ 25 MAD"
      },
      {
        "marque": "AKINDEX SIROP ENFANT",
        "labo": "",
        "presentation": "SIROP 0.1 G",
        "prix": "≈ 19.4 MAD"
      },
      {
        "marque": "DRILL TOUX SÈCHE ENF.",
        "labo": "",
        "presentation": "SIROP 5 MG",
        "prix": "≈ 16.3 MAD"
      }
    ]
  },
  {
    "id": "neomycine-polymyxine-nystatine",
    "dci": "Néomycine + Polymyxine B + Nystatine",
    "classe": "Antibiotique + antifongique à usage gynécologique local",
    "specialite": "Gynécologie",
    "mecanisme": "Association d'antibiotiques (néomycine : aminoside ; polymyxine B : polypeptide) actifs sur de nombreux Gram+/Gram- et d'un antifongique (nystatine) actif sur Candida, pour traiter les infections vaginales mixtes.",
    "indications": [
      "Infections génitales basses (vaginites bactériennes et/ou mycosiques)"
    ],
    "contreIndications": [
      "Allergie aux aminosides",
      "Allergie à l'arachide/soja (excipient huile de soja)",
      "Utilisation concomitante de préservatif ou diaphragme en latex (l'excipient l'endommage)"
    ],
    "remarques": "Traitement local par voie vaginale, en général 12 jours (1 ovule/soir).",
    "marocNoms": [
      {
        "marque": "Polygynax",
        "labo": "Innotech/Besins",
        "presentation": "Capsules vaginales, boîte de 6/12",
        "prix": "≈ 60-90 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "econazole",
    "dci": "Éconazole",
    "classe": "Antifongique imidazolé local",
    "specialite": "Gynécologie / Dermatologie",
    "mecanisme": "Inhibe la synthèse de l'ergostérol, constituant essentiel de la membrane fongique, altérant sa perméabilité et entraînant la mort du champignon (Candida, dermatophytes, certains Gram+).",
    "indications": [
      "Mycoses vaginales (candidose) - ovule",
      "Mycoses cutanées : intertrigo, dermatophyties, pityriasis versicolor - crème"
    ],
    "contreIndications": [
      "Allergie aux imidazolés"
    ],
    "remarques": "Existe en ovule LP (dose unique) ou crème selon l'indication.",
    "marocNoms": [
      {
        "marque": "Ecovar / Gyno-Pevaryl (ovule)",
        "labo": "Salem/Janssen",
        "presentation": "Ovule LP 150 mg",
        "prix": "≈ 40-60 MAD (indicatif)"
      },
      {
        "marque": "Phanazol 1% (crème)",
        "labo": "générique",
        "presentation": "Tube 30 g",
        "prix": "≈ 25-35 MAD (indicatif)"
      },
      {
        "marque": "MYCODERME 150 MG",
        "labo": "",
        "presentation": "OVULE 150 MG",
        "prix": "≈ 38 MAD"
      },
      {
        "marque": "PEVAGINE",
        "labo": "",
        "presentation": "OVULE 150 MG",
        "prix": "≈ 51.5 MAD"
      },
      {
        "marque": "MYCODERME 1%",
        "labo": "",
        "presentation": "CREME 1 %",
        "prix": "≈ 36.7 MAD"
      },
      {
        "marque": "GYNO-PEVARYL LP",
        "labo": "",
        "presentation": "OVULE LP 150 MG",
        "prix": "≈ 57.9 MAD"
      },
      {
        "marque": "FUNGILYSE",
        "labo": "",
        "presentation": "CREME 1 %",
        "prix": "≈ 30.5 MAD"
      }
    ]
  },
  {
    "id": "ciprofloxacine",
    "dci": "Ciprofloxacine",
    "classe": "Antibiotique fluoroquinolone",
    "specialite": "Urologie / Gynécologie",
    "mecanisme": "Inhibe l'ADN-gyrase (topo-isomérase II) et la topo-isomérase IV bactériennes, bloquant la réplication de l'ADN bactérien, effet bactéricide, bonne diffusion urinaire et prostatique.",
    "indications": [
      "Infections urinaires basses et hautes (pyélonéphrite)",
      "Infections génitales hautes (associée à d'autres antibiotiques)",
      "Infections digestives à germes sensibles"
    ],
    "contreIndications": [
      "Allergie aux quinolones",
      "Allaitement",
      "Enfant/adolescent en croissance (sauf indication spécifique)",
      "Antécédent de tendinopathie liée aux fluoroquinolones",
      "Association avec certains allongeurs du QT"
    ],
    "remarques": "Risque de tendinopathie/rupture tendineuse et de photosensibilisation ; restriction d'usage aux infections où les alternatives ne conviennent pas (recommandations récentes de pharmacovigilance).",
    "marocNoms": [
      {
        "marque": "Ciprolon 500 mg",
        "labo": "Sothema",
        "presentation": "Comprimés pelliculés, boîte de 10",
        "prix": "≈ 35-55 MAD (indicatif)"
      },
      {
        "marque": "Quinox 500 mg",
        "labo": "Pharma 5",
        "presentation": "Comprimés",
        "prix": "≈ 30-50 MAD (indicatif)"
      },
      {
        "marque": "CIPRO LP 500 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE LP 500 MG",
        "prix": "≈ 60 MAD"
      },
      {
        "marque": "CIFLOXINE",
        "labo": "",
        "presentation": "COMPRIME ENROBE GASTRO-RESISTANT 500 MG",
        "prix": "≈ 120 MAD"
      },
      {
        "marque": "CIPROFLOXACINE WIN 250 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 250 MG",
        "prix": "≈ 63.4 MAD"
      },
      {
        "marque": "CIPROFLOXACINE MYLAN 200 MG/100 ML",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 200 MG",
        "prix": "≈ 854 MAD"
      },
      {
        "marque": "CIPROXINE",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 100 MG",
        "prix": "≈ 253 MAD"
      },
      {
        "marque": "ALFAPROXINE",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 36 MAD"
      },
      {
        "marque": "CILOXAN",
        "labo": "",
        "presentation": "POMMADE OPHTALMIQUE 0.3 %",
        "prix": "≈ 60 MAD"
      },
      {
        "marque": "SEPCEN 250 MG",
        "labo": "",
        "presentation": "COMPRIME 250 MG",
        "prix": "≈ 118.2 MAD"
      },
      {
        "marque": "SPECTRUM",
        "labo": "",
        "presentation": "COLLYRE 0.3 %",
        "prix": "≈ 33 MAD"
      },
      {
        "marque": "FLONOX",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 250 MG",
        "prix": "≈ 43.2 MAD"
      },
      {
        "marque": "CATEX",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 250 MG",
        "prix": "≈ 85 MAD"
      },
      {
        "marque": "GIROFLOX",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 250 MG",
        "prix": "≈ 90 MAD"
      },
      {
        "marque": "MEGAFLOX IV",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 200 MG",
        "prix": "≈ 151 MAD"
      },
      {
        "marque": "SPECTRUM 500",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 89 MAD"
      },
      {
        "marque": "SEPCEN 500 MG",
        "labo": "",
        "presentation": "COMPRIME 500 MG",
        "prix": "≈ 210 MAD"
      },
      {
        "marque": "CINABAC",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 80 MAD"
      },
      {
        "marque": "CIPROFLOXACINE MYLAN 400 MG/200 ML",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 400 MG",
        "prix": "≈ 1.891 MAD"
      },
      {
        "marque": "FLOCIP",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 79.5 MAD"
      },
      {
        "marque": "SPECTRUM 250",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 250 MG",
        "prix": "≈ 55 MAD"
      },
      {
        "marque": "BACTALL",
        "labo": "",
        "presentation": "COMPRIME ENROBE 250 MG",
        "prix": "≈ 63 MAD"
      },
      {
        "marque": "CIPROFLOXACINE WIN 500 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 103.8 MAD"
      },
      {
        "marque": "CIPRO LP 1 G",
        "labo": "",
        "presentation": "COMPRIME PELLICULE LP 506.0 MG",
        "prix": "≈ 232.8 MAD"
      },
      {
        "marque": "NEOCIP",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 110 MAD"
      },
      {
        "marque": "TMS 500 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 40 MAD"
      },
      {
        "marque": "MEGAFLOX IST",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 38 MAD"
      },
      {
        "marque": "MEXINE 250 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 250 MG",
        "prix": "≈ 72 MAD"
      },
      {
        "marque": "ARES",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 72.2 MAD"
      },
      {
        "marque": "CIPROXINE MONODOSE",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 39 MAD"
      },
      {
        "marque": "SPECTRUM G",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 40 MAD"
      },
      {
        "marque": "CIPROFLOXACINE GT",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 200 MG",
        "prix": "≈ 143 MAD"
      },
      {
        "marque": "ICIN 0.3 %",
        "labo": "",
        "presentation": "COLLYRE 0.3 %",
        "prix": "≈ 27.5 MAD"
      },
      {
        "marque": "MEXINE 500 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 144 MAD"
      },
      {
        "marque": "MEXINE 750 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 750 MG",
        "prix": "≈ 135 MAD"
      },
      {
        "marque": "SPECTRUM 750",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 750 MG",
        "prix": "≈ 267 MAD"
      },
      {
        "marque": "SEPCEN 750 MG",
        "labo": "",
        "presentation": "COMPRIME 750 MG",
        "prix": "≈ 361 MAD"
      }
    ]
  },
  {
    "id": "norgestimate-ethinylestradiol",
    "dci": "Norgestimate + Éthinylestradiol",
    "classe": "Contraceptif oral œstroprogestatif combiné (2e génération)",
    "specialite": "Gynécologie",
    "mecanisme": "Bloque l'ovulation par rétrocontrôle négatif sur l'axe hypothalamo-hypophysaire (inhibition FSH/LH), épaissit la glaire cervicale et modifie l'endomètre, empêchant fécondation et nidation.",
    "indications": [
      "Contraception hormonale orale"
    ],
    "contreIndications": [
      "Antécédent ou risque thrombo-embolique veineux ou artériel",
      "Migraine avec aura",
      "Tabagisme >35 ans",
      "Cancer hormono-dépendant (sein)",
      "Affection hépatique sévère"
    ],
    "remarques": "1 comprimé/jour à heure fixe pendant 21 jours puis arrêt de 7 jours (ou schéma continu selon la présentation).",
    "marocNoms": [
      {
        "marque": "Cilest",
        "labo": "Janssen",
        "presentation": "Plaquette de 21 comprimés",
        "prix": "≈ 45-70 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "desogestrel",
    "dci": "Désogestrel",
    "classe": "Contraceptif oral progestatif pur (microprogestatif)",
    "specialite": "Gynécologie",
    "mecanisme": "Inhibe l'ovulation (contrairement aux anciens microprogestatifs) et épaissit la glaire cervicale ; alternative en cas de contre-indication aux œstrogènes.",
    "indications": [
      "Contraception hormonale, notamment si œstrogènes contre-indiqués (allaitement, risque thrombo-embolique, tabagisme après 35 ans...)"
    ],
    "contreIndications": [
      "Accident thromboembolique veineux évolutif",
      "Hépatite ou antécédent récent d'hépatite",
      "Cancer hormono-dépendant",
      "Saignements génitaux non expliqués",
      "Association au millepertuis (diminue l'efficacité contraceptive)"
    ],
    "remarques": "Prise en continu, sans interruption, à heure fixe (marge de tolérance de seulement 12h, contrairement aux œstroprogestatifs).",
    "marocNoms": [
      {
        "marque": "Cerazette",
        "labo": "MSD/Organon",
        "presentation": "Plaquette de 28 comprimés",
        "prix": "≈ 60-90 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "fer-acide-folique",
    "dci": "Fer (hydroxyde ferrique polymaltosé) + Acide folique",
    "classe": "Antianémique (supplémentation martiale et vitaminique)",
    "specialite": "Gynécologie / Hématologie",
    "mecanisme": "Apporte le fer nécessaire à la synthèse de l'hémoglobine et l'acide folique (vitamine B9) nécessaire à la synthèse de l'ADN et à l'érythropoïèse, corrigeant/prévenant l'anémie ferriprive et la carence en folates (notamment en grossesse).",
    "indications": [
      "Prévention et traitement de la carence martiale et folique, notamment pendant la grossesse"
    ],
    "contreIndications": [
      "Surcharge en fer (hémochromatose)",
      "Anémie non ferriprive (ex. anémie hémolytique)",
      "Phénylcétonurie (comprimés à sucer contenant de l'aspartam)"
    ],
    "remarques": "Peut colorer les selles en noir (normal) ; prendre à distance du thé/café qui réduisent l'absorption du fer.",
    "marocNoms": [
      {
        "marque": "Selofer Fol",
        "labo": "AIRE",
        "presentation": "Comprimés à sucer, boîte de 30",
        "prix": "≈ 30-45 MAD (indicatif)"
      },
      {
        "marque": "Tardyferon B9",
        "labo": "Pierre Fabre",
        "presentation": "Comprimés",
        "prix": "≈ 35-50 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "nitroxoline",
    "dci": "Nitroxoline",
    "classe": "Antibactérien/antifongique urinaire (8-hydroxyquinoléine)",
    "specialite": "Urologie",
    "mecanisme": "Chélateur de cations métalliques (Mg2+, Fe2+) nécessaires à certaines enzymes bactériennes/fongiques, exclusivement concentré dans les urines, actif sur de nombreux germes urinaires et Candida.",
    "indications": [
      "Infections urinaires basses non compliquées (cystite)"
    ],
    "contreIndications": [
      "Insuffisance rénale sévère (clairance créatinine <20 mL/min)"
    ],
    "remarques": "Peut colorer les urines en jaune-safran.",
    "marocNoms": [
      {
        "marque": "Naxolin 100 mg",
        "labo": "Nova Argentia/générique",
        "presentation": "Comprimés enrobés, boîte de 50",
        "prix": "≈ 30-45 MAD (indicatif)"
      },
      {
        "marque": "NIBIOL",
        "labo": "",
        "presentation": "COMPRIME ENROBE 100 MG",
        "prix": "≈ 24.8 MAD"
      }
    ]
  },
  {
    "id": "cefixime",
    "dci": "Céfixime",
    "classe": "Antibiotique céphalosporine de 3e génération orale",
    "specialite": "Urologie / Pneumologie / ORL",
    "mecanisme": "Inhibe la synthèse de la paroi bactérienne par fixation aux protéines liant la pénicilline (PLP), spectre élargi sur Gram-négatifs (dont E. coli), stable vis-à-vis de nombreuses bêta-lactamases.",
    "indications": [
      "Infections urogénitales (cystite, en 2e intention/selon antibiogramme)",
      "Otites et sinusites aiguës",
      "Surinfections bronchiques"
    ],
    "contreIndications": [
      "Allergie aux bêta-lactamines",
      "Enfant de moins de 6 mois/12 ans selon la forme (vérifier notice)"
    ],
    "remarques": "Antibiotique à utiliser sur preuve/antibiogramme, réservé en 2e intention pour préserver son efficacité (recommandations d'antibiothérapie raisonnée).",
    "marocNoms": [
      {
        "marque": "Oroken 200 mg",
        "labo": "Sanofi",
        "presentation": "Comprimés pelliculés, boîte de 8",
        "prix": "≈ 90-130 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "ketoprofene",
    "dci": "Kétoprofène",
    "classe": "Anti-inflammatoire non stéroïdien (AINS, dérivé de l'acide propionique)",
    "specialite": "Urologie / Douleur / Locomoteur",
    "mecanisme": "Inhibe de façon non sélective les cyclo-oxygénases COX-1 et COX-2, réduisant la synthèse des prostaglandines pro-inflammatoires, effet antalgique, antipyrétique et anti-inflammatoire.",
    "indications": [
      "Colique néphrétique (voie IM/IV)",
      "Douleurs inflammatoires aiguës : lombalgie, sciatique, poussée de rhumatisme",
      "Dysménorrhées"
    ],
    "contreIndications": [
      "Antécédent d'allergie/asthme induit par un AINS/aspirine",
      "Ulcère gastroduodénal évolutif ou antécédent d'hémorragie digestive sous AINS",
      "Insuffisance rénale, hépatique ou cardiaque sévère",
      "Grossesse à partir du 6e mois",
      "Association aux anticoagulants (voie IM)"
    ],
    "remarques": "Toujours à la dose minimale efficace, la plus courte durée possible ; protection gastrique si terrain à risque.",
    "marocNoms": [
      {
        "marque": "Profenid",
        "labo": "Sanofi",
        "presentation": "Ampoules IM 100 mg, gélules LP 100/200 mg",
        "prix": "≈ 20-40 MAD/ampoule (indicatif)"
      },
      {
        "marque": "KETUM 2.5 %",
        "labo": "",
        "presentation": "GEL 2.5 %",
        "prix": "≈ 30.6 MAD"
      },
      {
        "marque": "PROFENID I.M",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 100 MG",
        "prix": "≈ 54.1 MAD"
      },
      {
        "marque": "FLEXEN",
        "labo": "",
        "presentation": "SUPPOSITOIRE 100 MG",
        "prix": "≈ 31.8 MAD"
      },
      {
        "marque": "KETOFLEX",
        "labo": "",
        "presentation": "GELULE 50 MG",
        "prix": "≈ 24.5 MAD"
      },
      {
        "marque": "BI-PROFENID",
        "labo": "",
        "presentation": "COMPRIME SECABLE 150 MG",
        "prix": "≈ 92.5 MAD"
      },
      {
        "marque": "PROFENID LP",
        "labo": "",
        "presentation": "COMPRIME LP 200 MG",
        "prix": "≈ 84.5 MAD"
      },
      {
        "marque": "FLEXEN IV",
        "labo": "",
        "presentation": "POUDRE POUR USAGE PARENTERAL 100 MG",
        "prix": "≈ 56.6 MAD"
      },
      {
        "marque": "ORUVAIL",
        "labo": "",
        "presentation": "GELULE LP 200 MG",
        "prix": "≈ 75 MAD"
      },
      {
        "marque": "KETALGIC LP 100 MG",
        "labo": "",
        "presentation": "GELULE LP 100 MG",
        "prix": "≈ 42 MAD"
      },
      {
        "marque": "KETALGIC LP 200 MG",
        "labo": "",
        "presentation": "GELULE LP 200 MG",
        "prix": "≈ 71 MAD"
      },
      {
        "marque": "TOPREC",
        "labo": "",
        "presentation": "COMPRIME 25 MG",
        "prix": "≈ 29.7 MAD"
      },
      {
        "marque": "FLEXEN IM",
        "labo": "",
        "presentation": "POUDRE POUR SOLUTION INJECTABLE 100 MG",
        "prix": "≈ 56.6 MAD"
      }
    ]
  },
  {
    "id": "gentamicine",
    "dci": "Gentamicine",
    "classe": "Antibiotique aminoside",
    "specialite": "Urologie",
    "mecanisme": "Se lie de façon irréversible à la sous-unité ribosomale 30S bactérienne, entraînant des erreurs de lecture de l'ARNm et blocage de la synthèse protéique ; effet bactéricide concentration-dépendant, actif surtout sur les Gram-négatifs aérobies.",
    "indications": [
      "Pyélonéphrite (association), infections urinaires compliquées",
      "Endocardites, méningites, infections ostéo-articulaires, listériose (associations)"
    ],
    "contreIndications": [
      "Allergie aux aminosides",
      "Insuffisance rénale (nécessite adaptation stricte des doses)",
      "Myasthénie",
      "Association à d'autres aminosides ou néphro/ototoxiques"
    ],
    "remarques": "Nécessite surveillance de la fonction rénale et des taux sériques (risque néphrotoxique et ototoxique) ; utilisation courte (2-5 jours en association).",
    "marocNoms": [
      {
        "marque": "Gentaxyn 80 mg/2 mL",
        "labo": "générique",
        "presentation": "Ampoules injectables IM/IV, boîte de 3",
        "prix": "≈ 15-30 MAD (indicatif)"
      },
      {
        "marque": "GENTAGAM 120",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 120 MG",
        "prix": "≈ 15.8 MAD"
      },
      {
        "marque": "GENTOSYL",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 40 MG",
        "prix": "≈ 12.8 MAD"
      },
      {
        "marque": "GENTAMICINE LLORENTE",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 120 MG",
        "prix": "≈ 111.9 MAD"
      },
      {
        "marque": "GENTAMEN 10",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 10 MG",
        "prix": "≈ 6.7 MAD"
      },
      {
        "marque": "GENTAMEN 80",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 80 MG",
        "prix": "≈ 15.9 MAD"
      },
      {
        "marque": "GENTAMICINE CHAUVIN COLLYRE",
        "labo": "",
        "presentation": "COLLYRE 0.3 %",
        "prix": "≈ 26.3 MAD"
      },
      {
        "marque": "GENTAMICINE POMMADE",
        "labo": "",
        "presentation": "POMMADE OPHTALMIQUE 0.3 %",
        "prix": "≈ 24.9 MAD"
      },
      {
        "marque": "GENTAMEN 160",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 160 MG",
        "prix": "≈ 26.5 MAD"
      },
      {
        "marque": "GENTALLINE",
        "labo": "",
        "presentation": "COLLYRE 0.3 %",
        "prix": "≈ 25.6 MAD"
      },
      {
        "marque": "RIBOMICIN",
        "labo": "",
        "presentation": "COLLYRE 0.3 %",
        "prix": "≈ 21.55 MAD"
      },
      {
        "marque": "GENTAGAM 160",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 160 MG",
        "prix": "≈ 92.8 MAD"
      },
      {
        "marque": "GENTAMEN 120",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 120 MG",
        "prix": "≈ 90 MAD"
      },
      {
        "marque": "GENTAGAM 80",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 80 MG",
        "prix": "≈ 61.2 MAD"
      },
      {
        "marque": "GENTAGAM 40",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 40 MG",
        "prix": "≈ 9.6 MAD"
      },
      {
        "marque": "GENTAGAM 10",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 10 MG",
        "prix": "≈ 6.5 MAD"
      },
      {
        "marque": "GENTAMICIN-POS",
        "labo": "",
        "presentation": "COLLYRE 5 MG",
        "prix": "≈ 26.3 MAD"
      },
      {
        "marque": "GENTAMEN 40",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 40 MG",
        "prix": "≈ 11.1 MAD"
      }
    ]
  },
  {
    "id": "tramadol-paracetamol",
    "dci": "Tramadol + Paracétamol",
    "classe": "Antalgique de palier II (association opioïde faible + non opioïde)",
    "specialite": "Douleur",
    "mecanisme": "Le tramadol est un agoniste faible des récepteurs opioïdes mu et inhibe la recapture de la sérotonine/noradrénaline (double action) ; le paracétamol agit par inhibition centrale de la COX et modulation du système sérotoninergique descendant ; effet synergique antalgique.",
    "indications": [
      "Douleurs modérées à intenses ne répondant pas aux antalgiques de palier I seuls"
    ],
    "contreIndications": [
      "Insuffisance respiratoire sévère",
      "Épilepsie non contrôlée",
      "Intoxication aiguë par l'alcool, hypnotiques, opioïdes",
      "Association aux IMAO",
      "Insuffisance hépatique sévère (paracétamol)"
    ],
    "remarques": "Risque de somnolence, nausées, constipation, et de dépendance/tolérance à long terme.",
    "marocNoms": [
      {
        "marque": "Xamadol",
        "labo": "générique",
        "presentation": "Comprimés 37,5 mg/325 mg, boîte de 20",
        "prix": "≈ 35-55 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "tramadol",
    "dci": "Tramadol",
    "classe": "Antalgique opioïde faible (palier II)",
    "specialite": "Douleur",
    "mecanisme": "Agoniste faible des récepteurs opioïdes mu associé à une inhibition de la recapture de sérotonine/noradrénaline, renforçant les voies inhibitrices descendantes de la douleur.",
    "indications": [
      "Douleurs modérées à intenses de l'adulte"
    ],
    "contreIndications": [
      "Intolérance aux opiacés",
      "Intoxication aiguë par alcool/sédatifs/opioïdes",
      "Insuffisance respiratoire sévère",
      "Épilepsie non contrôlée",
      "Enfant de moins de 15 ans (voie orale, selon forme)",
      "Association aux IMAO"
    ],
    "remarques": "Stupéfiant à prescription réglementée dans de nombreux pays ; risque de dépendance et de syndrome de sevrage.",
    "marocNoms": [
      {
        "marque": "Tramadis / Topalgic",
        "labo": "générique/Grünenthal",
        "presentation": "Gélules 50 mg, suppositoires",
        "prix": "≈ 25-45 MAD (indicatif)"
      },
      {
        "marque": "TREMADOL",
        "labo": "",
        "presentation": "COMPRIME 50 MG",
        "prix": "≈ 44 MAD"
      },
      {
        "marque": "NOMADOL",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 50 MG",
        "prix": "≈ 42.1 MAD"
      },
      {
        "marque": "NOMADOL 100 MG/2ML",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE IV 100 MG",
        "prix": "≈ 37.5 MAD"
      },
      {
        "marque": "TRAMIUM 100 MG",
        "labo": "",
        "presentation": "GELULE LP 100 MG",
        "prix": "≈ 92 MAD"
      },
      {
        "marque": "TRIADOL",
        "labo": "",
        "presentation": "GELULE 50 MG",
        "prix": "≈ 60.1 MAD"
      },
      {
        "marque": "TRAMAL",
        "labo": "",
        "presentation": "GELULE 50 MG",
        "prix": "≈ 25 MAD"
      },
      {
        "marque": "TRAMADOL NORMON 50 MG",
        "labo": "",
        "presentation": "GELULE 50 MG",
        "prix": "≈ 28.1 MAD"
      },
      {
        "marque": "TRAMIUM150MG",
        "labo": "",
        "presentation": "GELULE LP 150 MG",
        "prix": "≈ 61 MAD"
      },
      {
        "marque": "TRAMIUM 200MG",
        "labo": "",
        "presentation": "GELULE LP 200 MG",
        "prix": "≈ 83 MAD"
      }
    ]
  },
  {
    "id": "acetylsalicylate-lysine",
    "dci": "Acétylsalicylate de DL-lysine (équivalent aspirine)",
    "classe": "Antalgique - antipyrétique - anti-inflammatoire - antiagrégant plaquettaire (salicylé)",
    "specialite": "Douleur / Cardiologie",
    "mecanisme": "Inhibe de façon irréversible la cyclo-oxygénase (COX-1 et COX-2), bloquant la synthèse des prostaglandines (effet antalgique/antipyrétique/anti-inflammatoire) et du thromboxane A2 plaquettaire (effet antiagrégant, irréversible pour la durée de vie de la plaquette).",
    "indications": [
      "Douleurs légères à modérées, fièvre",
      "Prévention cardiovasculaire secondaire à faible dose (75-160 mg/j)"
    ],
    "contreIndications": [
      "Allergie aux AINS/salicylés, antécédent d'asthme induit par l'aspirine",
      "Ulcère gastroduodénal évolutif",
      "Risque hémorragique",
      "Insuffisance hépatique, rénale ou cardiaque sévère",
      "Grossesse à partir du 6e mois",
      "Enfant/adolescent avec infection virale (risque de syndrome de Reye)"
    ],
    "remarques": "La forme lysine est mieux tolérée sur le plan gastrique et d'action plus rapide (soluble) que l'acide acétylsalicylique simple.",
    "marocNoms": [
      {
        "marque": "Aspégic (nourrissons/adulte)",
        "labo": "Sanofi",
        "presentation": "Sachets-doses 100/250/500/1000 mg",
        "prix": "≈ 20-35 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "ibuprofene",
    "dci": "Ibuprofène",
    "classe": "AINS (dérivé de l'acide propionique)",
    "specialite": "Douleur / Neurologie / Locomoteur",
    "mecanisme": "Inhibe de façon réversible et non sélective les cyclo-oxygénases COX-1/COX-2, diminuant la production de prostaglandines responsables de la douleur, de l'inflammation et de la fièvre.",
    "indications": [
      "Douleurs légères à modérées : céphalées, dysménorrhées, douleurs dentaires",
      "Fièvre",
      "Douleurs inflammatoires : entorses, tendinites, arthrose (dosages plus élevés)"
    ],
    "contreIndications": [
      "Antécédent d'allergie/asthme induit par un AINS/aspirine",
      "Ulcère gastroduodénal évolutif ou antécédent de saignement digestif sous AINS",
      "Insuffisance cardiaque, hépatique ou rénale sévère",
      "Grossesse à partir du 6e mois (contre-indication formelle) et déconseillé avant",
      "Association à un autre AINS (y compris aspirine à dose anti-inflammatoire)"
    ],
    "remarques": "AINS de référence en vente libre à dose antalgique ; toujours à la dose minimale efficace la plus courte possible.",
    "marocNoms": [
      {
        "marque": "Ibuprofène Beker / Advil",
        "labo": "Beker/Pfizer",
        "presentation": "Comprimés 200/400 mg",
        "prix": "≈ 20-35 MAD (indicatif)"
      },
      {
        "marque": "ALGANTIL",
        "labo": "",
        "presentation": "COMPRIME ENROBE 200 MG",
        "prix": "≈ 19.7 MAD"
      },
      {
        "marque": "IBUPHIL",
        "labo": "",
        "presentation": "SIROP 2 %",
        "prix": "≈ 16.5 MAD"
      },
      {
        "marque": "ANALGYL",
        "labo": "",
        "presentation": "COMPRIME ENROBE 200 MG",
        "prix": "≈ 17.9 MAD"
      },
      {
        "marque": "DOLFENE",
        "labo": "",
        "presentation": "GELULE 300 MG",
        "prix": "≈ 34.1 MAD"
      },
      {
        "marque": "BRUFEN",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 2 %",
        "prix": "≈ 22.5 MAD"
      },
      {
        "marque": "IBUMAC 300 MG LP",
        "labo": "",
        "presentation": "GELULE LP 300 MG",
        "prix": "≈ 42 MAD"
      },
      {
        "marque": "NURODOL",
        "labo": "",
        "presentation": "COMPRIME ENROBE 200 MG",
        "prix": "≈ 17 MAD"
      },
      {
        "marque": "AGIFENE",
        "labo": "",
        "presentation": "GEL 5 %",
        "prix": "≈ 38.8 MAD"
      },
      {
        "marque": "ANTARENE 20MG/ML",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 2 %",
        "prix": "≈ 17 MAD"
      },
      {
        "marque": "DOLGIT",
        "labo": "",
        "presentation": "CREME 5 %",
        "prix": "≈ 44.4 MAD"
      },
      {
        "marque": "TRIFENE",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 2 %",
        "prix": "≈ 23.5 MAD"
      },
      {
        "marque": "ALGOFENE 20 MG/ML",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 100 MG",
        "prix": "≈ 17 MAD"
      },
      {
        "marque": "INTRALGIS SUSPENSION PEDIATRIQUE",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 2 %",
        "prix": "≈ 22 MAD"
      },
      {
        "marque": "MAXIPENE",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 2 %",
        "prix": "≈ 22.5 MAD"
      },
      {
        "marque": "NURODOL 400 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 400 MG",
        "prix": "≈ 30 MAD"
      },
      {
        "marque": "IBUMAC 100 MG/ 5 ML",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 100 MG",
        "prix": "≈ 19 MAD"
      }
    ]
  },
  {
    "id": "paracetamol",
    "dci": "Paracétamol",
    "classe": "Antalgique - antipyrétique (analgésique non opioïde)",
    "specialite": "Douleur / Pneumologie",
    "mecanisme": "Mécanisme non totalement élucidé : inhibition centrale de la cyclo-oxygénase (préférentiellement au niveau du SNC) et modulation du système sérotoninergique descendant de la douleur, sans effet anti-inflammatoire périphérique significatif.",
    "indications": [
      "Douleurs légères à modérées, fièvre (1re intention chez l'adulte et l'enfant)"
    ],
    "contreIndications": [
      "Insuffisance hépatocellulaire sévère",
      "Phénylcétonurie (formes contenant de l'aspartam)"
    ],
    "remarques": "Respecter la dose maximale (3-4 g/j adulte) : risque d'hépatotoxicité sévère en cas de surdosage.",
    "marocNoms": [
      {
        "marque": "Panadol / Doliprane / Dolko",
        "labo": "GSK/Sanofi/Cooper Pharma",
        "presentation": "Comprimés 500 mg/1g, sachets, sirop",
        "prix": "≈ 10-25 MAD (indicatif)"
      },
      {
        "marque": "ANDOL",
        "labo": "",
        "presentation": "COMPRIME 500 MG",
        "prix": "≈ 10 MAD"
      },
      {
        "marque": "GELUPRANE",
        "labo": "",
        "presentation": "GELULE 500 MG",
        "prix": "≈ 16.6 MAD"
      },
      {
        "marque": "CETAMYL",
        "labo": "",
        "presentation": "POUDRE POUR SOLUTION BUVABLE 125 MG",
        "prix": "≈ 11.2 MAD"
      },
      {
        "marque": "PARANTAL",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 500 MG",
        "prix": "≈ 18.7 MAD"
      },
      {
        "marque": "CLARADOL",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 500 MG",
        "prix": "≈ 17.1 MAD"
      },
      {
        "marque": "EXPANDOL",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 500 MG",
        "prix": "≈ 14.5 MAD"
      },
      {
        "marque": "EFFERALGAN",
        "labo": "",
        "presentation": "COMPRIME EFFERVESCENT 500 MG",
        "prix": "≈ 15.9 MAD"
      },
      {
        "marque": "PARANTAL 3%",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 3 %",
        "prix": "≈ 17.5 MAD"
      },
      {
        "marque": "NOFEBRIL",
        "labo": "",
        "presentation": "COMPRIME SECABLE 500 MG",
        "prix": "≈ 7 MAD"
      },
      {
        "marque": "PERFALGAN 10 MG/ML ADULTE",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 1 G",
        "prix": "≈ 361 MAD"
      },
      {
        "marque": "CALPOL",
        "labo": "",
        "presentation": "COMPRIME SECABLE 500 MG",
        "prix": "≈ 10.3 MAD"
      },
      {
        "marque": "DOLMAX F.T. 500",
        "labo": "",
        "presentation": "COMPRIME ORODISPERSIBLE 500 MG",
        "prix": "≈ 16 MAD"
      },
      {
        "marque": "EFDOL",
        "labo": "",
        "presentation": "SUPPOSITOIRE 200 MG",
        "prix": "≈ 10.2 MAD"
      },
      {
        "marque": "PARANTAL 300 MG",
        "labo": "",
        "presentation": "GRANULE 300 MG",
        "prix": "≈ 16.5 MAD"
      },
      {
        "marque": "PARACETAL",
        "labo": "",
        "presentation": "COMPRIME SECABLE 500 MG",
        "prix": "≈ 11.7 MAD"
      },
      {
        "marque": "DOLMAX F.T. 125",
        "labo": "",
        "presentation": "COMPRIME ORODISPERSIBLE 125 MG",
        "prix": "≈ 14 MAD"
      },
      {
        "marque": "PERFALGAN 10 MG/ML NOURRISSONS ET ENFANT",
        "labo": "",
        "presentation": "SOLUTION POUR PERFUSION 500 MG",
        "prix": "≈ 278 MAD"
      },
      {
        "marque": "CALPOL SIX PLUS",
        "labo": "",
        "presentation": "SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 23.8 MAD"
      },
      {
        "marque": "DOLI PEDIATRIQUE",
        "labo": "",
        "presentation": "SOLUTION BUVABLE 3 %",
        "prix": "≈ 17.5 MAD"
      },
      {
        "marque": "DOLOSTOP",
        "labo": "",
        "presentation": "COMPRIME 500 MG",
        "prix": "≈ 10.2 MAD"
      },
      {
        "marque": "DOLMAX F.T. 250",
        "labo": "",
        "presentation": "COMPRIME ORODISPERSIBLE 250 MG",
        "prix": "≈ 15 MAD"
      }
    ]
  },
  {
    "id": "captopril",
    "dci": "Captopril",
    "classe": "Inhibiteur de l'enzyme de conversion de l'angiotensine (IEC)",
    "specialite": "Cardiologie",
    "mecanisme": "Inhibe l'enzyme de conversion transformant l'angiotensine I en angiotensine II (puissant vasoconstricteur) et réduit la dégradation de la bradykinine (vasodilatatrice) ; résultat : vasodilatation, baisse des résistances périphériques et de la pression artérielle, réduction de la sécrétion d'aldostérone.",
    "indications": [
      "Hypertension artérielle",
      "Insuffisance cardiaque congestive",
      "Post-infarctus du myocarde",
      "Néphropathie diabétique"
    ],
    "contreIndications": [
      "Antécédent d'angio-œdème sous IEC",
      "Sténose bilatérale des artères rénales",
      "Grossesse (à partir du 4e mois, formellement contre-indiqué)",
      "Association aux sartans + aliskiren chez le diabétique/insuffisant rénal"
    ],
    "remarques": "Toux sèche possible (effet classe des IEC, lié à la bradykinine) ; surveiller kaliémie et fonction rénale.",
    "marocNoms": [
      {
        "marque": "Lopril 25/50 mg",
        "labo": "Sanofi/générique",
        "presentation": "Comprimés sécables",
        "prix": "≈ 15-30 MAD (indicatif)"
      },
      {
        "marque": "CAPEN",
        "labo": "",
        "presentation": "COMPRIME 25 MG",
        "prix": "≈ 75 MAD"
      },
      {
        "marque": "HIPOTENSIL",
        "labo": "",
        "presentation": "COMPRIME 50 MG",
        "prix": "≈ 140 MAD"
      },
      {
        "marque": "CONVERTAL",
        "labo": "",
        "presentation": "COMPRIME 50 MG",
        "prix": "≈ 164.2 MAD"
      }
    ]
  },
  {
    "id": "nicardipine",
    "dci": "Nicardipine",
    "classe": "Inhibiteur calcique (dihydropyridine) à tropisme vasculaire",
    "specialite": "Cardiologie",
    "mecanisme": "Bloque sélectivement les canaux calciques voltage-dépendants de type L du muscle lisse vasculaire (peu d'effet sur le myocarde aux doses usuelles), entraînant une vasodilatation artérielle périphérique et coronaire.",
    "indications": [
      "Hypertension artérielle",
      "Prévention des crises d'angor (certaines formes)"
    ],
    "contreIndications": [
      "Infarctus du myocarde de moins d'1 mois",
      "Angor instable",
      "Sténose aortique serrée"
    ],
    "remarques": "Peut provoquer œdèmes des chevilles, céphalées, flush (effet vasodilatateur).",
    "marocNoms": [
      {
        "marque": "Loxen 20 mg (LI) / Loxen LP 50 mg",
        "labo": "Bayer/générique",
        "presentation": "Comprimés",
        "prix": "≈ 25-40 MAD (indicatif)"
      },
      {
        "marque": "ICANAL RETARD",
        "labo": "",
        "presentation": "COMPRIME LP 40 MG",
        "prix": "≈ 140.25 MAD"
      },
      {
        "marque": "LOXEN *",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 5 MG",
        "prix": ""
      }
    ]
  },
  {
    "id": "propranolol",
    "dci": "Propranolol",
    "classe": "Bêta-bloquant non cardiosélectif",
    "specialite": "Cardiologie / Neurologie",
    "mecanisme": "Antagoniste non sélectif des récepteurs bêta-1 (cardiaques : réduit fréquence cardiaque, contractilité et conduction) et bêta-2 (bronchique et vasculaire), diminuant le travail cardiaque et la demande en oxygène du myocarde ; aussi utilisé hors AMM/en traitement de fond de la migraine.",
    "indications": [
      "Hypertension artérielle",
      "Prévention de l'angor et post-infarctus",
      "Certains troubles du rythme cardiaque",
      "Traitement de fond de la migraine et des algies vasculaires de la face",
      "Tremblement essentiel",
      "Manifestations cardiovasculaires de l'hyperthyroïdie"
    ],
    "contreIndications": [
      "Asthme et bronchopneumopathie chronique obstructive (BPCO)",
      "Insuffisance cardiaque non contrôlée, bloc auriculo-ventriculaire de haut degré",
      "Angor de Prinzmetal",
      "Bradycardie sévère (<50/min), hypotension",
      "Phéochromocytome non traité",
      "Artérite/phénomène de Raynaud sévère"
    ],
    "remarques": "Ne jamais arrêter brutalement (risque de rebond hypertensif/angineux) : décroissance progressive.",
    "marocNoms": [
      {
        "marque": "Dideral 40/160 mg",
        "labo": "Sanofi",
        "presentation": "Comprimés, comprimés LP",
        "prix": "≈ 20-40 MAD (indicatif)"
      },
      {
        "marque": "AVLOCAN",
        "labo": "",
        "presentation": "COMPRIME 40 MG",
        "prix": "≈ 30 MAD"
      },
      {
        "marque": "AVLOCARDYL",
        "labo": "",
        "presentation": "COMPRIME SECABLE 40 MG",
        "prix": "≈ 41.8 MAD"
      },
      {
        "marque": "AVLOCARDYL LP",
        "labo": "",
        "presentation": "GELULE LP 160 MG",
        "prix": "≈ 88.2 MAD"
      }
    ]
  },
  {
    "id": "pizotifene",
    "dci": "Pizotifène",
    "classe": "Antimigraineux de fond (antihistaminique/antisérotoninergique)",
    "specialite": "Neurologie",
    "mecanisme": "Antagoniste des récepteurs sérotoninergiques 5-HT2 et histaminiques H1, réduisant la fréquence et l'intensité des crises migraineuses en traitement de fond (mécanisme antimigraineux précis non totalement élucidé).",
    "indications": [
      "Traitement de fond de la migraine (espacement et réduction des crises)"
    ],
    "contreIndications": [
      "Risque de glaucome à angle fermé",
      "Risque de rétention urinaire (adénome prostatique)",
      "Enfant de moins de 12 ans"
    ],
    "remarques": "Effet sédatif et orexigène (prise de poids) fréquents ; introduction progressive des doses.",
    "marocNoms": [
      {
        "marque": "Sanmigran 0,5 mg",
        "labo": "Novartis",
        "presentation": "Comprimés enrobés, boîte de 50",
        "prix": "≈ 45-70 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "eletriptan",
    "dci": "Élétriptan",
    "classe": "Antimigraineux de crise (triptan, agoniste sérotoninergique 5-HT1B/1D)",
    "specialite": "Neurologie",
    "mecanisme": "Agoniste sélectif des récepteurs 5-HT1B/1D, entraînant une vasoconstriction des vaisseaux crâniens dilatés pendant la crise migraineuse et une inhibition de la libération de neuropeptides pro-inflammatoires au niveau trigéminovasculaire.",
    "indications": [
      "Traitement de la crise de migraine (avec ou sans aura)"
    ],
    "contreIndications": [
      "Antécédent d'infarctus du myocarde, cardiopathie ischémique, AVC, artériopathie",
      "HTA non contrôlée",
      "Insuffisance hépatique ou rénale sévère",
      "Association à un autre triptan ou dérivé de l'ergot dans les 24h"
    ],
    "remarques": "À prendre le plus tôt possible dès le début de la crise ; ne traite pas le fond migraineux.",
    "marocNoms": [
      {
        "marque": "Relpax 20/40 mg",
        "labo": "Pfizer",
        "presentation": "Comprimés pelliculés, boîte de 6",
        "prix": "≈ 90-130 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "hydroxyzine",
    "dci": "Hydroxyzine",
    "classe": "Antihistaminique H1 anxiolytique (non benzodiazépinique)",
    "specialite": "Neurologie / Psychiatrie",
    "mecanisme": "Antagoniste H1 avec effet anxiolytique, sédatif et atropinique modéré, sans les risques de dépendance des benzodiazépines ; mécanisme anxiolytique lié en partie à une action sur le système limbique.",
    "indications": [
      "Manifestations mineures de l'anxiété chez l'adulte",
      "Prémédication avant anesthésie générale",
      "Urticaire (traitement symptomatique)",
      "Insomnie d'endormissement de 2e intention chez l'enfant >3 ans"
    ],
    "contreIndications": [
      "Allongement connu de l'intervalle QT ou facteurs de risque associés (trouble électrolytique, bradycardie...)",
      "Glaucome par fermeture de l'angle",
      "Rétention urinaire (adénome prostatique)",
      "Porphyrie"
    ],
    "remarques": "Restriction d'usage (2015) liée au risque d'allongement du QT ; utiliser la dose minimale efficace.",
    "marocNoms": [
      {
        "marque": "Atarax 25/100 mg",
        "labo": "UCB",
        "presentation": "Comprimés sécables, sirop",
        "prix": "≈ 25-45 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "zolpidem",
    "dci": "Zolpidem",
    "classe": "Hypnotique non benzodiazépinique (agoniste GABA-A, imidazopyridine)",
    "specialite": "Neurologie / Psychiatrie",
    "mecanisme": "Se fixe sélectivement sur le sous-type de récepteur GABA-A (sous-unité alpha-1), potentialisant l'effet inhibiteur du GABA et induisant un effet hypnotique rapide avec relativement peu d'effet myorelaxant/anxiolytique par rapport aux benzodiazépines.",
    "indications": [
      "Insomnie occasionnelle ou transitoire, en cure courte (habituellement <4 semaines)"
    ],
    "contreIndications": [
      "Insuffisance respiratoire sévère",
      "Syndrome d'apnées du sommeil",
      "Insuffisance hépatique sévère",
      "Myasthénie"
    ],
    "remarques": "Prescription réglementée (durée de prescription limitée), prendre juste avant le coucher, risque de dépendance et d'amnésie antérograde ; conduite le lendemain matin à éviter (délai de sécurité).",
    "marocNoms": [
      {
        "marque": "Stilnox 10 mg",
        "labo": "Sanofi",
        "presentation": "Comprimés sécables, boîte de 14",
        "prix": "≈ 40-60 MAD (indicatif)"
      },
      {
        "marque": "STILNOX CR",
        "labo": "",
        "presentation": "COMPRIME PELLICULE SECABLE 12.5 MG",
        "prix": "≈ 122 MAD"
      },
      {
        "marque": "ZOPIDOX",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 10 MG",
        "prix": "≈ 45 MAD"
      }
    ]
  },
  {
    "id": "sulpiride",
    "dci": "Sulpiride",
    "classe": "Neuroleptique (benzamide substitué), antagoniste dopaminergique D2",
    "specialite": "Neurologie / Psychiatrie / Gastro-entérologie",
    "mecanisme": "Antagoniste sélectif des récepteurs dopaminergiques D2, à doses faibles effet plutôt désinhibiteur/anxiolytique, à doses élevées effet antipsychotique ; utilisé aussi hors indication digestive en pratique courante pour l'anxiété réfractaire de courte durée.",
    "indications": [
      "Anxiété de courte durée en cas d'échec des traitements habituels (adulte)",
      "Troubles graves du comportement chez l'enfant (automutilation, agitation)",
      "Certains troubles psychotiques (schizophrénie) à doses plus élevées"
    ],
    "contreIndications": [
      "Tumeur prolactino-dépendante (prolactinome, cancer du sein)",
      "Phéochromocytome",
      "Porphyrie aiguë",
      "Association à la cabergoline, au quinagolide, au citalopram/escitalopram, à l'hydroxyzine, à la dompéridone ou à la pipéraquine (risque de torsade de pointes/interactions dopaminergiques)"
    ],
    "remarques": "Peut entraîner une hyperprolactinémie (galactorrhée, aménorrhée, gynécomastie) et des effets extrapyramidaux à forte dose.",
    "marocNoms": [
      {
        "marque": "Dogmatil 50 mg",
        "labo": "Sanofi",
        "presentation": "Gélules, boîte de 30",
        "prix": "≈ 35-55 MAD (indicatif)"
      },
      {
        "marque": "SULPIDAL",
        "labo": "",
        "presentation": "GELULE 50 MG",
        "prix": "≈ 29.5 MAD"
      },
      {
        "marque": "NEURLEP 50 MG",
        "labo": "",
        "presentation": "GELULE 50 MG",
        "prix": "≈ 24 MAD"
      },
      {
        "marque": "ALIVIAR",
        "labo": "",
        "presentation": "GELULE 50 MG",
        "prix": "≈ 27 MAD"
      },
      {
        "marque": "SULRID",
        "labo": "",
        "presentation": "COMPRIME 50 MG",
        "prix": "≈ 26 MAD"
      }
    ]
  },
  {
    "id": "diclofenac",
    "dci": "Diclofénac",
    "classe": "AINS (dérivé de l'acide phénylacétique)",
    "specialite": "Locomoteur / Douleur",
    "mecanisme": "Inhibe de façon non sélective les cyclo-oxygénases COX-1/COX-2, réduisant la synthèse des prostaglandines pro-inflammatoires ; puissant effet anti-inflammatoire et antalgique, formes orale, topique et suppositoire.",
    "indications": [
      "Rhumatismes inflammatoires chroniques (polyarthrite rhumatoïde, spondylarthrite ankylosante)",
      "Arthroses invalidantes",
      "Douleurs aiguës : lombalgie, sciatique, entorse, tendinite, crise de goutte",
      "Dysménorrhées"
    ],
    "contreIndications": [
      "Antécédent d'allergie/asthme aux AINS-aspirine",
      "Antécédent d'hémorragie/ulcère digestif",
      "Insuffisance cardiaque, hépatique ou rénale sévère",
      "Grossesse à partir du 6e mois",
      "Enfant selon le dosage/la forme"
    ],
    "remarques": "Le diclofénac (et l'acéclofénac) a un profil de risque cardiovasculaire un peu plus élevé parmi les AINS ; éviter en cas d'antécédent cardiovasculaire.",
    "marocNoms": [
      {
        "marque": "Voltarène / Voltaren Spé (gel)",
        "labo": "Novartis/GSK",
        "presentation": "Comprimés 50 mg, LP 75/100 mg, gel 1%",
        "prix": "≈ 25-50 MAD (indicatif)"
      },
      {
        "marque": "CLOFENE",
        "labo": "",
        "presentation": "COMPRIME ENROBE GASTRO-RESISTANT 25 MG",
        "prix": "≈ 20.5 MAD"
      },
      {
        "marque": "FENAC",
        "labo": "",
        "presentation": "COMPRIME GASTRO-RESISTANT 50 MG",
        "prix": "≈ 44.1 MAD"
      },
      {
        "marque": "CATAFLAM",
        "labo": "",
        "presentation": "COMPRIME ENROBE 50 MG",
        "prix": "≈ 45.5 MAD"
      },
      {
        "marque": "DICLOMAX",
        "labo": "",
        "presentation": "GELULE LP 75 MG",
        "prix": "≈ 51 MAD"
      },
      {
        "marque": "DIFAL 1 %",
        "labo": "",
        "presentation": "GEL 1 %",
        "prix": "≈ 19 MAD"
      },
      {
        "marque": "DIFENAC",
        "labo": "",
        "presentation": "COMPRIME 50 MG",
        "prix": "≈ 48.2 MAD"
      },
      {
        "marque": "FENAC PROMOPHARM",
        "labo": "",
        "presentation": "COMPRIME 25 MG",
        "prix": "≈ 26 MAD"
      },
      {
        "marque": "DICLOFENAC WIN 1 % GEL",
        "labo": "",
        "presentation": "GEL 1 %",
        "prix": "≈ 37.5 MAD"
      },
      {
        "marque": "XENID",
        "labo": "",
        "presentation": "SUPPOSITOIRE 100 MG",
        "prix": "≈ 30.1 MAD"
      },
      {
        "marque": "VOLTARENE",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 75 MG",
        "prix": "≈ 23.3 MAD"
      },
      {
        "marque": "DICLOBERL",
        "labo": "",
        "presentation": "SOLUTION INJECTABLE 75 MG",
        "prix": "≈ 9.7 MAD"
      },
      {
        "marque": "DICLO PHARMA 5",
        "labo": "",
        "presentation": "COMPRIME GASTRO-RESISTANT 50 MG",
        "prix": "≈ 32.4 MAD"
      },
      {
        "marque": "PHARMAFLAM RETARD",
        "labo": "",
        "presentation": "COMPRIME LP 100 MG",
        "prix": "≈ 61.8 MAD"
      },
      {
        "marque": "VOLTARENE EMULGEL",
        "labo": "",
        "presentation": "GEL 1 %",
        "prix": "≈ 34.2 MAD"
      },
      {
        "marque": "DICLOPHARM",
        "labo": "",
        "presentation": "COMPRIME ENROBE 25 MG",
        "prix": "≈ 26.2 MAD"
      },
      {
        "marque": "VOLTARENE SR",
        "labo": "",
        "presentation": "COMPRIME LP 75 MG",
        "prix": "≈ 76.2 MAD"
      },
      {
        "marque": "VOLTFAST 50 MG",
        "labo": "",
        "presentation": "POUDRE POUR SOLUTION BUVABLE 50 MG",
        "prix": "≈ 49.7 MAD"
      },
      {
        "marque": "CATAFLAM 50 MG",
        "labo": "",
        "presentation": "COMPRIME ENROBE 50 MG",
        "prix": "≈ 24 MAD"
      },
      {
        "marque": "DICLOFENAC WIN 50 MG",
        "labo": "",
        "presentation": "COMPRIME ENROBE GASTRO-RESISTANT 50 MG",
        "prix": "≈ 28.3 MAD"
      },
      {
        "marque": "VOLTARENE 100 MG",
        "labo": "",
        "presentation": "SUPPOSITOIRE 100 MG",
        "prix": "≈ 27 MAD"
      },
      {
        "marque": "VOLTARENE 0.1%",
        "labo": "",
        "presentation": "COLLYRE 1 MG",
        "prix": "≈ 47 MAD"
      },
      {
        "marque": "VOLTARENE LP",
        "labo": "",
        "presentation": "COMPRIME LP 100 MG",
        "prix": "≈ 51.3 MAD"
      },
      {
        "marque": "DICLO PHARMA 5 RETARD",
        "labo": "",
        "presentation": "COMPRIME ENROBE 100 MG",
        "prix": "≈ 61.8 MAD"
      },
      {
        "marque": "DIVIDO",
        "labo": "",
        "presentation": "GELULE A LP 75 MG",
        "prix": "≈ 52.2 MAD"
      }
    ]
  },
  {
    "id": "algesal-topique",
    "dci": "Association topique salicylée + anesthésique local (salicylate de méthyle/dérivé + révulsif)",
    "classe": "Antalgique local à effet révulsif",
    "specialite": "Locomoteur",
    "mecanisme": "Le salicylé a un effet antalgique/anti-inflammatoire local ; l'agent révulsif crée une sensation de chaleur qui masque la douleur profonde par contre-stimulation cutanée (gate control).",
    "indications": [
      "Douleurs musculaires et tendino-ligamentaires localisées, contusions"
    ],
    "contreIndications": [
      "Allergie aux salicylés/anesthésiques locaux",
      "Application sur muqueuses, eczéma, plaie, ou sous pansement occlusif"
    ],
    "remarques": "Usage externe uniquement, se laver les mains après application, éviter les yeux.",
    "marocNoms": [
      {
        "marque": "Algésal Suractivé",
        "labo": "Bayer/Genevrier",
        "presentation": "Crème, tube 40 g",
        "prix": "≈ 35-50 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "tolperisone",
    "dci": "Tolpérisone",
    "classe": "Myorelaxant d'action centrale",
    "specialite": "Locomoteur",
    "mecanisme": "Stabilise les membranes neuronales (action de type anesthésique locale sur les fibres afférentes et les motoneurones), réduisant les réflexes polysynaptiques spinaux responsables du spasme musculaire, sans sédation marquée.",
    "indications": [
      "Contractures et spasmes musculaires douloureux d'origine rachidienne (torticolis, lombalgie avec contracture)",
      "Hypertonie spastique d'origine neurologique (association)"
    ],
    "contreIndications": [
      "Myasthénie",
      "Grossesse (1er trimestre)",
      "Allaitement"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Mydocalm 150 mg",
        "labo": "Labatec/Sanofi",
        "presentation": "Comprimés pelliculés, boîte de 30",
        "prix": "≈ 60-90 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "rifamycine-collyre",
    "dci": "Rifamycine (collyre/pommade ophtalmique)",
    "classe": "Antibiotique ophtalmique (ansamycine)",
    "specialite": "Ophtalmologie",
    "mecanisme": "Inhibe l'ARN-polymérase ADN-dépendante bactérienne, bloquant la transcription et donc la synthèse protéique bactérienne ; large spectre local sur Gram+ et certains Gram-.",
    "indications": [
      "Conjonctivite bactérienne, kératite, ulcère de cornée",
      "Infections des paupières (orgelet) - pommade"
    ],
    "contreIndications": [
      "Allergie aux antiseptiques mercuriels (présence de thiomersal dans certaines formes)"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Rifamycine Chibret",
        "labo": "Chibret/générique",
        "presentation": "Collyre 10 mL, pommade 5 g",
        "prix": "≈ 25-40 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "picloxydine",
    "dci": "Picloxydine",
    "classe": "Antiseptique ophtalmique (biguanide)",
    "specialite": "Ophtalmologie",
    "mecanisme": "Antiseptique à large spectre agissant sur la membrane cytoplasmique des bactéries et de certains virus/champignons, utilisé en traitement d'appoint des affections oculaires superficielles.",
    "indications": [
      "Traitement d'appoint antiseptique des conjonctivites (bactériennes ou virales)"
    ],
    "contreIndications": [
      "Allergie au produit"
    ],
    "remarques": "Ne remplace pas un antibiotique spécifique en cas d'infection bactérienne avérée sévère.",
    "marocNoms": [
      {
        "marque": "Vitabact 0,05%",
        "labo": "Théa",
        "presentation": "Collyre, flacon 10 mL",
        "prix": "≈ 45-65 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "acide-n-acetyl-aspartyl-glutamique",
    "dci": "Acide N-acétyl-aspartyl-glutamique (collyre antiallergique)",
    "classe": "Antiallergique ophtalmique",
    "specialite": "Ophtalmologie",
    "mecanisme": "Agent antiallergique local qui module la réponse inflammatoire de la conjonctive, réduisant les signes d'allergie oculaire (rougeur, prurit, larmoiement) ; mécanisme d'action précis peu documenté par rapport aux antihistaminiques classiques.",
    "indications": [
      "Conjonctivite allergique (traitement d'appoint)"
    ],
    "contreIndications": [
      "Allergie au produit",
      "Port de lentilles souples (retirer avant instillation si conservateur présent)"
    ],
    "remarques": "Peut être insuffisant si allergie oculaire sévère (associer un antihistaminique oral).",
    "marocNoms": [
      {
        "marque": "Naabak 4,9% (sans conservateur) / Naaxia",
        "labo": "Théa",
        "presentation": "Collyre, unidoses ou flacon 10 mL",
        "prix": "≈ 60-90 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "gel-silicone-cicatrices",
    "dci": "Gel de silicone (traitement des cicatrices)",
    "classe": "Dispositif topique cicatrisant",
    "specialite": "Dermatologie",
    "mecanisme": "Forme un film occlusif semi-perméable sur la cicatrice, augmentant l'hydratation de la couche cornée et régulant la prolifération des fibroblastes, ce qui réduit l'hypertrophie et améliore la souplesse/couleur de la cicatrice.",
    "indications": [
      "Prévention et traitement des cicatrices hypertrophiques et chéloïdes récentes"
    ],
    "contreIndications": [
      "Application sur plaie non cicatrisée/infectée"
    ],
    "remarques": "Application quotidienne prolongée (plusieurs semaines à mois) pour un effet optimal.",
    "marocNoms": [
      {
        "marque": "Dermatix",
        "labo": "Meda/Mylan",
        "presentation": "Gel, tube 15 g",
        "prix": "≈ 180-250 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "miconazole",
    "dci": "Miconazole",
    "classe": "Antifongique imidazolé local",
    "specialite": "Dermatologie",
    "mecanisme": "Inhibe la synthèse de l'ergostérol membranaire fongique par blocage d'une enzyme du cytochrome P450 fongique (14-alpha-déméthylase), altérant la perméabilité membranaire ; spectre également actif sur certains Gram+.",
    "indications": [
      "Mycoses cutanées (intertrigo, dermatophyties), mycose buccale (gel oral)",
      "Pityriasis versicolor, candidoses cutanéo-muqueuses"
    ],
    "contreIndications": [
      "Allergie aux imidazolés",
      "Insuffisance hépatique sévère (gel oral, interactions CYP)",
      "Association aux anticoagulants oraux type AVK (risque hémorragique, gel oral)"
    ],
    "remarques": "Le gel oral a des interactions systémiques significatives (inhibiteur du CYP3A4/2C9) malgré une utilisation locale.",
    "marocNoms": [
      {
        "marque": "Daktarin 2% crème / gel buccal",
        "labo": "Janssen",
        "presentation": "Crème 30 g, gel buccal",
        "prix": "≈ 35-55 MAD (indicatif)"
      },
      {
        "marque": "GYNODAKTARIN",
        "labo": "",
        "presentation": "CAPSULE MOLLE VAGINALE 400 MG",
        "prix": "≈ 54.7 MAD"
      }
    ]
  },
  {
    "id": "huile-foie-morue-oxyde-zinc",
    "dci": "Huile de foie de morue + Oxyde de zinc",
    "classe": "Protecteur cutané / cicatrisant topique",
    "specialite": "Dermatologie",
    "mecanisme": "L'oxyde de zinc forme un film protecteur asséchant et légèrement antiseptique sur la peau irritée ; l'huile de foie de morue (riche en vitamines A et D) favoriserait la trophicité cutanée et la cicatrisation.",
    "indications": [
      "Érythème fessier du nourrisson",
      "Irritations cutanées superficielles, petites brûlures, gerçures du sein, engelures"
    ],
    "contreIndications": [
      "Plaie infectée (avis médical)"
    ],
    "remarques": "Usage traditionnel très répandu en pédiatrie pour la prévention/traitement de l'érythème fessier.",
    "marocNoms": [
      {
        "marque": "Oxyplastine",
        "labo": "Sinclair",
        "presentation": "Pommade, tube 40-100 g",
        "prix": "≈ 35-55 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "cefalexine",
    "dci": "Céfalexine",
    "classe": "Antibiotique céphalosporine de 1re génération",
    "specialite": "Dermatologie / Divers",
    "mecanisme": "Inhibe la synthèse de la paroi bactérienne par fixation aux protéines liant la pénicilline, spectre principalement sur Gram+ (staphylocoques et streptocoques sensibles).",
    "indications": [
      "Infections cutanées, prévention des surinfections des plaies",
      "Infections ORL/urinaires à germes sensibles"
    ],
    "contreIndications": [
      "Allergie aux céphalosporines (prudence en cas d'allergie sévère aux pénicillines - allergie croisée possible)"
    ],
    "remarques": "",
    "marocNoms": [
      {
        "marque": "Keforal 500 mg",
        "labo": "Sanofi/générique",
        "presentation": "Comprimés pelliculés, boîte de 12",
        "prix": "≈ 35-55 MAD (indicatif)"
      },
      {
        "marque": "OREX",
        "labo": "",
        "presentation": "GRANULE POUR SUSPENSION BUVABLE 250 MG",
        "prix": "≈ 37.7 MAD"
      }
    ]
  },
  {
    "id": "pristinamycine",
    "dci": "Pristinamycine",
    "classe": "Antibiotique de la famille des synergistines (streptogramines)",
    "specialite": "Dermatologie / Pneumologie",
    "mecanisme": "Association synergique de deux composants (streptogramine A et B) inhibant la synthèse protéique bactérienne au niveau du ribosome 50S ; particulièrement utile chez le diabétique pour la prévention des surinfections cutanées.",
    "indications": [
      "Infections cutanées, ORL, respiratoires à germes sensibles, notamment staphylocoques"
    ],
    "contreIndications": [
      "Allergie aux synergistines (pristinamycine, virginiamycine)",
      "Antécédent d'éruption cutanée liée à la pristinamycine",
      "Association à la colchicine",
      "Allaitement"
    ],
    "remarques": "Bonne alternative chez l'allergique aux bêta-lactamines pour les infections cutanées à staphylocoque.",
    "marocNoms": [
      {
        "marque": "Pyostacine 500 mg",
        "labo": "Sanofi",
        "presentation": "Comprimés sécables, boîte de 16",
        "prix": "≈ 55-80 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "salicylate-methyle",
    "dci": "Salicylate de méthyle (solution pour application cutanée / bain de bouche)",
    "classe": "Antalgique local révulsif / antiseptique buccal",
    "specialite": "Dermatologie / ORL",
    "mecanisme": "Effet révulsif (sensation de chaleur) contre-stimulant à visée antalgique locale pour les ecchymoses/contusions ; en bain de bouche dilué, effet antiseptique/rafraîchissant sur la muqueuse buccale (aphtes, gingivite).",
    "indications": [
      "Ecchymoses, contusions (application cutanée)",
      "Aphtes, gingivites (bain de bouche dilué, ne pas avaler)"
    ],
    "contreIndications": [
      "Allergie aux salicylés",
      "Enfant ayant des antécédents de convulsions (certaines formes contiennent du camphre/résorcine)",
      "Application sur plaie, muqueuse non prévue, eczéma"
    ],
    "remarques": "Ne jamais avaler la solution en bain de bouche ; usage externe/local strict.",
    "marocNoms": [
      {
        "marque": "Synthol",
        "labo": "Cooper Consumer Health",
        "presentation": "Solution liquide, flacon 225 mL",
        "prix": "≈ 30-45 MAD (indicatif)"
      }
    ]
  },
  {
    "id": "metformine",
    "dci": "Metformine",
    "classe": "Antidiabétique oral (biguanide)",
    "specialite": "Endocrinologie / Métabolisme",
    "mecanisme": "Diminue la production hépatique de glucose (néoglucogenèse), augmente la sensibilité périphérique à l'insuline (muscle) et réduit modestement l'absorption intestinale du glucose, sans stimuler la sécrétion d'insuline (pas d'hypoglycémie propre).",
    "indications": [
      "Diabète de type 2, notamment chez le patient en surpoids/obèse, en 1re intention"
    ],
    "contreIndications": [
      "Acidocétose diabétique",
      "Insuffisance rénale sévère (clairance <30 mL/min selon les seuils actuels)",
      "Insuffisance hépatique",
      "Situations aiguës à risque d'insuffisance rénale (déshydratation, infection sévère, choc)",
      "Insuffisance cardiaque ou respiratoire sévère, IDM récent",
      "Alcoolisme"
    ],
    "remarques": "Arrêt transitoire recommandé avant injection de produit de contraste iodé et en cas de chirurgie (risque d'acidose lactique).",
    "marocNoms": [
      {
        "marque": "Glucophage 500/850/1000 mg",
        "labo": "Merck",
        "presentation": "Comprimés pelliculés",
        "prix": "≈ 25-45 MAD (indicatif)"
      },
      {
        "marque": "BIGUAN 500",
        "labo": "",
        "presentation": "COMPRIME 500 MG",
        "prix": "≈ 19.4 MAD"
      },
      {
        "marque": "ADO 1000MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 1000 MG",
        "prix": "≈ 19.9 MAD"
      },
      {
        "marque": "BIGUAN 850",
        "labo": "",
        "presentation": "COMPRIME 850 MG",
        "prix": "≈ 20.4 MAD"
      },
      {
        "marque": "GLUCOPHAGE 850",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 850 MG",
        "prix": "≈ 23.9 MAD"
      },
      {
        "marque": "GLYCAN 850 RETARD",
        "labo": "",
        "presentation": "COMPRIME ENROBE LP 850 MG",
        "prix": "≈ 21.4 MAD"
      },
      {
        "marque": "METFORMINE WIN 500 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 10.4 MAD"
      },
      {
        "marque": "GLYCAN 500",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 500 MG",
        "prix": "≈ 19.5 MAD"
      },
      {
        "marque": "STAGID",
        "labo": "",
        "presentation": "COMPRIME SECABLE 280 MG",
        "prix": "≈ 107.6 MAD"
      },
      {
        "marque": "GLUCOPHAGE 1000",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 1000 MG",
        "prix": "≈ 28 MAD"
      },
      {
        "marque": "METFORMINE WIN 1000 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE SECABLE 1000 MG",
        "prix": "≈ 19.9 MAD"
      },
      {
        "marque": "METFORMINE WIN 850 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE SECABLE 850 MG",
        "prix": "≈ 17.1 MAD"
      }
    ]
  },
  {
    "id": "glimepiride",
    "dci": "Glimépiride",
    "classe": "Antidiabétique oral (sulfamide hypoglycémiant)",
    "specialite": "Endocrinologie / Métabolisme",
    "mecanisme": "Stimule la sécrétion d'insuline par les cellules bêta du pancréas en se liant aux canaux potassiques ATP-dépendants, provoquant leur fermeture, la dépolarisation membranaire et l'ouverture des canaux calciques, déclenchant l'exocytose d'insuline.",
    "indications": [
      "Diabète de type 2 lorsque régime et activité physique seuls sont insuffisants (souvent chez le patient de poids normal ou en association à la metformine)"
    ],
    "contreIndications": [
      "Allergie aux sulfamides",
      "Insuffisance rénale ou hépatique sévère",
      "Acidocétose diabétique avec ou sans coma",
      "Grossesse/allaitement"
    ],
    "remarques": "Risque d'hypoglycémie (contrairement à la metformine) : éducation du patient sur les signes et la conduite à tenir.",
    "marocNoms": [
      {
        "marque": "Amarel 1/2/3/4 mg",
        "labo": "Sanofi",
        "presentation": "Comprimés sécables",
        "prix": "≈ 40-70 MAD (indicatif)"
      },
      {
        "marque": "Irys 1 mg",
        "labo": "Inpha-Médis",
        "presentation": "Comprimés sécables, boîte de 30",
        "prix": "≈ 30-50 MAD (indicatif)"
      },
      {
        "marque": "GLEMA",
        "labo": "",
        "presentation": "COMPRIME 2 MG",
        "prix": "≈ 40 MAD"
      },
      {
        "marque": "ODIA",
        "labo": "",
        "presentation": "COMPRIME 2 MG",
        "prix": "≈ 105 MAD"
      },
      {
        "marque": "AGLIM 3 MG",
        "labo": "",
        "presentation": "COMPRIME 3 MG",
        "prix": "≈ 51 MAD"
      },
      {
        "marque": "AGLIM 1 MG",
        "labo": "",
        "presentation": "COMPRIME 1 MG",
        "prix": "≈ 19 MAD"
      },
      {
        "marque": "GEPRID",
        "labo": "",
        "presentation": "COMPRIME 2 MG",
        "prix": "≈ 114.4 MAD"
      },
      {
        "marque": "GLIMEWIN",
        "labo": "",
        "presentation": "COMPRIME 2 MG",
        "prix": "≈ 57 MAD"
      },
      {
        "marque": "AGLIM 2 MG",
        "labo": "",
        "presentation": "COMPRIME 2 MG",
        "prix": "≈ 36 MAD"
      },
      {
        "marque": "AGLIM 4 MG",
        "labo": "",
        "presentation": "COMPRIME 4 MG",
        "prix": "≈ 110.7 MAD"
      },
      {
        "marque": "MILIPREL",
        "labo": "",
        "presentation": "COMPRIME 4 MG",
        "prix": "≈ 68.4 MAD"
      },
      {
        "marque": "GLYSET",
        "labo": "",
        "presentation": "COMPRIME 1 MG",
        "prix": "≈ 20 MAD"
      }
    ]
  },
  {
    "id": "atorvastatine",
    "dci": "Atorvastatine",
    "classe": "Hypolipémiant (statine, inhibiteur de l'HMG-CoA réductase)",
    "specialite": "Cardiologie / Endocrinologie",
    "mecanisme": "Inhibe compétitivement l'HMG-CoA réductase, enzyme clé de la synthèse hépatique du cholestérol, entraînant une augmentation des récepteurs aux LDL hépatiques et une baisse du LDL-cholestérol circulant ; réduit aussi la morbi-mortalité cardiovasculaire (effets pléiotropes anti-inflammatoires/endothéliaux).",
    "indications": [
      "Hypercholestérolémie et dyslipidémies mixtes en complément du régime",
      "Prévention primaire et secondaire du risque cardiovasculaire chez les patients à risque élevé"
    ],
    "contreIndications": [
      "Insuffisance hépatique évolutive ou élévation persistante des transaminases",
      "Grossesse et allaitement",
      "Femme en âge de procréer sans contraception efficace"
    ],
    "remarques": "Surveiller les CPK en cas de myalgies (rare risque de rhabdomyolyse), interactions avec certains antifongiques/macrolides/ciclosporine.",
    "marocNoms": [
      {
        "marque": "Tahor 10/20/40 mg",
        "labo": "Pfizer",
        "presentation": "Comprimés pelliculés",
        "prix": "≈ 70-120 MAD (indicatif)"
      },
      {
        "marque": "Apovan 10 mg",
        "labo": "Elkendi",
        "presentation": "Comprimés pelliculés, boîte de 30",
        "prix": "≈ 45-70 MAD (indicatif)"
      },
      {
        "marque": "TORVA",
        "labo": "",
        "presentation": "COMPRIME ENROBE 20 MG",
        "prix": "≈ 224 MAD"
      }
    ]
  },
  {
    "id": "simvastatine",
    "dci": "Simvastatine",
    "classe": "Hypolipémiant (statine, inhibiteur de l'HMG-CoA réductase)",
    "specialite": "Cardiologie / Endocrinologie",
    "mecanisme": "Identique aux autres statines : inhibition de l'HMG-CoA réductase hépatique, augmentation de l'expression des récepteurs LDL et baisse du LDL-cholestérol circulant.",
    "indications": [
      "Hypercholestérolémie, prévention cardiovasculaire"
    ],
    "contreIndications": [
      "Insuffisance hépatique évolutive ou transaminases élevées",
      "Association aux antiprotéases, itraconazole/kétoconazole/posaconazole/voriconazole, macrolides (érythromycine, clarithromycine, télithromycine), bocéprévir/télaprévir, gemfibrozil, ciclosporine, danazol, acide fusidique (risque majoré de rhabdomyolyse)",
      "Grossesse, allaitement"
    ],
    "remarques": "Prise le soir (synthèse du cholestérol maximale la nuit) ; nombreuses interactions à vérifier avant prescription.",
    "marocNoms": [
      {
        "marque": "Zostine 20 mg",
        "labo": "Pharmalliance",
        "presentation": "Comprimés pelliculés, boîte de 30",
        "prix": "≈ 45-70 MAD (indicatif)"
      },
      {
        "marque": "LIPISTAT",
        "labo": "",
        "presentation": "COMPRIME ENROBE 40 MG",
        "prix": "≈ 232 MAD"
      },
      {
        "marque": "NOCOL",
        "labo": "",
        "presentation": "COMPRIME PELLICULE 40 MG",
        "prix": "≈ 198 MAD"
      },
      {
        "marque": "ZOVAS",
        "labo": "",
        "presentation": "COMPRIME ENROBE SECABLE 20 MG",
        "prix": "≈ 124 MAD"
      },
      {
        "marque": "CIVASTINE",
        "labo": "",
        "presentation": "COMPRIME ENROBE 10 MG",
        "prix": "≈ 70 MAD"
      },
      {
        "marque": "STATOR 20 MG",
        "labo": "",
        "presentation": "COMPRIME ENROBE 20 MG",
        "prix": "≈ 90 MAD"
      },
      {
        "marque": "CHOLESTIN 20 MG",
        "labo": "",
        "presentation": "COMPRIME SECABLE 20 MG",
        "prix": "≈ 142.1 MAD"
      },
      {
        "marque": "SIMVASTATINE WIN 20 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE SECABLE 20 MG",
        "prix": "≈ 25.1 MAD"
      },
      {
        "marque": "STATOR 40 MG",
        "labo": "",
        "presentation": "COMPRIME ENROBE 40 MG",
        "prix": "≈ 171 MAD"
      },
      {
        "marque": "ZOCOR",
        "labo": "",
        "presentation": "COMPRIME ENROBE GASTRO-RESISTANT 40 MG",
        "prix": "≈ 232 MAD"
      },
      {
        "marque": "SIMVASTATINE GT",
        "labo": "",
        "presentation": "COMPRIME ENROBE 20 MG",
        "prix": "≈ 35.8 MAD"
      },
      {
        "marque": "STATICOL",
        "labo": "",
        "presentation": "COMPRIME ENROBE SECABLE 20 MG",
        "prix": "≈ 100 MAD"
      },
      {
        "marque": "REDLIP",
        "labo": "",
        "presentation": "COMPRIME ENROBE SECABLE 20 MG",
        "prix": "≈ 130 MAD"
      },
      {
        "marque": "CHOLESTIN 40 MG",
        "labo": "",
        "presentation": "COMPRIME SECABLE 40 MG",
        "prix": "≈ 232 MAD"
      },
      {
        "marque": "SIMVASTATINE WIN 40 MG",
        "labo": "",
        "presentation": "COMPRIME PELLICULE SECABLE 40 MG",
        "prix": "≈ 72.5 MAD"
      },
      {
        "marque": "CHOLESTIN 10 MG",
        "labo": "",
        "presentation": "COMPRIME SECABLE 10 MG",
        "prix": "≈ 85 MAD"
      },
      {
        "marque": "STATOR 10 MG",
        "labo": "",
        "presentation": "COMPRIME ENROBE 10 MG",
        "prix": "≈ 72 MAD"
      }
    ]
  }
];
