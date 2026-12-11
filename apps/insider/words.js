const THEMED_CATEGORIES = {
    "Animaux": [
        "Lion", "Éléphant", "Pingouin", "Dauphin", "Perroquet", "Kangourou", "Girafe", "Serpent", "Chat", "Chien",
        "Orque", "Requin", "Gorille", "Panda", "Crocodile", "Loup", "Renard", "Pieuvre", "Koala", "Hippopotame"
    ],

    "Objets du quotidien": [
        "Parapluie", "Brosse à dents", "Téléphone", "Clé", "Ciseaux", "Lunettes", "Montre", "Valise", "Chaise", "Miroir",
        "Télécommande", "Aspirateur", "Micro-ondes", "Réveil", "Cadenas", "Briquet", "Oreiller", "Casque audio", "Chargeur", "Imprimante"
    ],

    "Lieux": [
        "Hôpital", "Plage", "Aéroport", "Bibliothèque", "Cinéma", "Cimetière", "Casino", "Prison", "Désert", "Montagne",
        "Commissariat", "Aquarium", "Zoo", "Volcan", "Musée", "Discothèque", "Château", "Bunker", "Stade", "Sous-marin"
    ],

    "Métiers": [
        "Pompier", "Boulanger", "Pilote", "Dentiste", "Pêcheur", "Espion", "Chirurgien", "Jardinier", "Policier", "Astronaute",
        "Détective", "Magicien", "Vétérinaire", "Plombier", "Avocat", "Éboueur", "Pharmacien", "Marin", "Influenceur", "Archéologue"
    ],

    "Nourriture": [
        "Pizza", "Sushi", "Chocolat", "Fromage", "Baguette", "Croissant", "Glace", "Soupe", "Gâteau", "Omelette",
        "Burger", "Tacos", "Raclette", "Lasagnes", "Crêpe", "Couscous", "Paella", "Kebab", "Huître", "Ananas"
    ],

    "Personnages fictifs": [
        "Dark Vador", "Spider-Man", "Batman", "Superman", "Harry Potter", "Shrek", "Pikachu", "Mario", "Sonic", "Joker",
        "Homer Simpson", "Barbie", "Iron Man", "Gandalf", "Jack Sparrow", "Lara Croft", "Yoda", "Wolverine", "Gollum", "Astérix"
    ],

    "Célébrités": [
        "Michael Jackson", "Cristiano Ronaldo", "Lionel Messi", "Beyoncé", "Napoléon", "Albert Einstein", "Elon Musk", "Eminem", "Rihanna", "Johnny Hallyday",
        "Kylian Mbappé", "Zinedine Zidane", "Oppenheimer", "Orelsan", "Squeezie", "Gandhi", "Charles Darwin", "Madonna", "David Beckham"
    ],

    "Films et séries": [
        "Titanic", "Avatar", "Jurassic Park", "Harry Potter", "Star Wars", "Matrix", "Shrek", "Gladiator", "Rocky", "Inception",
        "Breaking Bad", "Game of Thrones", "Stranger Things", "Friends", "Prison Break", "Squid Game", "The Walking Dead", "Interstellar", "Le Roi Lion", "Pirates des Caraïbes"
    ],

    "Jeux vidéo": [
        "Minecraft", "Fortnite", "Mario", "Zelda", "Pokémon", "Call of Duty", "GTA", "FIFA", "Tetris", "League of Legends",
        "Valorant", "Counter-Strike", "The Sims", "Among Us", "Red Dead Redemption", "God of War", "Elden Ring", "Rocket League", "Animal Crossing", "Minecraft"
    ],

    "Pays et villes": [
        "France", "Japon", "Brésil", "Australie", "Canada", "Italie", "Égypte", "Islande", "Nouvelle-Calédonie", "Tahiti",
        "Tokyo", "Londres", "New York", "Dubaï", "Sydney", "Rome", "Bangkok", "Singapour", "Las Vegas", "Venise"
    ],

    "Sports": [
        "Football", "Rugby", "Basketball", "Tennis", "Natation", "Boxe", "Judo", "Surf", "Escalade", "Cyclisme",
        "Golf", "Plongée", "Karaté", "Ski", "MMA", "Formule 1", "Badminton", "Baseball", "Pêche sous-marine", "Parachutisme"
    ],

    "Nature et environnement": [
        "Volcan", "Cascade", "Récif corallien", "Océan", "Tornade", "Tsunami","Mangrove", "Lagon",
        "Foudre", "Jungle", "Désert"
    ],

    "Transports": [
        "Avion", "Hélicoptère", "Bateau", "Sous-marin", "Moto", "Vélo", "Trottinette", "Train", "Métro", "Tracteur",
        "Camion", "Bus", "Taxi", "Fusée", "Montgolfière", "Jet-ski", "Voilier", "Skateboard", "TGV"
    ],

    "Histoire et mythologie": [
        "Napoléon", "Cléopâtre", "Jules César","Pyramide", "Titanic",
        "Zeus", "Poséidon", "Hercule", "Méduse", "Thor"
    ]

};

const CATEGORIES = {
  "Tout mélangé": [...new Set(Object.values(THEMED_CATEGORIES).flat())],
  ...THEMED_CATEGORIES
};

module.exports = { CATEGORIES };
