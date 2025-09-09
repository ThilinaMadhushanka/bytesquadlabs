const BASE= "https://data.solonatracker.io";
function auth(){
    const key= process.env.SOLONA_TRACLER_API_KEY;
    if(!key) throw new Error("missing SOLONA_TRACLER_API_KEY")
        return{"x-api-key" : key}
}
export async function fetchTreading(timeframe : "24h"|"4h"|"1h"|"15m" = "24h"){
    const res =await fetch(`${BASE}/tokens/trending/${timeframe}`,{
        headers : auth(),
        cache : "no-store",
    });
    if(!res.ok)throw new Error (`thending failed:${res.status}`);
    return res.json();
}
export async function fetchWalletBasic(owner:string){
    const res =await fetch(`${BASE}/wallet/${owner}/basic`,{
        headers : auth(),
        cache : "no-store",
    });
    if(!res.ok)throw new Error (`wallet failed:${res.status}`);
    return res.json();
}