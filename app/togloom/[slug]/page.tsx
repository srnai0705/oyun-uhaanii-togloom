import Home from "../../page";

const gameSlugs = [
  "shatar",
  "daam",
  "rubikiin-shoo",
  "4x4-shoo",
  "pyraminx",
  "hyatad-monopol",
  "shyantsi",
  "gomoku",
  "go",
];

export function generateStaticParams() {
  return gameSlugs.map((slug) => ({ slug }));
}

export default async function GamePage({
  params,
}: {
  params: { slug: string };
}) {
  return <Home initialGameSlug={params.slug} />;
}
