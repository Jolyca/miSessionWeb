import { notFound } from "next/navigation";
import ClientPage from "./ClientPage";

export const metadata = {
  title: "Projets",
  description: "Ensemble des projets"
};

export const generateStaticParams = async () => {
  const resp = await fetch(process.env.HYGRAPH_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `query MyQuery {
  projets {
    slug
  }
}`,
    }),
  });
  const { data } = await resp.json();
  return data.projets.map(({ slug }) => ({ projetIndex: slug }));
};

const ProjetPage = async ({ params }) => {
  const { projetIndex } = await params;

  const response = await fetch(process.env.HYGRAPH_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query MyQuery($slug: String!) {
      projet(where: {slug: $slug}) {
        description
        titre
        images {
          url
          fileName
        }
      }
    }`,
      variables: { slug: projetIndex },
    }),
  });

  const { data } = await response.json();
  if(!data.projet){
    notFound();
  }

  return (
    <ClientPage
      titre={data.projet.titre}
      description={data.projet.description}
      //faire un map?
      images={data.projet.images}
    />
  );
};

export default ProjetPage;
