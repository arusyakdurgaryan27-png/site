document.querySelectorAll('[data-target]').forEach(btn => {
  btn.onclick = () => {
    document.getElementById(btn.dataset.target)
      .scrollIntoView({ behavior: 'smooth' });
  };
});