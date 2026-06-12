# CarPIQ V2 — Annexe C : SSOT et gouvernance des données

**Destinataire** : développeur(s) CarPIQ et Jeremie Blard
**Statut** : complément de la spec V2 consolidée — résout le conflit de source de vérité des données
**Version** : 1.0
**Date** : 26 mai 2026
**Périmètre** : définition du Single Source of Truth du catalogue, processus de réalignement, gouvernance des données
**Prérequis** : cette annexe est basée sur la mesure d'écart réelle entre buildDbFromCatalog() et DB_V1 effectuée en phase 3

---

## Préambule : pourquoi cette annexe existe

Pendant la phase 3, un conflit non résolu a été découvert dans la couche de données. Deux sources de segments véhicules coexistent et divergent :

- `vehicle_catalog.json` (le catalogue, alimenté par les scrapers)
- `DB_V1` (constante canonique figée, extraite du fichier V1 de 64 itérations)

Ce conflit n'était défini nulle part dans la documentation existante. La seule trace était un commentaire de code dans `db-v1.ts` signalant la divergence sans la trancher. Cette annexe ferme ce trou en définissant le SSOT des données CarPIQ.

Cette décision est structurante car elle touche le cœur de la proposition de valeur : quelle donnée alimente les recommandations. Une donnée fausse produit une recommandation fausse, ce qui détruit la crédibilité d'un produit fondé sur la fiabilité.

---

## 1. Diagnostic chiffré de la situation actuelle

### 1.1 Résultat de la mesure d'écart (phase 3)

La comparaison entre `buildDbFromCatalog()` (catalogue) et `DB_V1` (constante canonique) sur les véhicules communs donne les résultats suivants.

**Couverture** :
- Catalogue : 383 véhicules
- DB_V1 : 307 véhicules
- Présents dans le catalogue mais absents de DB_V1 : 83 véhicules (modèles récents : Kona BEV, RAV4 HEV, Niro, etc.)
- Présents dans DB_V1 mais absents du catalogue : 14 véhicules

**Qualité des données communes (293 véhicules)** :
- Divergences `pt` (motorisation) : 0 — alignement parfait
- Divergences `newP` (prix neuf) : 0 — alignement parfait
- Divergences `seg` (segment) : 14 sur 293, soit 4,8% — petit et localisé
- Divergences `name` (libellé) : 37 — cosmétique, pas de la donnée de calcul

### 1.2 Interprétation du diagnostic

**Le risque principal est neutralisé** : les prix et motorisations sont parfaitement alignés. Le prix étant l'entrée la plus sensible du TCO, son alignement élimine le gros du risque de migration.

**La divergence des segments est qualifiable** : le pattern des 14 divergences est lisible, pas aléatoire. Analyse :
- Citadines classées `[small]` par DB_V1 et `[compact]` par le catalogue (Corsa, Ibiza, Clio, Sandero, i20) : divergence discutable, peut être légitime selon la définition
- Citadines classées `[small]` par DB_V1 et `[suv_urban]` par le catalogue (e208, 208, Polo) : erreur manifeste du catalogue, une 208 n'est pas un SUV
- Aberration `yaris_hev → [compact, coupe_sport]` : erreur manifeste du catalogue, une Yaris n'est ni compacte ni coupé sport

**Conclusion** : dans la majorité des 14 cas, c'est DB_V1 qui est correct et le catalogue qui est erroné. Le réalignement consiste à corriger 14 entrées dans le catalogue, pas à réconcilier des milliers de lignes.

**La couverture favorise le catalogue** : DB_V1 est non seulement figé, il est incomplet (83 véhicules récents manquants). C'est un argument décisif pour la migration vers le catalogue comme source de vérité.

---

## 2. Décision de SSOT (Single Source of Truth)

### 2.1 La décision tranchée

**Le SSOT du catalogue véhicules est `vehicle_catalog.json`.**

À terme, toutes les données véhicules (segments, prix, motorisations, caractéristiques) découlent de cette source unique. Aucune autre source ne fait autorité.

**`DB_V1` devient une fixture de test uniquement.** Il ne doit plus jamais être utilisé comme source de production. Son rôle se limite à valider la non-régression des 57 cas baseline historiques.

### 2.2 Justification de la décision

