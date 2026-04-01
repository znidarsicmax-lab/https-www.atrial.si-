// Add page-specific class to body
(function() {
    var path = window.location.pathname.split('/').pop().replace('.html', '');
    if (path) document.body.classList.add('page-' + path);
})();

// Ensure scroll to top
window.addEventListener('load', function() {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
});

// Mobile menu toggle function
function toggleMenu() {
    var menuToggle = document.querySelector('.menu-toggle');
    var nav = document.querySelector('.nav');
    var navOverlay = document.querySelector('.nav-overlay');
    if (menuToggle) menuToggle.classList.toggle('active');
    if (nav) nav.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
}

// Ensure page starts at top on load
window.addEventListener('load', function() {
    window.scrollTo(0, 0);
});

// Handle anchor links - always scroll to top first
document.querySelectorAll('a[href]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('#')) {
            setTimeout(function() {
                window.scrollTo(0, 0);
                document.documentElement.scrollTop = 0;
                document.body.scrollTop = 0;
            }, 100);
        }
    });
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    var menuToggle = document.querySelector('.menu-toggle');
    var nav = document.querySelector('.nav');
    var navOverlay = document.querySelector('.nav-overlay');

    console.log('Menu toggle:', menuToggle);
    console.log('Nav:', nav);

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function(e) {
            console.log('Menu clicked!');
            nav.classList.toggle('active');
            if (navOverlay) navOverlay.classList.toggle('active');
        });
    }
});

