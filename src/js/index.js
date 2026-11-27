import '../scss/style.scss'
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';

import 'swiper/css'
import 'swiper/css/pagination'

// 1. Swiper on mobile
if (window.innerWidth < 768) {
  console.log('Mobile Swiper Initialization');
  const brandsSwiper = new Swiper('.brands__swiper', {
    slidesPerView: 1.3,
    spaceBetween: 16,
  });

  console.log(brandsSwiper);
  
  //Brands swiper
  new Swiper('.brands__swiper', {
    modules: [Pagination],
    slidesPerView: 1.3,
    spaceBetween: 16,
    pagination: {
      el: '.brands__pagination',
      clickable: true,
    },
  });

  //Services swiper
  new Swiper('.services__swiper', {
    modules: [Pagination],
    slidesPerView: 1.3,
    spaceBetween: 16,
    pagination: {
      el: '.services__pagination',
      clickable: true,
    },
  });

  //Prices swiper
  new Swiper('.prices__swiper', {
    modules: [Pagination],
    slidesPerView: 1.1,
    spaceBetween: 16,
    pagination: {
      el: '.prices__pagination',
      clickable: true,
    },
  });
}


// 2. "Read More" Button Initialization
const aboutButton = document.querySelector('.about__button');
const aboutSection = document.querySelector('.about');

if (aboutButton && aboutSection) {
  aboutButton.addEventListener('click', () => {
    const isExpanded = aboutSection.classList.toggle('is-expanded');

    aboutButton.querySelector('span').textContent = isExpanded
      ? 'Скрыть'
      : 'Читать далее';
  });
}


// 3. "Show More" Button Initialization
// Brands button
const brandsButton = document.querySelector('.brands__button');
const brandsSection = document.querySelector('.brands');

if (brandsButton && brandsSection) {
  brandsButton.addEventListener('click', () => {
    const isExpanded = brandsSection.classList.toggle('is-expanded');

    brandsButton.querySelector('span').textContent = isExpanded
      ? 'Скрыть'
      : 'Показать все';
  });
}

// Services button
const servicesButton = document.querySelector('.services__button');
const servicesSection = document.querySelector('.services');

if (servicesButton && servicesSection) {
  servicesButton.addEventListener('click', () => {
    const isExpanded = servicesSection.classList.toggle('is-expanded');

    servicesButton.querySelector('span').textContent = isExpanded
      ? 'Скрыть'
      : 'Показать все';
  });
}


// 4. Mobile Menu 
const menuButton = document.querySelector('.header__btn--options');
const sidebar = document.querySelector('.sidebar');
const sidebarOverlay = document.querySelector('.sidebar-overlay');

if (menuButton && sidebar && sidebarOverlay) {
  menuButton.addEventListener('click', () => {
    sidebar.classList.add('is-open');
    sidebarOverlay.classList.add('is-visible');
  });

  sidebarOverlay.addEventListener('click', () => {
    sidebar.classList.remove('is-open');
    sidebarOverlay.classList.remove('is-visible');
  });
}