const $ = id => document.getElementById(id);
const C = window.CONFIG;

function el(tag, text, parent) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (parent) parent.append(element);
  return element;
}

function link(parent, text, url, className = 'btn outline', whatsappBranchId = '') {
  if (!parent || !url) return;
  const anchor = el('a', text, parent);
  anchor.href = url;
  anchor.className = className;
  if (url.startsWith('https:')) {
    anchor.target = '_blank';
    anchor.rel = 'noopener';
  }
  if (url.startsWith('https://wa.me/') && whatsappBranchId) {
    anchor.dataset.whatsappBranch = whatsappBranchId;
  }
  return anchor;
}

function wa(branch) {
  return /^\d{10,15}$/.test(branch.whatsapp)
    ? 'https://wa.me/' + branch.whatsapp + '?text=' + encodeURIComponent(
      window.siteLanguage === 'en'
        ? 'Hello, I would like information about the ' + branch.name + ' branch.'
        : 'नमस्कार, ' + branch.name + ' शाखेबद्दल माहिती हवी आहे.'
    )
    : '';
}

let selectedMenuCategory = 'all';
let selectedMenuDish = '';

function menu(query = '') {
  const target = $('menu');
  if (!target) return;
  target.replaceChildren();
  const items = C.menu.filter(item =>
    (item.name + item.en).toLowerCase().includes(query.toLowerCase()) &&
    (!selectedMenuDish || item.en === selectedMenuDish) &&
    (selectedMenuCategory === 'all' || item.categories.includes(selectedMenuCategory))
  );
  if (!items.length) {
    const empty = el('p', 'तुमच्या शोधानुसार पदार्थ सापडला नाही.', target);
    empty.className = 'menu-empty';
    return;
  }
  items.forEach(item => {
    const card = el('article', '', target);
    card.className = 'tile reveal';
    if (item.image) {
      const image = el('img', '', card);
      image.src = item.image;
      image.alt = item.name;
    image.loading = 'lazy';
    image.decoding = 'async';
    } else {
      const placeholder = el('div', '', card);
      placeholder.className = 'dish-placeholder';
      const icon = el('i', '', placeholder);
      icon.className = 'bi bi-flower1';
      icon.setAttribute('aria-hidden', 'true');
    }
    if (item.categories.includes('veg')) {
      const badge = el('span', 'शाकाहारी', card);
      badge.className = 'dish-badge dish-badge-veg';
    }
    el('h3', item.name, card);
    const englishName = el('p', item.en, card);
    englishName.className = 'menu-secondary-name';
    el('p', item.price || 'Price pending', card);
    const details = el('details', '', card);
    details.className = 'dish-details';
    details.name = 'menu-dish-details';
    el('summary', 'अधिक माहिती', details);
    el('p', item.description, details);
    details.open = item.en === selectedMenuDish;
  });
  window.refreshReveals?.(target);
}

function renderBranch(branch, parent, index) {
  const card = el('article', '', parent);
  const isBranchPage = document.body.classList.contains('page-branches');
  card.className = isBranchPage ? 'branch-card reveal' : 'tile';

  if (!isBranchPage) {
    el('h3', branch.name, card);
    el('p', branch.address, card);
    el('p', branch.hours || 'Hours pending', card);
    link(card, 'Call', branch.phone ? 'tel:' + branch.phone : '');
    link(card, 'Directions', branch.maps);
    link(card, 'Google Reviews', branch.maps);
    if (!branch.phone) el('small', 'Contact number: confirmation pending', card);
    link(card, 'WhatsApp enquiry', wa(branch), 'btn outline', branch.id);
    return;
  }

  const number = el('span', String(index + 1).padStart(2, '0') + ' / 05', card);
  number.className = 'branch-card-number';
  el('h3', branch.name, card);
  const address = el('p', branch.address, card);
  address.className = 'branch-address';

  const actions = el('div', '', card);
  actions.className = 'branch-actions';

  if (branch.phone) {
    link(actions, 'Call', 'tel:' + branch.phone, 'branch-action branch-call');
  } else {
    const call = el('button', 'Call', actions);
    call.className = 'branch-action';
    call.disabled = true;
    call.title = 'या शाखेचा फोन नंबर उपलब्ध नाही';
  }

  link(
    actions,
    'Directions',
    'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(branch.address),
    'branch-action branch-directions'
  );
  link(actions, 'Google Maps', branch.maps, 'branch-action branch-google');

  if (wa(branch)) {
    link(actions, 'WhatsApp enquiry', wa(branch), 'branch-action branch-whatsapp', branch.id);
  } else {
    const whatsapp = el('button', 'WhatsApp enquiry', actions);
    whatsapp.className = 'branch-action';
    whatsapp.disabled = true;
    whatsapp.title = 'या शाखेचा WhatsApp नंबर उपलब्ध नाही';
  }
}

