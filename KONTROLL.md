# Refaktoreeritud rakenduse kontroll

## Eesmärk

Rakendus kasutab artiklite ja autorite funktsionaalsuses Repository, Service,
Controller ja Router kihte. Klasside sõltuvused ühendatakse `Application`
klassis Dependency Injection'i abil.

## Arhitektuur ja seosed

- `ArticleRepository` sisaldab artiklite päringuid ja CRUD-operatsioone.
  Artikli slug'i järgi pärimisel lisatakse autor ning sildid.
- `AuthorRepository` pärib autorid ja autori artiklid koos artiklite siltidega.
- `ArticleService` valideerib artikli sisendi ning käsitleb puuduvaid artikleid;
  `AuthorService` käsitleb puuduvaid autoreid.
- Controllerid töötlevad HTTP päringuid ja vastuseid; Service ei sõltu Expressist.
- Mudelitel on seosed `Article belongsTo Author` (`author`) ja
  `Author hasMany Article` (`articles`). Artikli ja sildi vahel on
  `belongsToMany` seos alias'ega `tags`, kasutades `ArticleTag` tabelit.
- `models/index.js` initsialiseerib mudelid enne assotsiatsioonide loomist.

## Kontrollitud marsruudid

Avalikud GET-marsruudid:

- `GET /` ja `GET /articles` – artiklite loend.
- `GET /article/introduction-to-ashtanga` – artikkel koos autori ja siltidega.
- `GET /authors` – autorite loend.
- `GET /author/1` – autor koos artiklite ja nende siltidega.

Artiklite haldusmarsruudid:

- `POST /admin/article/create` – loob artikli.
- `GET /admin/article/edit/:id` – pärib artikli ID järgi.
- `POST /admin/article/edit/:id` – uuendab artiklit.
- `POST /admin/article/delete/:id` – kustutab artikli.

## Testimise tulemused

Kontrollid tehti päris andmebaasiühendusega:

- Artikli loomine, ID järgi pärimine, osaline uuendamine ja kustutamine õnnestusid.
- Tühjade või vigaste loomise andmete ning vigase ID korral tagastati HTTP 400.
- Puuduva artikli või autori korral tagastati HTTP 404.
- Sildiga artikli kustutamisel eemaldati ka selle seos `ArticleTag` tabelist.
- Kõik olemasolevad avalikud GET-marsruudid töötasid pärast haldusmarsruutide lisamist.
- Ajutised CRUD-testikirjed kustutati pärast kontrolli.
- Muudetud JavaScript-failid läbisid `node --check` kontrolli ja diff läbis
  `git diff --check` kontrolli.

## Järeldus

Andmebaasipäringud paiknevad Repository kihtides, äriloogika ja sisendi
valideerimine Service kihis ning HTTP käsitlemine Controller ja Router kihtides.
Olemasolev lugemisfunktsionaalsus säilis ning artiklite CRUD ja seotud andmete
päringud töötavad.
