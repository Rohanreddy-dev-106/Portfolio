export const deepLearning = {
  TensorFlow: {
    en: {
      subtitle: 'Neural networks for images, sequences, and learned features',
      paragraphs: [
        'TensorFlow is my main framework for building neural networks when hand-crafted features are not enough. I use it to define models, train them on prepared tensors, and evaluate whether learned representations actually improve over a classical baseline.',
        'In PulpFibrilNet I fine-tuned a ResNet-50 so the network could learn fibril textures directly from micrographs instead of relying only on shape rules. I handled resizing, normalization, augmentation, and class checks inside the data pipeline so training stayed reproducible.',
        'I monitor validation accuracy, loss curves, and confusion patterns rather than trusting a single training score. When performance stalls, I inspect the images the model gets wrong first, then adjust data, augmentation, or architecture instead of blindly adding epochs.',
        'I am strengthening transfer learning, mixed precision, and model export with TensorFlow/Keras. My goal is to ship compact, well-evaluated networks that still run comfortably on modest hardware. Exporting trained models to lightweight formats for deployment is the practical skill I am building toward next.',
      ],
    },
    fr: {
      subtitle: 'Réseaux de neurones pour images, séquences et représentations apprises',
      paragraphs: [
        'TensorFlow est mon framework principal pour construire des réseaux de neurones lorsque les caractéristiques manuelles ne suffisent plus. Je l’utilise pour définir des modèles, les entraîner sur des tenseurs préparés et vérifier si les représentations apprises battent réellement une référence classique.',
        'Dans PulpFibrilNet, j’ai affiné un ResNet-50 afin que le réseau apprenne les textures de fibres directement depuis les micrographies, au lieu de ne dépendre que de règles de forme. J’ai géré le redimensionnement, la normalisation, l’augmentation et les classes dans le pipeline pour garder un entraînement reproductible.',
        'Je surveille la précision en validation, les courbes de perte et les erreurs de confusion plutôt qu’un seul score d’entraînement. Quand la performance stagne, j’inspecte d’abord les images mal classées, puis j’ajuste les données, l’augmentation ou l’architecture au lieu d’ajouter aveuglément des époques.',
        'Je renforce le transfert d’apprentissage, la précision mixte et l’export de modèles avec TensorFlow/Keras. Mon objectif est de livrer des réseaux compacts et bien évalués, exécutables confortablement sur du matériel modeste. Exporter les modèles entraînés vers des formats légers pour le déploiement est la compétence pratique que je construis.',
      ],
    },
  },
  'Computer Vision': {
    en: {
      subtitle: 'Turning pixels into measurements, detections, and decisions',
      paragraphs: [
        'Computer vision is where images become measurable evidence. I use it to detect objects, segment regions, restore noisy pictures, and convert visual patterns into numbers that a quality or analysis workflow can act on.',
        'My work spans the full pipeline: acquisition, preprocessing, classical image processing, deep learning models, and post-processing. AstroDenoise restores degraded images, while PulpFibrilNet measures fibrils in pulp micrographs so inspections become repeatable instead of operator-dependent.',
        'I evaluate vision systems with task-appropriate metrics such as PSNR, SSIM, precision, recall, and deviation from manual reference counts. I also inspect failures visually, because a good-looking average score can still hide systematic errors on difficult lighting or rare cases.',
        'I am deepening segmentation, object detection, and efficient inference. I want vision pipelines that are not only accurate in a notebook, but robust, fast, and explainable when they meet real images. Working with video streams and real-time constraints is the natural next step beyond still-image pipelines.',
      ],
    },
    fr: {
      subtitle: 'Transformer des pixels en mesures, détections et décisions',
      paragraphs: [
        'La vision par ordinateur transforme les images en preuves mesurables. Je l’utilise pour détecter des objets, segmenter des régions, restaurer des images bruitées et convertir des motifs visuels en nombres exploitables par un flux qualité ou d’analyse.',
        'Mon travail couvre tout le pipeline : acquisition, prétraitement, traitement d’image classique, modèles de deep learning et post-traitement. AstroDenoise restaure des images dégradées, tandis que PulpFibrilNet mesure les fibres dans des micrographies de pâte à papier pour rendre les inspections reproductibles au lieu de dépendre de l’opérateur.',
        'J’évalue les systèmes de vision avec des métriques adaptées comme le PSNR, le SSIM, la précision, le rappel et l’écart aux comptages manuels de référence. J’inspecte aussi les échecs visuellement, car une bonne moyenne peut masquer des erreurs systématiques sur des éclairages difficiles ou des cas rares.',
        'J’approfondis la segmentation, la détection d’objets et l’inférence efficace. Je veux des pipelines de vision précis dans un notebook, mais aussi robustes, rapides et explicables face à de vraies images. Travailler sur des flux vidéo et des contraintes temps réel est l’étape naturelle après les images fixes.',
      ],
    },
  },
  OpenCV: {
    en: {
      subtitle: 'Fast classical image processing: filters, edges, and contours',
      paragraphs: [
        'OpenCV is my toolkit for fast classical image processing. I use it for loading and converting images, filtering, edge detection, thresholding, morphology, and contours — the low-level operations that prepare pixels before a model sees them.',
        'In PulpFibrilNet, OpenCV-style preprocessing such as Bradley adaptive thresholding and morphological cleanup isolates fibrils before the ResNet-50 and YOLOv4 stages. In AstroDenoise, filtering and resizing steps help judge whether restored images genuinely look cleaner.',
        'I value OpenCV because it is explicit and debuggable: every intermediate image can be saved and inspected. That discipline exposes bad thresholds, broken borders, and noise amplification early, before they contaminate training or measurement code.',
        'I am improving camera pipelines, feature matching, and efficient contour analysis. My aim is to combine classical OpenCV steps with learned models so each stage does the job it is best suited for. Hardware acceleration and GPU-backed filters are ahead, once the classical pipeline itself is fully reliable.',
      ],
    },
    fr: {
      subtitle: 'Traitement d’image classique rapide : filtres, contours et morphologie',
      paragraphs: [
        'OpenCV est ma boîte à outils de traitement d’image classique rapide. Je l’utilise pour charger et convertir des images, filtrer, détecter les contours, seuiller, appliquer la morphologie et analyser les formes — les opérations bas niveau qui préparent les pixels avant le modèle.',
        'Dans PulpFibrilNet, un prétraitement de type OpenCV comme le seuillage adaptatif de Bradley et le nettoyage morphologique isole les fibres avant les étapes ResNet-50 et YOLOv4. Dans AstroDenoise, le filtrage et le redimensionnement aident à juger si les images restaurées sont réellement plus propres.',
        'J’apprécie OpenCV parce qu’il est explicite et déboguable : chaque image intermédiaire peut être enregistrée et inspectée. Cette discipline révèle tôt les mauvais seuils, les bordures cassées et l’amplification du bruit, avant qu’ils ne contaminent l’entraînement ou la mesure.',
        'J’améliore les pipelines caméra, l’appariement de caractéristiques et l’analyse efficace des contours. Mon objectif est de combiner les étapes classiques OpenCV avec des modèles appris, chacun faisant ce pour quoi il est le mieux adapté. L’accélération matérielle et les filtres GPU viendront ensuite, une fois le pipeline classique pleinement fiable.',
      ],
    },
  },
}
