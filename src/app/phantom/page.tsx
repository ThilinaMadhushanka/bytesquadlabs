"use client";
import { useEffect, useState } from "react";

export default function PhantomPage() {
  const [installed, setInstalled] = useState<boolean | null>(null);
  const [pubkey, setPubkey] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const isInstalled = typeof window !== "undefined" && (window as any)?.phantom?.solana?.isPhantom;
    setInstalled(!!isInstalled);
  }, []);
   const connect = async () => {
    setErr(null);
    try {
      const provider = (window as any)?.phantom?.solana;
      if (!provider) {
        setInstalled(false);
        return;
      }
      const resp = await provider.connect();
      setPubkey(resp.publicKey?.toString?.() ?? null);
    } catch (e: any) {
      setErr(e?.message ?? "Connection failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-3">Phantom Wallet</h1>
      {installed !== null && (
        <>
          {installed === false && (
            <div className="rounded-2xl border p-4 bg-orange-600">
              Install Phantom Wallet extension on Google Chrome to use this feature.
            </div>
          )}

          {installed && !pubkey && (
            <button onClick={connect} className="px-4 py-2 rounded-xl bg-black text-white">
              Connect Phantom
            </button>
          )}

          {pubkey && (
            <div className="mt-4">
              <div className="text-sm text-gray-500">Connected Public Key</div>
              <div className="font-mono break-all">{pubkey}</div>
            </div>
          )}
        </>
      )}

      {err && <p className="text-red-600 mt-3">{err}</p>}
    </div>
  );
}
