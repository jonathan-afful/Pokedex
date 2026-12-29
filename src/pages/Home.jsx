import React, { useEffect, useState } from 'react';
import { Pokecard } from '../components/pokecard';
import Search from '../components/Search';
import pokeball  from "../assets/pokeball-png-45330.png"

function Loader() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 300, gap: 20 }}>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          40% { transform: translateY(-60px) rotate(-180deg); }
          80% { transform: translateY(-10px) rotate(-320deg); }
        }
        .pokeball { animation: bounce 0.8s infinite; }
      `}</style>

      <img src={pokeball} alt="loading" className="pokeball" width={60} />
      <span style={{ color: "#888" }}>Loading Pokédex…</span>
    </div>
  );
}

export const Home = () => {
  const [pokemons, setPokemons] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPokemon = async () => {
      try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1020');
        const data = await res.json();

        const detailedPokemon = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return res.json();
          })
        );

        setPokemons(detailedPokemon);
      } catch (error) {
        console.error("Error fetching Pokémon:", error);
      } finally {
        setLoading(false);
      }
    };

    getPokemon();
  }, []);

  // 🔍 Filter Pokémon based on search
  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div className="App">
      <h1 className="title">Pokédex 🔥</h1>

      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {filteredPokemons.length === 0 ? (
        <p className="no-results">No Pokémon found 😢</p>
      ) : (
        <Pokecard pokemons={filteredPokemons} />
      )}
    </div>
  );
};