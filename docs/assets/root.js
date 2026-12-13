// Show the card for the browser language first.
const box = document.querySelector('.choose');
if (box) {
  const want = (navigator.languages && navigator.languages[0] || navigator.language || 'en').slice(0, 2).toLowerCase();
  const card = box.querySelector(`a[hreflang="${['nl', 'de'].includes(want) ? want : 'en'}"]`);
  if (card) {
    box.prepend(card);
    card.classList.add('pick');
  }
}
