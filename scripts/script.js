let pokemon;

let stat = document.getElementById('stat__container')
let card = document.getElementById('card')

let pokemonId = document.getElementById('pokemon__id')
let title = document.getElementById('card__title--text')
let pokemonName = document.getElementById('pokemon__name')
let pokemonHp = document.getElementById('pokemon__Hp')
let image = document.getElementById('card__image')
let statsImage = document.getElementById('stats__image')
let type = document.getElementById('pokemon__type')
let weight = document.getElementById('pokemon__weight')
let height = document.getElementById('pokemon__height')
let baseAttack = document.getElementById('pokemon__base-attack')
let baseDefense = document.getElementById('pokemon__base-defence')


function rand(limit) {
    return Math.floor(Math.random() * limit + 1)
}

async function pokeDex() {
    try {
        let id = rand(1000)
        let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`)
        let data = await response.json()
        // return data;

        // Find the base stats you want (e.g., Attack and Defense)
        const attackStat = data.stats.find(s => s.stat.name === 'attack');
        const defenseStat = data.stats.find(s => s.stat.name === 'defense');

        // Return a clean object with ONLY the properties you need for display
        const cleanedData = {
            id: data.id,
            name: data.name.toUpperCase(),
            type: data.types[0].type.name.toUpperCase(),
            height: data.height / 10, // Convert from decimetres to meters
            weight: data.weight / 10, // Convert from hectograms to kilograms

            // Image URLs
            spriteUrl: data.sprites.front_default,
            artworkUrl: data.sprites.other['official-artwork'].front_default,

            // Stats
            baseHp: data.stats.find(s => s.stat.name === 'hp').base_stat,
            baseAttack: attackStat ? attackStat.base_stat : 'N/A',
            baseDefense: defenseStat ? defenseStat.base_stat : 'N/A'
        };

        return cleanedData;

    } catch (error) {
        console.log(error)
    }
}

async function main() {
    card.style.display = 'block'
    stat.style.display = 'none'

    pokemon = await pokeDex();
    if (pokemon) {
        pokemonId.innerText = pokemon.id
        pokemonName.innerText = pokemon.name
        pokemonHp.innerText = pokemon.baseHp
        // console.log(pokemon)
        title.innerText = pokemon.name
        // image.src = pokemon.sprites.front_default
        image.src = pokemon.spriteUrl
        statsImage.src = pokemon.artworkUrl
        console.log(image.src)
        type.innerText = pokemon.type
        weight.innerText = pokemon.weight
        height.innerText = pokemon.height
        baseAttack.innerText = pokemon.baseAttack
        baseDefense.innerText = pokemon.baseDefense



    }
}

function details() {
    card.style.display = 'none'
    stat.style.display = 'block'
}
function back() {
    card.style.display = 'block'
    stat.style.display = 'none'
}


main();