const menuFilterButtons = [...document.querySelectorAll('#menu-filters [data-menu-category]')];
const requestedMenuCategory = new URLSearchParams(location.search).get('category');
if (menuFilterButtons.some(button => button.dataset.menuCategory === requestedMenuCategory)) {
  selectedMenuCategory = requestedMenuCategory;
}
const requestedMenuDish = new URLSearchParams(location.search).get('dish');
if (C.menu.some(item => item.en === requestedMenuDish)) selectedMenuDish = requestedMenuDish;
menuFilterButtons.forEach(button => {
  button.setAttribute('aria-pressed', String(button.dataset.menuCategory === selectedMenuCategory));
});
menu();
$('search')?.addEventListener('input', event => {
  selectedMenuDish = '';
  menu(event.target.value);
});
menuFilterButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectedMenuDish = '';
    selectedMenuCategory = button.dataset.menuCategory;
    menuFilterButtons.forEach(filter => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    menu($('search')?.value || '');
  });
});

C.branches.forEach((branch, index) => {
  if ($('branches')) renderBranch(branch, $('branches'), index);

  if ($('branch')) {
    const option = el('option', branch.name, $('branch'));
    option.value = branch.id;
  }

  const whatsappList = $('waBranches');
  if (whatsappList) {
    const item = el('div', branch.name + ' ', whatsappList);
    if (wa(branch)) link(item, 'Chat', wa(branch), 'btn outline', branch.id);
    else el('small', 'Number pending', item);
  }
});

function renderContactBranchDetails(branch, parent) {
  parent.replaceChildren();

  if (branch.ownerName) {
    const owner = el('p', '', parent);
    owner.className = 'contact-branch-detail';
    const ownerIcon = el('i', '', owner);
    ownerIcon.className = 'bi bi-person-badge';
    ownerIcon.setAttribute('aria-hidden', 'true');
    const ownerText = el('span', '', owner);
    el('strong', 'मालक: ', ownerText);
    el('span', branch.ownerName, ownerText);
  }

  const phone = el('p', '', parent);
  phone.className = 'contact-branch-detail';
  const phoneIcon = el('i', '', phone);
  phoneIcon.className = 'bi bi-telephone';
  phoneIcon.setAttribute('aria-hidden', 'true');
  const phoneLabel = el('strong', 'फोन: ', phone);
  if (branch.phone) link(phoneLabel, branch.phone, 'tel:' + branch.phone, 'contact-branch-phone');
  else el('span', 'फोन नंबर उपलब्ध नाही', phone);

  const address = el('p', '', parent);
  address.className = 'contact-branch-detail contact-branch-address';
  const locationIcon = el('i', '', address);
  locationIcon.className = 'bi bi-geo-alt';
  locationIcon.setAttribute('aria-hidden', 'true');
  el('span', branch.address, address);

  const actions = el('div', '', parent);
  actions.className = 'contact-branch-actions';
  link(actions, 'Call', branch.phone ? 'tel:' + branch.phone : '', 'branch-action branch-call');
  link(actions, 'Location', branch.maps, 'branch-action branch-directions');
  if (wa(branch)) {
    link(actions, 'WhatsApp enquiry', wa(branch), 'branch-action branch-whatsapp', branch.id);
  }
  link(actions, 'Google reviews', branch.maps, 'branch-action branch-google');
}

const contactBranches = $('contact-branches');
const branchDetailsDialog = $('branch-details-dialog');
const branchDetailsTitle = $('branch-details-title');
const branchDetailsContent = $('branch-details-content');
const branchDetailsClose = $('branch-details-close');

if (branchDetailsClose && branchDetailsDialog) {
  branchDetailsClose.addEventListener('click', () => branchDetailsDialog.close());
  branchDetailsDialog.addEventListener('click', event => {
    if (event.target === branchDetailsDialog) branchDetailsDialog.close();
  });
}

if (contactBranches) {
  C.branches.forEach(branch => {
    const card = el('article', '', contactBranches);
    card.className = 'contact-branch-card reveal';

    const heading = el('div', '', card);
    heading.className = 'contact-branch-heading';
    const badge = el('span', String(branch.id).padStart(2, '0'), heading);
    badge.className = 'contact-branch-badge';
    el('h3', branch.name, heading);

    const viewDetails = el('button', '', card);
    viewDetails.type = 'button';
    viewDetails.className = 'contact-branch-summary';
    viewDetails.setAttribute('aria-haspopup', 'dialog');
    viewDetails.setAttribute('aria-controls', 'branch-details-dialog');
    el('span', 'तपशील पहा', viewDetails);
    const icon = el('i', '', viewDetails);
    icon.className = 'bi bi-arrow-up-right';
    icon.setAttribute('aria-hidden', 'true');

    viewDetails.addEventListener('click', () => {
      branchDetailsTitle.textContent = branch.name;
      renderContactBranchDetails(branch, branchDetailsContent);
      branchDetailsDialog.showModal();
    });
  });
}

