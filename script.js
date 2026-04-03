// // Variables
// let maVar = "La valeur" // Valeur qui change
// const maConst = "Autre valeur" // Ne changera jamais

// // Structures conditionnelles
// //if (condition et/ou condition et/ou (condition et/ou condition)){}
// if (maVar == "titi"){
//     console.log("C'est ok")
// } else if (maVar == "La valeur"){
//     console.log("On est bon")
// } else {
//     console.log("Tant pis")
// }

// switch(maVar){
//     "titi":
//     console.log("c ok")
//     break;
//     case
// }




// let age = 22
// if (age > 16 && age < 18){
//     console.log("Pas encore majeur")
// } else if (age > 18 && age < 30){
//     console.log("C'est bon t'es majeur")
// }


// // Boucles

// // la boucle for
// for(let i = 0; i < 100; i = i + 2){
//     console.log("Nombres pair :" +1)
// }

// age = 25
// let prenom = "Jean-Louis"
// let nom = "Errante"

// console.log("Bonjour je m'appelle "+prenom+" et mon nom de famille c'est "+nom+", j'ai "+age+" ans")

// console.log("Bonjour je m'appelle" +prenom+" "+nom+", j'ai "+age+" ans")

// console.log("Bonjour je m'appelle ${prenom} ${nom}, j'ai ${age} ans.") //Il faut regarder pour les guillemets spéciales.


// //la boucle while
// let i = 0 //Amorçage

// while(i < 100){
//    // Modification de la condition
//     i += 2
// }

// let valeur = "huhu"

// while(valeur != "ahah"){
//     console.log("La valeur est différente !")

//     valeur = "ahah"
// }

// // DRY = Don't Repeat Yourself
// // Fonctions 

// console.log("Bonjour Jean-Louis")
// console.log("Bonjour Gérard")
// console.log("Bonjour Matthieu")

// function DireBonjour(prenom){
//     console.log('Bonjour ${prenom}')
// }
// DireBonjour("Jean-Louis")
// DireBonjour("Gérard")

// // Fonction fléchée
// const sayHello = (prenom) => {
//     console.log('Bonjour ${prenom}')
// }
// sayHello()

const h1 = document.querySelector('h1')

h1.innerHTML = "Totoo"
h1.textContent = "Titi"

const article = 
        <article>
            <h2>TITRE</h2>
            <div>
                <div>
                    <ul>
                    <li>A</li>
                    <li>B</li>
                    <li>C</li>
                    <li>D</li>
                    <li>E</li>
                </ul>
                </div>
                <a href="#">Lien</a>
            </div>
        </article>

document.querySelector('body > section:nth-child(2)').insertAdjacentHTML("afterbegin",article)
insert