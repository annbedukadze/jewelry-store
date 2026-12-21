// ფორმის შემოწმება: აბრუნებს შეცდომის ტექსტს
function validateForm() {
  const name = $("#name").val().trim();
  const phone = $("#phone").val().trim();
  const email = $("#email").val().trim();
  const address = $("#address").val().trim();

  if (name.length < 2) return "ჩაწერე სახელი";
  if (phone.length !== 9 || !phone.startsWith("5") || isNaN(phone)) return "ნომერი არასწორია";
  if (!email.includes("@") || !email.includes(".")) return "ელფოსტა არასწორია";
  if (address.length < 5) return "ჩაწერე მისამართი";
  if ($("#item").val() === "") return "აირჩიე ნივთი";
  return "";
}

function updateOrderPrice() {
  const product = products.find((p) => p.id === Number($("#item").val()));

  if (!product) {
    $("#orderTotal").text(0);
    return;
  }
  $("#orderTotal").text(product.getPrice($("#orderEngraving").val()));
}

$(function () {
  $("#item").on("change", updateOrderPrice);
  $("#orderEngraving").on("input", updateOrderPrice);

  $("#buy").on("click", () => {
    $("#item").val(current.id);
    $("#orderEngraving").val($("#engraving").val());
    updateOrderPrice();
    showPage("order");
  });

  $("#orderForm").on("submit", function (event) {
    event.preventDefault(); // გვერდი რომ არ განახლდეს

    const error = validateForm();
    $("#error").text(error);

    if (error === "") {
      this.reset();
      updateOrderPrice();
      $("#success").slideDown(); // ანიმაცია
    }
  });
});