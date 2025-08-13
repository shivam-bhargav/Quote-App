const quote = document.getElementById("quote");
const author = document.getElementById("author");
const api_url = "https://dummyjson.com/quotes";

async function getQuote(url) {
    const response = await fetch(url);
    let res = await response.json();
    console.log(res);
    let random = Math.floor(Math.random()*(res.quotes.length));
    quote.innerHTML = res.quotes[random].quote;
    author.innerHTML = res.quotes[random].author;
    console.log(random);
}

function tweet(){
    window.open("https://twitter.com/intent/tweet?text="+quote.innerHTML+"---- by "+ author.innerHTML, "Tweet Window", "width=600 , height = 300")
}