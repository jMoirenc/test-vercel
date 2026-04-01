export default async function City({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  return (
    <div>
      <div>{name}</div>
      <div>On est bien à {name} !</div>
    </div>
  );
}
