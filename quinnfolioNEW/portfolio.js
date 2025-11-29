
async function getPokemon() { //tried to use just function, but the page would not update properly, so I had to make it an async function

    try{

        const pokemonname = document.getElementById("pokename").value.toLowerCase(); //this is to account for capitalization in the input field
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonname}`); //very glad this api exists, I love pokemon

        if(!response.ok){
            throw new Error("Error fetching Pokémon data:");
        }

        const data = await response.json();
        const dexnum = data.id; //regional variants are given their own dex numbers in the api so they won't match with their regular form
        const pokesprite = data.sprites.front_default; 

        const pokehp = data.stats[0].base_stat; //Hit Points, Attack, Defense, Special Attack, Special Defense, Speed
        const pokeatk = data.stats[1].base_stat;
        const pokedef = data.stats[2].base_stat;
        const pokesatk = data.stats[3].base_stat;
        const pokesdef = data.stats[4].base_stat;
        const pokespd = data.stats[5].base_stat;

        document.getElementById("pokemonname").innerHTML = pokemonname; //allows the text on the page to update according to the given input
        document.getElementById("dexnum").innerHTML = dexnum;

        document.getElementById("hp").innerHTML = pokehp;
        document.getElementById("atk").innerHTML = pokeatk;
        document.getElementById("def").innerHTML = pokedef;
        document.getElementById("satk").innerHTML = pokesatk;
        document.getElementById("sdef").innerHTML = pokesdef;
        document.getElementById("spd").innerHTML = pokespd;

        const spriteData = document.getElementById("pokemonSprite");
        spriteData.src = pokesprite; //similarly, allows the sprite image to change with the input
    }
    catch(error){
        console.error(error);
    }
}