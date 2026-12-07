export const tools = {
  Git: {
    en: {
      subtitle: 'Version control for reversible, reviewable project history',
      paragraphs: [
        'Git is how I keep project history honest and reversible. I use it to snapshot working states, experiment without fear, and return to the exact version that produced a result when a notebook or model changes behavior.',
        'My workflow is small, frequent commits with messages that explain why a change happened. Branches let me try a different preprocessing or model variant in isolation, then merge only when the experiment earns it.',
        'Git also protects collaboration: diffs show precisely what changed, and a clean history makes code review and debugging far faster. I keep generated files and secrets out of the repository with a deliberate .gitignore.',
        'I am strengthening rebasing, bisecting, and worktree habits for parallel experiments. The goal is a history that reads like a lab notebook — every decision traceable, every dead end recoverable. Interactive rebasing for feature branches is the next habit I am deliberately practicing on real projects.',
      ],
    },
    fr: {
      subtitle: 'Contrôle de version pour un historique réversible et relisible',
      paragraphs: [
        'Git garde l’historique de mes projets honnête et réversible. Je l’utilise pour capturer des états de travail, expérimenter sans crainte et revenir à la version exacte qui a produit un résultat quand un notebook ou un modèle change de comportement.',
        'Mon flux repose sur de petits commits fréquents, avec des messages qui expliquent pourquoi un changement a eu lieu. Les branches me permettent de tester un autre prétraitement ou une variante de modèle en isolation, puis de fusionner seulement quand l’expérience le mérite.',
        'Git protège aussi la collaboration : les diffs montrent précisément ce qui a changé, et un historique propre accélère la revue de code et le débogage. Je garde les fichiers générés et les secrets hors du dépôt grâce à un .gitignore réfléchi.',
        'Je renforce le rebase, le bisect et les worktrees pour des expériences parallèles. L’objectif est un historique qui se lit comme un cahier de laboratoire — chaque décision traçable, chaque impasse récupérable. Le rebase interactif sur les branches de fonctionnalités est l’habitude que je pratique délibérément sur de vrais projets.',
      ],
    },
  },
  GitHub: {
    en: {
      subtitle: 'Publishing, reviewing, and presenting project work',
      paragraphs: [
        'GitHub is where my projects become public evidence. I use it to publish repositories with clear READMEs, present code and results, and keep a visible record of how each project evolved from first commit to final version.',
        'I organize repositories so another developer can understand them quickly: purpose up front, run instructions, dependencies, and screenshots or outputs where they help. Issues and pull-request style reviews keep even solo work accountable.',
        'GitHub also shaped how I present this portfolio: each project links to its source so claims about accuracy or features can be inspected. Transparency about code quality, tests, and limitations builds more trust than any screenshot.',
        'I am improving CI checks, release tagging, and project documentation templates. My goal is repositories that work as both working tools and readable case studies for other engineers. Adding contribution guidelines and issue templates will make my repositories easier for others to join and review.',
      ],
    },
    fr: {
      subtitle: 'Publier, relire et présenter le travail de projet',
      paragraphs: [
        'GitHub est l’endroit où mes projets deviennent des preuves publiques. Je l’utilise pour publier des dépôts avec des README clairs, présenter code et résultats, et garder une trace visible de l’évolution de chaque projet, du premier commit à la version finale.',
        'J’organise mes dépôts pour qu’un autre développeur les comprenne vite : objectif en tête, instructions d’exécution, dépendances, et captures ou sorties quand elles aident. Les issues et les revues façon pull request rendent même le travail en solo responsable.',
        'GitHub a aussi façonné ce portfolio : chaque projet renvoie à son code source, afin que les affirmations sur la précision ou les fonctions puissent être inspectées. La transparence sur la qualité du code, les tests et les limites inspire plus de confiance qu’une capture d’écran.',
        'J’améliore les vérifications CI, l’étiquetage de versions et les modèles de documentation. Mon objectif est des dépôts qui servent à la fois d’outils de travail et d’études de cas lisibles pour d’autres ingénieurs. Ajouter des guides de contribution et des modèles d’issues rendra mes dépôts plus faciles à rejoindre et à relire.',
      ],
    },
  },
  'Jupyter Notebook': {
    en: {
      subtitle: 'Interactive notebooks for exploration and experiments',
      paragraphs: [
        'Jupyter Notebook is my laboratory for exploratory analysis and experiments. It lets me interleave code, charts, and written reasoning, so an investigation reads like a story: question, evidence, plot, conclusion.',
        'I use notebooks to profile datasets, test transformations, and compare models with visible intermediate outputs. That immediacy is ideal for discovering leakage, odd categories, or skewed features before any production code is written.',
        'I also treat notebook hygiene seriously: run cells top-to-bottom before finishing, keep outputs meaningful, and move reusable logic into modules once an experiment stabilizes. A messy notebook full of hidden state helps nobody, including future me.',
        'I am improving reproducibility with papermill-style execution and clearer narrative structure. The goal is notebooks that teach, verify, and can be rerun cleanly by anyone who opens them. Turning stable notebooks into scheduled reports is the direction I want to take this workflow next.',
      ],
    },
    fr: {
      subtitle: 'Notebooks interactifs pour l’exploration et les expériences',
      paragraphs: [
        'Jupyter Notebook est mon laboratoire d’analyse exploratoire et d’expérimentation. Il permet d’entrelacer code, graphiques et raisonnement écrit, pour qu’une investigation se lise comme un récit : question, preuve, graphique, conclusion.',
        'J’utilise les notebooks pour profiler des jeux de données, tester des transformations et comparer des modèles avec des sorties intermédiaires visibles. Cette immédiateté est idéale pour découvrir fuites de données, catégories étranges ou variables asymétriques avant d’écrire du code de production.',
        'Je soigne aussi l’hygiène des notebooks : exécuter les cellules de haut en bas avant de terminer, garder des sorties significatives, et déplacer la logique réutilisable dans des modules dès qu’une expérience se stabilise. Un notebook désordonné, plein d’états cachés, n’aide personne — pas même mon futur moi.',
        'J’améliore la reproductibilité avec une exécution façon papermill et une structure narrative plus claire. L’objectif est des notebooks qui enseignent, vérifient et se relancent proprement par quiconque les ouvre. Transformer les notebooks stables en rapports planifiés est la direction que je veux donner à ce flux de travail.',
      ],
    },
  },
  Linux: {
    en: {
      subtitle: 'A dependable shell environment for development and deployment',
      paragraphs: [
        'Linux is my daily development environment. Working in a Unix-like shell taught me how programs actually run: files, permissions, processes, packages, and environments are all visible and scriptable instead of hidden behind a GUI.',
        'I use the terminal for Git, Python environments, package management, file inspection, and automation scripts. Commands like grep, find, and pipes over files replaced many manual steps in data-preparation and experiment workflows.',
        'Linux also connects development to deployment. Understanding paths, permissions, and services makes servers, containers, and CI runners far less mysterious, and debugging a broken environment becomes systematic rather than guesswork.',
        'I am strengthening shell scripting, systemd services, and container basics. My goal is an environment I can rebuild from scratch and explain — a reproducible foundation under every project I ship. Containerizing my dev setup with Docker on Linux is next, so the environment travels with the project.',
      ],
    },
    fr: {
      subtitle: 'Un environnement shell fiable pour développer et déployer',
      paragraphs: [
        'Linux est mon environnement de développement quotidien. Travailler dans un shell Unix m’a appris comment les programmes tournent réellement : fichiers, permissions, processus, paquets et environnements sont visibles et scriptables au lieu d’être cachés derrière une interface graphique.',
        'J’utilise le terminal pour Git, les environnements Python, la gestion de paquets, l’inspection de fichiers et les scripts d’automatisation. Des commandes comme grep, find et les pipes sur fichiers ont remplacé bien des étapes manuelles dans la préparation des données et les expériences.',
        'Linux relie aussi le développement au déploiement. Comprendre chemins, permissions et services rend serveurs, conteneurs et exécuteurs CI bien moins mystérieux, et le débogage d’un environnement cassé devient systématique plutôt que deviné.',
        'Je renforce les scripts shell, les services systemd et les bases des conteneurs. Mon objectif est un environnement que je peux reconstruire de zéro et expliquer — une fondation reproductible sous chaque projet livré. Conteneuriser mon environnement avec Docker sous Linux vient ensuite, pour que l’environnement voyage avec le projet.',
      ],
    },
  },
}
