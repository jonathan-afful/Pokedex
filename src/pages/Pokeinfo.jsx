
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import pokeball from "../assets/pokeball-png-45330.png";
import "./PokeInfo.css";

const TYPE_COLORS = {
  grass: { bg: "#C0DD97", text: "#27500A" },
  poison: { bg: "#CECBF6", text: "#3C3489" },
  fire: { bg: "#F5C4B3", text: "#712B13" },
  water: { bg: "#B5D4F4", text: "#0C447C" },
  electric: { bg: "#FAC775", text: "#633806" },
  psychic: { bg: "#F4C0D1", text: "#72243E" },
  ice: { bg: "#B5D4F4", text: "#0C447C" },
  dragon: { bg: "#AFA9EC", text: "#3C3489" },
  dark: { bg: "#B4B2A9", text: "#2C2C2A" },
  fairy: { bg: "#F4C0D1", text: "#4B1528" },
  fighting: { bg: "#F5C4B3", text: "#4A1B0C" },
  rock: { bg: "#D3D1C7", text: "#444441" },
  ground: { bg: "#FAC775", text: "#412402" },
  ghost: { bg: "#CECBF6", text: "#26215C" },
  bug: { bg: "#C0DD97", text: "#173404" },
  steel: { bg: "#D3D1C7", text: "#2C2C2A" },
  normal: { bg: "#D3D1C7", text: "#444441" },
  flying: { bg: "#B5D4F4", text: "#042C53" }
};

const STAT_COLORS = [
  "#E53935",
  "#171717",
  "#E53935",
  "#777777",
  "#171717",
  "#E53935"
];

function Loader() {
  return (
    <div className="loader">
      <img
        src={pokeball}
        alt="loading"
        className="pokeball"
      />
      <span>Loading Pokédex…</span>
    </div>
  );
}

const Pokeinfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const fetchData = async () => {
      try {
        const [pokeRes, specRes] = await Promise.all([
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`),
          fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)
        ]);

        if (!pokeRes.ok || !specRes.ok) {
          throw new Error("Pokemon not found");
        }

        const [pokeData, specData] = await Promise.all([
          pokeRes.json(),
          specRes.json()
        ]);

        setPokemon(pokeData);
        setSpecies(specData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="pokeinfo">
        <button
          className="poke-back"
          onClick={() => navigate("/")}
        >
          ← Back to Pokédex
        </button>

        <p className="poke-error">Error: {error}</p>
      </div>
    );
  }

  if (!pokemon || !species) return null;

  const primaryType = pokemon.types[0].type.name;
  const theme = TYPE_COLORS[primaryType] ?? TYPE_COLORS.normal;

  const artwork =
    pokemon.sprites.other["official-artwork"].front_default
    ?? pokemon.sprites.front_default;

  const genus =
    species.genera.find(
      (g) => g.language.name === "en"
    )?.genus ?? "";

  const flavor =
    species.flavor_text_entries
      .filter((e) => e.language.name === "en")
      .at(-1)
      ?.flavor_text.replace(/[\n\f]/g, " ") ?? "";

  const statTotal = pokemon.stats.reduce(
    (sum, s) => sum + s.base_stat,
    0
  );

  return (
    <div className="pokeinfo">

      <button
        className="poke-back"
        onClick={() => navigate("/")}
      >
        ← Back to Pokédex
      </button>

      <div className="poke-header">

        <div
          className="poke-artwork"
          style={{ background: theme.bg }}
        >
          <span className="poke-number">
            #{String(pokemon.id).padStart(3, "0")}
          </span>

          <img
            src={artwork}
            alt={pokemon.name}
          />
        </div>

        <div className="poke-intro">

          <p className="poke-genus">
            {genus}
          </p>

          <h1>{pokemon.name}</h1>

          <div className="poke-types">
            {pokemon.types.map(({ type }) => {
              const typeTheme =
                TYPE_COLORS[type.name] ?? TYPE_COLORS.normal;

              return (
                <span
                  key={type.name}
                  style={{
                    background: typeTheme.bg,
                    color: typeTheme.text
                  }}
                >
                  {type.name}
                </span>
              );
            })}
          </div>

          <p className="poke-flavor">
            "{flavor}"
          </p>

        </div>
      </div>

      <div className="poke-section">

        <h3>Quick stats</h3>

        <div className="quick-stats">
          {[
            {
              label: "Height",
              value: `${(pokemon.height / 10).toFixed(1)} m`
            },
            {
              label: "Weight",
              value: `${(pokemon.weight / 10).toFixed(1)} kg`
            },
            {
              label: "Base EXP",
              value: pokemon.base_experience ?? "—"
            }
          ].map((item) => (
            <div className="info-card" key={item.label}>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>

      </div>

      <div className="poke-section">

        <h3>Abilities</h3>

        <div className="poke-abilities">
          {pokemon.abilities.map(({ ability, is_hidden }) => (
            <span
              key={ability.name}
              className={is_hidden ? "hidden-ability" : ""}
            >
              {ability.name.replace(/-/g, " ")}
              {is_hidden && (
                <small> hidden</small>
              )}
            </span>
          ))}
        </div>

      </div>

      <div className="poke-section">

        <h3>Base stats</h3>

        {pokemon.stats.map((s, i) => (
          <div className="stat-row" key={s.stat.name}>

            <span className="stat-name">
              {s.stat.name
                .replace("special-", "Sp. ")
                .replace("-", " ")}
            </span>

            <strong>{s.base_stat}</strong>

            <div className="stat-track">
              <div
                className="stat-fill"
                style={{
                  width: `${Math.round(
                    (s.base_stat / 255) * 100
                  )}%`,
                  background: STAT_COLORS[i]
                }}
              />
            </div>

          </div>
        ))}

        <p className="stat-total">
          Total: <strong>{statTotal}</strong>
        </p>

      </div>

      <div className="poke-section">

        <h3>Info</h3>

        <div className="poke-info-grid">
          {[
            {
              label: "Generation",
              value: species.generation.name.replace("-", " ")
            },
            {
              label: "Growth Rate",
              value: species.growth_rate.name.replace("-", " ")
            },
            {
              label: "Habitat",
              value: species.habitat?.name ?? "Unknown"
            },
            {
              label: "Capture Rate",
              value: species.capture_rate
            },
            {
              label: "Egg Groups",
              value: species.egg_groups
                .map((g) => g.name)
                .join(", ")
            },
            {
              label: "Hatch Steps",
              value: species.hatch_counter
            }
          ].map((item) => (
            <div className="info-card" key={item.label}>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default Pokeinfo;
