export function FAQs() {
  const faqs = [
    {
      question: "Quels types de projets réalisez-vous ?",
      answer: "Nous réalisons des constructions de bâtiments (écoles, centres de santé, logements), travaux routiers, hydraulique, électrification rurale, structures métalliques et réhabilitation d'ouvrages."
    },
    {
      question: "Dans quelles zones intervenez-vous ?",
      answer: "Notre siège est à Mokolo dans l'Extrême-Nord du Cameroun. Nous intervenons dans toute la région et envisageons de nous étendre vers d'autres pays (Tchad, Centrafrique, Nigeria, etc.)."
    },
    {
      question: "Depuis quand l'entreprise existe-t-elle ?",
      answer: "A-CREAS SARL a été créée en 2015 et officiellement certifiée en 2021. Nous avons déjà réalisé plus de 44 projets majeurs."
    },
    {
      question: "Quelles sont vos certifications ?",
      answer: "Nous sommes enregistrés sous le RC/MOK/2021/A/25 avec le numéro de contribuable P089616637467Y. Nous travaillons à obtenir des certifications ISO 9001 et HSE."
    },
    {
      question: "Travaillez-vous avec des ONG et organisations internationales ?",
      answer: "Oui, nous collaborons avec des ONG locales et internationales, des communes, le secteur privé et des programmes gouvernementaux (MINEDUB, MINEE, PNUD, etc.)."
    }
  ];

  const faqs2 = [
    {
      question: "Quels équipements possédez-vous ?",
      answer: "Nous disposons de camions-bennes, bétonnières, compacteurs, groupes électrogènes, pompes hydrauliques, équipements topographiques et tout l'outillage nécessaire pour nos chantiers."
    },
    {
      question: "Comment demander un devis ?",
      answer: "Vous pouvez nous contacter par téléphone au +237 696 972 205 ou +237 678 510 610, ou par email à acreas25@gmail.com pour discuter de votre projet."
    },
    {
      question: "Combien d'employés compte votre entreprise ?",
      answer: "Notre équipe comprend des ingénieurs, techniciens spécialisés, conducteurs de travaux, chefs de chantier et ouvriers qualifiés, soit environ 50 experts dédiés."
    },
    {
      question: "Proposez-vous des solutions écologiques ?",
      answer: "Oui, nous intégrons des approches durables dans nos projets, notamment la construction écologique adaptée au climat sahélien avec des matériaux locaux comme les BTC (Blocs de Terre Comprimée)."
    },
    {
      question: "Quel est votre délai moyen d'exécution ?",
      answer: "Les délais varient selon la complexité du projet. Nous nous engageons à respecter les plannings établis tout en garantissant la qualité des travaux."
    }
  ];

  return (
    <div className="faqs">
      <div className="container">
        <div className="section-header text-center">
          <p>Questions Fréquentes</p>
          <h2>Vous Vous Demandez</h2>
        </div>
        <div className="row">
          <div className="col-md-6">
            <div id="accordion-1">
              {faqs.map((faq, index) => (
                <div key={index} className="card wow fadeInLeft" data-wow-delay={`${(index + 1) * 0.1}s`}>
                  <div className="card-header">
                    <a className="card-link collapsed" data-toggle="collapse" href={`#collapse${index + 1}`}>
                      {faq.question}
                    </a>
                  </div>
                  <div id={`collapse${index + 1}`} className="collapse" data-parent="#accordion-1">
                    <div className="card-body">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-md-6">
            <div id="accordion-2">
              {faqs2.map((faq, index) => (
                <div key={index} className="card wow fadeInRight" data-wow-delay={`${(index + 1) * 0.1}s`}>
                  <div className="card-header">
                    <a className="card-link collapsed" data-toggle="collapse" href={`#collapse${index + 6}`}>
                      {faq.question}
                    </a>
                  </div>
                  <div id={`collapse${index + 6}`} className="collapse" data-parent="#accordion-2">
                    <div className="card-body">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}