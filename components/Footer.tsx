export function Footer() {
  return (
    <div className="footer wow fadeIn" data-wow-delay="0.3s">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-lg-3">
            <div className="footer-contact">
              <h2>Contact Bureau</h2>
              <p><i className="fa fa-map-marker-alt"></i>Mokolo, Mayo-Tsanaga, Cameroun</p>
              <p><i className="fa fa-phone-alt"></i>+237 696 972 205 / 678 510 610</p>
              <p><i className="fa fa-envelope"></i>acreas25@gmail.com</p>
              <div className="footer-social">
                <a href=""><i className="fab fa-twitter"></i></a>
                <a href=""><i className="fab fa-facebook-f"></i></a>
                <a href=""><i className="fab fa-youtube"></i></a>
                <a href=""><i className="fab fa-instagram"></i></a>
                <a href=""><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="footer-link">
              <h2>Nos Services</h2>
              <a href="">Construction de Bâtiments</a>
              <a href="">Travaux Routiers</a>
              <a href="">Hydraulique & Assainissement</a>
              <a href="">Électrification Rurale</a>
              <a href="">Structures Métalliques</a>
              <a href="">Réhabilitation</a>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="footer-link">
              <h2>Pages Utiles</h2>
              <a href="">À Propos</a>
              <a href="">Contactez-nous</a>
              <a href="">Notre Équipe</a>
              <a href="">Projets</a>
              <a href="">Témoignages</a>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="newsletter">
              <h2>Newsletter</h2>
              <p>
                Restez informé de nos derniers projets et innovations dans le domaine 
                du BTP au Cameroun et en Afrique.
              </p>
              <div className="form">
                <input className="form-control" placeholder="Votre email" />
                <button className="btn">Envoyer</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container footer-menu">
        <div className="f-menu">
          <a href="">Conditions d'utilisation</a>
          <a href="">Politique de confidentialité</a>
          <a href="">Cookies</a>
          <a href="">Aide</a>
          <a href="">FAQ</a>
        </div>
      </div>
      <div className="container copyright">
        <div className="row">
          <div className="col-md-6">
            <p>&copy; <a href="#">A-CREAS SARL</a>, Tous Droits Réservés.</p>
          </div>
          <div className="col-md-6">
            <p>RC/MOK/2021/A/25 | P089616637467Y</p>
          </div>
        </div>
      </div>
    </div>
  );
}