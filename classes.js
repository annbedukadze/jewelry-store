// ჩვეულებრივი ნივთი
class Product {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.category = data.category;
    this.material = data.material;
    this.price = data.price;
  }

  getPrice() {
    return this.price;
  }
}

// მემკვიდრეობა: ნივთი გრავირებით
class EngravableProduct extends Product {
  getPrice(text = "") {
    if (text === "") {
      return this.price;
    }
    return this.price + 10 + text.length;
  }
}

// Closure: ids ჩანს მხოლოდ ამ ფუნქციის შიგნით
function createFavorites() {
  let ids = [];

  try {
    ids = JSON.parse(localStorage.getItem("favorites")) || [];
  } catch (error) {
    console.log(error);
  }

  return {
    has(id) {
      return ids.includes(id);
    },
    toggle(id) {
      if (ids.includes(id)) {
        ids = ids.filter((item) => item !== id);
      } else {
        ids.push(id);
      }
      localStorage.setItem("favorites", JSON.stringify(ids));
    }
  };
}