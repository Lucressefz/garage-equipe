export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;



export const formaterPrix = (prix) => `${prix.toLocaleString("fr-FR", {minimumFractionDigits: 2 })} €` ;

// === Statistiques (personne A) ===

export const statistiques = (liste) => ({
  total: liste.length,
  disponibles: liste.filter((v) => v.disponible).length,
  valeurStock: liste.filter((v) => v.disponible).reduce((somme, v) => somme + v.prix, 0),
});


export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));

// === Recherche (personne B) ===

export function rechercher (liste, texte) {  
   return  liste.filter(v =>
        v.marque.toLowerCase().includes(texte.toLowerCase()) ||
        v.modele.toLowerCase().includes(texte.toLowerCase())
    );
}

// === Tri (personne C, trio uniquement) ===

