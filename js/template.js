var year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
// Split one ordered list into two columns: odd links right, even links left
document.querySelectorAll('.half[data-split]').forEach(function (half) {
  var even = half.querySelectorAll('li:nth-child(even)');
  if (!even.length) return;
  var other = document.createElement('section');
  other.className = 'half';
  var list = document.createElement('ul');
  even.forEach(function (item) { list.appendChild(item); });
  other.appendChild(list);
  half.after(other);
});
document.querySelectorAll('.plate').forEach(function (plate) {
  plate.insertAdjacentHTML('beforeend',
    '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>');
});
var main = document.querySelector('main');
var halves = document.querySelectorAll('.half');

main.insertAdjacentHTML('afterbegin',
  '<svg class="trace" aria-hidden="true">' +
  '<path class="wire"/>'.repeat(halves.length) +
  '<path class="pulse" pathLength="100"/>'.repeat(halves.length) +
  '<circle class="start" r="7" cy="10"/></svg>');

var wires = document.querySelectorAll('.wire');
var pulses = document.querySelectorAll('.pulse');
function drawTrace() {
  var box = main.getBoundingClientRect();
  var center = box.width / 2;
  halves.forEach(function (half, i) {
    var nodes = half.querySelectorAll('.node');
    if (!nodes.length) return;
    var last = nodes[nodes.length - 1].getBoundingClientRect();
    var x = last.left + last.width / 2 - box.left;
    var y = last.top + last.height / 2 - box.top;
    var bend = Math.min(14, Math.abs(x - center) / 2);
    var dx = x < center ? -bend : bend;
    var path = 'M' + center + ' 10V20L' + (center + dx) + ' ' + (20 + bend) +
      'H' + (x - dx) + 'L' + x + ' ' + (20 + bend * 2) + 'V' + y;
    wires[i].setAttribute('d', path);
    pulses[i].setAttribute('d', path);
  });
  document.querySelector('.start').setAttribute('cx', center);
}
drawTrace();
window.addEventListener('load', drawTrace);
window.addEventListener('resize', drawTrace);
if ('ResizeObserver' in window) new ResizeObserver(drawTrace).observe(main);
