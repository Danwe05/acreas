export function Team() {
  const team = [
    { img: "team-1.jpg", name: "Directeur Général", role: "Gérant Associé", delay: "0.1s" },
    { img: "team-2.jpg", name: "Chef de Département", role: "Ingénieur Civil", delay: "0.2s" },
    { img: "team-3.jpg", name: "Responsable Technique", role: "Conducteur de Travaux", delay: "0.3s" },
    { img: "team-4.jpg", name: "Chef d'Équipe", role: "Chef de Chantier", delay: "0.4s" },
  ];

  return (
    <div className="team">
      <div className="container">
        <div className="section-header text-center">
          <p>Notre Équipe</p>
          <h2>Rencontrez Nos Experts</h2>
        </div>
        <div className="row">
          {team.map((member, index) => (
            <div key={index} className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay={member.delay}>
              <div className="team-item">
                <div className="team-img">
                  <img src={`/img/${member.img}`} alt="Team Image" />
                </div>
                <div className="team-text">
                  <h2>{member.name}</h2>
                  <p>{member.role}</p>
                </div>
                <div className="team-social">
                  <a className="social-tw" href=""><i className="fab fa-twitter"></i></a>
                  <a className="social-fb" href=""><i className="fab fa-facebook-f"></i></a>
                  <a className="social-li" href=""><i className="fab fa-linkedin-in"></i></a>
                  <a className="social-in" href=""><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}