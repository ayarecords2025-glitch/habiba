const products = [
  { name: "Laptop", price: 15000 },
  { name: "Mouse", price: 200 },
  { name: "Keyboard", price: 500 },
  { name: "Phone", price: 10000 }
];

const list = document.getElementById("product-list");

// دالة لعرض المنتجات
function displayProducts(items) {
  list.innerHTML = "";
  items.forEach(function(product) {
    const li = document.createElement("li");
    li.textContent = product.name + " / " + product.price + " جنيه";
    list.appendChild(li);
  });
}

// عرض الكل أول ما الصفحة تفتح
displayProducts(products);

// فلترة
document.getElementById("all").addEventListener("click", function() {
  displayProducts(products);
});

document.getElementById("cheap").addEventListener("click", function() {
  const cheapProducts = products.filter(function(p) {
    return p.price < 1000;
  });
  displayProducts(cheapProducts);
});

document.getElementById("expensive").addEventListener("click", function() {
  const expensiveProducts = products.filter(function(p) {
    return p.price >= 1000;
  });
  displayProducts(expensiveProducts);
});
