export const dataAnalysis = {
  NumPy: {
    en: {
      subtitle: 'Fast numerical arrays for data, images, and model inputs',
      paragraphs: [
        'NumPy is the numerical foundation under most of my Python work. It gives me fast arrays, broadcasting, and vectorized operations, which are essential when data arrives as images, feature matrices, or long sequences of measurements.',
        'I use NumPy to reshape image tensors, normalize pixel values, compute statistics, and prepare arrays for Scikit-learn and TensorFlow. In AstroDenoise it supports filtering and metric calculations; in ML pipelines it keeps feature transformations compact and predictable.',
        'My projects rely on vectorized code instead of Python loops for heavy numeric work. I check shapes early, keep dtypes intentional, and test small examples before scaling up, which reduces silent broadcasting bugs and makes image-processing steps easier to debug.',
        'I am exploring memory layout, strides, and advanced indexing to write faster code on larger arrays. I also want to become more comfortable with profiling NumPy operations so I can identify whether time is spent in data movement, math, or model code. Mastering these details will let my preprocessing scale to bigger image datasets without rewriting the core logic each time.',
      ],
    },
    fr: {
      subtitle: 'Tableaux numériques rapides pour les données, les images et les modèles',
      paragraphs: [
        'NumPy constitue la base numérique de la plupart de mes travaux Python. Il m’offre des tableaux rapides, le broadcasting et des opérations vectorisées, indispensables lorsque les données arrivent sous forme d’images, de matrices de variables ou de longues séries de mesures.',
        'Je l’utilise pour redimensionner des tenseurs d’images, normaliser les pixels, calculer des statistiques et préparer les tableaux destinés à Scikit-learn et TensorFlow. Dans AstroDenoise, il soutient le filtrage et le calcul des métriques ; dans les pipelines ML, il rend les transformations compactes et prévisibles.',
        'Mes projets privilégient le code vectorisé aux boucles Python pour les calculs lourds. Je vérifie tôt les dimensions, je choisis les types de données avec intention et je teste sur de petits exemples avant de changer d’échelle, ce qui limite les erreurs de broadcasting et facilite le débogage.',
        'J’explore l’organisation mémoire, les strides et l’indexation avancée pour accélérer le traitement de grands tableaux. Je souhaite aussi mieux profiler les opérations NumPy afin d’identifier si le temps se consume dans les déplacements de données, les calculs ou le code du modèle. Maîtriser ces détails me permettra de traiter de plus grands jeux d’images sans réécrire la logique à chaque fois.',
      ],
    },
  },
  Pandas: {
    en: {
      subtitle: 'Readable tabular analysis from raw CSV to clean summary',
      paragraphs: [
        'Pandas is my main tool for tabular analysis. I use DataFrames to load messy files, inspect columns, clean values, and move between summary tables and detailed records without losing context. It is where most exploratory work begins.',
        'DataLens and my academic analysis rely on Pandas for CSV ingestion, missing-value handling, grouping, joins, and time-based checks. I use chained but readable transformations, keep a copy of the raw data, and document each cleaning decision so results can be reproduced.',
        'I routinely check dtypes, duplicate keys, null counts, and summary statistics before modeling. I prefer explicit column selection and small validation steps over silent in-place edits, which makes it easier to spot a broken merge or an unexpected category.',
        'I am improving my use of MultiIndex, categorical dtypes, and memory-efficient loading for larger files. I also want to write more reusable transformation functions so the same cleaning logic can serve notebooks, tests, and production scripts. With larger datasets ahead, cleaner transformation functions will make the same analysis reusable across notebooks, tests, and scripts.',
      ],
    },
    fr: {
      subtitle: 'Analyse tabulaire lisible, du CSV brut à la synthèse propre',
      paragraphs: [
        'Pandas est mon principal outil d’analyse tabulaire. J’utilise les DataFrames pour charger des fichiers imparfaits, inspecter les colonnes, nettoyer les valeurs et passer des tableaux de synthèse aux enregistrements détaillés sans perdre le contexte. C’est là que commence la plupart de l’exploration.',
        'DataLens et mes analyses académiques s’appuient sur Pandas pour l’import de CSV, la gestion des valeurs manquantes, les regroupements, les jointures et les contrôles temporels. J’enchaîne des transformations lisibles, je conserve une copie des données brutes et je documente chaque décision de nettoyage.',
        'Je vérifie systématiquement les types, les clés dupliquées, les valeurs nulles et les statistiques descriptives avant la modélisation. Je privilégie la sélection explicite des colonnes et de petites validations aux modifications silencieuses en place, ce qui aide à repérer une jointure cassée ou une catégorie inattendue.',
        'J’améliore l’usage des MultiIndex, des types catégoriels et du chargement économe en mémoire pour les gros fichiers. Je veux aussi écrire des fonctions de transformation réutilisables afin que la même logique de nettoyage serve aux notebooks, aux tests et aux scripts de production. Sur de plus grands jeux de données, des fonctions de transformation propres rendront la même analyse réutilisable partout.',
      ],
    },
  },
  Matplotlib: {
    en: {
      subtitle: 'Static charts and diagnostic plots that explain a result',
      paragraphs: [
        'Matplotlib is my default library for static charts and diagnostic plots. I use it to look at distributions, trends, residuals, and image-processing results before deciding whether a model or a cleaning step is behaving as expected.',
        'I build figures for exploratory analysis, reports, and project documentation. I rely on explicit axes, labels, units, and consistent colors so a chart can be read without the surrounding notebook. Subplots help me compare before-and-after states in one view.',
        'In AstroDenoise and data-analysis exercises, Matplotlib exposes noise, outliers, and changes in scale that summary statistics can hide. I save figures with clear filenames and use them to verify that a transformation improved the result rather than merely shifting it.',
        'I am refining layout control, accessibility, and publication-quality styling. I want every figure to communicate one idea quickly, with readable type and a clear takeaway, whether it appears in a notebook or in a final report. I also want reusable style presets, so every new figure starts publication-ready instead of being reformatted by hand.',
      ],
    },
    fr: {
      subtitle: 'Graphiques statiques et tracés de diagnostic qui expliquent un résultat',
      paragraphs: [
        'Matplotlib est ma bibliothèque de référence pour les graphiques statiques et les tracés de diagnostic. Je l’utilise pour examiner les distributions, les tendances, les résidus et les résultats de traitement d’image avant de juger si un modèle ou une étape de nettoyage se comporte comme prévu.',
        'Je construis des figures pour l’analyse exploratoire, les rapports et la documentation de projet. Je m’appuie sur des axes, des libellés, des unités et des couleurs cohérentes afin qu’un graphique se lise sans le notebook. Les sous-graphiques me permettent de comparer un avant et un après dans une même vue.',
        'Dans AstroDenoise et mes exercices d’analyse, Matplotlib révèle le bruit, les valeurs aberrantes et les changements d’échelle que les statistiques résumées peuvent masquer. J’enregistre les figures avec des noms explicites et je les utilise pour vérifier qu’une transformation améliore réellement le résultat.',
        'J’affine le contrôle de la mise en page, l’accessibilité et le style de qualité publication. Je veux que chaque figure transmette une idée rapidement, avec une typographie lisible et un message clair, qu’elle apparaisse dans un notebook ou dans un rapport final. Je veux aussi des styles réutilisables, pour que chaque figure parte prête à publier au lieu d’être reformattée à la main.',
      ],
    },
  },
  Seaborn: {
    en: {
      subtitle: 'Statistical views for distributions, groups, and correlations',
      paragraphs: [
        'Seaborn helps me explore statistical relationships quickly. I use it for distributions, category comparisons, correlation views, and regression plots that would take longer to assemble with lower-level Matplotlib calls.',
        'I apply Seaborn during exploratory analysis to compare groups, inspect spread, and spot interactions before feature selection. I keep plots small and purposeful, then move the final message into a cleaner Matplotlib figure when a report needs tighter control.',
        'In coursework and project notebooks, Seaborn has helped me notice class imbalance, skewed features, and suspicious correlations early. Those observations shape preprocessing choices and prevent me from training on patterns that are artifacts of the sample.',
        'I am learning to pair statistical plots with the right summary tests and to avoid overloading a single figure. My aim is to use Seaborn as a thinking tool, not decoration, and to make every visual lead to a concrete modeling decision. Next I will pair more plots with confidence intervals, so visual impressions are always backed by quantified uncertainty.',
      ],
    },
    fr: {
      subtitle: 'Vues statistiques des distributions, groupes et corrélations',
      paragraphs: [
        'Seaborn m’aide à explorer rapidement les relations statistiques. Je l’utilise pour les distributions, les comparaisons de catégories, les vues de corrélation et les tracés de régression qui prendraient plus de temps à construire avec Matplotlib seul.',
        'Je mobilise Seaborn pendant l’analyse exploratoire pour comparer des groupes, examiner la dispersion et repérer les interactions avant la sélection des variables. Je garde des graphiques petits et ciblés, puis je reprends le message final dans une figure Matplotlib plus contrôlée lorsque le rapport l’exige.',
        'Dans mes cours et mes notebooks de projet, Seaborn m’a aidé à repérer tôt le déséquilibre des classes, les variables asymétriques et les corrélations suspectes. Ces observations orientent le prétraitement et m’évitent d’apprendre des motifs qui ne sont que des artefacts de l’échantillon.',
        'J’apprends à associer les graphiques statistiques aux bons tests de synthèse et à ne pas surcharger une même figure. Mon objectif est de faire de Seaborn un outil de réflexion, non une décoration, et de relier chaque visualisation à une décision de modélisation concrète. Ensuite, j’associerai davantage de graphiques à des intervalles de confiance, pour appuyer l’impression visuelle par l’incertitude.',
      ],
    },
  },
}
