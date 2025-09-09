import {fetchTreading} from "./lib/solonatracker"

type TrendingItem ={
  name :string;
  symbol :string;
  mint :string;
  image? :string;
  priceUsd? :number;
  events?:{["24h"]?:{priceChangePercentage?:number}};
};

export default async function Home(){
  const data = await fetchTreading("24h");
  const list : TrendingItem[] = Array.isArray(data?.data)? data.dta : data?.tokens || data;

  return(
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4"> Trending Tokens(24h)</h1>
      <form
      className="flex gap-2 mb-6"
      action = {async(formData)=>{
        "use server";
        const a = String(formData.get("a")|| " ").trim();
        return { redirect : `/wallet/${a}`} as any;
      }}>
        <input
        name = "a"
        placeholder="paste wallet address"
        className="boarder rounded-xl px-3 py-2 w-full"/>
        <button className="px-4 rounded-xl bg-black text-white">View</button>
      </form>
      {!list?.length?(
        <p>No data</p>
      ):(
          <ul className="grid md:grid-cols-2 gap4">
            {list.map((t)=>{
              const Change24 = 
              (t as any)?.events?.["24h"]?.priceChangePercentage??
              (t as any)?.events?.["24h"]?.priceUsd??
              undefined;
              const price = 
              (t as any)?.priceUsd??
              (t as any)?.eprice?.usd??
              undefined;

              return (
                <li key = {t.mint} className="round-2xl boarder p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    {t?.image&&<img alt ={t.symbol} src = {t.image}/>}
                    {t?.image && <img alt={t.symbol} src={t.image} className="w-8 h-8 rounded-full" />}
                  <div className="font-semibold">{t.name} <span className="text-gray-500">({t.symbol})</span></div>
                  </div>
                  <div className="mt-2 text-sm">
                  <div>Price: {price ? `$${price.toLocaleString()}` : "—"}</div>
                  <div>
                    24h:{" "}
                    <span className={Change24 >= 0 ? "text-green-600" : "text-red-600"}>
                      {Change24 !== undefined ? `${Change24.toFixed(2)}%` : "—"}
                    </span>
                  </div>
                </div>
              </li>
              );
            })}
          </ul>
      )}
    </div>
  );
}