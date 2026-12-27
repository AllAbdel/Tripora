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

  function plier(texte) {
    return texte
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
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
        texte: ' ' + plier(element.dataset.nom),
        mois: element.dataset.mois.split(' '),
        continent: element.dataset.continent,
        envies: element.dataset.envies.split(' '),
        budget: element.dataset.budget,
        prix: Number(element.dataset.prix),
      };
    });

    function valeur(nom) {
      return formulaire.elements[nom].value.trim();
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
      var mots = plier(valeur('q')).split(' ').filter(Boolean);
      var retenues = cartes.filter(function (carte) {
        return (
          mots.every(function (mot) { return carte.texte.indexOf(' ' + mot) !== -1; }) &&
          (!valeur('mois') || carte.mois.indexOf(valeur('mois')) !== -1) &&
          (!valeur('continent') || carte.continent === valeur('continent')) &&
          (!valeur('envie') || carte.envies.indexOf(valeur('envie')) !== -1) &&
          (!valeur('budget') || carte.budget === valeur('budget'))
        );
      });
      var tri = valeur('tri');
      retenues.sort(function (a, b) {
        if (tri === 'prix') return a.prix - b.prix || a.rang - b.rang;
        if (tri === 'nom') return a.titre.localeCompare(b.titre, document.documentElement.lang);
        return a.rang - b.rang;
      });

      var visibles = retenues.slice(0, montrees);
      cartes.forEach(function (carte) { carte.element.hidden = true; });
      visibles.forEach(function (carte) {
        carte.element.hidden = false;
        liste.appendChild(carte.element);
      });

      compte.textContent = (retenues.length === 1 ? compte.dataset.un : compte.dataset.plusieurs)
        .replace('#', String(retenues.length));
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

    lireLAdresse();
    appliquer();
  }

  document.addEventListener('DOMContentLoaded', function () {
    menus();
    grille();
  });
})();
