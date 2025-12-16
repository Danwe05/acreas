export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-12">
            <div className="logo">
              <a href="/" style={{display: "flex", gap: "10px", alignItems: "center"}}>
                <div><img src="/img/IMG-20251127-WA0004-removebg-preview.png" alt="A-CREAS Logo" /></div> 
                <span style={{fontWeight: "600", fontSize: "18px"}}>A-CREAS</span>
              </a>
            </div>
          </div>
          <div className="col-lg-8 col-md-7 d-none d-lg-block">
            <div className="row">
              <div className="col-4">
                <div className="top-bar-item">
                  <div className="top-bar-icon">
                    <i className="flaticon-calendar"></i>
                  </div>
                  <div className="top-bar-text">
                    <h3>Heures d'Ouverture</h3>
                    <p>Lun - Ven, 8:00 - 17:00</p>
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="top-bar-item">
                  <div className="top-bar-icon">
                    <i className="flaticon-call"></i>
                  </div>
                  <div className="top-bar-text">
                    <h3>Appelez-nous</h3>
                    <p>+237 696 972 205 / 678 510 610</p>
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="top-bar-item">
                  <div className="top-bar-icon">
                    <i className="flaticon-send-mail"></i>
                  </div>
                  <div className="top-bar-text">
                    <h3>Écrivez-nous</h3>
                    <p>acreas25@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}