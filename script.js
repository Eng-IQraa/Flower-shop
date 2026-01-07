function addToCart(name, price) {
  let found = cart.find(i => i.name === name);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart ❤️");
}
function showCart() {
  let div = document.getElementById("cart");
  let total = 0;
  div.innerHTML = "";

  cart.forEach((i, index) => {
    total += i.price * i.qty;
    div.innerHTML += `
      <p>
        ${i.name} ($${i.price}) 
        x ${i.qty}
        <button onclick="removeItem(${index})">❌</button>
      </p>`;
  });

  div.innerHTML += `<h3>Total: $${total}</h3>`;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}
