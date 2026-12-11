// BOUTON "TÉLÉCHARGER LE SITE"
// Ce fichier n'est pas inclus dans le .zip téléchargé (voir le fichier .gitattributes) :
// le bouton existe donc seulement sur le site en ligne.

// l'adresse du .zip que GitHub fabrique avec la dernière version poussée sur main
let adresseZip = "https://github.com/leufest/ateliers_geeks/archive/refs/heads/main.zip";

// créer le bouton
let bouton = document.createElement("a");
bouton.href = adresseZip;
bouton.textContent = "télécharger le site";
bouton.className = "bouton-telecharger";
document.body.appendChild(bouton);

// le style du bouton
let style = document.createElement("style");
style.textContent = `
  .bouton-telecharger{
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%); /*centrer au milieu de l'écran*/
    z-index: 100; /*par-dessus tout le reste*/

    padding: 20px 40px;
    font-family: 'Comic Sans MS', 'Comic Sans', cursive;
    font-size: 30px;
    font-weight: bold;
    color: white;
    text-decoration: none; /*pas de soulignement*/
    background-color: dodgerblue;
    border: 4px solid white;
    border-radius: 40px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.4);
    transition: transform 0.3s, background-color 0.3s;
  }

  .bouton-telecharger:hover{
    background-color: hotpink;
    transform: translate(-50%, -50%) scale(1.1);
  }
`;
document.head.appendChild(style);
