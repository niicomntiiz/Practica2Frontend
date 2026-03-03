"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api/api";
import type { CountryInfo } from "@/lib/api/country";
import styles from "./style.module.css";
import Link from "next/link";

const Page = () => {
  const { id } = useParams();
  const [country, setCountry] = useState<CountryInfo | null>(null);
  const [loading, setLoading] = useState(true);

  const languages = country ? Object.values(country.languages) : [];

  useEffect(() => {
    if (!id) return;

    api.get(`name/${id}`)
      .then(res => {
        setCountry(res.data?.[0] || null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <h1>Loading...</h1>;
  if (!country) return <h1>No encontrado</h1>;

  return (
    <div className={styles.countryContainer}>
      <div className={styles.countryHeader}>
        <h1>{country.flag}</h1>
        <h1>{country.name.official}</h1>
      </div>

      <div className={styles.countryData}>
        <h2>Capital: {country.capital}</h2>
        <h2>Región: {country.region}</h2>
        <h2>Población: {country.population}</h2>
        <h2>Idiomas: {languages.join(", ")}</h2>
      </div>

      <Link href="/" className={styles.backButton}>
         Volver a la página principal
      </Link>
    </div>
  );
};

export default Page;