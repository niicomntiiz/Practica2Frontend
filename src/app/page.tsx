"use client";
import { useEffect, useState } from "react";
import type { Country } from "./types/country";
import { CountryR } from "./components/country";
import "./page.css";
import Link from "next/link";
import { api } from "@/lib/api/api";

const App = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [inputText, setInputText] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const res = await api.get("all?fields=name,flag");
        setCountries(res.data || []);
        setError(null);
      } catch (e: any) {
        setError(`Error cargando datos: ${e.message || e}`);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((c) =>
    c.name.common.toLowerCase().includes(inputText.toLowerCase())
  );

  return (
    <div className="mainContainer">
      <input
        className="Buscador"
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Busca un país..."
      />

      {loading && <h1>Loading...</h1>}
      {error && <h2>{error}</h2>}
      
      {!loading && !error && filteredCountries.length === 0 && (
        <h2>No se encontraron países con ese nombre.</h2>
      )}

      <div className="charactersContainer">
        {filteredCountries.map((c) => (
          <Link key={c.name.common} href={`/country/${c.name.common}`}>
            <CountryR country={c} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default App;