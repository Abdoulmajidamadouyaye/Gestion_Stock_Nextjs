import dynamic from "next/dynamic";

const RequestForm = dynamic(() => import("@/components/RequestForm"), { ssr: false });

export default function NewRequestPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">New Request</h1>
      <RequestForm />
    </div>
  );
}
