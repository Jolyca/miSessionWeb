import "./Grille.css";
import Item from "./Item";

export const metadata = {
  title: "Grille",
  description: "Grille des projets",
};

const Grille = ({ projets }) => {
  return (
    <div className="grille">
      {projets.map(({ titre, image, id, slug }, i) => (
        <Item url={`/projet/${slug}`} key={id} image={image?.url} titre={titre} />
      ))}
    </div>
  );
};
export default Grille;
