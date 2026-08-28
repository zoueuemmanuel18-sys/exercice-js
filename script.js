// execice 1
class vehicule {
    constructor(brand,modèl,color,speed) {
        this.brand = brand;
        this.modèl = modèl;
        this.color = color;
        this.speed = speed;
    }

    showInfo() {
        console.log(marque : {this.brand}, modèl :{this.modèl}, couleur :{this.color}, vitesse :{this.speed} km/h );
    }
}

//après la classe 
let voiture = new vehicule("toyota", "corolla", "noir", 180);
voiture.showInfo();

let voiture2 = new vehicule("BMW","x5", "blanc", 220);
voiture2.showInfo