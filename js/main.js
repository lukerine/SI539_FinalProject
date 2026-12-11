
// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


// Mobile burger menu button
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('primary-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open', !isOpen);
  });

  // Escape key closes the menu and puts focus back on the Menu button
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      navToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      navToggle.focus();
    }
  });
}

// I used the following W3Schools pages for help with building the burger menu. Code wasn't really copied, but it helped me figure out how to do it. I'll list the relevant W3 pages that helped me after each JS section.:
  // arrow functions:https://www.w3schools.com/js/js_arrow_function.asp
  // getAttribute/setAttribute: https://www.w3schools.com/jsref/met_element_setattribute.asp
  // classList.toggle: https://www.w3schools.com/howto/howto_js_toggle_class.asp
  // event.key (Escape): https://www.w3schools.com/jsref/event_key_key.asp
  // element.focus(): https://www.w3schools.com/jsref/met_html_focus.asp


// For home page hero video: autoplay, plus a play/pause button
const heroVideo = document.getElementById('hero-video');
const heroToggle = document.getElementById('hero-video-toggle');

if (heroVideo && heroToggle) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateButtonText() {
    const paused = heroVideo.paused;
    heroToggle.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
    heroToggle.classList.toggle('is-paused', paused);
  }

  heroToggle.addEventListener('click', () => {
    if (heroVideo.paused) {
      heroVideo.play();
    } else {
      heroVideo.pause();
    }
  });

  // Keep the button text in sync
  heroVideo.addEventListener('play', updateButtonText);
  heroVideo.addEventListener('pause', updateButtonText);

  heroToggle.hidden = false;
  updateButtonText();


//Goes with reduced motion prefernces/Media query in CSS. Start playing unless the user has reduced motion on
  if (!prefersReducedMotion) {
    heroVideo.play().catch(() => {
    });
  }
}

// Citations for hero section above: 
  // matchMedia (prefers-reduced-motion): https://www.w3schools.com/jsref/met_win_matchmedia.asp
  // video play()/pause(): https://www.w3schools.com/jsref/met_video_play.asp
  // Comparison operators: https://www.w3schools.com/js/js_comparisons.asp



//  For the "About" page: "Expand all/Collapse all" button for the agreement dropdowns
const toggleAll = document.getElementById('toggle-all');

if (toggleAll) {
  const allDetails = document.querySelectorAll('.agreements details');
  toggleAll.hidden = false;   // only shown when JavaScript is running

  toggleAll.addEventListener('click', () => {
    const anyClosed = Array.from(allDetails).some(d => !d.open);
    allDetails.forEach(d => { d.open = anyClosed; });
    toggleAll.textContent = anyClosed ? 'Collapse all' : 'Expand all';
  });
}

// Citations for Expand All section above:
  // details open property: https://www.w3schools.com/jsref/prop_details_open.asp
  // Array.from and some(): https://www.w3schools.com/jsref/jsref_from.asp, https://www.w3schools.com/jsref/jsref_some.asp
  // forEach: https://www.w3schools.com/jsref/jsref_foreach.asp 



// For the "Careers" page: "Apply Now" fills in the position dropdown with that job
const positionSelect = document.getElementById('position');

if (positionSelect) {
  document.querySelectorAll('details a[href="#apply"]').forEach((link) => {
    link.addEventListener('click', () => {
      const title = link.closest('details').querySelector('summary').textContent.trim();
      positionSelect.value = title;
    });
  });
}

// Citations for Apply Now section above:
  // closest(): https://www.w3schools.com/jsref/met_element_closest.asp
  // trim(): https://www.w3schools.com/jsref/jsref_trim_string.asp
  // select.value: https://www.w3schools.com/jsref/prop_select_value.asp
