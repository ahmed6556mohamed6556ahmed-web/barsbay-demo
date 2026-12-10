/* Napoli Pizza — menu data, rendering and WhatsApp cart */
window.Napoli = (function () {
  'use strict';

  var PHONE_DISPLAY = '0100 123 4567';
  var WA = '201001234567';

  var MENU = [
    { id: 'pizza', name: 'البيتزا', icon: 'pizza', items: [
      { id: 'margherita', name: 'مارجريتا', desc: 'صوص طماطم إيطالي، موتزاريلا، ريحان طازة، زيت زيتون', sizes: { 'وسط': 130, 'كبير': 175 }, img: 'assets/img/pizza-margherita.jpg', hot: true },
      { id: 'napoli', name: 'بيتزا نابولي', desc: 'سجق بلدي، فلفل ألوان، موتزاريلا، صوص طماطم', sizes: { 'وسط': 165, 'كبير': 215 }, img: 'assets/img/pizza-pepperoni.jpg', hot: true },
      { id: 'bbq', name: 'فراخ باربكيو', desc: 'فراخ مشوية، صوص باربكيو، بصل أحمر، موتزاريلا', sizes: { 'وسط': 175, 'كبير': 230 }, img: 'assets/img/hero.jpg', hot: true },
      { id: 'cheese4', name: 'أربع أجبان', desc: 'موتزاريلا، رومي، شيدر، جبنة كريمي', sizes: { 'وسط': 185, 'كبير': 240 }, hot: true },
      { id: 'sogo2', name: 'سجق شرقي', desc: 'سجق بلدي حار، فلفل أخضر، بصل', sizes: { 'وسط': 160, 'كبير': 210 } },
      { id: 'veg', name: 'خضار', desc: 'مشروم، فلفل ألوان، زيتون، بصل، طماطم', sizes: { 'وسط': 145, 'كبير': 195 } },
      { id: 'tuna', name: 'تونة', desc: 'تونة، بصل، زيتون، ليمون', sizes: { 'وسط': 170, 'كبير': 220 } },
      { id: 'supreme', name: 'سوبريم', desc: 'لحمة مفرومة، سجق، مشروم، فلفل، زيتون', sizes: { 'وسط': 195, 'كبير': 255 } },
      { id: 'mixchicken', name: 'ميكس فراخ', desc: 'فراخ مشوية، مشروم، فلفل، جبنة موتزاريلا', sizes: { 'وسط': 190, 'كبير': 250 } },
      { id: 'beef', name: 'بيتزا الشيف بالبيف', desc: 'شرائح بيف متبلة، مشروم، جبنة رومي، صوص خاص', sizes: { 'وسط': 205, 'كبير': 265 } }
    ] },
    { id: 'pasta', name: 'الباستا', icon: 'pasta', items: [
      { id: 'penne-arabi', name: 'بيني عربي باللحمة', desc: 'بيني، لحمة مفرومة، صوص طماطم، جبنة موتزاريلا', price: 135 },
      { id: 'pasta-bechamel', name: 'باستا بشاميل بالفراخ', desc: 'بيني، فراخ، بشاميل، جبنة رومي', price: 125 },
      { id: 'spaghetti', name: 'سباجيتي نابوليتانا', desc: 'سباجيتي، صوص طماطم وريحان', price: 95 },
      { id: 'penne-white', name: 'بيني وايت صوص بالمشروم', desc: 'بيني، كريمة، مشروم، جبنة بارميزان', price: 130 }
    ] },
    { id: 'sandwich', name: 'الساندويتشات', icon: 'sandwich', items: [
      { id: 'shawarma-chicken', name: 'شاورما فراخ سوري', desc: 'خبز صاج، فراخ مشوية، تومية، مخلل، بطاطس', price: 75 },
      { id: 'shawarma-beef', name: 'شاورما لحمة', desc: 'خبز صاج، لحمة شاورما، طحينة، بصل، بقدونس', price: 90 },
      { id: 'philly', name: 'فيلادلفيا تشيكن', desc: 'خبز فرنساوي، فراخ، جبنة شيدر، فلفل', price: 85 },
      { id: 'burger', name: 'برجر بيتي لحم', desc: 'برجر لحم 120 جرام، جبنة شيدر، صوص خاص', price: 70 },
      { id: 'toast', name: 'توست مشوي بالجبنة', desc: 'خبز توست، جبنة موتزاريلا وشيدر', price: 55 }
    ] },
    { id: 'starter', name: 'المقبلات والسلطات', icon: 'fries', items: [
      { id: 'fries-cheese', name: 'بطاطس بالجبنة الشيدر', desc: 'بطاطس مقلية، صوص شيدر، بقدونس', price: 60 },
      { id: 'mozz-sticks', name: 'أصابع موتزاريلا (6 قطع)', desc: 'مقرمشة من برة وسايحة من جوه، مع صوص مارينارا', price: 65 },
      { id: 'caesar', name: 'سلطة سيزر بالفراخ', desc: 'خس، فراخ مشوية، خبز محمص، صوص سيزر', price: 75 },
      { id: 'green', name: 'سلطة خضراء', desc: 'خس، طماطم، خيار، ليمون، زيت زيتون', price: 40 },
      { id: 'garlic-bread', name: 'خبز بالثوم والجبنة', desc: 'عجينة الفرن، زبدة بالثوم، موتزاريلا', price: 35 }
    ] },
    { id: 'dessert', name: 'الحلويات', icon: 'cake', items: [
      { id: 'tiramisu', name: 'تيراميسو', desc: 'طبقات كريمة ماسكاربوني وقهوة', price: 55, img: 'assets/img/tiramisu.jpg' },
      { id: 'cheesecake', name: 'تشيز كيك لوتس', desc: 'تشيز كيك بارد بصوص اللوتس', price: 60, img: 'assets/img/dessert.jpg' },
      { id: 'brownie', name: 'براوني بالآيس كريم', desc: 'براوني ساخن، آيس كريم فانيليا', price: 65 }
    ] },
    { id: 'drinks', name: 'المشروبات', icon: 'drink', items: [
      { id: 'pepsi-1l', name: 'بيبسي 1 لتر', desc: 'بارد', price: 25 },
      { id: 'pepsi-can', name: 'بيبسي كانز', desc: 'بارد', price: 20 },
      { id: 'orange', name: 'عصير برتقال فريش', desc: 'معصور في الطلب', price: 35 },
      { id: 'water', name: 'مياه معدنية', desc: '600 مل', price: 10 }
    ] }
  ];

  /* ---------------- cart ---------------- */
  var KEY = 'napoli.cart.v1';
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function write(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} paint(); }
  function add(id, size, name, price) {
    var c = read(), hit = null;
    c.forEach(function (l) { if (l.id === id && l.size === size) hit = l; });
    if (hit) hit.qty++; else c.push({ id: id, size: size || '', name: name, price: price, qty: 1 });
    write(c);
  }
  function remove(id, size) {
    var c = read().filter(function (l) { return !(l.id === id && l.size === size); });
    write(c);
  }
  function count() { return read().reduce(function (s, l) { return s + l.qty; }, 0); }
  function total() { return read().reduce(function (s, l) { return s + l.qty * l.price; }, 0); }

  function paint() {
    var bar = document.getElementById('cartbar');
    if (!bar) return;
    var n = count(), t = total();
    bar.classList.toggle('on', n > 0);
    document.getElementById('cartCount').textContent = n;
    document.getElementById('cartTotal').textContent = t.toLocaleString('en-US');
  }

  function orderText() {
    var c = read();
    if (!c.length) return '';
    var lines = ['طلب من موقع بيتزا نابولي:'];
    c.forEach(function (l) {
      lines.push('• ' + l.name + (l.size ? ' (' + l.size + ')' : '') + ' × ' + l.qty + ' = ' + (l.qty * l.price) + ' جنيه');
    });
    lines.push('');
    lines.push('الإجمالي: ' + total() + ' جنيه');
    lines.push('العنوان: ');
    lines.push('الاسم: ');
    return lines.join('\n');
  }

  function order() {
    if (!count()) return;
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(orderText()), '_blank');
  }

  /* ---------------- rendering ---------------- */
  function dishCard(it) {
    var hasSizes = !!it.sizes;
    var firstSize = hasSizes ? Object.keys(it.sizes)[0] : '';
    var price = hasSizes ? it.sizes[firstSize] : it.price;
    var sizes = hasSizes
      ? '<div class="size-pick" data-id="' + it.id + '">' + Object.keys(it.sizes).map(function (s, i) {
          return '<button type="button" class="' + (i === 0 ? 'on' : '') + '" data-size="' + s + '" data-price="' + it.sizes[s] + '">' + s + ' · ' + it.sizes[s] + ' ج</button>';
        }).join('') + '</div>'
      : '';
    return '<article class="dish" data-item="' + it.id + '">'
      + (it.img ? '<img class="dish__pic" src="' + it.img + '" alt="' + it.name + '" loading="lazy">' : '')
      + '<div class="dish__body">'
      + '<div class="dish__top"><span class="dish__name">' + it.name + '</span><span class="dish__price" data-price>' + price + ' ج</span></div>'
      + '<div class="dish__desc">' + it.desc + '</div>'
      + sizes
      + '<button type="button" class="dish__add" data-add="' + it.id + '">أضف للطلب +</button>'
      + '</div></article>';
  }

  function renderMenu(root) {
    root.innerHTML = MENU.map(function (cat) {
      return '<section class="menu-cat" id="cat-' + cat.id + '">'
        + '<div class="menu-cat__head"><h2>' + cat.name + '</h2><span></span></div>'
        + '<div class="dishes">' + cat.items.map(dishCard).join('') + '</div></section>';
    }).join('');
    root.addEventListener('click', function (e) {
      var sizeBtn = e.target.closest('.size-pick button');
      if (sizeBtn) {
        var pick = sizeBtn.parentNode;
        pick.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); });
        sizeBtn.classList.add('on');
        var card = sizeBtn.closest('.dish');
        card.querySelector('[data-price]').textContent = sizeBtn.getAttribute('data-price') + ' ج';
        return;
      }
      var addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        var id = addBtn.getAttribute('data-add');
        var it = null, cat = null;
        MENU.forEach(function (c) { c.items.forEach(function (x) { if (x.id === id) { it = x; cat = c; } }); });
        var card2 = addBtn.closest('.dish');
        var on = card2.querySelector('.size-pick button.on');
        var size = on ? on.getAttribute('data-size') : '';
        var price = on ? +on.getAttribute('data-price') : it.price;
        add(id, size, it.name, price);
        if (window.UI && window.UI.toast) window.UI.toast('تمت إضافة ' + it.name + (size ? ' (' + size + ')' : '') + ' للطلب');
        return;
      }
    });
  }

  function renderBest(root) {
    var picks = [];
    MENU[0].items.forEach(function (x) { if (x.hot) picks.push(x); });
    root.innerHTML = picks.map(dishCard).join('');
    root.addEventListener('click', function (e) {
      var on = e.target.closest('.size-pick button');
      if (on) {
        var pick = on.parentNode;
        pick.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); });
        on.classList.add('on');
        on.closest('.dish').querySelector('[data-price]').textContent = on.getAttribute('data-price') + ' ج';
        return;
      }
      var addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        var id = addBtn.getAttribute('data-add');
        var it = null;
        MENU[0].items.forEach(function (x) { if (x.id === id) it = x; });
        var card = addBtn.closest('.dish');
        var onb = card.querySelector('.size-pick button.on');
        var size = onb ? onb.getAttribute('data-size') : '';
        var price = onb ? +onb.getAttribute('data-price') : it.price;
        add(id, size, it.name, price);
        if (window.UI && window.UI.toast) window.UI.toast('تمت إضافة ' + it.name + ' للطلب');
      }
    });
  }

  function boot() {
    var root = document.getElementById('menuRoot');
    if (root) renderMenu(root);
    var best = document.getElementById('bestRoot');
    if (best) renderBest(best);
    paint();
    document.addEventListener('click', function (e) {
      if (e.target.closest('#cartOrder')) { order(); }
    });
    var hrs = document.getElementById('hoursBody');
    if (hrs) {
      var d = new Date().getDay();
      hrs.querySelectorAll('tr').forEach(function (tr) {
        if (+tr.getAttribute('data-dow') === d) tr.classList.add('today');
      });
    }
    var y = document.querySelector('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  return { MENU: MENU, add: add, remove: remove, count: count, total: total, order: order, paint: paint, PHONE_DISPLAY: PHONE_DISPLAY, WA: WA };
})();
