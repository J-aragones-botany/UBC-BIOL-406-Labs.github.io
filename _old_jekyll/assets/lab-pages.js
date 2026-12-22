document.addEventListener('DOMContentLoaded', function () {
  var navbarContainer = document.querySelector('.navbar > .container');
  if (navbarContainer) {
    var oldNav = navbarContainer.querySelector('.navbar-nav');
    if (oldNav) oldNav.remove();
    var nav = document.createElement('ul');
    nav.className = 'navbar-nav';
    nav.innerHTML = '<li><a href="index.html">About these labs</a></li>' +
      '<li><a href="resources.html">Available resources</a></li>' +
      '<li class="dropdown" id="lab-nav-dropdown">' +
      '<a href="#" class="dropdown-toggle">R labs <span class="caret"></span></a>' +
      '<ul class="dropdown-menu">' +
      '<li><a href="lab-1.html">1. Plant Sampling Methods</a></li>' +
      '<li><a href="lab-2.html">2. Plant Morphology and Adaptation</a></li>' +
      '<li><a href="lab-3.html">3. Photosynthesis and Light Response</a></li>' +
      '<li><a href="lab-4.html">4. Plant Water Relations</a></li>' +
      '<li><a href="lab-5.html">5. Soil Properties and Plant Nutrition</a></li>' +
      '<li><a href="lab-6.html">6. Plant Competition</a></li>' +
      '<li><a href="lab-7.html">7. Community Analysis</a></li>' +
      '<li><a href="lab-8.html">8. Ecosystem Productivity</a></li>' +
      '</ul></li>';
    navbarContainer.appendChild(nav);
    nav.querySelector('.dropdown-toggle').addEventListener('click', function (event) {
      event.preventDefault();
      document.getElementById('lab-nav-dropdown').classList.toggle('open');
    });
  }

  var sidebar = document.querySelector('.lab-sidebar');
  var content = document.querySelector('.lab-content');
  if (sidebar && content) {
    var headings = content.querySelectorAll('h2');
    headings.forEach(function (heading, index) {
      heading.id = 'section-' + (index + 1);
    });

    sidebar.innerHTML = '<h3>Learning outcomes</h3>' +
      '<h4>Lab navigation</h4>' +
      '<ul>' +
      '<li><a href="#section-1">Objective</a></li>' +
      '<li><a href="#section-2">Materials</a></li>' +
      '<li><a href="#section-3">Procedure</a></li>' +
      '<li><a href="#section-4">Deliverables</a></li>' +
      '</ul>' +
      '<h4>All lab pages</h4>' +
      '<ul>' +
      '<li><a href="lab-1.html">1. Plant Sampling Methods</a></li>' +
      '<li><a href="lab-2.html">2. Plant Morphology</a></li>' +
      '<li><a href="lab-3.html">3. Photosynthesis</a></li>' +
      '<li><a href="lab-4.html">4. Plant Water Relations</a></li>' +
      '<li><a href="lab-5.html">5. Soil and Nutrition</a></li>' +
      '<li><a href="lab-6.html">6. Plant Competition</a></li>' +
      '<li><a href="lab-7.html">7. Community Analysis</a></li>' +
      '<li><a href="lab-8.html">8. Ecosystem Productivity</a></li>' +
      '</ul>';
  }
});
