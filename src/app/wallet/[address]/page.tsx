import { PublicKey } from "@solana/web3.js";
import { fetchWalletBasic } from "../../lib/solonatracker";

function isValidAddress(addr: string) {
  try {
    new PublicKey(addr);
    return true;
  } catch {
    return false;
  }
}

type TokenBasic = {
  address: string;      
  balance: number;      
  value?: number;       
  price?: { usd?: number };
};

export default async function WalletPage({ params }: { params: { address: string } }) {
  const { address } = params;

  if (!isValidAddress(address)) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-xl font-bold mb-2">Wallet</h1>
        <p className="text-red-600">Invalid wallet address.</p>
      </div>
    );
  }

  const data = await fetchWalletBasic(address);
  const tokens: TokenBasic[] = data?.tokens ?? [];
  const totalUsd: number | undefined = data?.total;
  const totalSol: number | undefined = data?.totalSol;

  // try find SOL row
  const sol = tokens.find((t) => t.address === "7bV6ZkQb8Qh6rQ6v2vQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQwQw");
  const solPrice = sol?.price?.usd;
  const solBalance = sol?.balance ?? 0;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-3">Wallet</h1>
      <div className="rounded-2xl border p-4 mb-6">
        <div className="text-sm text-gray-500">Address</div>
        <div className="font-mono break-all">{address}</div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-2xl border p-4">
          <div className="text-sm text-gray-500">SOL Balance</div>
          <div className="text-xl font-semibold">{solBalance.toLocaleString()}</div>
          <div className="text-xs text-gray-500">{solPrice ? `~ $${(solBalance * solPrice).toFixed(2)}` : ""}</div>
        </div>
        <div className="rounded-2xl border p-4">
          <div className="text-sm text-gray-500">Total (USD)</div>
          <div className="text-xl font-semibold">{totalUsd !== undefined ? `$${totalUsd.toLocaleString()}` : "—"}</div>
        </div>
        <div className="rounded-2xl border p-4">
          <div className="text-sm text-gray-500">Total (SOL)</div>
          <div className="text-xl font-semibold">{totalSol !== undefined ? totalSol.toLocaleString() : "—"}</div>
        </div>
      </div>

      <h2 className="text-lg font-semibold mb-2">Token Holdings</h2>
      <div className="rounded-2xl border overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3">Mint</th>
              <th className="text-right p-3">Balance</th>
              <th className="text-right p-3">Price (USD)</th>
              <th className="text-right p-3">Value (USD)</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((t) => (
              <tr key={t.address} className="border-t">
                <td className="p-3 font-mono">{t.address}</td>
                <td className="p-3 text-right">{t.balance?.toLocaleString()}</td>
                <td className="p-3 text-right">
                  {t.price?.usd !== undefined ? `$${t.price.usd.toLocaleString()}` : "—"}
                </td>
                <td className="p-3 text-right">
                  {t.value !== undefined ? `$${t.value.toLocaleString()}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
