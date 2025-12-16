export function About() {
  return (
    <div className="about wow fadeInUp" data-wow-delay="0.1s">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-6">
            <div className="about-img">
              <img src="/img/about.jpg" alt="Image" />
            </div>
          </div>
          <div className="col-lg-7 col-md-6">
            <div className="section-header text-left">
              <p>Bienvenue à A-CREAS</p>
              <h2>Plus de 9 Ans d'Expérience</h2>
            </div>
            <div className="about-text">
              <p>
                A-CREAS SARL (Africa Construction, Réhabilitation, Équipements, Assistance et Services) 
                est une entreprise dynamique créée en 2015 et certifiée en 2021. Implantée à Mokolo dans 
                l'Extrême-Nord du Cameroun, nous sommes spécialisés dans le BTP, l'hydraulique, 
                l'assainissement et les structures métalliques.
              </p>
              <p>
                Notre équipe jeune et pluridisciplinaire, composée d'ingénieurs et de techniciens qualifiés, 
                s'engage à fournir des infrastructures durables et adaptées aux besoins locaux. Nous intervenons 
                dans la construction de bâtiments, les travaux routiers, l'hydraulique, l'électrification rurale 
                et la réhabilitation d'ouvrages.
              </p>
              <a className="btn" href="">En Savoir Plus</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}