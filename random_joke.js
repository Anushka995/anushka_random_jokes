async function getRandomJoke(){
    const res= await fetch("https://official-joke-api.appspot.com/random_joke")
       const json_result=await res.json();
       document.getElementById("getSetup").innerText = json_result.setup;
       document.getElementById("getPunchline").innerText = json_result.punchline;
}
getRandomJoke();