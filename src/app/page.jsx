import Image from "next/image";
import styles from "./page.module.css";
import Grille from "./_components/Grille";

export const metadata = {
  title: "Portfolio",
  description: "Ensemble des projets"
};

export default async function Home() {
  const resp = await fetch(process.env.HYGRAPH_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `query MyQuery {
          projets {
            id
            slug
            titre
            image {
              url
            }
          }
        }`,
    }),
  });
  const { data } = await resp.json();

  return (
    <div>
      <Grille projets={data.projets} />
    </div>
  );
}
