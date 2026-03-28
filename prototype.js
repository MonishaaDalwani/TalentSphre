function showPage(n) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page' + n).classList.add('active');
  document.querySelectorAll('.page-btn').forEach((b, i) => b.classList.toggle('active', i + 1 === n));

  // nav links
  const navHome = document.getElementById('nav-home');
  const navDiscover = document.getElementById('nav-discover');
  if (navHome) navHome.classList.toggle('active', n === 1);
  if (navDiscover) navDiscover.classList.toggle('active', n === 2);

  // scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterCards(btn, category) {
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Filter discover cards
  document.querySelectorAll('.discover-card').forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    if (category === 'all' || cardCategory === category) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  showPage(1);
});
