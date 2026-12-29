
import { Link } from "react-router-dom";

export const Pokecard = ({ pokemons }) => {
  return (
    <div className="card-container">
      {pokemons.map((pokemon) => (
        <Link
          key={pokemon.name}
          to={`/pokemon/${pokemon.name}`}
        >
          <div className="card">
            <h3>{pokemon.name}</h3>

            <img
              src={pokemon.sprites.other["official-artwork"].front_default}
              alt={pokemon.name}
            />
          </div>
        </Link>
      ))}
    </div>
  );
};
