const API_URL = "https://xkcd.now.sh/?comic=latest";


async function humorApiParam () {

    try{
        const response = await fetch(API_URL);
        if(!response.ok) {
            throw new Error('Network response was not ok')
        }
        const data = await response.json();
        console.log(data);
        
        let imgElement = document.getElementById("comic-img");
        imgElement.src = data.img;
        imgElement.alt = data.alt;

        let phraseComic = document.getElementById("comic-caption");
        phraseComic.textContent = data.alt;


    }catch(error){
        console.error("Error fetching comic:", error)
    }
}




window.onload = humorApiParam;