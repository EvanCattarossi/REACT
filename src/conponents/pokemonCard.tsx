const pokemonList = [
    {
        name: "Bulbisourd",
        imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
    },
    {
        name: "mew",
    }
];
function PokemonCard() {
    const pokemon = pokemonList[0];
    return (
        <figure>
            {pokemon.imageSrc !== undefined ?(
                <img src={pokemon.imageSrc} alt={pokemon.name} />
            ) :(
                <p>???</p>
            )}
           
            <figcaption>{pokemon.name}</figcaption>
        </figure>
    );
};

export default PokemonCard;
