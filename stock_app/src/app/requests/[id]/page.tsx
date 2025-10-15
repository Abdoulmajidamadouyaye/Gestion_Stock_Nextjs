type Props = { params: { id: string } };

export default function RequestDetailPage({ params }: Props) {
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Request {params.id}</h1>
      <div>Request details will go here.</div>
    </div>
  );
}
