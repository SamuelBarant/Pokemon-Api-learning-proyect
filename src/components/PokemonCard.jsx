import "./PokemonCard.css"
import {useEffect, useState} from "react";

function PokemonCard(props) {
    const url = props.url
    const [pokemon, setPokemon] = useState(null)

    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(data => setPokemon(data))
    }, [url])

    if (!pokemon) {
        return (
            <li className="pokemonCard">
                <h2 className="emptyPokemon">Vacio</h2>
            </li>
        )
    }

    return (
        <li className="pokemonCard">
            <img
                className="pokemonImg"
                src={pokemon.sprites.other["official-artwork"].front_default}
                alt={pokemon.name}
            />
            <h2 className="pokemonId">#{pokemon.id.toString().padStart(3, "0")}</h2>
            <h2 className="pokemonName">{pokemon.name}</h2>
        </li>
    )
}

export default PokemonCard