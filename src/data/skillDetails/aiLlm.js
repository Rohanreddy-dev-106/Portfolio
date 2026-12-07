export const aiLlm = {
  NLP: {
    en: {
      subtitle: 'Text processing from tokenization to meaning and intent',
      paragraphs: [
        'Natural language processing is how I make text usable by machines. I work with tokenization, cleaning, embeddings, classification, and summarization so documents and messages become structured features instead of opaque strings.',
        'I use NLP techniques in analytics and AI-assistant work: preparing text, handling noisy or inconsistent entries, and evaluating whether a model understands intent rather than memorizing keywords. Careful preprocessing matters as much as the model choice.',
        'I check output quality manually on representative examples, watch for bias and leakage, and compare simple baselines before reaching for larger models. A small, well-evaluated pipeline usually beats a complex one that nobody has inspected.',
        'I am building stronger foundations in transformers, embeddings, and evaluation for language tasks. My focus is reliable text systems whose errors I can see, measure, and explain. Fine-tuning smaller transformer models on domain text is where my NLP practice is heading next.',
      ],
    },
    fr: {
      subtitle: 'Traitement du texte, de la tokenisation au sens et à l’intention',
      paragraphs: [
        'Le traitement automatique du langage naturel rend le texte exploitable par les machines. Je travaille sur la tokenisation, le nettoyage, les embeddings, la classification et le résumé afin que documents et messages deviennent des caractéristiques structurées plutôt que des chaînes opaques.',
        'J’utilise le NLP dans mes travaux d’analyse et d’assistants IA : préparer le texte, traiter des entrées bruitées ou incohérentes et vérifier si un modèle comprend l’intention plutôt que de mémoriser des mots-clés. Le prétraitement compte autant que le choix du modèle.',
        'Je contrôle manuellement la qualité sur des exemples représentatifs, je surveille les biais et les fuites de données, et je compare des références simples avant d’utiliser de gros modèles. Un petit pipeline bien évalué bat souvent un système complexe que personne n’a inspecté.',
        'Je renforce mes bases sur les transformers, les embeddings et l’évaluation des tâches langagières. Mon objectif est un système de texte fiable, dont les erreurs sont visibles, mesurables et explicables. Affiner de plus petits modèles transformers sur des textes de domaine est la direction de ma pratique NLP.',
      ],
    },
  },
  RAG: {
    en: {
      subtitle: 'Retrieval-augmented answers grounded in your own documents',
      paragraphs: [
        'RAG, or retrieval-augmented generation, grounds a language model in retrieved documents instead of asking it to answer from memory alone. The system searches a knowledge base, passes the best passages to the model, and answers with that evidence in context.',
        'I use RAG thinking in AI analytics work such as DataLens-style assistants: chunk documents carefully, embed them, retrieve by similarity, and keep citations so a user can trace an answer back to its source passage.',
        'Good RAG is mostly data engineering. Chunk size, metadata, filtering, and re-ranking decide whether retrieval returns the right evidence, and evaluation must test retrieval quality separately from answer fluency, because a confident answer can still cite the wrong page.',
        'I am improving hybrid search, query rewriting, and grounded evaluation. My goal is assistants that say what their sources support — and admit uncertainty when the documents do not answer the question. Hybrid sparse-plus-dense retrieval and reranking are the upgrades I am experimenting with for better evidence recall.',
      ],
    },
    fr: {
      subtitle: 'Des réponses augmentées par récupération, ancrées dans vos documents',
      paragraphs: [
        'Le RAG, ou génération augmentée par récupération, ancre un modèle de langage dans des documents retrouvés au lieu de lui demander de répondre de mémoire. Le système interroge une base de connaissances, transmet les meilleurs passages au modèle et répond avec ces preuves en contexte.',
        'J’applique cette logique dans des assistants d’analyse comme DataLens : découper soigneusement les documents, les vectoriser, récupérer par similarité et conserver les citations afin qu’un utilisateur puisse remonter à la source de chaque réponse.',
        'Un bon RAG est surtout de l’ingénierie des données. La taille des extraits, les métadonnées, le filtrage et le réordonnancement décident si la récupération trouve la bonne preuve, et l’évaluation doit tester la récupération séparément de la fluidité, car une réponse assurée peut citer la mauvaise page.',
        'J’améliore la recherche hybride, la réécriture de requêtes et l’évaluation ancrée. Mon objectif est des assistants qui affirment ce que leurs sources soutiennent — et qui avouent leur incertitude quand les documents ne répondent pas. La recherche hybride dense-plus-creuse et le réordonnancement sont les améliorations que j’expérimente pour mieux rappeler les preuves.',
      ],
    },
  },
  LangChain: {
    en: {
      subtitle: 'Composing LLM applications from chains, tools, and retrievers',
      paragraphs: [
        'LangChain is a framework for composing language-model applications out of reusable parts: prompts, models, retrievers, tools, and memory. I use it when a single prompt is no longer enough and an application needs several coordinated steps.',
        'I apply LangChain patterns to build assistants that can retrieve documents, call tools, and structure their output. Breaking a task into explicit components makes each step testable and replaceable, instead of hiding everything inside one long prompt.',
        'I keep chains small and observable. I log inputs and intermediate results, validate structured output, and add fallbacks when a tool fails, because production LLM features fail in messy partial ways rather than clean exceptions.',
        'I am learning evaluation and tracing practices around LangChain so improvements are measured, not guessed. The aim is dependable LLM features that behave the same way on the hundredth call as on the first demo. Structured outputs with strict schemas are my next focus, so downstream code can trust every response shape.',
      ],
    },
    fr: {
      subtitle: 'Composer des applications LLM à partir de chaînes, d’outils et de récupérateurs',
      paragraphs: [
        'LangChain est un framework pour composer des applications de modèles de langage à partir de pièces réutilisables : prompts, modèles, récupérateurs, outils et mémoire. Je l’utilise quand un seul prompt ne suffit plus et qu’une application exige plusieurs étapes coordonnées.',
        'J’applique les patterns LangChain pour construire des assistants capables de retrouver des documents, d’appeler des outils et de structurer leurs réponses. Décomposer une tâche en composants explicites rend chaque étape testable et remplaçable, au lieu de tout cacher dans un long prompt.',
        'Je garde des chaînes petites et observables. Je journalise les entrées et les résultats intermédiaires, je valide les sorties structurées et j’ajoute des replis quand un outil échoue, car les fonctions LLM en production échouent de façon partielle et désordonnée plutôt qu’en exceptions propres.',
        'J’apprends les pratiques d’évaluation et de traçage autour de LangChain afin que les améliorations soient mesurées, non devinées. L’objectif est des fonctions LLM fiables, qui se comportent au centième appel comme lors de la première démo. Les sorties structurées avec schémas stricts sont mon prochain objectif, pour que le code en aval fasse confiance aux formes.',
      ],
    },
  },
  LangGraph: {
    en: {
      subtitle: 'Stateful, controllable agent workflows as graphs',
      paragraphs: [
        'LangGraph models an LLM application as a graph of states and steps, which makes complex agent workflows explicit and controllable. Instead of one opaque loop, every node, branch, and loop is visible in the design.',
        'I use LangGraph concepts when a task needs branching, retries, human review, or memory across steps — for example research or analysis agents that gather evidence, draft, and revise before answering. State flows through the graph so each step knows what came before.',
        'This structure lets me add checkpoints, interrupt for approval, and resume safely. When an agent misbehaves, I can inspect which node produced the bad step instead of re-running the whole chain and hoping the randomness changes.',
        'I am strengthening durable execution, persistence, and evaluation of graph workflows. My goal is agents that are powerful but still auditable, resumable, and boring in exactly the right ways. Adding persistent memory across sessions is next, so long-running agents resume with full context intact.',
      ],
    },
    fr: {
      subtitle: 'Des flux d’agents stateful et contrôlables, modélisés en graphes',
      paragraphs: [
        'LangGraph modélise une application LLM comme un graphe d’états et d’étapes, ce qui rend les flux d’agents complexes explicites et contrôlables. Au lieu d’une boucle opaque, chaque nœud, branchement et boucle est visible dans la conception.',
        'J’utilise les concepts de LangGraph quand une tâche exige des bifurcations, des réessais, une revue humaine ou une mémoire entre étapes — par exemple des agents de recherche qui collectent des preuves, rédigent puis révisent avant de répondre. L’état circule dans le graphe pour que chaque étape sache ce qui précède.',
        'Cette structure permet d’ajouter des points de contrôle, d’interrompre pour validation et de reprendre en sécurité. Quand un agent déraille, je peux inspecter le nœud fautif au lieu de relancer toute la chaîne en espérant que l’aléa change.',
        'Je renforce l’exécution durable, la persistance et l’évaluation des flux en graphe. Mon objectif est des agents puissants mais auditables, reprenables et ennuyeux exactement comme il faut. Ajouter une mémoire persistante entre sessions vient ensuite, pour que les agents longs reprennent avec tout le contexte.',
      ],
    },
  },
  'AI Security': {
    en: {
      subtitle: 'Threat models and defenses for data and model systems',
      paragraphs: [
        'AI security asks how a data or model system can be attacked, misled, or abused — and how to design so those failures stay contained. I approach it as an extension of good ML engineering: trust nothing the system ingests without checking it.',
        'I consider data poisoning, prompt injection, model and data leakage, unsafe tool calls, and over-trust in model output. For each threat I ask what an attacker gains, which component is exposed, and where a validation or permission check belongs.',
        'In my LLM-related work this means sanitizing retrieved content, restricting tool permissions, keeping secrets out of prompts, and treating model answers as untrusted input to downstream steps. Security checks belong inside the pipeline, not bolted on after deployment.',
        'I am studying guardrail tooling, red-teaming habits, and secure deployment patterns. My aim is AI systems that remain useful under adversarial pressure instead of helpful only on friendly inputs. Regular red-team exercises against my own pipelines are the habit I want to build from here on.',
      ],
    },
    fr: {
      subtitle: 'Modèles de menace et défenses pour les systèmes de données et de modèles',
      paragraphs: [
        'La sécurité de l’IA examine comment un système de données ou de modèle peut être attaqué, induit en erreur ou abusé — et comment concevoir pour que ces échecs restent contenus. Je la vois comme un prolongement du bon génie ML : ne rien faire confiance aux entrées sans les vérifier.',
        'Je considère l’empoisonnement de données, l’injection de prompts, les fuites de données et de modèles, les appels d’outils dangereux et la confiance excessive dans les sorties. Pour chaque menace, je demande ce que gagne un attaquant, quel composant est exposé et où placer une validation ou un contrôle d’accès.',
        'Dans mes travaux LLM, cela signifie assainir le contenu récupéré, limiter les permissions des outils, garder les secrets hors des prompts et traiter les réponses du modèle comme des entrées non fiables pour les étapes suivantes. Les contrôles appartiennent au pipeline, pas à un ajout après déploiement.',
        'J’étudie les outils de garde-fous, les réflexes de red-teaming et les motifs de déploiement sécurisé. Mon objectif est des systèmes d’IA utiles aussi sous pression adverse, et pas seulement sur des entrées bienveillantes. Des exercices réguliers de red-teaming contre mes propres pipelines sont l’habitude que je veux construire dès maintenant.',
      ],
    },
  },
  'Prompt Injection Defense': {
    en: {
      subtitle: 'Keeping untrusted text from hijacking the instruction channel',
      paragraphs: [
        'Prompt injection happens when untrusted text — a web page, document, or tool result — contains instructions that try to override the task the user actually gave the model. The defense is separation: instructions come from trusted sources, data stays data.',
        'I practice defenses such as treating retrieved content as untrusted, delimiting it clearly, stripping or flagging instruction-like lines, and never letting retrieved text grant permissions. High-risk actions get explicit confirmation or a allow-list of tools.',
        'I test defenses with adversarial examples of my own, checking whether the model follows the injected instruction, leaks context, or calls a tool it should not. A defense that has never been attacked in testing is only a hope.',
        'I am following current research on instruction hierarchy and spotlighting techniques. My goal is LLM features that keep following the user’s intent even when the documents they read are trying to redirect them. Layered defenses combining detection, privilege limits, and human confirmation are where this work continues.',
      ],
    },
    fr: {
      subtitle: 'Empêcher un texte non fiable de détourner le canal d’instructions',
      paragraphs: [
        'L’injection de prompt survient quand un texte non fiable — page web, document ou résultat d’outil — contient des instructions qui tentent de remplacer la tâche réellement donnée au modèle. La défense est la séparation : les instructions viennent de sources de confiance, les données restent des données.',
        'Je pratique des défenses comme traiter le contenu récupéré comme non fiable, le délimiter clairement, retirer ou signaler les lignes ressemblant à des instructions, et ne jamais laisser un texte récupéré accorder des permissions. Les actions sensibles exigent une confirmation explicite ou une liste d’outils autorisés.',
        'Je teste ces défenses avec mes propres exemples adverses, en vérifiant si le modèle suit l’instruction injectée, fuit du contexte ou appelle un outil interdit. Une défense jamais attaquée en test n’est qu’un espoir.',
        'Je suis les recherches actuelles sur la hiérarchie d’instructions et les techniques de mise en évidence. Mon objectif est des fonctions LLM qui suivent l’intention de l’utilisateur même quand les documents lus tentent de les détourner. Des défenses en couches combinant détection, limites de privilèges et confirmation humaine sont la suite de ce travail.',
      ],
    },
  },
  'LLM Guardrails': {
    en: {
      subtitle: 'Input, output, and action checks around language models',
      paragraphs: [
        'LLM guardrails are the checks placed around a language model: validate what goes in, verify what comes out, and constrain what the system is allowed to do. They turn a probabilistic model into a component a larger system can rely on.',
        'I use guardrail patterns such as schema validation for structured output, topic and toxicity filters on inputs, retrieval grounding checks, and permission gates before tool calls. Each check answers a specific risk instead of vaguely “making the model safer”.',
        'Guardrails also need measurement. I track refusal rates, false positives, and failures that slip through, then tune thresholds with real examples. Too strict blocks legitimate work; too loose is decoration that fails exactly when it matters.',
        'I am learning guardrail frameworks and evaluation suites for LLM features. My aim is layered defense: model, retrieval, and application checks that catch different failures independently. Automated guardrail evaluation in CI is next, so safety checks regress loudly instead of silently.',
      ],
    },
    fr: {
      subtitle: 'Contrôles d’entrée, de sortie et d’action autour des modèles de langage',
      paragraphs: [
        'Les garde-fous LLM sont les contrôles placés autour d’un modèle de langage : valider ce qui entre, vérifier ce qui sort et limiter ce que le système peut faire. Ils transforment un modèle probabiliste en un composant sur lequel un système plus large peut compter.',
        'J’utilise des motifs de garde-fous comme la validation de schéma pour les sorties structurées, les filtres de sujet et de toxicité sur les entrées, les vérifications d’ancrage de la récupération et les portes de permission avant les appels d’outils. Chaque contrôle répond à un risque précis au lieu de rendre vaguement le modèle plus sûr.',
        'Les garde-fous doivent aussi être mesurés. Je suis les taux de refus, les faux positifs et les échecs qui passent au travers, puis j’ajuste les seuils avec des exemples réels. Trop strict bloque le travail légitime ; trop lâche n’est qu’une décoration qui échoue au moment crucial.',
        'J’apprends les frameworks de garde-fous et les suites d’évaluation pour fonctions LLM. Mon objectif est une défense en couches : modèle, récupération et application attrapent indépendamment des échecs différents. L’évaluation automatisée des garde-fous en CI vient ensuite, pour que les contrôles régressent bruyamment plutôt qu’en silence.',
      ],
    },
  },
}
