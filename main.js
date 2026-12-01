import { vehicules } from "./vehicules.js";
import * as utils from "./utils.js";

// === Catalogue ===
console.log("=== Le garage ===");
vehicules.forEach((v) => console.log(`${utils.decrire(v)} · ${utils.formaterPrix(v.prix)}`));

// === Statistiques (personne A) ===
console.log("Statistiques :", utils.statistiques(vehicules));


// === Prix moyen ===
console.log("Prix moyen :", utils.formaterPrix(utils.prixMoyen(vehicules).toFixed(2).replace('.', ',') ) );

// === Recherche (personne B) ===
console.log("Véhicules contenant 're' :", utils.rechercher(vehicules, "re").map(utils.decrire));

// === Tri (personne C, trio uniquement) ===