function renderMobileBranchActions() {
  const dock = el('section', '', document.body);
  dock.id = 'mobile-branch-dock';
  dock.className = 'mobile-branch-dock';
  dock.setAttribute('aria-label', 'शाखा निवडून संपर्क साधा');

  const picker = el('div', '', dock);
  picker.className = 'mobile-branch-picker';

  const select = el('button', '', picker);
  select.type = 'button';
  select.id = 'mobile-branch-select';
  select.className = 'mobile-branch-select';
  select.setAttribute('aria-label', 'शाखा निवडा');
  select.setAttribute('aria-haspopup', 'listbox');
  select.setAttribute('aria-expanded', 'false');
  select.setAttribute('aria-controls', 'mobile-branch-options');
  const selectedLabel = el('span', 'शाखा निवडा', select);
  const chevron = el('i', '', select);
  chevron.className = 'bi bi-chevron-down';
  chevron.setAttribute('aria-hidden', 'true');

  const options = el('div', '', picker);
  options.id = 'mobile-branch-options';
  options.className = 'mobile-branch-options';
  options.setAttribute('role', 'listbox');
  options.setAttribute('aria-label', 'शाखा निवडा');
  options.hidden = true;
  const branchOptions = C.branches.map(branch => {
    const option = el('button', branch.name, options);
    option.type = 'button';
    option.className = 'mobile-branch-option';
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', 'false');
    option.dataset.branchId = branch.id;
    option.tabIndex = -1;
    return option;
  });
  if (branchOptions.length) branchOptions[0].tabIndex = 0;

  const actions = el('div', '', dock);
  actions.className = 'mobile-branch-actions';
  const targets = ['call', 'directions', 'whatsapp'].map(() => el('div', '', actions));
  const icons = ['bi-telephone', 'bi-geo-alt', 'bi-whatsapp'];
  let selectedBranchId = '';

  function closeOptions(restoreFocus) {
    options.hidden = true;
    select.setAttribute('aria-expanded', 'false');
    chevron.className = 'bi bi-chevron-down';
    if (restoreFocus) select.focus();
  }

  function openOptions(focusSelected) {
    options.hidden = false;
    select.setAttribute('aria-expanded', 'true');
    chevron.className = 'bi bi-chevron-up';
    if (focusSelected) {
      const selectedIndex = branchOptions.findIndex(option =>
        option.dataset.branchId === selectedBranchId
      );
      const focusIndex = selectedIndex < 0 ? 0 : selectedIndex;
      branchOptions.forEach((option, index) => {
        option.tabIndex = index === focusIndex ? 0 : -1;
      });
      branchOptions[focusIndex].focus();
    }
  }

  function setAction(target, text, icon, url, title) {
    target.replaceChildren();
    const action = url ? el('a', '', target) : el('button', '', target);
    action.className = 'mobile-branch-action';
    if (url) {
      action.href = url;
      if (url.startsWith('https:')) {
        action.target = '_blank';
        action.rel = 'noopener';
      }
    } else {
      action.disabled = true;
      action.title = title;
    }
    const symbol = el('i', '', action);
    symbol.className = 'bi ' + icon;
    symbol.setAttribute('aria-hidden', 'true');
    el('span', text, action);
  }

  function updateActions() {
    const branch = C.branches.find(item => item.id === selectedBranchId);
    const callUrl = branch && branch.phone ? 'tel:' + branch.phone : '';
    const directionsUrl = branch
      ? 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(branch.address)
      : '';
    const whatsappUrl = branch ? wa(branch) : '';
    setAction(targets[0], 'Call', icons[0], callUrl, 'फोन नंबर उपलब्ध नाही');
    setAction(targets[1], 'Directions', icons[1], directionsUrl, '');
    setAction(targets[2], 'WhatsApp', icons[2], whatsappUrl, 'WhatsApp नंबर उपलब्ध नाही');
  }

  function selectBranch(branchId, restoreFocus = true) {
    selectedBranchId = branchId;
    const branch = C.branches.find(item => item.id === branchId);
    selectedLabel.textContent = branch
      ? branch.name
      : (window.siteLanguage === 'en' ? 'Choose a Branch' : 'शाखा निवडा');
    branchOptions.forEach(option => {
      const isSelected = option.dataset.branchId === selectedBranchId;
      option.setAttribute('aria-selected', String(isSelected));
      option.tabIndex = isSelected ? 0 : -1;
    });
    closeOptions(restoreFocus);
    updateActions();
  }

  select.addEventListener('click', () => {
    if (options.hidden) openOptions(false);
    else closeOptions(false);
  });
  select.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      openOptions(true);
    }
  });

  branchOptions.forEach(option => {
    option.addEventListener('click', () => selectBranch(option.dataset.branchId));
    option.addEventListener('keydown', event => {
      const currentIndex = branchOptions.indexOf(option);
      let nextIndex = currentIndex;
      if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % branchOptions.length;
      else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + branchOptions.length) % branchOptions.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = branchOptions.length - 1;
      else if (event.key === 'Escape') {
        event.preventDefault();
        closeOptions(true);
        return;
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        option.click();
        return;
      } else {
        return;
      }
      event.preventDefault();
      branchOptions.forEach((item, index) => {
        item.tabIndex = index === nextIndex ? 0 : -1;
      });
      branchOptions[nextIndex].focus();
    });
  });

  document.addEventListener('click', event => {
    if (!dock.contains(event.target)) closeOptions(false);
  });
  picker.addEventListener('focusout', event => {
    if (!picker.contains(event.relatedTarget)) closeOptions(false);
  });

  const selected = new URLSearchParams(location.search).get('branch');
  if (C.branches.some(branch => branch.id === selected)) selectBranch(selected, false);
  document.body.classList.add('has-mobile-branch-dock');
  updateActions();

  window.refreshBranchActionLanguage = () => {
    if (!selectedBranchId) {
      selectedLabel.textContent = window.siteLanguage === 'en' ? 'Choose a Branch' : 'शाखा निवडा';
    }
    document.querySelectorAll('.contact-branch-summary > span').forEach(label => {
      label.textContent = window.siteLanguage === 'en' ? 'View details' : 'तपशील पहा';
    });
    updateActions();
    document.querySelectorAll('[data-whatsapp-branch]').forEach(anchor => {
      const branch = C.branches.find(item => item.id === anchor.dataset.whatsappBranch);
      if (branch) anchor.href = wa(branch);
    });
  };
}

