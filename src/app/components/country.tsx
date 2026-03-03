import type { Country } from "../types/country";
import "./style.css";

interface CountryProps {
  country: Country;
}

export const CountryR = ({ country }: CountryProps) => {
  return (
    <div className="characterContainer">
      <div className="Flag">
        <h1>{country.flag}</h1>
      </div>  
      <div>
        <h1>{country.name.common}</h1>
      </div>
    </div>
  );
};