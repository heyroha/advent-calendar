import TileOpenClient from "./TileOpenClient";

export default async function TileOpenPage({
  params,
}: {
  params: Promise<{ token: string; idx: string }>;
}) {
  const { token, idx } = await params;
  return <TileOpenClient token={token} idx={idx} />;
}
