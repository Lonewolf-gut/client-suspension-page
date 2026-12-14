
export default function SuspensionPage() {
  const requestId = "lhr1::rb4fw-1797146728511-465d3c7a56c2";

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-white px-4 py-6 font-sans">
      <div className="w-full max-w-[588px] rounded border border-[#dedede] bg-white p-5 text-[#171717] shadow-sm">

        <p className="text-base leading-6">
          <strong>503:</strong> SERVICE_UNAVAILABLE
        </p>

        <p className="mt-5 text-sm leading-5">
          Code:{" "}
          <code className="font-mono text-[13px]">
            DEPLOYMENT_PAUSED
          </code>
        </p>

        <p className="mt-3 break-all text-sm leading-5">
          ID:{" "}
          <code className="font-mono text-[13px]">
            {requestId}
          </code>
        </p>

      </div>
    </main>
  );
}
