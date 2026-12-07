export const machineLearning = {
  'Scikit-learn': {
    en: {
      subtitle: 'Classical ML workflows with pipelines, selection, and metrics',
      paragraphs: [
        'Scikit-learn is my main library for classical machine learning. It provides a consistent API for preprocessing, model selection, training, and evaluation, so I can compare algorithms without rewriting the surrounding workflow.',
        'I use pipelines to combine imputers, encoders, scalers, and estimators, which keeps preprocessing inside cross-validation and reduces leakage. I rely on train-test splits, GridSearchCV, and metric functions to turn experiments into repeatable comparisons.',
        'In academic projects I have used classification and regression models, confusion matrices, and cross-validation scores to judge whether a result is stable. I keep the baseline simple, then add complexity only when the evidence supports it.',
        'I am deepening my understanding of calibration, nested cross-validation, and custom transformers. I want to explain not just which model won, but why it won and where it is likely to fail on new data. Calibration and honest error analysis come next, so model choice rests on evidence rather than leaderboard excitement.',
      ],
    },
    fr: {
      subtitle: 'Flux ML classiques avec pipelines, sélection et métriques',
      paragraphs: [
        'Scikit-learn est ma bibliothèque principale pour le machine learning classique. Elle offre une API cohérente pour le prétraitement, la sélection de modèles, l’entraînement et l’évaluation, ce qui me permet de comparer des algorithmes sans réécrire tout le flux de travail.',
        'J’utilise des pipelines pour combiner imputation, encodage, normalisation et estimateurs, ce qui garde le prétraitement à l’intérieur de la validation croisée et limite les fuites de données. Je m’appuie sur les découpages entraînement-test, GridSearchCV et les métriques pour rendre les expériences comparables.',
        'Dans mes projets académiques, j’ai utilisé des modèles de classification et de régression, des matrices de confusion et des scores de validation croisée pour juger de la stabilité d’un résultat. Je commence par une base simple, puis j’ajoute de la complexité seulement lorsque les preuves le justifient.',
        'J’approfondis la calibration, la validation croisée imbriquée et les transformateurs personnalisés. Je veux expliquer non seulement quel modèle gagne, mais pourquoi il gagne et où il risque d’échouer sur de nouvelles données. La calibration et l’analyse d’erreurs honnête viennent ensuite, pour fonder le choix du modèle sur des preuves.',
      ],
    },
  },
  'Data Preprocessing': {
    en: {
      subtitle: 'Turning raw, uneven records into a trustworthy model matrix',
      paragraphs: [
        'Data preprocessing is the discipline of turning raw, uneven records into a clean matrix a model can trust. I treat it as part of the experiment, not a preliminary chore, because every choice changes what the model can learn.',
        'I inspect missing values, duplicates, outliers, units, and inconsistent categories before encoding or scaling. I separate numeric and categorical paths, fit transformations only on training data, and keep a record of every rule so the same process can be applied to new rows.',
        'In my projects, preprocessing has included image normalization, text cleanup, column selection, and handling class imbalance. I compare distributions before and after a step and check that no identifier or future information leaks into the features.',
        'I am building more reusable preprocessing components and learning to document data assumptions explicitly. My goal is a pipeline that is easy to audit, safe to rerun, and honest about what was removed or changed. Versioning the preprocessing rules alongside the data will make every experiment reproducible down to the last renamed column.',
      ],
    },
    fr: {
      subtitle: 'Transformer des données brutes en matrice fiable pour le modèle',
      paragraphs: [
        'Le prétraitement des données consiste à transformer des enregistrements bruts et irréguliers en une matrice fiable pour le modèle. Je le considère comme une partie de l’expérience, et non comme une corvée préliminaire, car chaque choix modifie ce que le modèle peut apprendre.',
        'J’examine les valeurs manquantes, les doublons, les valeurs aberrantes, les unités et les catégories incohérentes avant l’encodage ou la normalisation. Je sépare les traitements numériques et catégoriels, j’ajuste les transformations uniquement sur les données d’entraînement et je consigne chaque règle pour pouvoir l’appliquer aux nouvelles lignes.',
        'Dans mes projets, le prétraitement a couvert la normalisation d’images, le nettoyage de texte, la sélection de colonnes et la gestion du déséquilibre des classes. Je compare les distributions avant et après chaque étape et je vérifie qu’aucun identifiant ni information future ne fuit dans les variables.',
        'Je construis des composants de prétraitement plus réutilisables et j’apprends à documenter explicitement les hypothèses sur les données. Mon objectif est un pipeline facile à auditer, sûr à relancer et honnête sur ce qui a été supprimé ou modifié. Versionner les règles de prétraitement avec les données rendra chaque expérience reproductible jusqu’à la dernière colonne renommée.',
      ],
    },
  },
  'Feature Engineering': {
    en: {
      subtitle: 'Building and selecting variables that carry real signal',
      paragraphs: [
        'Feature engineering is where domain understanding meets modeling. I create, transform, and select variables that make the signal easier for a model to learn, while trying to keep the final feature set small enough to explain.',
        'I derive ratios, time-based indicators, text statistics, and image descriptors when the raw column is not directly useful. I check each new feature for leakage, stability, and whether it improves validation performance rather than just training performance.',
        'In project work I have combined hand-crafted image features with learned representations and compared the result against a simpler baseline. That habit keeps me honest about whether added complexity is earning its place.',
        'I am studying target encoding, interaction terms, and automated feature selection with proper validation. I want to build features that are both predictive and defensible, with a clear reason for every transformation. Automated feature stores are on my reading list, balanced against keeping every feature definition explainable by hand.',
      ],
    },
    fr: {
      subtitle: 'Construire et sélectionner des variables porteuses de signal',
      paragraphs: [
        'L’ingénierie des variables est le point où la connaissance du domaine rencontre la modélisation. Je crée, transforme et sélectionne des variables qui rendent le signal plus facile à apprendre, tout en gardant un ensemble final assez petit pour être expliqué.',
        'Je dérive des ratios, des indicateurs temporels, des statistiques de texte et des descripteurs d’image lorsque la colonne brute n’est pas directement utile. Je vérifie chaque nouvelle variable pour les fuites, la stabilité et son apport en validation, et non seulement sur l’entraînement.',
        'Dans mes projets, j’ai combiné des caractéristiques d’image construites à la main avec des représentations apprises, puis comparé le résultat à une base plus simple. Cette habitude m’oblige à vérifier si la complexité ajoutée mérite sa place.',
        'J’étudie l’encodage ciblé, les termes d’interaction et la sélection automatique de variables avec une validation rigoureuse. Je veux construire des variables à la fois prédictives et défendables, avec une raison claire pour chaque transformation. Les magasins de caractéristiques automatisés sont à mon programme de lecture, sans perdre l’explicabilité manuelle.',
      ],
    },
  },
  'Model Training': {
    en: {
      subtitle: 'Controlled fitting, validation splits, and reproducible runs',
      paragraphs: [
        'Model training is the controlled process of fitting a model to data and checking that it generalizes. I care about clear splits, sensible baselines, and training loops that record what changed, so a result can be reproduced and explained.',
        'I start with a simple reference model, then tune capacity, regularization, and hyperparameters against a validation set. For deep learning I monitor loss and task metrics, use early stopping, and keep checkpoints when a run is worth comparing.',
        'In PulpFibrilNet I worked with a fine-tuned ResNet-50 and a YOLOv4 post-processing stage, which required careful data handling and repeated evaluation across lighting and noise conditions. I treat training as an experiment log, not a single number.',
        'I am improving experiment tracking, reproducibility, and efficient use of compute. I want to understand learning curves and failure modes well enough to choose the next experiment deliberately rather than by trial and error. Experiment tracking with logged parameters and seeds is next, so any trained model can be recreated exactly on demand.',
      ],
    },
    fr: {
      subtitle: 'Ajustement contrôlé, découpages de validation et exécutions reproductibles',
      paragraphs: [
        'L’entraînement d’un modèle est le processus contrôlé d’ajustement sur les données, avec une vérification de la généralisation. J’accorde de l’importance aux découpages clairs, aux bases de référence simples et aux boucles qui consignent les changements, afin qu’un résultat puisse être reproduit et expliqué.',
        'Je commence par un modèle de référence simple, puis j’ajuste la capacité, la régularisation et les hyperparamètres sur un ensemble de validation. Pour le deep learning, je surveille la perte et les métriques métier, j’utilise l’arrêt précoce et je conserve des points de contrôle lorsqu’une exécution mérite d’être comparée.',
        'Dans PulpFibrilNet, j’ai travaillé avec un ResNet-50 affiné et un post-traitement YOLOv4, ce qui exigeait une gestion rigoureuse des données et des évaluations répétées sous différentes conditions de lumière et de bruit. Je considère l’entraînement comme un journal d’expériences, pas comme un chiffre unique.',
        'J’améliore le suivi des expériences, la reproductibilité et l’usage efficace des ressources de calcul. Je veux comprendre les courbes d’apprentissage et les modes d’échec pour choisir l’expérience suivante de manière réfléchie, plutôt que par essais successifs. Le suivi d’expériences avec paramètres et graines journalisés vient ensuite, pour recréer chaque modèle exactement à la demande.',
      ],
    },
  },
  'Model Evaluation': {
    en: {
      subtitle: 'Measuring whether a model is useful, stable, and honest',
      paragraphs: [
        'Model evaluation is how I decide whether a model is useful. I choose metrics that match the cost of mistakes, compare against a baseline, and inspect errors by class, segment, and confidence instead of trusting one aggregate score.',
        'I use confusion matrices, precision, recall, F1, ROC-AUC, and regression errors depending on the task. I check calibration and stability across folds, and I keep a holdout set or a clear validation protocol so the final judgment is not tuned to the test data.',
        'In project reports I present both the headline metric and the conditions under which it was measured. For image work I look at false positives and false negatives, because a single average can hide the errors that matter most in practice.',
        'I am learning more about confidence intervals, subgroup analysis, and evaluation under distribution shift. My aim is to communicate uncertainty honestly and to connect model scores to the decisions they are meant to support. Error analysis dashboards per class are next on my list, turning evaluation from a score into a debugging routine.',
      ],
    },
    fr: {
      subtitle: 'Mesurer si un modèle est utile, stable et honnête',
      paragraphs: [
        'L’évaluation d’un modèle détermine s’il est réellement utile. Je choisis des métriques adaptées au coût des erreurs, je compare à une base de référence et j’examine les erreurs par classe, segment et niveau de confiance plutôt que de me fier à un score global.',
        'J’utilise les matrices de confusion, la précision, le rappel, le F1, l’AUC ROC et les erreurs de régression selon la tâche. Je vérifie la calibration et la stabilité entre les plis, et je conserve un jeu de test ou un protocole de validation clair pour ne pas ajuster le jugement final aux données de test.',
        'Dans mes rapports de projet, je présente la métrique principale et les conditions de sa mesure. Pour le travail sur les images, j’examine les faux positifs et les faux négatifs, car une moyenne unique peut masquer les erreurs les plus importantes en pratique.',
        'J’approfondis les intervalles de confiance, l’analyse par sous-groupes et l’évaluation sous décalage de distribution. Mon objectif est de communiquer l’incertitude avec honnêteté et de relier les scores du modèle aux décisions qu’ils doivent éclairer. Des tableaux d’analyse d’erreurs par classe sont à venir, pour transformer l’évaluation en routine de débogage.',
      ],
    },
  },
}
