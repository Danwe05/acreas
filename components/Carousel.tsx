export default function Carousel() {
  return (
    <div id="carousel" className="carousel slide" data-ride="carousel">
      <ol className="carousel-indicators">
        <li data-target="#carousel" data-slide-to="0" className="active"></li>
        <li data-target="#carousel" data-slide-to="1"></li>
        <li data-target="#carousel" data-slide-to="2"></li>
      </ol>
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="/img/carousel-1.jpg" alt="Carousel Image" />
          <div className="carousel-caption">
            <p className="animated fadeInRight">Construction & Réhabilitation</p>
            <h1 className="animated fadeInLeft">Votre Projet de Rêve</h1>
            <a className="btn animated fadeInUp" href="#">Demander un Devis</a>
          </div>
        </div>

        <div className="carousel-item">
          <img src="/img/carousel-2.jpg" alt="Carousel Image" />
          <div className="carousel-caption">
            <p className="animated fadeInRight">Experts en BTP</p>
            <h1 className="animated fadeInLeft">Nous Construisons Votre Avenir</h1>
            <a className="btn animated fadeInUp" href="#">Demander un Devis</a>
          </div>
        </div>

        <div className="carousel-item">
          <img src="/img/carousel-3.jpg" alt="Carousel Image" />
          <div className="carousel-caption">
            <p className="animated fadeInRight">Depuis 2015</p>
            <h1 className="animated fadeInLeft">25 Ans d'Expérience</h1>
            <a className="btn animated fadeInUp" href="#">Demander un Devis</a>
          </div>
        </div>
      </div>

      <a className="carousel-control-prev" href="#carousel" role="button" data-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="sr-only">Previous</span>
      </a>
      <a className="carousel-control-next" href="#carousel" role="button" data-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="sr-only">Next</span>
      </a>
    </div>
  );
}