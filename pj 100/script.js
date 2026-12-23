const wordInput =
document.getElementById("wordInput");

const searchBtn =
document.getElementById("searchBtn");

const result =
document.getElementById("result");

searchBtn.addEventListener(
    "click",
    searchWord
);

wordInput.addEventListener(
    "keypress",
    (e)=>{
        if(e.key === "Enter"){
            searchWord();
        }
    }
);

async function searchWord(){

    const word =
    wordInput.value.trim();

    if(word === "") return;

    result.innerHTML =
    "<p class='placeholder'>Loading...</p>";

    try{

        const response =
        await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );

        if(!response.ok){
            throw new Error();
        }

        const data =
        await response.json();

        const entry = data[0];

        const definition =
        entry.meanings[0].definitions[0];

        result.innerHTML = `
        
            <div class="word-card">

                <h2>${entry.word}</h2>

                <p class="phonetic">
                    ${entry.phonetic || ""}
                </p>

                <div class="meaning">

                    <strong>
                        Part of Speech:
                    </strong>

                    ${entry.meanings[0].partOfSpeech}

                </div>

                <div class="meaning">

                    <strong>
                        Definition:
                    </strong>

                    ${definition.definition}

                </div>

                ${
                    definition.example
                    ?
                    `<div class="example">
                        Example:
                        "${definition.example}"
                    </div>`
                    :
                    ""
                }

            </div>

        `;

    }

    catch{

        result.innerHTML = `
            <p class="error">
                Word not found.
            </p>
        `;
    }

}
