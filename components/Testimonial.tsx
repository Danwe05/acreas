export function Testimonial() {
  const testimonials = [
    {
      name: "Diocèse de Maroua-Mokolo",
      profession: "Organisation Religieuse",
      text: "A-CREAS a réalisé plusieurs projets pour nous, notamment la construction de centres de santé et d'écoles. Leur professionnalisme et leur engagement sont remarquables."
    },
    {
      name: "PNUD Cameroun",
      profession: "Organisation Internationale",
      text: "Nous avons confié à A-CREAS la construction de plusieurs infrastructures. Les délais ont été respectés et la qualité des travaux est excellente."
    },
    {
      name: "Commune de Banyo",
      profession: "Collectivité Territoriale",
      text: "L'aménagement de notre plateforme multisport a été un succès grâce à l'expertise et à la réactivité de l'équipe A-CREAS."
    },
    {
      name: "Caritas Sant'Antonio",
      profession: "ONG Internationale",
      text: "A-CREAS a démontré une grande capacité d'adaptation pour nos projets d'adduction d'eau et de construction. Nous recommandons vivement leurs services."
    },
    {
      name: "Congrégation des Sœurs Ursulines",
      profession: "Organisation Religieuse",
      text: "Plusieurs projets éducatifs ont été réalisés avec professionnalisme. L'équipe comprend bien les besoins spécifiques et y répond efficacement."
    },
    {
      name: "Client Privé",
      profession: "Particulier",
      text: "Construction de notre duplexe à Maroua - travail impeccable, suivi rigoureux et respect du budget. Très satisfait du résultat final."
    },
    {
      name: "Paroisse Saint Paul de Kila",
      profession: "Organisation Religieuse",
      text: "La construction de notre presbytère a été menée avec soin et attention aux détails. Une équipe sérieuse et digne de confiance."
    },
    {
      name: "PROLOG",
      profession: "Programme de Développement",
      text: "A-CREAS a excellé dans la construction de plusieurs infrastructures scolaires. Leur expertise technique et leur gestion de projet sont exemplaires."
    }
  ];

  return (
    <div className="testimonial wow fadeIn" data-wow-delay="0.1s">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="testimonial-slider-nav">
              {[1, 2, 3, 4, 1, 2, 3, 4].map((num, index) => (
                <div key={index} className="slider-nav">
                  <img src={`/img/testimonial-${num}.jpg`} alt="Testimonial" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="testimonial-slider">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="slider-item">
                  <h3>{testimonial.name}</h3>
                  <h4>{testimonial.profession}</h4>
                  <p>{testimonial.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}