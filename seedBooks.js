const mongoose = require('mongoose');
const BookStore = require('./modal/bookstore.modal');

const MONGODB_URI = 'mongodb+srv://kapadiparth1210_db_user:TourVibe115123@tourvibe.mdw6lqy.mongodb.net/bookstore';

const sampleBooks = [
    {
        Booktitle: "The Great Gatsby",
        Authorname: "F. Scott Fitzgerald",
        Desc: "A cinematic exploration of the jazz age, wealth, and the elusive American Dream.",
        Image: "https://m.media-amazon.com/images/M/MV5BMTkxNTk1ODcxNl5BMl5BanBnXkFtZTcwMDI1OTMzOQ@@._V1_.jpg",
        Language: "English",
        Price: 499
    },
    {
        Booktitle: "Interstellar: Beyond Time",
        Authorname: "Christopher Nolan",
        Desc: "A journey through space and time to save humanity from extinction.",
        Image: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFjOGYtY2UwNDMzNTZkMmFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
        Language: "English",
        Price: 799
    },
    {
        Booktitle: "Dune",
        Authorname: "Frank Herbert",
        Desc: "The spice must flow. A powerful space opera of politics, religion, and survival.",
        Image: "https://m.media-amazon.com/images/M/MV5BN2FjNmExNWQtOTkyMS00YjMyLThjOTAtYTlhNzVjMTkxNmVhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
        Language: "English",
        Price: 599
    },
    {
        Booktitle: "Saraswatichandra",
        Authorname: "Govardhanram Tripathi",
        Desc: "A classic Gujarati masterpiece of love, philosophy, and societal transformation.",
        Image: "https://m.media-amazon.com/images/M/MV5BMzMwNjc0OTgtZTI0MC00Y2E3LTliMTAtMDYxNmY2Y2ViMGNhXkEyXkFqcGdeQXVyMTI1NDEyNTM5._V1_.jpg",
        Language: "Gujarati",
        Price: 350
    },
    {
        Booktitle: "Inception: The Shooting Script",
        Authorname: "Christopher Nolan",
        Desc: "Your mind is the scene of the crime. A deep dive into the architecture of dreams.",
        Image: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
        Language: "English",
        Price: 650
    },
    {
        Booktitle: "The Dark Knight: Art of the Trilogy",
        Authorname: "Christopher Nolan",
        Desc: "The legend ends. A visual masterpiece documenting the rise of the dark knight.",
        Image: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
        Language: "English",
        Price: 899
    },
    {
        Booktitle: "Blade Runner 2049",
        Authorname: "Denis Villeneuve",
        Desc: "A visual poem of memory and humanity. The definitive cyberpunk sequel.",
        Image: "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxM15BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_.jpg",
        Language: "English",
        Price: 750
    },
    {
        Booktitle: "Life of Pi",
        Authorname: "Yann Martel",
        Desc: "An epic journey of faith and survival. A cinematic masterpiece of storytelling.",
        Image: "https://m.media-amazon.com/images/M/MV5BNTg2OTY2ODg5OF5BMl5BanBnXkFtZTcwODM5MTYxOA@@._V1_.jpg",
        Language: "English",
        Price: 450
    },
    {
        Booktitle: "The Alchemist",
        Authorname: "Paulo Coelho",
        Desc: "A global phenomenon about following your dreams and listening to your heart.",
        Image: "https://m.media-amazon.com/images/M/MV5BNWNjNmNkMGItN2Y4Ny00ZGViLWEyY2EtOTI1NDEyNTM5._V1_.jpg",
        Language: "English",
        Price: 399
    },
    {
        Booktitle: "Parasite",
        Authorname: "Bong Joon-ho",
        Desc: "Greed and class discrimination threaten a symbiotic relationship between two families.",
        Image: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg",
        Language: "English",
        Price: 480
    },
    {
        Booktitle: "The Revenant",
        Authorname: "Michael Punke",
        Desc: "A frontiersman fights for survival after being left for dead by his own hunting team.",
        Image: "https://m.media-amazon.com/images/M/MV5BMjU4NDExMzM1NWV5BMl5BanBnXkFtZTgwNzMzNjI3NjE@._V1_.jpg",
        Language: "English",
        Price: 520
    },
    {
        Booktitle: "The Matrix",
        Authorname: "Lana Wachowski",
        Desc: "A computer hacker learns from mysterious rebels about the true nature of his reality.",
        Image: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
        Language: "English",
        Price: 599
    },
    {
        Booktitle: "Pulp Fiction",
        Authorname: "Quentin Tarantino",
        Desc: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence.",
        Image: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        Language: "English",
        Price: 499
    },
    {
        Booktitle: "Fight Club",
        Authorname: "Chuck Palahniuk",
        Desc: "An insomniac office worker and a devil-may-care soap maker form an underground fight club.",
        Image: "https://m.media-amazon.com/images/M/MV5BMmEzNTkxZit-MThiZi00YWUxLThjN2EtYzBkMDM3ZDRmZGU2XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
        Language: "English",
        Price: 550
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB for seeding...");

        // Clear existing books (optional, but good for a fresh start as requested)
        await BookStore.deleteMany({});
        console.log("Cleared existing collection.");

        await BookStore.insertMany(sampleBooks);
        console.log("Sample books seeded successfully!");

        process.exit();
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
};

seedDB();