Cette décision répond à la volonté explicite exprimée par le fondateur de s'affranchir de l'héritage V1 multi-sources. Trois raisons la soutiennent.

**Première raison — Cohérence et maintenabilité**. Une source unique élimine les divergences silencieuses. Toute modification de donnée se fait à un seul endroit, ce qui rend le système prévisible et auditable.

**Deuxième raison — Couverture supérieure**. Le catalogue contient 76 véhicules de plus que DB_V1, dont des modèles récents critiques pour la pertinence des recommandations en 2026.

**Troisième raison — Évolutivité**. Le catalogue est alimenté par les scrapers et se met à jour automatiquement. DB_V1 est figé et nécessiterait une maintenance manuelle pour rester à jour.

### 2.3 La condition de validité de la décision

Cette décision n'est applicable en production qu'après réalignement des données divergentes. Tant que le catalogue contient 14 segments erronés, basculer dessus servirait des recommandations fausses pour ces véhicules.

Le SSOT est donc une cible validée et atteignable, mais conditionnée à l'exécution du processus de réalignement décrit en section 3.

---

## 3. Processus de réalignement des données

### 3.1 Chantier 1 — Correction des 14 segments divergents

**Objectif** : corriger les 14 entrées `db_seg` erronées dans le catalogue pour qu'elles correspondent aux valeurs canoniques validées.

**Méthode** :
1. Exporter le diff complet des 14 segments divergents (catalogue vs DB_V1)
2. Pour chaque divergence, déterminer la valeur correcte selon les définitions de segments CarPIQ
3. Corriger directement dans `vehicle_catalog.json` ou dans le pipeline de scraping qui l'alimente
4. Documenter chaque correction dans le decisions-log

**Règle de tranchage des segments** :
- Quand DB_V1 et le catalogue divergent, la valeur correcte est déterminée par la définition canonique des segments (voir section 4)
- Pour les cas manifestes (208 en SUV, Yaris en coupé sport), corriger vers la valeur DB_V1
- Pour les cas discutables (small vs compact pour les citadines), trancher selon la définition canonique et documenter le choix

**Effort estimé** : 2-4 heures (correction + validation).

### 3.2 Chantier 2 — Statut des 14 véhicules absents du catalogue

**Objectif** : déterminer le sort des 14 véhicules présents dans DB_V1 mais absents du catalogue.

**Liste des 14 véhicules** : kodiaq + variantes, smart1_bev, bmw_220e_phev, skoda_kodiaq_phev, bmw_i4_bev, serie2_phev, serie4_ice, serie1_ice, bmw_m2_ice, bmw_m4_ice, mercedes_amg_a45_ice, serie2_coupe.

**Hypothèse à vérifier en priorité** : ces 14 véhicules sont probablement des renommages d'ID plutôt que de vraies absences. La concentration de BMW série et de Kodiaq suggère un changement de convention de nommage entre DB_V1 et le catalogue.

**Méthode** :
1. Vérifier le mapping `AS24_MODEL_BASE` pour identifier si ces IDs correspondent à des véhicules présents dans le catalogue sous un autre identifiant
2. Pour les renommages confirmés : créer une table de correspondance d'IDs et valider que les véhicules existent bien dans le catalogue
3. Pour les vraies absences : décider de les réintégrer (si modèles pertinents) ou de les abandonner (si modèles obsolètes ou marginaux)

**Effort estimé** : 1-2 heures pour la vérification du mapping + décision.

### 3.3 Chantier 3 — Validation post-réalignement

**Objectif** : garantir que le catalogue réaligné produit des recommandations correctes.

**Méthode** :
1. Régénérer les fixtures de test pour qu'elles valident sur le catalogue réaligné (pas seulement sur DB_V1)
2. Vérifier que les 57 cas baseline passent toujours avec le catalogue comme source
3. Ajouter des cas de test pour les 83 véhicules nouvellement couverts
4. Vérifier spécifiquement les 14 véhicules dont le segment a été corrigé

**Effort estimé** : 3-5 heures (régénération fixtures + nouveaux tests).

### 3.4 Séquence d'exécution recommandée

**Phase immédiate (endpoint actuel)** : conserver `DB_V1` comme source de production. Sûr, validé par les 57 cas baseline, identique aux tests. Tracer le passage au catalogue comme dette explicite.

