import PokemonCard from "./PokemonCard.jsx";
import {useEffect, useState} from "react";
import "./PokemonList.css"

function PokemonList() {
    const [pokemons, setPokemons] = useState([])

    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon")
            .then((response) => response.json())
            .then((data) => {
                setPokemons(data.results)
            })
    }, [])
    return(
        <ul className={"pokemonList"}>
            {pokemons.map((pokemon) =>{
                return (
                    <PokemonCard key={pokemon.name} url={pokemon.url}/>
                )
            })}
        </ul>
    )
}

export default PokemonList