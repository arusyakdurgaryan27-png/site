document.addEventListener('DOMContentLoaded', () => {

  // ===== 1️⃣ Прокрутка к форме заявки =====
  const scrollToFormButtons = [document.getElementById('scrollToForm'), document.getElementById('scrollToForm2')];
  const orderFormSection = document.querySelector('.order-section');

  scrollToFormButtons.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        orderFormSection.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });

  // ===== 2️⃣ Кликабельные картинки техники =====
  const techImages = document.querySelectorAll('.tech-img');
  const techLinks = [
    'https://example.com/tech1',
    'https://example.com/tech2',
    'https://example.com/tech3',
    'https://example.com/tech4',
    'https://example.com/tech5',
    'https://example.com/tech6'
  ];

  techImages.forEach((img, index) => {
    if (img) {
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        window.open(techLinks[index], '_blank');
      });
    }
  });

  // ===== 3️⃣ Кликабельные картинки работ =====
  const workImages = document.querySelectorAll('.work-card img');
  const workLinks = [
    'https://example.com/work2',
    'https://example.com/work1'
  ];

  workImages.forEach((img, index) => {
    if (img) {
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        window.open(workLinks[index], '_blank');
      });
    }
  });

  // ===== 4️⃣ Форма WhatsApp =====
  const orderForm = document.getElementById('orderForm');
  if(orderForm){
    orderForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = orderForm.name.value.trim();
      const tech = orderForm.tech.value.trim();
      const phone = orderForm.phone.value.trim();
      const inn = orderForm.inn.value.trim();
      const comment = orderForm.comment.value.trim();

      const message = Новая заявка:%0AИмя: ${name}%0AТехника: ${tech}%0AТелефон: ${phone}%0AИНН: ${inn}%0AКомментарий: ${comment};
      const whatsappNumber = '+79261379873'; // твой WhatsApp номер
      const url = https://wa.me/${whatsappNumber}?text=${message};
      window.open(url, '_blank');
    });
  }

  // ===== 5️⃣ Кнопка "Позвонить" =====
  const questionsBtn = document.querySelector('.questions-btn-dark');
  const questionsInput = document.querySelector('.questions-input');

  if (questionsBtn && questionsInput) {
    questionsBtn.addEventListener('click', () => {
      const number = questionsInput.value.trim();
      if(number){
        window.location.href = tel:${number};
      } else {
        alert('Введите номер телефона!');
      }
    });
  }

});