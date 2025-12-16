export function Facts() {
  return (
    <div className="fact">
      <div className="container-fluid">
        <div className="row counters">
          <div className="col-md-6 fact-left wow slideInLeft">
            <div className="row">
              <div className="col-6">
                <div className="fact-icon">
                  <i className="flaticon-worker"></i>
                </div>
                <div className="fact-text">
                  <h2 data-toggle="counter-up">50</h2>
                  <p>Experts Qualifiés</p>
                </div>
              </div>
              <div className="col-6">
                <div className="fact-icon">
                  <i className="flaticon-building"></i>
                </div>
                <div className="fact-text">
                  <h2 data-toggle="counter-up">200</h2>
                  <p>Clients Satisfaits</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 fact-right wow slideInRight">
            <div className="row">
              <div className="col-6">
                <div className="fact-icon">
                  <i className="flaticon-address"></i>
                </div>
                <div className="fact-text">
                  <h2 data-toggle="counter-up">44</h2>
                  <p>Projets Réalisés</p>
                </div>
              </div>
              <div className="col-6">
                <div className="fact-icon">
                  <i className="flaticon-crane"></i>
                </div>
                <div className="fact-text">
                  <h2 data-toggle="counter-up">10</h2>
                  <p>Projets en Cours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}