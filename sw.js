/* Service Worker */
const CACHE_NAME = 'sc-heroes-v2';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './phaser.min.js',
    './Collegiateheavyoutline.ttf',
    './Kidszone.otf',
    // IMAGES
    './balloonbg.png',
    './basket.png',
    './bossbattle.jpg',
    './bosshero.png',
    './bossvillain.png',
    './car1.png',
    './car2.png',
    './car3.png',
    './car4.png',
    './car5.png',
    './close.png',
    './fe.png',
    './flyswatter.png',
    './gamescenemenu.png',
    './ghost.png',
    './ghostbg.jpg',
    './ghosthero.png',
    './grassland.png',
    './herosprite1.png',
    './herosprite2.png',
    './herosprite3.png',
    './herosprite4.png',
    './herosprite5.png',
    './hsbg.png',
    './knife.png',
    './levelup1.png',
    './levelup2.png',
    './maein-menu.png',
    './main-menu.png',
    './menuasset.png',
    './mole.png',
    './molehole.png',
    './obstacle1.png',
    './obstacle2.png',
    './paperpin.png',
    './pikafinal.png',
    './platform1.png',
    './platform2.png',
    './platform2_hd.png',
    './platform3.png',
    './platform4.png',
    './platform5.png',
    './sprite-256px-36.png',
    './sprite-64px-16.png',
    './sprite-64px-16_bnk.png',
    './starbg.jpg',
    './starbg.png',
    './thembg3.png',
    './themebg.png',
    './themebg1.png',
    './themebg1_bk.png',
    './themebg2.png',
    './themebg3.png',
    './themebg4.png',
    './themebg5.png',
    './themehero1.png',
    './themehero2.png',
    './themehero2_bk.png',
    './themehero3.png',
    './themehero4.png',
    './themehero5.png',
    './themehero5_hd.png',
    './themehero6.png',
    './timestone.png',
    './wronganswer1.png',
    './wronganswer1ewe.png',
    // FISHING
    './fishing/boat (1).png',
    './fishing/fishingbg.png',
    './fishing/l2rfish1.png',
    './fishing/l2rfish2.png',
    './fishing/l2rfish3.png',
    './fishing/l2rfish4.png',
    './fishing/l2rfish5.png',
    './fishing/r2lfish1.png',
    './fishing/r2lfish2.png',
    './fishing/r2lfish3.png',
    './fishing/r2lfish4.png',
    './fishing/r2lfish5.png',
    // AUDIO
    './audio/applause.mp3',
    './audio/congratulations.mp3',
    './audio/crowdCheering.mp3',
    './audio/jump1.mp3',
    './audio/jump2.mp3',
    './audio/jump3.mp3',
    './audio/jump4.mp3',
    './audio/jump5.mp3',
    './audio/maintheme.mp3',
    './audio/menuclick.mp3',
    './audio/menuselect.mp3',
    './audio/mudjump.mp3',
    './audio/theme1.mp3',
    './audio/theme2.mp3',
    './audio/theme3.mp3',
    './audio/theme4.mp3',
    './audio/theme5.mp3',
    './audio/minigames/baloonpop.mp3',
    './audio/minigames/baloons.mp3',
    './audio/minigames/carcrash.mp3',
    './audio/minigames/carrace.mp3',
    './audio/minigames/fighttheme.mp3',
    './audio/minigames/flyswat.mp3',
    './audio/minigames/ghost.mp3',
    './audio/minigames/knifehit.mp3',
    './audio/minigames/knifethrow.mp3',
    './audio/minigames/oceanwaves.mp3',
    './audio/minigames/plusone.wav',
    './audio/minigames/starrynight.mp3',
    // VIDEO
    './wronganswervideo1.mp4',
    './wronganswervideo2.mp4',
    './wronganswervideo3.mp4',
    './wronganswervideo4.mp4',
    './wronganswervideo5.mp4',
    './wronganswervideoefef1.mp4'
];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function (cache) {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', function (event) {
    event.respondWith(
        caches.match(event.request)
            .then(function (response) {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            }
            )
    );
});

self.addEventListener('activate', function (event) {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(function (cacheNames) {
            return Promise.all(
                cacheNames.map(function (cacheName) {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
