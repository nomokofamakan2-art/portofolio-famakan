document.addEventListener('DOMContentLoaded', () => {
  // Année courante dans le pied de page
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Menu mobile
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Bouton d'impression CV
  const printCvBtn = document.getElementById('printCvBtn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => window.print());
  }

  // Modales interactives des 3 projets
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModal');

  const projectDemos = {
    pompage: {
      title: 'Projet 01 — Suivi de pompage & consommation (Excel)',
      html: `
        <p>Extrait interactif du journal de bord utilisé pour suivre les heures de pompage, le débit moyen et la consommation de carburant sur site.</p>
        <table class="demo-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Site / Zone</th>
              <th>Heures (h)</th>
              <th>Carburant (L)</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>12/05/2025</td>
              <td>Baguinéda — Parcelle R3</td>
              <td>8,5 h</td>
              <td>34 L</td>
              <td>Normal</td>
            </tr>
            <tr>
              <td>13/05/2025</td>
              <td>Baguinéda — Parcelle R3</td>
              <td>9,0 h</td>
              <td>36 L</td>
              <td>Normal</td>
            </tr>
            <tr>
              <td>14/05/2025</td>
              <td>Baguinéda — Parcelle R4</td>
              <td>7,5 h</td>
              <td>31 L</td>
              <td>Filtre nettoyé</td>
            </tr>
          </tbody>
        </table>
        <div class="demo-summary">
          <span>Total heures : 25,0 h</span>
          <span>Total carburant : 101 L</span>
          <span>Moyenne : 4,04 L/h</span>
        </div>
      `
    },
    comptabilite: {
      title: 'Projet 02 — Registre de caisse & suivi budgétaire (BT2)',
      html: `
        <p>Aperçu d'un journal de caisse structuré selon les principes de comptabilité (BT1/BT2) pour contrôler les mouvements et le solde disponible.</p>
        <table class="demo-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Libellé</th>
              <th>Recettes (FCFA)</th>
              <th>Dépenses (FCFA)</th>
              <th>Solde (FCFA)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>01/06/2025</td>
              <td>Solde initial caisse</td>
              <td>250 000</td>
              <td>—</td>
              <td>250 000</td>
            </tr>
            <tr>
              <td>03/06/2025</td>
              <td>Achat carburant &amp; huile</td>
              <td>—</td>
              <td>65 000</td>
              <td>185 000</td>
            </tr>
            <tr>
              <td>05/06/2025</td>
              <td>Entretien raccord pompe</td>
              <td>—</td>
              <td>22 500</td>
              <td>162 500</td>
            </tr>
          </tbody>
        </table>
        <div class="demo-summary">
          <span>Total Recettes : 250 000 FCFA</span>
          <span>Total Dépenses : 87 500 FCFA</span>
          <span>Solde net : 162 500 FCFA</span>
        </div>
      `
    },
    bureautique: {
      title: 'Projet 03 — Rapport d\'activité & Présentation (Word / PowerPoint)',
      html: `
        <p>Structure type du dossier de restitution réalisé avec les compétences acquises au centre CFI-TECH (Missabougou, Bamako) :</p>
        <ul>
          <li><strong>Document Word (10 pages) :</strong> Page de garde, sommaire automatique, contexte du site, relevés d'exploitation, incidents et recommandations.</li>
          <li><strong>Présentation PowerPoint (8 diapositives) :</strong> Objectifs de la campagne, indicateurs clés de pompage, graphiques de consommation et plan d'action.</li>
          <li><strong>Objectif :</strong> Permettre aux responsables de prendre des décisions rapides à partir de données claires et vérifiées.</li>
        </ul>
        <div class="demo-summary">
          <span>Outils : Word · Excel · PowerPoint</span>
          <span>Formation : CFI-TECH (2025-2026)</span>
        </div>
      `
    }
  };

  function openProjectModal(key) {
    const data = projectDemos[key];
    if (!data || !modal || !modalTitle || !modalBody) return;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    modal.hidden = false;
    closeModalBtn.focus();
  }

  function closeProjectModal() {
    if (modal) {
      modal.hidden = true;
    }
  }

  document.querySelectorAll('.open-project').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.project);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  // Formulaire de contact -> ouvre le client mail avec message pré-rempli
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const subject = encodeURIComponent(`Contact Portfolio — ${name}`);
      const body = encodeURIComponent(`Nom / Entreprise : ${name}\nEmail : ${email}\n\nMessage :\n${message}`);
      window.location.href = `mailto:nomokofamakan2@gmail.com?subject=${subject}&body=${body}`;

      if (formFeedback) {
        formFeedback.textContent = 'Votre messagerie est prête à envoyer votre email à nomokofamakan2@gmail.com.';
      }
    });
  }
});
