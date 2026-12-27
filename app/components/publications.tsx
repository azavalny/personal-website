const linkClass =
  'text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300'

const publications = [
  {
    title:
      'Shifting Attention to Relevance: Towards the Predictive Uncertainty Quantification of Free-Form Large Language Models',
    paper: 'https://aclanthology.org/2024.acl-long.276/',
    doi: 'https://doi.org/10.18653/v1/2024.acl-long.276',
    citation: (
      <>
        Duan, J., Cheng, H., Wang, S., <strong>Zavalny, A.</strong>, Wang, C.,
        Xu, R., Kailkhura, B., & Xu, K. (2024). Shifting attention to relevance:
        Towards the predictive uncertainty quantification of free-form large
        language models. In{' '}
        <em>
          Proceedings of the 62nd Annual Meeting of the Association for
          Computational Linguistics (Volume 1: Long Papers)
        </em>{' '}
        (pp. 5050–5063). Association for Computational Linguistics.
      </>
    ),
    summary:
      'A measurement we developed to help trust the outputs of large language models like ChatGPT, published at ACL, a top NLP conference. Not all tokens in LLM-generated text carry equal meaning, yet existing uncertainty methods weight them as if they do. We propose SAR, which shifts attention to the more relevant tokens and sentences, and show superior performance on free-form question answering with models up to 33B parameters.',
  },
  {
    title:
      'Recent Advances and Application of Generative Adversarial Networks in Drug Discovery, Development, and Targeting',
    paper: 'https://doi.org/10.1016/j.ailsci.2022.100045',
    doi: 'https://doi.org/10.1016/j.ailsci.2022.100045',
    citation: (
      <>
        Tripathi, S., Augustin, A. I., Dunlop, A., Sukumaran, R., Dheer, S.,{' '}
        <strong>Zavalny, A.</strong>, Haslam, O., Austin, T., Donchez, J.,
        Tripathi, P. K., & Kim, E. (2022). Recent advances and application of
        generative adversarial networks in drug discovery, development, and
        targeting. <em>Artificial Intelligence in the Life Sciences, 2</em>,
        Article 100045.
      </>
    ),
    summary:
      'A literature review of Generative Adversarial Networks (GANs) and their application to drug discovery, covering de novo molecule design, dimension reduction of single-cell data, and de novo peptide and protein creation, along with current limitations and future research directions. I wrote section 4, which discusses how GANs work computationally and mathematically.',
  },
  {
    title:
      'RadGenNets: Deep Learning-Based Radiogenomics Model for Gene Mutation Prediction in Lung Cancer',
    paper: 'https://doi.org/10.1016/j.imu.2022.101062',
    doi: 'https://doi.org/10.1016/j.imu.2022.101062',
    citation: (
      <>
        Tripathi, S., Moyer, E. J., Augustin, A. I.,{' '}
        <strong>Zavalny, A.</strong>, Dheer, S., Sukumaran, R., Schwartz, D.,
        Gorski, B., Dako, F., & Kim, E. (2022). RadGenNets: Deep learning-based
        radiogenomics model for gene mutation prediction in lung cancer.{' '}
        <em>Informatics in Medicine Unlocked, 33</em>, Article 101062.
      </>
    ),
    summary:
      'A pipeline that fuses convolutional and dense neural networks to predict EGFR, KRAS, and ALK gene mutations in non-small cell lung cancer patients from CT scans, clinical data, and genomics data, achieving an AUC of 94%. I developed the preprocessing pipeline for the clinical patient data, which includes over 35 features, and created correlation visualizations for the patient genomes and clinical data.',
  },
  {
    title:
      'Improving Machine Learning Based Crime Prediction for the City of Philadelphia',
    paper: 'https://doi.org/10.13140/rg.2.2.36496.83205',
    doi: 'https://doi.org/10.13140/rg.2.2.36496.83205',
    citation: (
      <>
        <strong>Zavalny, A.</strong>, Eren, M., Bajpai, N., Getty, J., Patel,
        I., Sukumaran, R., Gopikrishnan, A., Abrar, S., & Rogers, A. (2024).{' '}
        <em>
          Improving machine learning based crime prediction for the city of
          Philadelphia
        </em>
        . ResearchGate.
      </>
    ),
    summary:
      'Deep neural networks are used to predict crime types in Philadelphia. Spatial and temporal features prove the most influential predictors, and the approach improves accuracy by 17% over baseline models.',
  },
]

export function Publications() {
  return (
    <div className="mt-12 text-left">
      <h2 className="mb-6 text-2xl font-semibold tracking-tighter text-center">
        Research & Publications{' '}
        <span className="text-base font-normal tracking-normal">
          (
          <a
            href="https://scholar.google.com/citations?user=jgnt_1UAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Google Scholar
          </a>
          )
        </span>
      </h2>
      <div className="space-y-8">
        {publications.map(({ title, paper, doi, citation, summary }) => (
          <div key={title}>
            <h3 className="font-bold">{title}</h3>
            <p className="mt-1 text-sm break-words">
              {citation}{' '}
              <a
                href={doi}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {doi}
              </a>
            </p>
            <p className="mt-1">
              <a
                href={paper}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Paper
              </a>
            </p>
            <p className="mt-1 text-neutral-600 dark:text-neutral-400">
              <em>Summary:</em>{' '}
              {summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
