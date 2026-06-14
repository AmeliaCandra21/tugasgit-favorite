const favoriteFilms = [
    {
        judul: "Sekawan Limo", 
        tahun: 2024, 
        favorit: true, 
        genre: ["Horor", "Komedi"], 
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "Air Mata di Ujung Sajadah",
        tahun: 2023,
        favorit: true,
        genre: ["Drama", "Keluarga"],
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "Home Sweet Loan",
        tahun: 2024,
        favorit: true,
        genre: ["Drama"],
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "Nanti Kita Cerita Tentang Hari Ini",
        tahun: 2020,
        favorit: true,
        genre: ["Drama", "Keluarga"],
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "Keluarga Cemara",
        tahun: 2019,
        favorit: true,
        genre: ["Drama", "Keluarga"],
        detail: {
            negara: "Indonesia"
        }
    }
];

for (let i = 0; i < favoriteFilms.length; i++) {
    console.log("===== FILM " + (i + 1) + " =====");

    for (let key in favoriteFilms[i]) {
        console.log(key + " : ", favoriteFilms[i][key]);
    }

    console.log("------------------");
}