**Phase de réalignement (à planifier)** : exécuter les chantiers 1, 2, 3 dans l'ordre. Effort total estimé : 6-11 heures.

**Phase de bascule** : une fois le catalogue réaligné et validé, basculer l'endpoint sur `buildDbFromCatalog()`. DB_V1 devient fixture de test.

**Phase de nettoyage** : supprimer toute référence à DB_V1 comme source de production dans le code. Documenter clairement son rôle exclusif de fixture.

---

## 4. Définition canonique des segments

Pour trancher définitivement les divergences de segments, CarPIQ a besoin d'une définition canonique non ambiguë de chaque segment. Cette section l'établit.

### 4.1 Les segments canoniques CarPIQ

**small (citadine)** : véhicules urbains compacts, longueur typique inférieure à 4 mètres. Exemples : Toyota Yaris, Renault Clio, Peugeot 208, VW Polo, Opel Corsa.

**compact (compacte)** : véhicules polyvalents, longueur typique 4 à 4,5 mètres. Exemples : VW Golf, Peugeot 308, Toyota Corolla, Renault Mégane.

**berline (berline)** : véhicules trois volumes, longueur typique supérieure à 4,5 mètres. Exemples : Peugeot 508, VW Passat, Audi A4.

**break (break)** : versions allongées avec coffre étendu. Exemples : Peugeot 308 SW, VW Golf Variant, Audi A4 Avant.

**suv_urban (SUV urbain)** : SUV compacts surélevés, longueur typique inférieure à 4,4 mètres. Exemples : Peugeot 2008, Renault Captur, VW T-Cross.

**suv_familial (SUV familial)** : SUV de taille moyenne à grande. Exemples : Peugeot 3008, VW Tiguan, Toyota RAV4.

**coupe_sport (coupé sportif)** : véhicules bas à vocation sportive. Exemples : Alpine A110, Toyota GR86, Porsche 718.

**monospace (monospace)** : véhicules hauts maximisant l'espace intérieur. Exemples : Renault Espace, VW Touran.

### 4.2 Règles de classification

**Règle 1** : un véhicule appartient à un seul segment principal. Les classifications multiples (comme `[compact, coupe_sport]`) sont interdites sauf cas exceptionnel documenté.

**Règle 2** : en cas de doute entre deux segments adjacents (small vs compact), la longueur du véhicule tranche selon les seuils définis en 4.1.

**Règle 3** : un véhicule électrique ou hybride conserve le segment de sa carrosserie. Une Peugeot e-208 est `small` comme la 208 thermique, pas `suv_urban`.

**Règle 4** : toute nouvelle entrée au catalogue doit avoir un segment validé selon ces définitions avant intégration en production.

### 4.3 Application aux 14 divergences

Sur la base de ces définitions canoniques, voici le tranchage des 14 divergences (à confirmer avec le diff exhaustif).

**Cas manifestes (catalogue erroné, corriger vers DB_V1)** :
- e208, 208 : `small` (et non `suv_urban`)
- Polo : `small` (et non `suv_urban`)
- yaris_hev : `small` (et non `[compact, coupe_sport]`)

**Cas discutables (citadines small vs compact, à trancher selon longueur)** :
- Corsa, Ibiza, Clio, Sandero, i20 : probablement `small` selon les longueurs réelles, mais à vérifier au cas par cas

Le diff exhaustif des 14 cas doit être produit pour finaliser ce tranchage.

---

## 5. Gouvernance des données

### 5.1 Principe de gouvernance

Au-delà du cas immédiat, CarPIQ doit établir une gouvernance des données pour éviter que ce type de divergence ne se reproduise.

**Principe directeur** : toute donnée a une source unique et un processus de validation avant intégration en production.

### 5.2 Rôles et responsabilités

**Source de vérité unique** : `vehicle_catalog.json` pour toutes les données véhicules.

**Pipeline d'alimentation** : les scrapers alimentent le catalogue. Toute donnée scrapée passe par une validation avant intégration.

**Validation des segments** : tout nouveau véhicule ou toute modification de segment passe par la validation contre les définitions canoniques de la section 4.

