import { useState } from "react";

const STRATEGIES = ["cache-first", "network-first", "network-only"];

export default function CacheStrategyPage() {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState("");

  async function load(strategy) {
    setLoading(strategy);
    try {
      const response = await fetch(
        `https://dummyjson.com/products?limit=5&_strategy=${strategy}`,
      );
      const data = await response.json();
      setResults((current) => ({
        ...current,
        [strategy]: response.ok
          ? `${data.products.length} products: ${data.products
              .map((product) => product.title)
              .join(", ")}`
          : `HTTP ${response.status}: ${data.message ?? "Request failed"}`,
      }));
    } catch (error) {
      setResults((current) => ({ ...current, [strategy]: error.message }));
    } finally {
      setLoading("");
    }
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">API cache strategy test</h1>
      <p>Each button requests the same DummyJSON products using its named strategy.</p>
      <p>Load each once while online, then switch DevTools to Offline and try again.</p>
      <div className="grid gap-4 md:grid-cols-3">
        {STRATEGIES.map((strategy) => (
          <section className="space-y-3 rounded-xl border p-4" key={strategy}>
            <h2 className="font-semibold">{strategy}</h2>
            <button
              className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
              disabled={Boolean(loading)}
              onClick={() => load(strategy)}
            >
              {loading === strategy ? "Loading…" : "Request products"}
            </button>
            <p className="break-words text-sm" aria-live="polite">
              {results[strategy] ?? "No request yet"}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
