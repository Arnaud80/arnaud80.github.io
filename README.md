# duhamel.biz — Portfolio personnel

Site vitrine personnel d'**Arnaud Duhamel** (DuduCorp), hébergé sur GitHub Pages.
Une seule page statique, en HTML + CSS + JS vanilla, sans framework ni CDN, bilingue FR/EN.

## Qualité du code

[![Quality Gate Sonar](https://sonarcloud.io/api/project_badges/measure?project=Arnaud80_arnaud80.github.io&metric=alert_status)](https://sonarcloud.io/summary/overall?id=Arnaud80_arnaud80.github.io)
[![Maintenabilité Sonar](https://sonarcloud.io/api/project_badges/measure?project=Arnaud80_arnaud80.github.io&metric=sqale_rating)](https://sonarcloud.io/summary/overall?id=Arnaud80_arnaud80.github.io)
[![Fiabilité Sonar](https://sonarcloud.io/api/project_badges/measure?project=Arnaud80_arnaud80.github.io&metric=reliability_rating)](https://sonarcloud.io/summary/overall?id=Arnaud80_arnaud80.github.io)
[![Sécurité Sonar](https://sonarcloud.io/api/project_badges/measure?project=Arnaud80_arnaud80.github.io&metric=security_rating)](https://sonarcloud.io/summary/overall?id=Arnaud80_arnaud80.github.io)

## Aperçu local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique (ancres `#apps`, `#about`, `#contact`). Chaque texte existe en `data-fr` / `data-en`. |
| `styles.css` | Thème sombre (dégradé `#0b1020 → #101830`, cartes `#141d38`, accents `#5b8cff → #8f6bff`). Mobile-first. |
| `script.js` | Bascule FR/EN (boutons de la nav, français par défaut, préférence memorisée). |
| `assets/logo-duducorp.png` | Logo DuduCorp officiel (repris du site précédent). |
| `assets/screenshot-*.png` | Captures réelles : pages d'accueil d'OpenRanking et TidyKinly, écran de DuduOs dans QEMU (1200×750). |
| `assets/reconstitution-dudutracker.png` | Reconstitution de l'interface DuduTracker d'après son code source (CSS et structure verbatim, données d'exemple). |
| `assets/archive-lasouris.png` | Carte « archive » de LaSouris : illustration originale de l'article Progr@zine (1997) extraite du dépôt. |
| `assets/og-image.png` | Image Open Graph 1200×630. |
| `favicon.ico`, `assets/favicon-32.png`, `apple-touch-icon.png` | Icônes du site déclinées du logo (badge « D </> »). |
| `CNAME` | Domaine personnalisé : `www.duhamel.biz`. |
| `sitemap.xml`, `robots.txt` | SEO de base. |

## Modifier les textes

Les deux versions de chaque texte sont dans `index.html`, attributs `data-fr` et `data-en`.
Les titres et meta descriptions traduits sont dans `script.js` (`titles`, `descriptions`).

## Déploiement

Ce dépôt est un **site utilisateur** GitHub Pages (`arnaud80.github.io`) : chaque push sur
`main` est publié automatiquement. Le domaine personnalisé est porté par le fichier `CNAME`.

DNS à configurer chez le registrar :

- `www.duhamel.biz` → `CNAME arnaud80.github.io`
- `duhamel.biz` → enregistrements `A` : `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153`

Une fois le DNS propagé et le certificat émis, activer **Enforce HTTPS**
dans *Settings → Pages*.

## Versions et releases

La version courante est `1.0.0`. Elle est enregistrée dans `VERSION` et affichée dans le
footer sous la forme `v1.0.0`. La CI vérifie le format semver et la cohérence entre ces
deux emplacements.

Pour une release, mettre à jour ces deux emplacements puis créer un tag Git annoté `vX.Y.Z`
sur le commit validé. Le tag doit correspondre à la version du commit. Incrémenter selon
[semver](https://semver.org/lang/fr/) :

- `PATCH` (`1.0.1`) : correction de contenu, de bug, d'accessibilité ou de SEO ;
- `MINOR` (`1.1.0`) : nouvelle section ou fonctionnalité rétrocompatible ;
- `MAJOR` (`2.0.0`) : refonte ou changement incompatible, notamment avec les URL et ancres existantes.

## CI

La CI GitHub Actions (`.github/workflows/ci.yml`) vérifie la syntaxe JavaScript puis lance
l'analyse SonarQube Cloud sur `main` et sur les pull requests. La configuration du projet est
dans `sonar-project.properties`.

Ajouter le secret d'action `SONAR_TOKEN` dans **Settings → Secrets and variables → Actions**
avec un token SonarQube Cloud autorisé à analyser le projet `Arnaud80_arnaud80.github.io`.
Les pull requests venant d'un fork exécutent uniquement la validation, car les secrets GitHub
ne leur sont pas exposés.