**Fixtures de test** : DB_V1 et les baselines servent exclusivement à valider la non-régression. Elles ne sont jamais source de production.

### 5.3 Processus de modification des données

Quand une donnée véhicule doit être modifiée :
1. La modification se fait dans la source unique (catalogue ou pipeline de scraping)
2. La modification est validée contre les définitions canoniques
3. Les tests de non-régression sont exécutés
4. La modification est documentée dans le decisions-log si elle est structurante

### 5.4 Détection des divergences futures

Pour éviter qu'une divergence silencieuse ne se reproduise, mettre en place un test de cohérence.

**Test de cohérence catalogue** : un test automatique qui vérifie que tous les segments du catalogue respectent les définitions canoniques. Ce test échoue si un véhicule a un segment invalide ou une classification multiple non documentée.

**Test de couverture** : un test qui alerte si des véhicules présents dans les fixtures historiques (DB_V1) disparaissent du catalogue sans décision documentée.

---

## 6. Impact sur la spec V2 et les autres documents

### 6.1 Correction de la spec V2 consolidée

La section 2.3 de la spec V2 consolidée (architecture des données) doit être complétée pour référencer cette annexe C et acter que le SSOT est `vehicle_catalog.json` après réalignement.

### 6.2 Impact sur l'annexe A

Les pages véhicules individuelles (annexe A section 12) doivent être générées depuis le catalogue réaligné, pas depuis DB_V1. Aucune modification structurelle nécessaire, juste la confirmation de la source.

### 6.3 Entrées de decisions-log à créer

Trois entrées minimum pour ce sujet :

**Entrée 1** : Décision SSOT — catalogue comme source unique, DB_V1 comme fixture. Contexte, décision, justification, impact.

**Entrée 2** : Découverte de la divergence segments — 14 cas mesurés, pattern identifié, réalignement planifié.

**Entrée 3** : Définition canonique des segments — établissement des 8 segments avec règles de classification.

---

## 7. Synthèse opérationnelle

### 7.1 Pour l'endpoint immédiat (phase 3 en cours)

Câbler l'endpoint sur `DB_V1` maintenant. C'est sûr, validé par les 57 cas baseline, identique aux tests. Ne pas basculer sur le catalogue tant qu'il n'est pas réaligné, car cela servirait 14 segments faux et introduirait 83 véhicules non validés.

### 7.2 Pour le réalignement (à planifier post-phase 3)

Exécuter les 3 chantiers dans l'ordre :
1. Corriger les 14 segments (2-4h)
2. Statuer sur les 14 véhicules absents, vérifier l'hypothèse de renommage d'ID (1-2h)
3. Valider post-réalignement, régénérer fixtures (3-5h)

Effort total : 6-11 heures réparties sur quelques jours.

### 7.3 Pour la bascule finale

Une fois le catalogue réaligné et validé, basculer l'endpoint sur `buildDbFromCatalog()`, faire de DB_V1 une fixture exclusive, nettoyer le code des références à DB_V1 comme source de production.

### 7.4 Pour la gouvernance pérenne

Mettre en place les tests de cohérence et de couverture pour détecter automatiquement toute divergence future. Documenter le processus de modification des données.

---

## Conclusion

Le conflit de SSOT découvert en phase 3 est résolu par cette annexe. La décision est claire : le catalogue devient la source unique de vérité, DB_V1 devient fixture de test.

La bonne nouvelle de la mesure d'écart est que l'obstacle est petit et localisé. Prix et motorisations parfaitement alignés, seulement 14 segments à corriger sur 293, pattern de divergence lisible. L'effort de réalignement est modéré (6-11 heures), pas un chantier.

La séquence prudente (DB_V1 maintenant, réalignement planifié, bascule validée) permet d'atteindre la cible sans casser la production actuelle ni servir de recommandations fausses.

Cette résolution illustre l'importance de la gouvernance des données pour un produit dont la valeur repose sur la fiabilité. La mise en place des tests de cohérence évitera que ce type de divergence silencieuse ne se reproduise.

---

*Document produit le 26 mai 2026. Annexe C de la spec V2 consolidée CarPIQ. Résout le conflit de SSOT découvert en phase 3 sur la base de la mesure d'écart réelle entre buildDbFromCatalog() et DB_V1.*
