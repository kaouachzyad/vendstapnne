# Plan SEO quotidien — vendstapanne.fr

Ce fichier pilote l'ajout automatique d'une page SEO par jour. Il est lu et mis à jour à chaque passage.

## Règles (à respecter à chaque page)

1. **Une seule nouvelle page par jour**, prise dans la file d'attente ci-dessous (la première non faite). Si un sujet s'avère trop proche d'une page existante, le marquer « fusionné / abandonné » avec la raison, et prendre le suivant.
2. **Aucune redondance** : avant d'écrire, relire les titres, H1 et H2 de toutes les pages existantes. Chaque page vise une intention de recherche différente (un mot-clé principal unique). Ne jamais recopier un paragraphe d'une autre page ; seule la section « Comment se passe la vente » et le bandeau d'appel peuvent être repris.
3. **Pas de pages-portes** : interdit de créer des pages qui ne changent que le nom d'une ville ou d'un modèle. Une page doit apporter de l'information réelle et utile (symptômes, causes, coût de réparation indicatif en fourchette prudente, conseils, démarches).
4. **Exactitude** : pas d'avis clients inventés, pas de chiffres présentés comme certains, pas de prix de rachat promis. Les coûts de réparation sont donnés en fourchettes indicatives avec « environ » / « selon le garage ». Ne rien affirmer sur un moteur ou un modèle sans en être sûr.
5. **Ton et promesses** : vouvoiement. Promesses du service uniquement : offre dans l'heure, virement instantané dès acceptation, enlèvement sous 48 h selon les disponibilités, partout en France. Téléphone 07 58 02 05 99, du lundi au samedi de 9 h à 20 h. Société CHECK MY CAR. Ne pas toucher aux mentions légales.
6. **Gabarit** : copier la structure de `moteur-hs/index.html` (head complet, balises title ≤ 60 caractères, meta description ≤ 160, canonical, og:*, JSON-LD Service + BreadcrumbList + FAQPage, en-tête, fil d'Ariane, bouton vers `/#estimation`, FAQ en `<details>`, bandeau final, pied de page identique). Page d'environ 700 à 1 200 mots.
7. **Maillage** : chaque nouvelle page renvoie vers 2 à 4 pages existantes pertinentes (section « À lire aussi »), et au moins une page existante pertinente reçoit un lien vers la nouvelle (dans le texte ou dans « Autres situations »). Ajouter la page au hub `/guides/` (le créer au premier passage s'il n'existe pas, et l'ajouter au pied de page de toutes les pages). Mettre aussi à jour la section « Nos guides » de la page d'accueil (`index.html`, entre `<!-- GUIDES:START` et `<!-- GUIDES:END -->`) : ajouter la nouvelle page EN PREMIER, au même format que les autres (même icône SVG, `<span>` titre court ≤ 30 caractères, `<em>Lire le guide</em>`), et ne garder que les 4 plus récentes.
8. **Fichiers à mettre à jour** : `sitemap.xml` (nouvelle URL + lastmod du jour, et lastmod des pages modifiées), le journal ci-dessous, la case de la file d'attente.
9. **Vérification avant push** : HTML valide (balises fermées), JSON-LD qui se parse, tous les liens internes pointent vers un dossier existant, aucune phrase dupliquée avec une autre page. Puis commit en français (« SEO : page … ») et push sur `main`.
10. **Toujours renvoyer vers nous, jamais vers un autre garage** : ne jamais conseiller au lecteur de demander à un garage, de faire un diagnostic ailleurs ou d'entamer des démarches de prise en charge. Pour vérifier un moteur, un modèle ou la valeur de la voiture : « envoyez-nous votre immatriculation » / « appelez-nous au 07 58 02 05 99 ».
11. **Pages moteur ou panne liée à des modèles** : lister les modèles LES PLUS RÉPANDUS en France (pas besoin d'être exhaustif : en général 3 à 6 modèles par marque, ceux qu'on croise le plus souvent en rachat), une ligne par marque avec les puissances ; dans chaque marque, regrouper les modèles qui ont les mêmes années, date écrite une seule fois entre parenthèses, groupes triés par année de début ; ne jamais mélanger les marques. **Uniquement des modèles à partir de 2012** (décision du propriétaire du 13/12/2026) : ne citer aucun modèle, ni aucune année, antérieur à 2012 ; si un moteur est sorti avant, ne garder que les modèles et années 2012 et suivantes. Chaque modèle cité, son nom commercial exact et ses années doivent être justes (vérifier par recherche web, croiser deux sources). Terminer par une petite note `<p class="note">` : liste des modèles les plus courants, non exhaustive, années indicatives, et inviter à envoyer l'immatriculation pour vérifier un autre modèle. (`.note` existe déjà dans le style.)
12. Si une page existante peut être enrichie utilement (nouvelle question de FAQ, section manquante), c'est permis en plus, sans changer son sujet.

## File d'attente (dans l'ordre)

### Moteurs connus pour casser
- [x] `/1-2-tce-panne/` — 1.2 TCe Renault/Dacia/Nissan : consommation d'huile, casse moteur. **Contenu déjà validé par le client** dans `brouillons/1-2-tce-panne-contenu-valide.html` : l'utiliser tel quel comme contenu de la section, et y ajouter head, JSON-LD (Service, BreadcrumbList Accueil › Moteur HS › 1.2 TCe, FAQPage), en-tête et pied de page du gabarit. Cette page sert aussi de modèle de ton et de structure pour les suivantes.
- [x] `/1-2-puretech-courroie/` — 1.2 PureTech Peugeot/Citroën/DS/Opel : courroie de distribution qui se désagrège
- [x] `/1-6-hdi-turbo-injecteurs/` — 1.6 HDi : turbo, joints d'injecteurs, calamine
- [x] `/1-5-dci-coussinets/` — 1.5 dCi : coussinets de bielle, injecteurs
- [x] `/1-4-tsi-chaine-distribution/` — 1.4 TSI / 1.2 TSI VW : chaîne de distribution
- [ ] `/1-6-thp-panne/` — 1.6 THP (Prince) : chaîne, consommation d'huile
- [ ] `/2-0-tdi-panne/` — 2.0 TDI : pompe à huile, injecteurs, FAP
- [ ] `/1-0-ecoboost-panne/` — 1.0 EcoBoost Ford : surchauffe, courroie humide

### Pannes et symptômes
- [ ] `/joint-de-culasse/` — joint de culasse HS : symptômes, coût, vendre ou réparer
- [ ] `/courroie-de-distribution-cassee/` — distribution cassée : conséquences, coût
- [ ] `/turbo-hs/` — turbo HS : symptômes, coût de remplacement
- [ ] `/fap-bouche/` — filtre à particules bouché
- [ ] `/adblue-panne/` — panne AdBlue / démarrage impossible (BlueHDi, etc.)
- [ ] `/embrayage-hs/` — embrayage ou volant moteur bimasse HS
- [ ] `/boite-automatique-hs/` — boîte auto / robotisée HS (DSG, EDC, EAT6, BVA)
- [ ] `/voiture-fume-blanc/` — fumée blanche à l'échappement
- [ ] `/voiture-ne-demarre-plus/` — voiture qui ne démarre plus
- [ ] `/voiture-surchauffe/` — surchauffe moteur

### Situations
- [ ] `/voiture-inondee/` — voiture inondée ou noyée
- [ ] `/contre-visite-controle-technique/` — contre-visite ou défaillance critique au CT
- [ ] `/vendre-voiture-zfe-crit-air/` — vendre une voiture interdite en ZFE (Crit'Air 3, 4, 5)
- [ ] `/vendre-vieille-voiture/` — vendre une voiture de plus de 15 ans
- [ ] `/voiture-gros-kilometrage/` — vendre une voiture à gros kilométrage
- [ ] `/voiture-hybride-electrique-panne/` — hybride ou électrique en panne (batterie)
- [ ] `/voiture-utilitaire-hs/` — utilitaire en panne (moins de 3,5 t)

### Guides pratiques
- [ ] `/papiers-vendre-voiture/` — documents pour vendre une voiture en panne (cession, non-gage, carte grise)
- [ ] `/combien-vaut-voiture-en-panne/` — ce qui fait le prix d'une voiture en panne
- [ ] `/reparer-ou-vendre/` — réparer ou vendre : comment décider
- [ ] `/vendre-voiture-en-panne-particulier/` — vendre à un particulier vs à un racheteur
- [ ] `/epaviste-ou-rachat/` — épaviste ou rachat : quelle différence

(Quand la file est vide : proposer 10 nouveaux sujets non redondants à la fin de ce fichier, en partant des recherches réelles visibles dans Search Console si disponible, puis continuer.)

## Journal

| Date | Page | Liens ajoutés depuis |
|------|------|----------------------|
| 2026-12-10 | `/1-2-tce-panne/` (contenu validé du brouillon) + création du hub `/guides/`, lien « Guides » ajouté au pied de page (sauf mentions légales, laissées intactes), `.note` ajouté au style (?v=6) | `/moteur-hs/` (dans le texte), `/guides/` |
| 2026-12-11 | `/1-2-puretech-courroie/` (mot-clé : « 1.2 PureTech courroie ») — liste des modèles d’après L’argus (production avril 2014 – juin 2022), une ligne par marque, années regroupées, note `.note` | `/moteur-hs/` (dans le texte), `/1-2-tce-panne/` (À lire aussi), `/guides/` |
| 2026-12-12 | `/1-6-hdi-turbo-injecteurs/` (mot-clé : « 1.6 HDi turbo ») — modèles 8 soupapes 92/112 ch et e-HDi 115 ch, à partir de 2012 uniquement (demande du propriétaire le 13/12, d’abord 2010 puis 2012 ; liste 16 soupapes 2004–2010 retirée), Peugeot / Citroën / DS sur une ligne chacun, années regroupées, fin indicative 2015 (BlueHDi), note `.note` ; accueil « Nos guides » mis à jour | `/moteur-hs/` (dans le texte), `/guides/`, accueil (Nos guides) |
| 2026-12-13 | `/1-5-dci-coussinets/` (mot-clé : « 1.5 dCi coussinets ») — modèles à partir de 2012 uniquement, Renault / Dacia / Nissan / Mercedes sur une ligne chacun, années regroupées, jumeaux inclus (Kangoo ↔ Citan, Kadjar ↔ Qashqai, Logan ↔ Sandero, Lodgy ↔ Dokker, Clio 4 ↔ Captur), fin de commercialisation non certaine écrite « à partir de » ; Blue dCi d’après L’argus (production 09/2018–10/2021), coûts en fourchettes prudentes ; accueil « Nos guides » mis à jour (4 guides) | `/moteur-hs/` (dans le texte), `/1-2-tce-panne/` (dans le texte), `/1-6-hdi-turbo-injecteurs/` (À lire aussi), `/guides/`, accueil (Nos guides) |
| 2026-12-14 | `/1-4-tsi-chaine-distribution/` (mot-clé : « 1.4 TSI chaîne de distribution ») — moteurs EA111 à chaîne uniquement, modèles à partir de 2012 seulement (aucune année antérieure, ni dans la liste ni dans le texte), Volkswagen / Skoda / Seat / Audi sur une ligne chacun, années regroupées, jumeaux inclus (Polo ↔ Ibiza ↔ Fabia ↔ A1, Golf 6 ↔ Octavia 2 ↔ Leon 2 ↔ A3 2, Touran ↔ Caddy, Rapid ↔ Toledo 4), générations suivantes à courroie EA211 nommées explicitement comme non concernées ; années croisées (faultycar.co.uk, mymotorlist, carwiki.de, chaine-courroie.com), coûts en fourchettes prudentes ; accueil « Nos guides » mis à jour (4 guides) | `/moteur-hs/` (dans le texte), `/1-2-puretech-courroie/` (À lire aussi), `/guides/`, accueil (Nos guides) |

## Rapports du contrôle qualité

Le contrôleur ajoute ici une ligne par jour (date, page, verdict OK / À corriger, points en échec, corrections faites). Garder les 30 derniers jours ; au-delà, résumer les plus anciens en une ligne par mois.

| Date | Page | Verdict | Points en échec | Corrigé par le contrôleur |
|------|------|---------|-----------------|---------------------------|
| 2026-12-10 | `/1-2-tce-panne/` (+ hub `/guides/`) | OK | Page conforme : DA identique au gabarit, contenu identique au brouillon validé, title 57 / description 151, JSON-LD valides, sitemap + hub OK, aucun lien cassé, déploiement Pages réussi. Hors page du jour : `/mentions-legales/` encore en `style.css?v=5` (non modifié, décision propriétaire) ; meta descriptions > 160 sur 6 pages anciennes (accueil, moteur-hs, boîte, sans CT, accidentée, non roulante) et title accueil 61 car. | Accueil : retrait d’une fausse question FAQ dans le JSON-LD (`'+d.faq[j][0]+'`, reliquat de modèle JS présent depuis le 05/11) |
| 2026-12-11 | `/1-2-puretech-courroie/` | À corriger | DA conforme (head, ?v=6, en-tête, barres, pied identiques au gabarit, classes existantes), title 58 / description 148, canonical OK, 3 JSON-LD valides et FAQ identique au visible, sitemap + hub OK, aucun lien cassé sur le site, pas de paragraphe dupliqué hors sections autorisées, déploiement Pages réussi. **Fond (récidive de la leçon du 09/12, générations/modèles oubliés)** : manquent Opel Astra L (2021–2022), Opel Combo E / Combo Life essence (2018–2022, jumeau du Rifter/Berlingo 3/Proace City pourtant listés), Citroën C5 X (2021–2022), et sans doute Peugeot 301 / Citroën C-Elysée (cités par Motor1). « SpaceTourer » ambigu (le van SpaceTourer n’a pas le 1.2 : il s’agit du C4 / Grand C4 SpaceTourer). Années de début calées sur avril 2014 alors que les 1.2 atmosphériques (72/82 ch) ont la courroie humide dès juin 2012 (208 1, C3 2, DS 3, 2008 1, 308 2…) ; « 68 ch » correspond au 1.0, pas au 1.2. Non modifié (contenu). Hors page : `/mentions-legales/` toujours en ?v=5 (déjà signalé le 10/12). | Rien (aucun écart mineur) |
| 2026-12-12 | `/1-6-hdi-turbo-injecteurs/` | À corriger (fond) | Publication OK (commit 06:17, case cochée, journal, déploiement Pages réussi). DA conforme : head identique au gabarit (?v=7, favicon, Fraunces, #0E5234), en-tête, barre d’appel, barre mobile et pied identiques, classes existantes uniquement, aucun style en ligne ; fil d’Ariane, bouton /#estimation, FAQ `<details>`, bandeau, « À lire aussi » présents. Title 54 / description 150, canonical OK, 3 JSON-LD valides, FAQ JSON-LD = FAQ visible, sitemap + hub + accueil OK, aucun lien interne cassé sur le site, pas de paragraphe dupliqué hors sections autorisées, balises bien fermées, ~1 100 mots, vouvoiement, pas de renvoi vers un autre garage. **Fond (récidive du 11/12 : modèle très courant oublié, ici le jumeau d’un modèle listé)** : Citroën C5 (2004–2010, 1.6 HDi 110, jumelle de la 407 citée) absente ; à vérifier aussi Peugeot Partner 1 / Citroën Berlingo 1 (1.6 HDi 75/90, 2005–2008), Citroën C3 Picasso et Peugeot 3008 (2009–2010), Ford Fiesta 6 (1.6 TDCi 90). Non modifié (contenu). Hors page : `/mentions-legales/` toujours en ?v=5 (signalé depuis le 10/12, décision propriétaire). | Rien (aucun écart mineur). **Mise à jour 13/12** : le propriétaire limite les listes aux modèles à partir de 2012 ; le point C5 tombe, liste de la page remplacée le 13/12 à la demande du propriétaire par les modèles 2012+ (1.6 HDi 92 / e-HDi 115, Ford 1.6 TDCi 95/115, avant BlueHDi, d’après L’argus et Fiches-auto), FAQ « 16 soupapes » renommée, lastmod mis à jour. |
| 2026-12-13 | `/1-5-dci-coussinets/` | À corriger (fond) | Publication OK (commit 06:23, case cochée, journal, déploiement Pages réussi : build + deploy en succès). DA conforme : head identique au gabarit (?v=7, favicon, Fraunces, #0E5234), en-tête, barre d’appel, barre mobile et pied identiques, classes existantes uniquement, aucun style en ligne ; fil d’Ariane, bouton /#estimation, FAQ `<details>`, bandeau, « À lire aussi » présents. Title 57 / description 147, canonical OK, 3 JSON-LD valides, FAQ JSON-LD = FAQ visible, sitemap (lastmod du jour, pages modifiées à jour) + hub + accueil (4 guides) OK, aucun lien interne cassé sur le site, balises bien fermées, pas de paragraphe dupliqué hors sections autorisées, vouvoiement, pas de renvoi vers un autre garage, promesses conformes. Liste : modèles et années cités justes, tous 2012+. **Fond (3e récidive : modèle très courant oublié, leçons du 11/12 et du 12/12)** : Renault Scénic 4 / Grand Scénic 4 (2016–2022, 1.5 dCi 110, jumeau du Mégane 4 cité) absent ; Mercedes Classe A (W177) / Classe B (W247) 180 d 116 ch (1.5, à partir de 2018) absentes, et la FAQ « vendues de 2012 à 2018 » laisse croire que les 180 d récentes ne sont pas concernées. Mineur : le texte cite des années d’avant 2012 (« sorti en 2001 », « d’avant 2008 ») hors liste ; à confirmer par le propriétaire si la règle 2012 s’applique aussi au texte. Non modifié (contenu). Hors page : `/mentions-legales/` toujours en ?v=5 (signalé depuis le 10/12, décision propriétaire). | Rien (aucun écart mineur) |

## Leçons apprises

Erreurs déjà commises et à ne plus refaire, et préférences du propriétaire découvertes au fil des jours. Le rédacteur lit cette section AVANT d'écrire et la respecte comme les règles ci-dessus. Le contrôleur y ajoute une leçon dès qu'une même erreur pourrait se reproduire (une ligne courte, datée). Ne jamais supprimer une leçon sans demande du propriétaire.

- 2026-12-09 : ne jamais conseiller de demander à un autre garage ou de faire des démarches de prise en charge : toujours renvoyer vers nous (immatriculation / 07 58 02 05 99).
- 2026-12-09 : listes de modèles : une ligne par marque ; dans chaque marque, regrouper les modèles qui ont les mêmes années, date écrite une seule fois entre parenthèses. Ne jamais mélanger les marques.
- 2026-12-10 : quand le `?v=` du style est incrémenté, `/mentions-legales/` reste à l’ancienne version (on n’y touche pas) : le signaler, ne pas le modifier. Et chaque JSON-LD FAQ doit reprendre exactement les questions visibles de la page, jamais un reste de modèle (`'+d.faq…+'`).
- 2026-12-11 (décision du propriétaire) : on ne cherche PAS l'exhaustivité des modèles : on cite les plus répandus. Le contrôleur ne signale donc pas un modèle rare manquant ; il signale en revanche un modèle très courant oublié, un nom commercial faux (ex. « SpaceTourer » au lieu de « C4 SpaceTourer ») ou des années / puissances fausses (ex. « 68 ch » qui est le 1.0, pas le 1.2).
- 2026-12-12 : modèles jumeaux : quand un modèle est cité, vérifier que son jumeau de plateforme équipé du même moteur l’est aussi s’il est courant (ex. Peugeot 407 ↔ Citroën C5, Partner ↔ Berlingo, Rifter ↔ Combo).
- 2026-12-13 (décision du propriétaire) : listes de modèles limitées aux modèles à partir de 2012. Le rédacteur ne cite rien d’antérieur ; le contrôleur signale tout modèle ou toute année avant 2012, et ne signale pas un modèle d’avant 2012 absent.
- 2026-12-13 : vérifier aussi les générations suivantes d’un modèle cité qui gardent le même moteur, et le monospace / break dérivé d’une berline citée (ex. Mégane 4 ↔ Scénic 4 en 1.5 dCi ; Mercedes Classe A W176 180 CDI → W177 A 180 d 1.5 dès 2018) ; une date de fin (« 2012–2018 ») ne doit pas exclure à tort la génération suivante.
