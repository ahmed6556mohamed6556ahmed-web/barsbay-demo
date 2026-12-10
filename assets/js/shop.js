/* BarsBay — menu data, rendering and WhatsApp cart */
window.BarsBay = (function () {
  'use strict';

  var PHONE_DISPLAY = '0100 123 4567';
  var WA = '201001234567';

  var MENU = [
    { id: 'torte', name: 'التورت', icon: 'cake', items: [
      { id: 't-choc', name: 'تورتة شوكولاتة بالكريمة', desc: '3 طبقات كيك شوكولاتة وكريمة شانتيه، جنبها صوص شوكولاتة', price: 380, unit: 'كيلو', img: 'assets/img/cake-choc.jpg', hot: true },
      { id: 't-straw', name: 'تورتة فراولة طازة', desc: 'كيك فانيليا خفيف، كريمة وفراولة طازة من الموسم', price: 420, unit: 'كيلو' },
      { id: 't-fruit', name: 'تورتة فواكه', desc: 'كاسترد وفواكه موسم على وش التورتة، خفيفة ومش سكرية', price: 400, unit: 'كيلو' },
      { id: 't-red', name: 'تورتة ريد فيلفيت', desc: 'ريد فيلفيت بكريمة جبن، من أشهر طلباتنا', price: 450, unit: 'كيلو' },
      { id: 't-lotus', name: 'تورتة لوتس', desc: 'كيك لوتس وكريمة جبن وصوص لوتس على الوش', price: 440, unit: 'كيلو' },
      { id: 't-mango', name: 'تورتة مانجو', desc: 'كريمة مانجو طبيعي وقطع مانجو، متاحة في الموسم', price: 430, unit: 'كيلو' }
    ] },
    { id: 'gateau', name: 'الجاتو', icon: 'slice', items: [
      { id: 'g-choc', name: 'جاتو شوكولاتة', desc: 'الطلب الأكتر عندنا، شوكولاتة بلجيكي وكيك طري', price: 320, unit: 'كيلو' },
      { id: 'g-cheese', name: 'تشيز كيك', desc: 'تشيز كيك بارد بجبنة كريمي وبسكويت زبدة', price: 360, unit: 'كيلو', img: 'assets/img/cheesecake.jpg', hot: true },
      { id: 'g-black', name: 'بلاك فورست', desc: 'كيك شوكولاتة، كريمة، كرز، وقطع شوكولاتة', price: 350, unit: 'كيلو' },
      { id: 'g-mango', name: 'جاتو مانجو', desc: 'موس مانجو وكريمة على قاعدة كيك فانيليا', price: 330, unit: 'كيلو' },
      { id: 'g-pist', name: 'جاتو بستاشيو', desc: 'كريمة فستق حلبي وكيك لوز، بطبقة كنافة مقرمشة', price: 390, unit: 'كيلو' }
    ] },
    { id: 'oriental', name: 'الحلويات الشرقية', icon: 'baklava', items: [
      { id: 'o-baklava', name: 'بقلاوة سادة', desc: 'طبقات رقيقة بالسمن البلدي وجوز الهند، مقطعة مربعات', price: 340, unit: 'كيلو', img: 'assets/img/baklava.jpg' },
      { id: 'o-baklava-h', name: 'بقلاوة بالبندق', desc: 'محشية بندق محمص كامل، بسمنة بلدي وسيرب خفيف', price: 430, unit: 'كيلو', hot: true },
      { id: 'o-kunafa-m', name: 'كنافة بالمانجا (صينية وسط)', desc: 'كنافة ناعمة بالقشطة وطبقة مانجو، تكفي 8 أفراد', price: 300, unit: 'صينية', img: 'assets/img/kunafa.jpg' },
      { id: 'o-kunafa', name: 'كنافة نابلسية', desc: 'كنافة بالجبنة العكاوي والسيرب، تتقدم سخنة', price: 320, unit: 'كيلو' },
      { id: 'o-basbousa', name: 'بسبوسة بالمكسرات', desc: 'سميد ناعم بالسمن والقشطة، مكسرات على الوش', price: 220, unit: 'كيلو', img: 'assets/img/basbousa.jpg' },
      { id: 'o-halawa', name: 'حلاوة الجبن', desc: 'حلاوة الجبن بالقشطة وماء الورد، بالسيرب', price: 260, unit: 'كيلو' },
      { id: 'o-balah', name: 'بلح الشام', desc: 'مقرمش من برة وطري من جوه، بالسيرب', price: 200, unit: 'كيلو' }
    ] },
    { id: 'petitfour', name: 'البيتيفور', icon: 'cookie', items: [
      { id: 'p-mix', name: 'بيتيفور مشكل', desc: 'علبة مشكلة بأشكال وألوان مختلفة — الأكثر طلبًا للضيافة', price: 280, unit: 'كيلو', img: 'assets/img/petitfour.jpg', hot: true },
      { id: 'p-almond', name: 'بيتيفور لوز', desc: 'بيتيفور لوز فرنساوي بطبقة شوكولاتة', price: 320, unit: 'كيلو' },
      { id: 'p-macaron', name: 'ماكارون فرنساوي (12 قطعة)', desc: '12 قطعة بنكهات مختلفة: فانيليا، شوكولاتة، فراولة، فستق', price: 180, unit: 'علبة' },
      { id: 'p-ghoriba', name: 'غريبة', desc: 'غريبة بالسمن البلدي، بتسيح في البق، مكسرات على الوش', price: 240, unit: 'كيلو' }
    ] },
    { id: 'occasions', name: 'حلويات المناسبات', icon: 'gift', items: [
      { id: 'oc-bday2', name: 'تورتة عيد ميلاد 2 كيلو', desc: 'ديكور بسيط وكتابة على التورتة، وشمعة وبالونات مع الطلب', price: 900, unit: 'تورتة', hot: true },
      { id: 'oc-bday3', name: 'تورتة عيد ميلاد 3 كيلو بديكور فوندان', desc: 'ديكور فوندان حسب الشخصية أو الثيم اللي تختاره', price: 1350, unit: 'تورتة' },
      { id: 'oc-wed', name: 'تورتة زفاف 5 كيلو', desc: '5 كيلو، 3 أدوار، ديكور ورد طبيعي أو فوندان', price: 2800, unit: 'تورتة', img: 'assets/img/cake-wedding.jpg' },
      { id: 'oc-eng', name: 'تورتة خطوبة أو تخرج 2.5 كيلو', desc: 'تصميم حسب المناسبة مع إمكانية إضافة صورة مطبوعة', price: 1100, unit: 'تورتة' },
      { id: 'oc-tray', name: 'صينية مناسبات مشكلة', desc: 'بقلاوة وبيتيفور وماكارون على صينية واحدة، تكفي 20 فرد', price: 1500, unit: 'صينية' }
    ] }
  ];

  var KEY = 'barsbay.cart.v1';
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function write(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  function add(id, name, price, unit, qty) {
    var c = read(), hit = null;
    c.forEach(function (l) { if (l.id === id) hit = l; });
    if (hit) hit.qty += (qty || 1); else c.push({ id: id, name: name, price: price, unit: unit || '', qty: qty || 1 });
    write(c);
  }
  function remove(id) { write(read().filter(function (l) { return l.id !== id; })); }
  function count() { return read().reduce(function (s, l) { return s + l.qty; }, 0); }
  function total() { return read().reduce(function (s, l) { return s + l.qty * l.price; }, 0); }

  function paint() {
    var bar = document.getElementById('cartbar');
    if (!bar) return;
    var n = count(), t = total();
    bar.classList.toggle('on', n > 0);
    var cn = document.getElementById('cartCount'), ct = document.getElementById('cartTotal');
    if (cn) cn.textContent = n;
    if (ct) ct.textContent = t.toLocaleString('en-US');
  }

  function orderText() {
    var c = read();
    if (!c.length) return '';
    var lines = ['طلب من موقع حلواني باريس باي:'];
    c.forEach(function (l) {
      lines.push('• ' + l.name + ' × ' + l.qty + ' = ' + (l.qty * l.price) + ' جنيه');
    });
    lines.push('');
    lines.push('الإجمالي: ' + total() + ' جنيه');
    lines.push('الاسم: ');
    lines.push('العنوان: ');
    lines.push('وقت الاستلام أو التوصيل: ');
    return lines.join('\n');
  }

  function order() {
    if (!count()) return;
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(orderText()), '_blank');
  }

  function card(it) {
    return '<article class="dish" data-item="' + it.id + '">'
      + (it.img ? '<img class="dish__pic" src="' + it.img + '" alt="' + it.name + '" loading="lazy">' : '')
      + '<div class="dish__body">'
      + '<div class="dish__top"><span class="dish__name">' + it.name + '</span>'
      + '<span class="dish__price">' + it.price + ' ج<small class="unit">/ ' + it.unit + '</small></span></div>'
      + '<div class="dish__desc">' + it.desc + '</div>'
      + '<button type="button" class="dish__add" data-add="' + it.id + '">أضف للطلب +</button>'
      + '</div></article>';
  }

  function renderMenu(root) {
    root.innerHTML = MENU.map(function (cat) {
      return '<section class="menu-cat" id="cat-' + cat.id + '">'
        + '<div class="menu-cat__head"><h2>' + cat.name + '</h2><span></span></div>'
        + '<div class="dishes">' + cat.items.map(card).join('') + '</div></section>';
    }).join('');
  }

  function renderBest(root) {
    var items = [];
    MENU.forEach(function (c) { c.items.forEach(function (i) { if (i.hot) items.push(i); }); });
    root.innerHTML = items.slice(0, 4).map(card).join('');
  }

  function find(id) {
    var out = null;
    MENU.forEach(function (c) { c.items.forEach(function (i) { if (i.id === id) out = i; }); });
    return out;
  }

  function boot() {
    var root = document.getElementById('menuRoot');
    if (root) renderMenu(root);
    var best = document.getElementById('bestRoot');
    if (best) renderBest(best);
    paint();
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        var it = find(addBtn.getAttribute('data-add'));
        if (it) {
          add(it.id, it.name, it.price, it.unit);
          paint();
          if (window.UI && window.UI.toast) window.UI.toast('تمت إضافة ' + it.name + ' للطلب');
        }
      }
      if (e.target.closest('#cartOrder')) order();
    });
    var hrs = document.getElementById('hoursBody');
    if (hrs) {
      var d = new Date().getDay();
      hrs.querySelectorAll('tr').forEach(function (tr) {
        if (+tr.getAttribute('data-dow') === d) tr.classList.add('today');
      });
    }
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  return { MENU: MENU, add: add, remove: remove, count: count, total: total, order: order, paint: paint, PHONE_DISPLAY: PHONE_DISPLAY, WA: WA };
})();
