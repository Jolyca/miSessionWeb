import Link from "next/link";
import "./Item.css";

const Item = ({ titre, url, image }) => {
  return (
    <Link href={url}>
      <div className="Item">
        <h3 className="titre">{titre}</h3>
        {image && ( 
        <img className="image" src={image} alt={`Photo de ${titre}`} />
        )}
      </div>
    </Link>
  );
};

export default Item;