// Reference modal
var projects = {
    'enodruzinska-18': {
        title: 'Enodružinska hiša',
        description: 'Hiša je predvidena za bivanje dveh oseb. Objekt je etažnosti P. V pritličju je bivalni prostor, spalnica, kopalnica, vetrolov in shramba.',
        images: ['o18_fasadni_pogled_600x400.jpg', 'o18_fasada1.jpg', 'o18_fasada3.jpg', 'o18_fasada4.jpg', 'o18_tloris_pritlicja.jpg']
    },
    'hlev': {
        title: 'Hlev za krave molznice',
        description: 'Hlev tlorisnih dimenzij 18,25 × 29,0+ 1,3 × 6,2m. Večji del hleva je podkleten z višinsko koto dna kanala -2,6 m in služi kot skladišče za gnojevko. Stene hleva so v višini 1,5 m zidane, odprtine nad njo pa so namesto oken zastrte s prozorno PVC ponjavo z mrežno ojačitvijo.',
        images: ['hlev1_tloris_600x400.jpg', 'hlev1_fasada1.jpg', 'hlev1_fasada2.jpg', 'hlev1_fasada3.jpg', 'hlev1_fasada4.jpg']
    },
    'enodruzinska-9': {
        title: 'Enodružinska hiša',
        description: 'Hiša ima funkcionalen tloris in veliko svetlobe, kar omogoča prijetno in kakovostno bivanje. Objekt je etažnosti P+M. V pritličju je bivalni prostor z zimskim vrtom z izhodom na teraso, WC za goste, utility in kotlovnica, v mansardi je galerija, dve sobi in kopalnica.',
        images: ['o9_fasadni_pogled_600x400.jpg', 'o9_fasada1.jpg', 'o9_fasada2.jpg', 'o9_fasada3.jpg', 'o9_fasada4.jpg', 'o9_tloris_pritlicja.jpg', 'o9_tloris_mansarde.jpg']
    },
    'enodruzinska-2': {
        title: 'Enodružinska hiša',
        description: 'Objekt je etažnosti K+P. V kleti so pomožni prostori (garaža za dva avtomobila, kotlovnica, pralnica, shramba, hoby soba), v pritličju so bivalni prostori (dnevna soba z jedilnico, z izhodom na pokrito teraso, kuhinja s shrambo, spalnica, garderoba, soba in kopalnica).',
        images: ['o2_fasadni_pogled_600x400.jpg', 'o2_fasada2.jpg', 'o2_fasada3.jpg', 'o2_tloris_kleti.jpg', 'o2_tloris_pritlicja.jpg']
    },
    'enodruzinska-1': {
        title: 'Enodružinska hiša',
        description: 'Objekt ima funkcionalen tloris in veliko svetlobe, kar omogoča prijetno in kakovostno bivanje. Objekt je etažnosti P+M. V pritličju je velika dnevna soba z jedilnico, z izhodom na teraso, kuhinja, spalnica z garderobo, kopalnica, utility, kotlovnica in hoby soba, v mansardi je velika svetla galerija in studio, dve sobi ter kopalnica.',
        images: ['o1_fasadni_pogled_600x400.jpg', 'o1_fasada1.jpg', 'o1_fasada2.jpg', 'o1_fasada3.jpg', 'o1_fasada4.jpg', 'o1_tloris_pritlicja.jpg', 'o1_tloris_mansarde.jpg']
    },
    'vikend': {
        title: 'Počitniški objekt - vikend',
        description: 'Počitniški objekt je montažne lesene izvedbe, etažnosti P+M. V pritličju je bivalni prostor z izhodom na pokrito teraso, soba, kopalnica, v mansardi je soba z ložo.',
        images: ['vikend_fasadni_pogled_600x400.jpg', 'vikend_fasada1.jpg', 'vikend_fasada2.jpg', 'vikend_fasada3.jpg', 'vikend_fasada4.jpg', 'vikend_tloris_pritlicja.jpg', 'vikend_tloris_mansarde.jpg']
    },
    'enodruzinska-4': {
        title: 'Enodružinska hiša',
        description: 'Hiša ima funkcionalen tloris in veliko svetlobe, kar omogoča prijetno in kakovostno bivanje. Objekt je etažnosti P. Stavba je montažne izvedbe in predvidena za bivanje dveh oseb. V pritličju je velik bivalni prostor z izhodom na teraso, spalnica, kopalnica in kotlovnica.',
        images: ['o4_fasadni_pogled_600x400.jpg', 'o4_fasada1.jpg', 'o4_fasada2.jpg', 'o4_fasada3.jpg', 'o4_tloris_pritlicja.jpg']
    },
    'enodruzinska-3': {
        title: 'Enodružinska hiša',
        description: 'Objekt je etažnosti K+P+M. V kleti so pomožni prostori (garaža za dva avtomobila, kotlovnica, pralnica, shrambi), v pritličju in mansardi so bivalni prostori. V pritličju je dnevna soba z jedilnico, z izhodom na pokrito teraso, kuhinja, soba za goste, delovni kabinet, kopalnica, sanitarije, v mansardi je spalnica z garderobo, sobi in kopalnica.',
        images: ['o3_fasada1_600x400.jpg', 'o3_fasada1.jpg', 'o3_fasada2.jpg', 'o3_fasada3.jpg', 'o3_fasadni_pogled.jpg', 'o3_tloris_kleti.jpg', 'o3_tloris_pritlicja.jpg', 'o3_tloris_mansarde.jpg']
    },
    'enodruzinska-8': {
        title: 'Enodružinska hiša',
        description: 'Stavba ima funkcionalen tloris in veliko svetlobe, kar omogoča prijetno in kakovostno bivanje. Objekt je etažnosti K+P+M. V kleti so pomožni prostori - kotlovnica, utility s savno, shramba in veliki večnamenski prostor, v pritličju in mansardi so bivalni prostori.',
        images: ['o8_fasada1_600x400.jpg', 'o8_fasada1.jpg', 'o8_fasada2.jpg', 'o8_fasada3.jpg', 'o8_fasada4.jpg', 'o8_tloris_kleti.jpg', 'o8_tloris_pritlicja.jpg', 'o8_tloris_mansarde.jpg']
    },
    'enodruzinska-7': {
        title: 'Enodružinska hiša',
        description: 'Hiša ima funkcionalen tloris in veliko svetlobe, kar omogoča prijetno in kakovostno bivanje. Objekt je etažnosti P+M. V pritličju je dnevna soba z jedilnico, z izhodom na teraso, kuhinja s shrambo, WC za goste in utility, v mansardi je galerija, tri sobe, garderoba ter kopalnica.',
        images: ['o7_fasadni_pogled_600x400.jpg', 'o7_fasada1.jpg', 'o7_fasada2.jpg', 'o7_fasada3.jpg', 'o7_fasada4.jpg', 'o7_tloris_pritlicja.jpg', 'o7_tloris_mansarde.jpg']
    },
    'dvojcek': {
        title: 'Stanovanjska hiša - dvojček',
        description: 'Dvojček ima funkcionalen tloris in veliko svetlobe, kar omogoča prijetno in kakovostno bivanje. Objekt je etažnosti P+M. V pritličju je utility, velika dnevna soba z jedilnico, z izhodom na teraso, ločena kuhinja in WC za goste, v mansardi so tri sobe in kopalnica.',
        images: ['dvojcek_fasadni_pogled_600x400.jpg', 'dvojcek_fasada1.jpg', 'dvojcek_fasada2.jpg', 'dvojcek_fasada3.jpg', 'dvojcek_fasada4.jpg', 'dvojcek_tloris_pritlicja.jpg', 'dvojcek_tloris_mansarde.jpg']
    },
    'enodruzinska-5': {
        title: 'Enodružinska hiša',
        description: 'Objekt je etažnosti P+M. V pritličju je bivalni prostor, spalnica, kopalnica, vetrolov in shramba.',
        images: ['o5_fasadni_pogled_600x400.jpg', 'o5_fasada1.jpg', 'o5_fasada2.jpg', 'o5_fasada3.jpg', 'o5_fasada4.jpg', 'o5_tloris_pritlicja.jpg', 'o5_tloris_mansarde.jpg']
    },
    'enodruzinska-10': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o10_fasadni_pogled_600x400.jpg', 'o10_fasada1.jpg', 'o10_fasada2.jpg', 'o10_fasada3.jpg', 'o10_fasada4.jpg', 'o10_tloris_pritlicja.jpg', 'o10_tloris_mansarde.jpg']
    },
    'enodruzinska-11': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o11_fasadni_pogled_600x400.jpg', 'o11_fasada1.jpg', 'o11_fasada2.jpg', 'o11_fasada3.jpg', 'o11_fasada4.jpg', 'o11_tloris_pritlicja.jpg', 'o11_tloris_mansarde.jpg']
    },
    'enodruzinska-13': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o13_fasadni_pogled_600x400.jpg', 'o13_fasada1.jpg', 'o13_fasada2.jpg', 'o13_fasada3.jpg', 'o13_fasada4.jpg', 'o13_tloris_pritlicja.jpg', 'o13_tloris_mansarde.jpg']
    },
    'enodruzinska-14': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o14_fasada1_600x400.jpg', 'o14_fasada1.jpg', 'o14_fasada2.jpg', 'o14_fasada3.jpg', 'o14_fasada4.jpg', 'o14_fasada5.jpg', 'o14_tloris_kleti.jpg', 'o14_tloris_pritlicja.jpg', 'o14_tloris_mansarde.jpg']
    },
    'enodruzinska-15': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o15_fasada1_600x400.jpg', 'o15_fasada1.jpg', 'o15_fasada3.jpg', 'o15_fasada4.jpg', 'o15_tloris_kleti.jpg', 'o15_tloris_pritlicja.jpg', 'o15_tloris_mansarde.jpg']
    },
    'enodruzinska-16': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o16_fasadni_pogled_600x400.jpg', 'o16_fasada1.jpg', 'o16_fasada2.jpg', 'o16_fasada3.jpg', 'o16_tloris_pritlicja.jpg']
    },
    'enodruzinska-17': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o17_fasadni_pogled_600x400.jpg', 'o17_fasada1.jpg', 'o17_fasada2.jpg', 'o17_fasada3.jpg', 'o17_fasada4.jpg', 'o17_tloris_pritlicja.jpg', 'o17_tloris_mansarde.jpg']
    },
    'enodruzinska-6': {
        title: 'Enodružinska hiša',
        description: 'Enodružinska hiša z funkcionalnim tlorisom in veliko svetlobe.',
        images: ['o6_fasadni_pogled_600x400.jpg', 'o6_fasada1.jpg', 'o6_fasada2.jpg', 'o6_fasada3.jpg', 'o6_fasada4.jpg', 'o6_tloris_pritlicja.jpg', 'o6_tloris_mansarde.jpg']
    }
};

var modal = document.getElementById('projectModal');
var modalImages = document.getElementById('modalImages');
var modalInfo = document.getElementById('modalInfo');
var modalClose = document.getElementById('modalClose');

if (modal) {
    document.querySelectorAll('.reference-card').forEach(function(card) {
        card.addEventListener('click', function(e) {
            var projectId = this.getAttribute('data-project');
            var project = projects[projectId];
            if (project) {
                modalImages.innerHTML = '';
                project.images.forEach(function(img) {
                    var imgEl = document.createElement('img');
                    imgEl.src = 'images/' + img;
                    imgEl.alt = project.title;
                    modalImages.appendChild(imgEl);
                });
                modalInfo.innerHTML = '<h3>' + project.title + '</h3><p>' + project.description + '</p>';
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    modalClose.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}