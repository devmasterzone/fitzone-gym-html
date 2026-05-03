const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function renderServices() {
  $('#servicesContainer').innerHTML = gymData.services.map(item => `
    <div class="col-md-6 col-lg-4">
      <div class="service-card">
        <i class="bi ${item.icon}"></i>
        <h5>${item.title}</h5>
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');
}

function renderPlans() {
  $('#plansContainer').innerHTML = gymData.plans.map(plan => `
    <div class="col-md-6 col-lg-3">
      <div class="plan-card ${plan.popular ? 'popular' : ''}">
        ${plan.popular ? '<span class="popular-badge">Popular</span>' : ''}
        <h4>${plan.name}</h4>
        <div class="price">${plan.price}</div>
        <p class="text-soft">${plan.duration}</p>
        <ul>${plan.features.map(feature => `<li>${feature}</li>`).join('')}</ul>
        <a href="#contact" class="btn btn-accent w-100 mt-3">Join Now</a>
      </div>
    </div>
  `).join('');
}

function renderTrainers() {
  $('#trainersContainer').innerHTML = gymData.trainers.map(trainer => `
    <div class="col-md-6 col-lg-3">
      <div class="trainer-card">
        <img src="${trainer.image}" alt="${trainer.name}" />
        <div class="content">
          <h5>${trainer.name}</h5>
          <p class="text-soft mb-1">${trainer.specialization}</p>
          <p class="text-accent fw-bold">${trainer.experience}</p>
          <div class="social-mini">
            <a href="#"><i class="bi bi-facebook"></i></a>
            <a href="#"><i class="bi bi-instagram"></i></a>
            <a href="#"><i class="bi bi-linkedin"></i></a>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderSchedule() {
  $('#scheduleTable').innerHTML = gymData.schedule.map(item => `
    <tr><td>${item.day}</td><td>${item.time}</td><td>${item.className}</td><td>${item.trainer}</td></tr>
  `).join('');
}

function renderGallery() {
  $('#galleryContainer').innerHTML = gymData.gallery.map(item => `
    <div class="col-md-6 col-lg-4">
      <div class="gallery-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="gallery-caption">${item.title}</div>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  $('#testimonialsContainer').innerHTML = gymData.testimonials.map(item => `
    <div class="col-md-6 col-lg-4">
      <div class="testimonial-card">
        <div class="d-flex align-items-center gap-3 mb-3">
          <img src="${item.image}" alt="${item.name}" />
          <div><h5 class="mb-0">${item.name}</h5><small class="text-accent fw-bold">${item.story}</small></div>
        </div>
        <div class="stars mb-2"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i></div>
        <p>“${item.review}”</p>
      </div>
    </div>
  `).join('');
}

function renderBlogs() {
  $('#blogsContainer').innerHTML = gymData.blogs.map(blog => `
    <div class="col-md-6 col-lg-4">
      <div class="blog-card">
        <img src="${blog.image}" alt="${blog.title}" />
        <div class="content">
          <h5>${blog.title}</h5>
          <p>${blog.description}</p>
          <a href="#" class="text-accent fw-bold">Read More <i class="bi bi-arrow-right"></i></a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderFaqs() {
  $('#faqAccordion').innerHTML = gymData.faqs.map((faq, index) => `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button ${index === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${index}">
          ${faq.question}
        </button>
      </h2>
      <div id="faq${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" data-bs-parent="#faqAccordion">
        <div class="accordion-body">${faq.answer}</div>
      </div>
    </div>
  `).join('');
}

function renderAdminCards() {
  $('#adminCards').innerHTML = gymData.adminStats.map(item => `
    <div class="col-md-6 col-xl-4">
      <div class="admin-card">
        <i class="bi ${item.icon}"></i>
        <h3>${item.value}</h3>
        <p class="text-soft mb-0">${item.title}</p>
      </div>
    </div>
  `).join('');
}

function setupBmiCalculator() {
  $('#bmiForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const height = parseFloat($('#height').value);
    const weight = parseFloat($('#weight').value);
    $('#heightError').textContent = '';
    $('#weightError').textContent = '';
    $('#bmiResult').classList.add('d-none');

    let valid = true;
    if (!height || height < 50 || height > 250) {
      $('#heightError').textContent = 'Please enter a valid height between 50 and 250 cm.';
      valid = false;
    }
    if (!weight || weight < 10 || weight > 300) {
      $('#weightError').textContent = 'Please enter a valid weight between 10 and 300 kg.';
      valid = false;
    }
    if (!valid) return;

    const heightInMeter = height / 100;
    const bmi = weight / (heightInMeter * heightInMeter);
    let category = 'Normal weight';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi >= 25 && bmi < 30) category = 'Overweight';
    else if (bmi >= 30) category = 'Obese';

    $('#bmiResult').innerHTML = `<h4>Your BMI: ${bmi.toFixed(1)}</h4><p class="mb-0">Category: <strong>${category}</strong></p>`;
    $('#bmiResult').classList.remove('d-none');
  });
}

function setupSimpleForm(formId, alertId) {
  const form = $(formId);
  const alert = $(alertId);
  if (!form || !alert) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    alert.classList.remove('d-none');
    form.reset();
    setTimeout(() => alert.classList.add('d-none'), 3500);
  });
}

function setupBackToTop() {
  const button = $('#backToTop');
  window.addEventListener('scroll', () => {
    button.classList.toggle('show', window.scrollY > 450);
  });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function closeMobileMenuOnClick() {
  $$('#navbarMenu .nav-link, #navbarMenu .btn').forEach(link => {
    link.addEventListener('click', () => {
      const navbarCollapse = bootstrap.Collapse.getInstance($('#navbarMenu'));
      if (navbarCollapse) navbarCollapse.hide();
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  renderServices();
  renderPlans();
  renderTrainers();
  renderSchedule();
  renderGallery();
  renderTestimonials();
  renderBlogs();
  renderFaqs();
  renderAdminCards();
  setupBmiCalculator();
  setupSimpleForm('#contactForm', '#contactAlert');
  setupSimpleForm('#loginForm', '#loginAlert');
  setupSimpleForm('#registerForm', '#registerAlert');
  setupBackToTop();
  closeMobileMenuOnClick();
  $('#currentYear').textContent = new Date().getFullYear();
});
