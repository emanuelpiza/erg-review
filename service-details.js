// Use the customer's own rating and service selection for the editable opening.
function setupServiceDetails(profile) {
  const topics = {
    water: [
      'water damage restoration', 'emergency flood services', 'restoration services',
      'cleanup and restoration services', 'basement flooding', 'restoration company',
      'flooded basement', 'restoration companies near me', 'flood restoration services',
      'basement flood', 'flood clean up services', 'flood damage cleanup', 'home water damage',
      'flood damage', 'water damage service', 'emergency flood cleanup', 'flood repair',
      'water cleanup', 'water damage repair', 'basement water restoration',
      'water restoration cleanup', 'emergency flood', 'water damage emergency',
      'water remediation', 'water mitigation', 'water restoration companies',
      'water removal company', 'flood cleanup', 'basement water damage',
      'home flood', 'home flood emergency'
    ],
    roofing: [
      'roof repair', 'roof replacement', 'roofing', 'roofer', 'roofing contractor',
      'emergency roof repair', 'roof tarp', 'storm damage roof repair',
      'roof insurance claim repair'
    ],
    spill: [
      'spill cleanup', 'emergency spill response', 'emergency spill cleanup',
      'diesel spill cleanup', 'fuel spill cleanup', 'chemical spill cleanup',
      'hazmat cleanup near me', 'emergency hazmat cleanup', 'spill cleanup near me',
      '24 hour spill response', 'spill response company', 'diesel fuel spill cleanup',
      'emergency fuel spill cleanup', 'fuel spill cleanup near me', 'highway spill cleanup',
      'truck spill cleanup', 'truck accident spill cleanup', 'cargo spill cleanup',
      'hazmat cleanup company', 'hazmat spill response', 'emergency chemical spill response'
    ],
    plumbing: ['plumbing', 'emergency plumbing', 'drain cleaning', 'leak repair', 'pipe repair']
  };
  const byId = id => document.getElementById(id);
  const grid = document.querySelector('#view-rating .rating-grid');
  const skip = byId('customer-rating-top');
  const followup = byId('customer-followup');
  const intro = document.querySelector('#view-rating .sub');
  byId('rating-question').textContent = 'How was your experience with ' + profile.brand + '?';
  intro.textContent = profile.label;
  byId('skip-helper-link').textContent = 'Write directly on Google';

  // The ebook already asks whether the business served the visitor.
  if (!byId('view-confirm')) {
    const label = document.createElement('label');
    const used = document.createElement('input');
    used.type = 'checkbox';
    used.style.width = 'auto';
    label.append(used, ' I used this business.');
    grid.before(label);
    function updateAccess() {
      for (const section of [grid, skip, followup]) {
        section.style.display = used.checked ? '' : 'none';
      }
    }
    used.addEventListener('change', updateAccess);
    updateAccess();
  }

  byId('customer-step-service').style.display = 'none';
  byId('customer-step-standout').style.display = 'none';
  const step = byId('customer-step-review');
  const select = document.createElement('select');
  select.id = 'review-topic';
  select.style.cssText = 'width:100%;max-width:100%;padding:12px;border:1px solid #adb8ca;border-radius:10px;font-size:16px;margin:8px 0 16px';
  select.add(new Option('Write in my own words', ''));
  for (const term of topics[profile.service]) {
    select.add(new Option(term[0].toUpperCase() + term.slice(1), term));
  }
  const label = document.createElement('label');
  label.htmlFor = select.id;
  label.textContent = 'What did you need help with?';
  const hint = step.querySelector('.edit-hint');
  hint.before(label, select);
  hint.textContent = 'Describe what happened. Edit the suggestion so it reflects your experience.';
  const review = byId('suggested-review');
  review.setAttribute('aria-label', 'Your review');
  review.placeholder = 'What went well or could have been better?';
  const copy = byId('copy-open-review');
  function checkText() {
    copy.disabled = !review.value.trim();
  }
  review.addEventListener('input', checkText);
  let opening = '';
  let rating;
  function suggest() {
    const term = select.value;
    const needsArticle = /company$|^(roofer|roofing contractor|roof tarp|flooded basement|basement flood|home flood|home flood emergency|water damage emergency|emergency flood)$/.test(term);
    const article = needsArticle ? (/^emergency/.test(term) ? 'an ' : 'a ') : '';
    const problem = /flooded basement|flooding|damage$|flood$|emergency$/.test(term);
    const topic = (problem ? 'help with ' : '') + article + term;
    const next = term ? 'I needed ' + topic + '. My experience was ' + rating + '. ' : '';
    if (!review.value || review.value.startsWith(opening)) {
      review.value = next + review.value.slice(opening.length);
      opening = next;
    }
    checkText();
  }
  select.addEventListener('change', suggest);
  const privateFeedback = document.createElement('button');
  privateFeedback.type = 'button';
  privateFeedback.className = 'chip';
  privateFeedback.textContent = 'Send private feedback';
  privateFeedback.addEventListener('click', () => show('negative'));
  step.append(privateFeedback);
  for (const button of grid.querySelectorAll('.rating-btn')) {
    button.addEventListener('click', () => {
      rating = button.dataset.rating === 'ok' ? 'OK' : button.dataset.rating;
      for (const option of grid.querySelectorAll('.rating-btn')) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      followup.classList.add('visible');
      step.classList.add('visible');
      suggest();
      step.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  }
}
