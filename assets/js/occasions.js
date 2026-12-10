/* BarsBay — cake order form -> WhatsApp */
(function () {
  'use strict';
  var WA = '201001234567';
  var NL = String.fromCharCode(10);
  var f = document.getElementById('cakeForm');
  if (!f) return;
  var $ = function (id) { return document.getElementById(id); };
  var size = $('f-size'), flavor = $('f-flavor'), decor = $('f-decor'), date = $('f-date'),
      time = $('f-time'), name = $('f-name'), phone = $('f-phone'), occ = $('f-occ'),
      cakeText = $('f-text'), notes = $('f-notes');

  var today = new Date();
  var min = new Date(today.getTime()); min.setDate(min.getDate() + 1);
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  date.min = iso(min);
  date.value = iso(min);

  function parts() { var p = size.value.split('|'); return { kg: p[0], price: +p[1] }; }
  var days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function when() {
    if (!date.value) return '—';
    var d = new Date(date.value + 'T00:00:00');
    return days[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + ' — ' + time.value;
  }
  function paint() {
    var p = parts();
    $('sum-item').textContent = p.kg + ' كيلو · ' + flavor.value;
    $('sum-decor').textContent = decor.value;
    $('sum-when').textContent = when();
    $('sum-total').textContent = p.price.toLocaleString('en-US') + ' ج';
  }
  [size, flavor, decor, date, time].forEach(function (el) { el.addEventListener('change', paint); });
  paint();

  function bad(el, msg) {
    el.style.borderColor = 'var(--danger)';
    if (window.UI && window.UI.toast) window.UI.toast(msg, 'err');
    el.focus();
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    [name, phone, date].forEach(function (el) { el.style.borderColor = ''; });
    if (!name.value.trim()) return bad(name, 'اكتب اسمك الأول');
    var ph = phone.value.replace(/ /g, '');
    if (!/^01[0-9]{9}$/.test(ph)) return bad(phone, 'رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01');
    if (!date.value) return bad(date, 'اختار تاريخ الاستلام');

    var p = parts();
    var lines = ['طلب تورتة من موقع حلواني باريس باي:', ''];
    lines.push('المناسبة: ' + occ.value);
    lines.push('الحجم: ' + p.kg + ' كيلو');
    lines.push('الطعم: ' + flavor.value);
    lines.push('الديكور: ' + decor.value);
    if (cakeText.value.trim()) lines.push('الكتابة على التورتة: ' + cakeText.value.trim());
    lines.push('الاستلام: ' + when());
    lines.push('السعر التقديري: ' + p.price + ' جنيه');
    lines.push('');
    lines.push('الاسم: ' + name.value.trim());
    lines.push('الموبايل: ' + ph);
    if (notes.value.trim()) lines.push('ملاحظات: ' + notes.value.trim());

    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join(NL)), '_blank');
    if (window.UI && window.UI.toast) window.UI.toast('الطلب اتفتح على واتساب — ابعت الرسالة وهنرد عليك');
  });
})();
