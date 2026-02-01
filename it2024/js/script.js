const lakeData = [
    { name: "Balaton", info: "Magyarország legnagyobb tava.", file: "balaton.jpg", photographer: "Kovács Béla" },
    { name: "Velencei-tó", info: "A Velencei-tó hazánk harmadik legnagyobb természetes tava.", file: "velenceito.jpg", photographer: "Kiss Anna" },
    { name: "Tisza-tó", info: "Mesterséges tó a Tisza folyón.", file: "tiszato.jpg", photographer: "Szabó Pál" },
    { name: "Tisza", info: "A 'szőke' Tisza folyó látképe.", file: "tisza.jpg", photographer: "Nagy Éva" },
    { name: "Dunakanyar", info: "A Duna egyik legszebb szakasza.", file: "dunakanyar.jpg", photographer: "Tóth Géza" },
    { name: "Zala", info: "A Kis-Balatont tápláló folyó.", file: "zala.jpg", photographer: "Molnár Edit" },
    { name: "Hévízi-tó", info: "Európa legnagyobb melegvizes tava.", file: "hevizito.jpg", photographer: "Bakos Péter" },
    { name: "Rába", info: "Vadvízi evezők kedvelt helyszíne.", file: "raba.jpg", photographer: "Varga Lajos" },
    { name: "Duna", info: "A folyó budapesti szakasza.", file: "dunakanyar.jpg", photographer: "Sipos Klára" },
    { name: "Fertő-tó", info: "Közös tó Ausztriával.", file: "balaton.jpg", photographer: "Fekete Gábor" },
    { name: "Ipoly", info: "Északi határfolyónk.", file: "tisza.jpg", photographer: "Fehér Zoltán" },
    { name: "Szelidi-tó", info: "Gyógyhatású szikes tó.", file: "velenceito.jpg", photographer: "Papp Imre" }
];

const gallery = document.getElementById('gallery');

lakeData.forEach((lake, index) => {
    const img = document.createElement('img');
    img.src = `forras/img/${lake.file}`;
    img.alt = lake.name;
    img.title = `Fotó: ${lake.photographer}`;
    
    img.addEventListener('click', () => {
        document.getElementById('modalTitle').innerText = lake.name;
        document.getElementById('modalImg').src = img.src;
        document.getElementById('modalInfo').innerHTML = `
            <p>${lake.info}</p>
            <p class="mt-2 text-muted small"><i>Fotó: ${lake.photographer}</i></p>
        `;
        const myModal = new bootstrap.Modal(document.getElementById('imageModal'));
        myModal.show();
    });

    gallery.appendChild(img);
});