let products = [];
let current = null;
const favorites = createFavorites();

// მონაცემების ასინქრონული ჩატვირთვა
async function loadProducts() {
  try {
    const response = await fetch("data.json");
    const data = await response.json();

    products = data.map((item) => {
      if (item.engrave) {
        return new EngravableProduct(item);
      }
      return new Product(item);
    });

    fillSelects();
    showProducts(products);
    showFavorites();
  } catch (error) {
    console.log(error);
    $("#message").text("მონაცემები ვერ ჩაიტვირთა");
  }
}

// ჩამოსაშლელი სიების შევსება
function fillSelects() {
  const materials = [];
  const categories = [];

  products.forEach((p) => {
    if (!materials.includes(p.material)) {
      materials.push(p.material);
    }
    if (!categories.includes(p.category)) {
      categories.push(p.category);
    }
    $("#item").append(new Option(p.name, p.id));
  });

  materials.forEach((m) => $("#material").append(new Option(m, m)));
  categories.forEach((c) => $("#category").append(new Option(c, c)));
}

// ერთი ნივთის ბარათი
function createCard(product) {
  const { id, name, price } = product;
  const heart = favorites.has(id) ? "♥" : "♡";

  const card = $(`
    <div class="card">
      <div class="photo" style="background-image: url(images/${id}.jpg)"></div>
      <h3>${name}</h3>
      <p>${price} ₾</p>
      <button>${heart}</button>
    </div>
  `);

  card.find(".photo").on("click", () => openProduct(id));
  card.find("button").on("click", () => {
    favorites.toggle(id);
    filterProducts();
    showFavorites();
  });

  return card;
}

function showProducts(list) {
  $("#products").empty();
  list.forEach((p) => $("#products").append(createCard(p)));
  $("#message").text(list.length === 0 ? "ვერაფერი მოიძებნა" : "");
}

// ძიება და ფილტრაცია
function filterProducts() {
  const text = $("#search").val().toLowerCase();
  const material = $("#material").val();
  const category = $("#category").val();
  const maxPrice = Number($("#maxPrice").val());
  $("#priceValue").text(maxPrice);

  const result = products.filter((p) =>
    p.name.toLowerCase().includes(text) &&
    (material === "" || p.material === material) &&
    (category === "" || p.category === category) &&
    p.price <= maxPrice
  );

  showProducts(result);
}

// ფავორიტები
function showFavorites() {
  const list = products.filter((p) => favorites.has(p.id));
  const sum = list.reduce((total, p) => total + p.price, 0);

  $("#favCount").text(list.length);
  $("#favInfo").text("ჯამური ფასი: " + sum + " ₾");
  $("#favList").empty();
  list.forEach((p) => $("#favList").append(createCard(p)));
}

// გვერდების გადართვა
function showPage(id) {
  $(".page").hide();
  $("#" + id).fadeIn();
}

function setMainImage(url) {
  $("#mainImage").css("background-image", `url(${url})`).data("url", url);
}

// ნივთის გვერდი
function openProduct(id) {
  current = products.find((p) => p.id === id);

  $("#pName").text(current.name);
  $("#pInfo").text(current.category + ", " + current.material);
  $("#engraving").val("");
  $("#engraveBox").toggle(current instanceof EngravableProduct);
  setMainImage(`images/${id}.jpg`);

  // ფოტო გალერეა (პირველ ნივთს 3 ფოტო აქვს)
  $("#thumbs").empty();
  if (id === 1) {
    ["1", "1-2", "1-3"].forEach((name) => {
      const url = `images/${name}.jpg`;
      const thumb = $(`<div class="photo" style="background-image: url(${url})"></div>`);
      thumb.on("click", () => setMainImage(url));
      $("#thumbs").append(thumb);
    });
  }

  updatePrice();
  showPage("product");
}

function updatePrice() {
  $("#total").text(current.getPrice($("#engraving").val()));
}

$(function () {
  // საწყისი ეკრანი ზემოთ ადის
  $("#intro").on("click", () => $("#intro").slideUp(800));

  showPage("catalog");
  loadProducts();

  $("[data-page]").on("click", function () {
    showPage($(this).data("page"));
  });

  $("#search, #maxPrice").on("input", filterProducts);
  $("#material, #category").on("change", filterProducts);
  $("#engraving").on("input", updatePrice);

  // jQuery პლაგინი: ფოტოს გადიდება
  $("#mainImage").on("click", function () {
    $.magnificPopup.open({
      items: { src: $(this).data("url") },
      type: "image"
    });
  });
});