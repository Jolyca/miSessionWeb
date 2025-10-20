import "./Grille.css";
import Item from "./Item";

export const metadata = {
  title: "Grille",
  description: "Grille des projets",
};

const Grille = ({ projets }) => {
  return (
    <div>
      <h1 className="titreGrille">Projets scolaires</h1>

      <div className="grille">
        {projets.map(({ titre, image, id, slug }) => (
          <Item
            url={`/projet/${slug}`}
            key={id}
            image={image?.url}
            titre={titre}
          />
        ))}
      </div>
    </div>
  );
};
export default Grille;
