import RewardClient from "./RewardClient";

export default async function Page({
  params,
}: {
  params: Promise<{ token: string; idx: string }>;
}) {
  const { token, idx } = await params;
  return <RewardClient token={token} idx={idx} />;
}