renderMobileBranchActions();

if ($('gallery')) {
  C.menu.forEach(item => {
    const card = el('div', '', $('gallery'));
    card.className = 'tile';
    const image = el('img', '', card);
    image.src = item.image || 'assets/logo.png';
    image.alt = item.name;
    image.loading = 'lazy';
    image.decoding = 'async';
    el('p', item.name, card);
  });
}

const toggle = $('toggle');
const nav = $('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(nav.classList.contains('open')));
  });
}

const whatsappButton = $('wa');
const dialog = $('dialog');
if (whatsappButton && dialog) whatsappButton.onclick = () => dialog.showModal();
const closeButton = $('close');
if (closeButton && dialog) closeButton.onclick = () => dialog.close();

const social = $('social');
if (social) link(social, 'Instagram', C.instagram);

window.rating = 0;
const stars = $('stars');
if (stars) {
  for (let i = 1; i <= 5; i++) {
    const button = el('button', '★', stars);
    button.type = 'button';
    button.className = 'star';
    button.setAttribute('aria-label', i + ' stars');
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => {
      window.rating = i;
      [...stars.children].forEach((star, index) => {
        star.classList.toggle('active', index < i);
        star.setAttribute('aria-pressed', String(index < i));
      });
    };
  }
}

const branchSelect = $('branch');
if (branchSelect) {
  const selected = new URLSearchParams(location.search).get('branch');
  if (C.branches.some(branch => branch.id === selected)) branchSelect.value = selected;
}

$('review')?.addEventListener('submit', async event => {
  event.preventDefault();
  const status = $('status');
  if (!window.rating) {
    status.textContent = 'कृपया star rating निवडा.';
    return;
  }

  const branch = C.branches.find(item => item.id === $('branch').value);
  if (!branch) return;

  const text = $('message').value.trim();
  if (!text) {
    status.textContent = 'कृपया feedback लिहा.';
    return;
  }

  const tab = window.open(branch.maps, '_blank');
  if (tab) tab.opener = null;
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Feedback copied. Google Maps मध्ये ' + window.rating + ' stars निवडा आणि feedback paste करून Post करा.';
  } catch {
    status.textContent = 'Feedback manually copy करा आणि Google Maps मध्ये पोस्ट करा.';
  }
  if (!tab) status.textContent += ' Google Maps उघडण्यासाठी खालील link वापरा.';
  link(status, 'Open Google Maps', branch.maps);
});
