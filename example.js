"use strict"

class Artikal
{
    constructor(jedinstven_broj,naziv,cena,dostupnost)
    {
        this.jedinstven_broj = jedinstven_broj
        this.naziv = naziv
        this.cena = cena
        this.dostupnost = dostupnost
    }

   
}
 const fudzi = new Artikal(5,"Fudzi jabuke",50,true)
 const milka = new Artikal(22,"Milka cokolada",100,true)
 const plazma = new Artikal(10,"Plazma keks",80,false)

const Artikli =[]

Artikli.push(fudzi)
Artikli.push(milka)
Artikli.push(plazma)

for (let artikal of Artikli) {

    let tr = document.createElement("tr")     // Napravi nov red

    let jedinstven_broj = document.createElement("td")  // Napravi prvu novu ćeliju
    let naziv = document.createElement("td")   // Napravi drugu novu ćeliju
    let cena = document.createElement("td")
    let dostupnost = document.createElement("td")
    
    if(artikal.dostupnost === false)
    {
        tr.style.backgroundColor = "red"
    }
    jedinstven_broj.textContent = artikal.jedinstven_broj
    naziv.textContent = artikal.naziv        // Postavi sadržaj prve ćelije
    cena.textContent = artikal.cena + " RSD" // Postavi sadržaj druge ćelije
    dostupnost.textContent = artikal.dostupnost ? "DA" : "NE"
    
    tr.appendChild(jedinstven_broj)
    tr.appendChild(naziv)                     // Zakači prvu ćeliju za red
    tr.appendChild(cena)          
    tr.appendChild(dostupnost)     


    document.querySelector("table").appendChild(tr)
}

