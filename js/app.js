(function () {
  const currency = RESTAURANT.currency;

  function formatPrice(value) {
    const n = Number(value);
    const shown = Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.00$/, "");
    return shown + " " + currency;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function phoneRow(phone) {
    return (
      '<span class="contact__phone">' +
      '<a href="tel:' +
      phone.tel +
      '">' +
      escapeHtml(phone.display) +
      "</a>" +
      "</span>"
    );
  }

  document.getElementById("hero-en").textContent = RESTAURANT.nameEn;
  document.getElementById("hero-name").textContent = RESTAURANT.name;
  document.getElementById("hero-tagline").textContent = RESTAURANT.tagline;
  document.getElementById("hero-meta").textContent = RESTAURANT.hours;
  document.getElementById("foot-brand").textContent =
    RESTAURANT.nameEn + "  ·  " + RESTAURANT.name;
  document.title = RESTAURANT.nameEn + " — " + RESTAURANT.name;

  const pills = document.getElementById("hero-pills");
  const pillBits = [];
  if (RESTAURANT.delivery) {
    pillBits.push("<span>" + (RESTAURANT.deliveryNote || "التوصيل متوفر") + "</span>");
  }
  pills.innerHTML = pillBits.join("");

  const contactHtml =
    '<p class="contact__label">للطلب والتوصيل</p>' +
    '<div class="contact__phones" dir="ltr">' +
    RESTAURANT.phones.map(phoneRow).join("") +
    "</div>" +
    '<a class="fb" href="' +
    escapeHtml(RESTAURANT.facebook) +
    '" target="_blank" rel="noopener">Facebook · King Pizza</a>';

  document.getElementById("hero-contact").innerHTML = contactHtml;
  document.getElementById("foot-contact").innerHTML = contactHtml;

  const whatsappDigits = String(DESIGNER_WHATSAPP).replace(/\D/g, "");
  let whatsappHref = "https://wa.me/" + whatsappDigits;
  if (DESIGNER_WHATSAPP_MESSAGE) {
    whatsappHref +=
      "?text=" + encodeURIComponent(DESIGNER_WHATSAPP_MESSAGE);
  }
  document.getElementById("foot-credit").innerHTML =
    '<a class="foot__credit-link" href="' +
    escapeHtml(whatsappHref) +
    '" target="_blank" rel="noopener">Digital Menu by Ali Yaqoub</a>';

  const catsEl = document.getElementById("cats");
  catsEl.innerHTML = CATEGORIES.map(function (cat, i) {
    return (
      '<a class="cats__chip' +
      (i === 0 ? " is-active" : "") +
      '" href="#' +
      cat.id +
      '" data-id="' +
      cat.id +
      '">' +
      cat.name +
      "</a>"
    );
  }).join("");

  const menuEl = document.getElementById("menu");
  menuEl.innerHTML = CATEGORIES.map(function (cat) {
    const items = ITEMS.filter(function (item) {
      return item.category === cat.id;
    });
    const sizeLegend = cat.note
      ? '<p class="section__legend">' + escapeHtml(cat.note) + "</p>"
      : "";
    const banner = cat.image
      ? '<img class="section__banner" src="' +
        escapeHtml(cat.image) +
        '" alt="' +
        escapeHtml(cat.name) +
        '" />'
      : "";

    const rows = items
      .map(function (item) {
        const badges = [];
        if (item.popular) badges.push('<span class="badge badge--hot">الأكثر طلباً</span>');
        if (item.chef) badges.push('<span class="badge badge--chef">اختيار الشيف</span>');
        if (item.veg) badges.push('<span class="badge badge--veg">نباتي</span>');
        if (item.spicy) badges.push('<span class="badge badge--spicy">حار</span>');

        let sizeRow = "";
        if (item.sizes && item.sizes.length) {
          const cols = item.sizes.length;
          const cells = item.sizes
            .map(function (sz) {
              const value =
                sz.price == null
                  ? "<b>السعر قريباً</b>"
                  : formatPrice(sz.price);
              return (
                "<span><em>" +
                escapeHtml(sz.label) +
                "</em>" +
                value +
                "</span>"
              );
            })
            .join("");
          sizeRow =
            '<div class="item__sizes item__sizes--' +
            cols +
            '" dir="ltr" aria-label="Sizes">' +
            cells +
            "</div>";
        }
        const singlePrice =
          item.sizes || item.price == null
            ? ""
            : '<p class="item__price">' + formatPrice(item.price) + "</p>";

        const posClass = item.imagePos ? " item__photo-img--" + item.imagePos : "";
        const photo = item.image
          ? item.featured
            ? '<div class="item__photo"><img class="item__photo-img' +
              posClass +
              '" src="' +
              escapeHtml(item.image) +
              '" alt="' +
              escapeHtml(item.name) +
              '" loading="lazy" /></div>'
            : '<img class="item__img' +
              posClass +
              '" src="' +
              escapeHtml(item.image) +
              '" alt="' +
              escapeHtml(item.name) +
              '" width="96" height="96" loading="lazy" />'
          : "";

        return (
          '<article class="item' +
          (item.featured ? " item--feature" : "") +
          '">' +
          (item.featured
            ? photo +
              '<div class="item__body">' +
              '<div class="item__top">' +
              "<div>" +
              '  <h3 class="item__name">' +
              escapeHtml(item.name) +
              "</h3>" +
              (item.nameEn ? '<p class="item__en">' + escapeHtml(item.nameEn) + "</p>" : "") +
              (badges.length ? '<p class="item__badges">' + badges.join("") + "</p>" : "") +
              "</div>" +
              singlePrice +
              "</div>" +
              (item.desc ? '<p class="item__desc">' + escapeHtml(item.desc) + "</p>" : "") +
              sizeRow +
              "</div>"
            : '<div class="item__row">' +
              photo +
              '<div class="item__body">' +
              '<div class="item__top">' +
              "<div>" +
              '  <h3 class="item__name">' +
              escapeHtml(item.name) +
              "</h3>" +
              (item.nameEn ? '<p class="item__en">' + escapeHtml(item.nameEn) + "</p>" : "") +
              (badges.length ? '<p class="item__badges">' + badges.join("") + "</p>" : "") +
              "</div>" +
              singlePrice +
              "</div>" +
              (item.desc ? '<p class="item__desc">' + escapeHtml(item.desc) + "</p>" : "") +
              sizeRow +
              "</div>" +
              "</div>") +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="section" id="' +
      cat.id +
      '">' +
      '<header class="section__head">' +
      "<h2>" +
      cat.name +
      "</h2>" +
      sizeLegend +
      "</header>" +
      banner +
      '<div class="section__list">' +
      rows +
      "</div>" +
      "</section>"
    );
  }).join("");

  const chips = Array.from(catsEl.querySelectorAll(".cats__chip"));
  const sections = Array.from(menuEl.querySelectorAll(".section"));

  let lockActive = false;
  let lockTimer;

  function setActive(id) {
    chips.forEach(function (chip) {
      chip.classList.toggle("is-active", chip.getAttribute("data-id") === id);
    });
    const active = catsEl.querySelector(".is-active");
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function (e) {
      e.preventDefault();
      const id = chip.getAttribute("data-id");
      const target = document.getElementById(id);
      if (!target) return;
      lockActive = true;
      clearTimeout(lockTimer);
      setActive(id);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      lockTimer = setTimeout(function () {
        lockActive = false;
      }, 900);
    });
  });

  const observer = new IntersectionObserver(
    function (entries) {
      const visible = entries
        .filter(function (entry) {
          return entry.isIntersecting;
        })
        .sort(function (a, b) {
          return b.intersectionRatio - a.intersectionRatio;
        })[0];
      if (!visible || lockActive) return;
      setActive(visible.target.id);
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
