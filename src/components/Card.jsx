import { Link } from "react-router-dom";

export const Card = ({ name, uid, type }) => {
  return (
    <div className="card" style={{ minWuidth: "18rem" }}>
      <img src="..." className="card-img-top" alt="..."></img>
      <div className="card-body">
        <h5 className="card-title">{name}</h5>

        <Link to={`/single/${type}/${uid}`} className="btn btn-primary">Más informción</Link>
      </div>
    </div>
  );
};
