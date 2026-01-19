console.log('ciao mondo')


// VARIABILI 



const griglia = document.querySelector('#booksContainer')
const carrello = document.querySelector('#bookList')
const resetBtn = document.querySelector('#resetBtn')
const counter = document.querySelector ('#counter')


//EVENT LISTENER






//FUNZIONI



// creare una funzione che prenda i dati 
function getBook() {
    fetch('https://striveschool-api.herokuapp.com/books')
        .then((response) => response.json())
        .then((books) => arrayBooks(books))
        .catch((err) => console.log(err));

}
getBook()

//creare la funzione che cicli l'array
function arrayBooks(booksArray) {
    const booksCard = booksArray.map((book) => bookCard(book))
    booksCard.forEach(bookcard => {
        griglia.appendChild(bookcard)
    });
}

// creare la card con i bottoni
function bookCard({ asin, title, img, price, category }) {

    const column = document.createElement('div')
    column.classList.add('col')

    //    <div class="card" style="width: 18rem;">
    const card = document.createElement('div')
    card.classList.add('card')
    column.appendChild(card)

    //        <img src="..." class="card-img-top" alt="...">
    const imgs = document.createElement('img')
    imgs.classList.add('card-img-top')
    imgs.src = img
    imgs.alt = title
    card.appendChild(imgs)

    //            <div class="card-body">
    const body = document.createElement('div')
    body.classList.add('card-body')
    card.appendChild(body)

    //                <h5 class="card-title">
    const titolo = document.createElement('h5')
    titolo.classList.add('card-title')
    titolo.innerText = title
    body.appendChild(titolo)

    //                <p class="card-text"></p>
    const prezzo = document.createElement('p')
    prezzo.classList.add('card-text')
    prezzo.innerText = price
    body.appendChild(prezzo)

    //                <a href="#" class="btn //btn-primary">
    const addCartBtn = document.createElement('a')
    addCartBtn.classList.add('btn', 'btn-primary')
    addCartBtn.innerText = 'Add To Cart'
    body.appendChild(addCartBtn)

    // event per aggiungere al carrello 
    addCartBtn.addEventListener('click', function () {

        const bookName = document.createElement('p');
        bookName.innerText = title + ' ' + price;
        card.style.border = '3px solid red';
        carrello.appendChild(bookName);

        const btnDelete = document.createElement('button');
        btnDelete.classList.add('btn', 'btn-outline-success');
        btnDelete.innerText = '-';
        bookName.appendChild(btnDelete);

        btnDelete.addEventListener('click', function () {
            bookName.remove()
            card.style.border = ''
        });
    });

    // event per resettare il carrello
    resetBtn.addEventListener('click', function (event) {
        carrello.innerText = ''
        card.style.border = ''
    })

    return column
}

let cartCount = 0 

function upCounter () {
    counter.innerText = cartCount
    
}


