let count = 0;
const countEl = document.getElementById('cartCount');
const toast = document.getElementById('toast');
document.querySelectorAll('[data-color]').forEach(button => {
  button.addEventListener('click', () => {
    count++;
    countEl.textContent = count;
    toast.textContent = `تمت إضافة جاكيت ${button.dataset.color} للسلة التجريبية`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  });
});
document.getElementById('cartButton').addEventListener('click', () => {
  toast.textContent = count ? `عدد القطع المضافة: ${count} — السلة تجريبية حاليًا` : 'السلة فارغة حاليًا';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});
