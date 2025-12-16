export function Service() {
  const services = [
    { img: "service-1.jpg", title: "Construction de Bâtiments", delay: "0.1s" },
    { img: "service-2.jpg", title: "Travaux Routiers", delay: "0.2s" },
    { img: "service-3.jpg", title: "Hydraulique & Assainissement", delay: "0.3s" },
    { img: "service-4.jpg", title: "Électrification Rurale", delay: "0.4s" },
    { img: "service-5.jpg", title: "Structures Métalliques", delay: "0.5s" },
    { img: "service-6.jpg", title: "Réhabilitation d'Ouvrages", delay: "0.6s" },
  ];

  return (
    <div className="service">
      <div className="container">
        <div className="section-header text-center">
          <p>Nos Services</p>
          <h2>Nos Domaines d'Intervention</h2>
        </div>
        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={service.delay}>
              <div className="service-item">
                <div className="service-img">
                  <img src={`/img/${service.img}`} alt="Image" />
                  <div className="service-overlay">
                    <p>
                      A-CREAS SARL dispose d'une équipe qualifiée et d'équipements modernes pour 
                      garantir la qualité et la durabilité de vos projets dans toute la région de 
                      l'Extrême-Nord du Cameroun.
                    </p>
                  </div>
                </div>
                <div className="service-text">
                  <h3>{service.title}</h3>
                  <a className="btn" href={`/img/${service.img}`} data-lightbox="service">+</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}