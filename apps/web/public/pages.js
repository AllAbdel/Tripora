/*
 * Le peu de JavaScript des pages publiques. Tout se lit sans lui : la grille
 * montre alors toutes les destinations, et les menus sont des <details>.
 *
 * Avec lui : la recherche et les filtres de /destinations, gardés dans
 * l'adresse (une sélection se partage et survit au retour arrière), et les
 * menus qui se referment quand on clique ailleurs.
 */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var PAR_PAGE = 24;

  var LETTRES = { 'ß': 'ss', 'ø': 'o', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'þ': 'th', 'ı': 'i', 'æ': 'ae', 'œ': 'oe' };

  /*
   * La recherche suit les mêmes règles que celle de l'application
   * (packages/core/src/catalog/recherche.ts) : un test compare les deux.
   */
  function plier(texte) {
    return texte
      .toLowerCase()
      .replace(/[ßøłđðþıæœ]/g, function (lettre) { return LETTRES[lettre]; })
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  /* Un autre nom — anglais, local, surnom — passe un cran derrière le nom affiché. */
  var CRAN = 0.6;

  /* De 0 (c'est lui) à 4 (au milieu d'un mot) ; Infinity si rien ne répond. */
  function proximite(cle, saisie) {
    if (cle === saisie) return 0;
    if (cle.indexOf(saisie + ' ') === 0) return 0.5;
    if (cle.indexOf(saisie) === 0) return 1;
    if ((' ' + cle).indexOf(' ' + saisie) !== -1) return 2;
    if (saisie.length >= 4 && cle.indexOf(saisie) !== -1) return 4;
    return Infinity;
  }

  function noter(entree, saisie) {
    var note = Infinity;
    entree.noms.forEach(function (nom) { note = Math.min(note, proximite(nom, saisie)); });
    entree.autres.forEach(function (nom) { note = Math.min(note, proximite(nom, saisie) + CRAN); });
    return note;
  }

  /* Le nombre de fautes entre deux mots, deux lettres interverties comptant pour une. */
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var avant = [];
    var precedente = [];
    for (var k = 0; k <= b.length; k += 1) precedente.push(k);
    for (var i = 1; i <= a.length; i += 1) {
      var ligne = [i];
      for (var j = 1; j <= b.length; j += 1) {
        var valeur = Math.min(ligne[j - 1] + 1, precedente[j] + 1, precedente[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) valeur = Math.min(valeur, avant[j - 2] + 1);
        ligne.push(valeur);
      }
      avant = precedente;
      precedente = ligne;
    }
    return precedente[b.length];
  }

  function proches(entrees, saisie, combien) {
    var tolerance = saisie.length >= 8 ? 2 : 1;
    return entrees
      .map(function (entree) {
        var ecarts = entree.noms.concat(entree.autres).map(function (nom) { return distance(nom, saisie, tolerance); });
        return { entree: entree, note: Math.min.apply(null, ecarts) };
      })
      .filter(function (proche) { return proche.note <= tolerance; })
      .sort(function (a, b) { return a.note - b.note; })
      .slice(0, combien);
  }

  function menus() {
    var ouverts = Array.prototype.slice.call(document.querySelectorAll('.menu-des-mois, .tiroir'));
    document.addEventListener('click', function (evenement) {
      ouverts.forEach(function (menu) {
        if (menu.open && !menu.contains(evenement.target)) menu.open = false;
      });
    });
    document.addEventListener('keydown', function (evenement) {
      if (evenement.key !== 'Escape') return;
      ouverts.forEach(function (menu) {
        if (!menu.open) return;
        menu.open = false;
        if (menu.contains(document.activeElement)) menu.querySelector('summary').focus();
      });
    });
  }

  function grille() {
    var formulaire = document.querySelector('.filtres');
    var liste = document.getElementById('grille');
    if (!formulaire || !liste) return;

    var plus = document.getElementById('plus');
    var compte = document.querySelector('.compte');
    var effacer = document.querySelector('.effacer');
    var aucune = document.querySelector('.aucune');
    var champs = ['q', 'mois', 'continent', 'envie', 'budget', 'tri'];
    var montrees = PAR_PAGE;
    var cartes = Array.prototype.map.call(liste.children, function (element, rang) {
      return {
        element: element,
        rang: rang,
        titre: element.querySelector('h3').textContent,
        id: element.dataset.id,
        pays: element.dataset.pays,
        noms: element.dataset.nom.split('|'),
        autres: element.dataset.autres.split('|').filter(Boolean),
        note: 0,
        mois: element.dataset.mois.split(' '),
        continent: element.dataset.continent,
        envies: element.dataset.envies.split(' '),
        budget: element.dataset.budget,
        prix: Number(element.dataset.prix),
        interet: Number(element.dataset.interet),
        mer: element.dataset.mer.split(' ').filter(Boolean),
      };
    });

    // Les pays, les régions et les continents : une recherche dit ce qu'elle a trouvé.
    var encart = document.getElementById('zones');
    var voisins = document.querySelector('.voisins');
    var NATURES = ['pays', 'region', 'continent'];
    var zones = JSON.parse(document.getElementById('donnees-des-zones').textContent).map(function (zone) {
      var villes = zone[5].split(' ');
      return {
        nature: zone[0],
        nom: zone[1],
        noms: zone[2].split('|'),
        autres: zone[3].split('|').filter(Boolean),
        adresse: zone[4],
        cartes: cartes.filter(function (carte) {
          if (zone[0] === 'pays') return carte.pays === zone[5];
          if (zone[0] === 'continent') return carte.continent === zone[5];
          return villes.indexOf(carte.id) !== -1;
        }),
      };
    });

    /* Se baigner : le mois choisi, ou à un moment de l'année. */
    function seBaigne(carte) {
      return valeur('mois') ? carte.mer.indexOf(valeur('mois')) !== -1 : carte.mer.length > 0;
    }

    function valeur(nom) {
      return formulaire.elements[nom].value.trim();
    }

    /* Ce que désigne la saisie : des zones, des villes, ou des noms voisins. */
    function chercher(saisie) {
      if (!saisie) return { zones: [], villes: [], desZones: [], approchant: false };
      var trouvees = saisie.length < 2 ? [] : zones
        .map(function (zone) { return { entree: zone, note: noter(zone, saisie) }; })
        .filter(function (zone) { return zone.note < 3 && zone.entree.cartes.length > 0; })
        .sort(function (a, b) {
          return a.note - b.note ||
            NATURES.indexOf(a.entree.nature) - NATURES.indexOf(b.entree.nature) ||
            b.entree.cartes.length - a.entree.cartes.length;
        });
      var villes = cartes
        .map(function (carte) { return { entree: carte, note: noter(carte, saisie) }; })
        .filter(function (ville) { return ville.note < Infinity; });
      var nettes = villes.filter(function (ville) { return ville.note < 3; });
      if (nettes.length || trouvees.length) villes = nettes;
      villes.sort(function (a, b) { return a.note - b.note; });
      // La zone nommée en toutes lettres, ou la seule à répondre — sauf si une
      // ville porte mieux ce nom : « Porto » n'est pas « Porto Rico ».
      var premiere = trouvees[0];
      var nommee = premiere && (premiere.note === 0 || premiere.note === CRAN ||
        (trouvees.length === 1 && !(villes.length && villes[0].note < premiere.note)));
      // « Takayama et les Alpes japonaises » ne répond pas mieux que Tokyo à « Japon ».
      if (nommee) villes = villes.filter(function (ville) {
        return ville.note < 1 || premiere.entree.cartes.indexOf(ville.entree) === -1;
      });
      var desZones = nommee ? [premiere] : villes.length ? [] : trouvees.slice(0, 4);
      var approchant = false;
      if (!villes.length && !trouvees.length && saisie.length >= 4) {
        trouvees = proches(zones, saisie, 2);
        villes = proches(cartes, saisie, 6);
        approchant = villes.length + trouvees.length > 0;
      }
      var entree = function (trouvee) { return trouvee.entree; };
      return { zones: trouvees.map(entree), villes: villes, desZones: desZones.map(entree), approchant: approchant };
    }

    function montrerLesZones(trouvees, saisie) {
      encart.textContent = '';
      trouvees.slice(0, 4).forEach(function (zone) {
        var ici = !zone.adresse && zone.noms.indexOf(saisie) !== -1;
        var boite = document.createElement(ici ? 'span' : 'a');
        if (!ici) boite.href = zone.adresse || location.pathname + '?q=' + encodeURIComponent(zone.nom);
        [['small', encart.dataset[zone.nature]], ['strong', zone.nom], ['span', phraseDuCompte(zone.cartes.length)]].forEach(function (morceau) {
          var element = document.createElement(morceau[0]);
          element.textContent = morceau[1];
          boite.appendChild(element);
        });
        var ligne = document.createElement('li');
        ligne.appendChild(boite);
        encart.appendChild(ligne);
      });
      encart.hidden = trouvees.length === 0;
    }

    function phraseDuCompte(nombre) {
      return (nombre === 1 ? compte.dataset.un : compte.dataset.plusieurs).replace('#', String(nombre));
    }

    function lireLAdresse() {
      var demande = new URLSearchParams(location.search);
      champs.forEach(function (nom) {
        var champ = formulaire.elements[nom];
        champ.value = demande.get(nom) || '';
        // Une valeur inconnue laisse la liste vide de choix : retour à « tout ».
        if (champ.tagName === 'SELECT' && champ.selectedIndex === -1) champ.value = '';
      });
    }

    function ecrireLAdresse() {
      var demande = new URLSearchParams(location.search);
      champs.forEach(function (nom) {
        if (valeur(nom)) demande.set(nom, valeur(nom));
        else demande.delete(nom);
      });
      var suite = demande.toString();
      history.replaceState(null, '', location.pathname + (suite ? '?' + suite : ''));
    }

    function appliquer() {
      var saisie = plier(valeur('q'));
      var reponse = chercher(saisie);
      // Les villes qui répondent d'abord, puis celles du pays ou de la région.
      cartes.forEach(function (carte) { carte.note = saisie ? Infinity : 0; });
      reponse.desZones.forEach(function (zone) {
        zone.cartes.forEach(function (carte) { carte.note = 10; });
      });
      reponse.villes.forEach(function (ville) { ville.entree.note = ville.note; });
      montrerLesZones(reponse.zones, saisie);
      voisins.hidden = !reponse.approchant;
      voisins.textContent = voisins.dataset.texte.replace('#', valeur('q'));
      var retenues = cartes.filter(function (carte) {
        return (
          carte.note < Infinity &&
          (!valeur('mois') || carte.mois.indexOf(valeur('mois')) !== -1) &&
          (!valeur('continent') || carte.continent === valeur('continent')) &&
          (!valeur('envie') || (valeur('envie') === 'baignade' ? seBaigne(carte) : carte.envies.indexOf(valeur('envie')) !== -1)) &&
          (!valeur('budget') || carte.budget === valeur('budget'))
        );
      });
      var tri = valeur('tri');
      retenues.sort(function (a, b) {
        if (tri === 'prix') return a.prix - b.prix || a.rang - b.rang;
        if (tri === 'nom') return a.titre.localeCompare(b.titre, document.documentElement.lang);
        // Une recherche montre d'abord les villes où il y a le plus à voir.
        return a.note - b.note || (saisie ? b.interet - a.interet : 0) || a.rang - b.rang;
      });

      var visibles = retenues.slice(0, montrees);
      cartes.forEach(function (carte) { carte.element.hidden = true; });
      visibles.forEach(function (carte) {
        carte.element.hidden = false;
        liste.appendChild(carte.element);
      });

      compte.textContent = phraseDuCompte(retenues.length) +
        (valeur('envie') === 'baignade' ? ' · ' + compte.dataset.baignade : '');
      plus.hidden = retenues.length <= montrees;
      aucune.hidden = retenues.length > 0;
      effacer.hidden = !champs.some(function (nom) { return nom !== 'tri' && valeur(nom); });
      return visibles;
    }

    function changer() {
      montrees = PAR_PAGE;
      ecrireLAdresse();
      appliquer();
    }

    formulaire.addEventListener('input', changer);
    formulaire.addEventListener('submit', function (evenement) {
      evenement.preventDefault();
      changer();
    });
    effacer.addEventListener('click', function () {
      formulaire.reset();
      changer();
      formulaire.elements.q.focus();
    });
    plus.addEventListener('click', function () {
      var avant = montrees;
      montrees += PAR_PAGE;
      var visibles = appliquer();
      // Le clavier reprend à la première carte apparue, pas en bas de page.
      if (visibles[avant]) visibles[avant].element.querySelector('a').focus({ preventScroll: true });
    });
    window.addEventListener('popstate', function () {
      lireLAdresse();
      appliquer();
    });

    // Sur téléphone, les choix se rangent derrière un bouton ; un choix déjà
    // fait dans l'adresse les montre d'emblée.
    var bouton = document.querySelector('.ouvrir-les-filtres');
    function ouvrir(oui) {
      bouton.setAttribute('aria-expanded', String(oui));
      document.getElementById('choix').classList.toggle('ouverts', oui);
    }
    bouton.addEventListener('click', function () {
      ouvrir(bouton.getAttribute('aria-expanded') !== 'true');
    });

    lireLAdresse();
    ouvrir(champs.some(function (nom) { return nom !== 'q' && valeur(nom); }));
    appliquer();
  }

  document.addEventListener('DOMContentLoaded', function () {
    menus();
    grille();
  });
})();
