const tabs = [...document.querySelectorAll('[data-view]')];
const panels = [...document.querySelectorAll('[data-panel]')];
const announcement = document.querySelector('#view-announcement');

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    const selected = tab.dataset.view;
    for (const item of tabs) {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    }
    for (const panel of panels) panel.hidden = panel.dataset.panel !== selected;
    announcement.textContent = `${selected === 'manager' ? 'Manager' : 'Resident'} preview selected.`;
  });
}
