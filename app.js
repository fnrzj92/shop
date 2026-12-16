import { addItem, removeItem, setQuantity, summarize } from "./cart.js";
import { filterProducts } from "./search.js";
import { loadCart, saveCart } from "./storage.js";

const productList = document.querySelector("#products");
const message = document.querySelector("#message");
const count = document.querySelector("#count");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");
const cartList = document.querySelector("#cart");
const summary = document.querySelector("#summary");
const state = { cart: [] };

const productImages = {
  P01: "./images/mug_photo.png",
  P02: "./images/pouch_photo.png",
  P03: "./images/desk_scene.png",
};

const formatPrice = (price) => `${new Intl.NumberFormat("ko-KR").format(price)}원`;

function createProductCard(product, onAdd) {
  const card = document.createElement("li");
  card.className = "product-card";

  const artwork = document.createElement("div");
  artwork.className = "product-art";

  const id = document.createElement("span");
  id.className = "product-id";
  id.textContent = product.id;

  const image = document.createElement("img");
  image.className = "product-photo";
  image.src = productImages[product.id];
  image.alt = `${product.name} 상품 사진`;
  image.loading = "lazy";
  image.decoding = "async";

  const info = document.createElement("div");
  info.className = "product-info";

  const details = document.createElement("div");
  const name = document.createElement("h3");
  name.textContent = product.name;

  const caption = document.createElement("p");
  caption.textContent = "바람상점의 작은 선물";

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);

  const button = document.createElement("button");
  button.className = "add-to-cart";
  button.type = "button";
  button.textContent = `${product.name} 담기`;
  button.addEventListener("click", onAdd);

  artwork.append(image, id);
  details.append(name, caption);
  info.append(details, price);
  card.append(artwork, info, button);

  return card;
}

async function showProducts() {
  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      message.textContent = `상품 데이터를 불러오지 못했습니다. (HTTP ${response.status})`;
      message.classList.add("is-error");
      return;
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      message.textContent = "상품 데이터 형식이 올바르지 않습니다.";
      message.classList.add("is-error");
      return;
    }

    const originalProducts = products.filter(
      (product) => product && Number.isInteger(product.price) && product.price >= 0,
    );
    const restoredCart = loadCart(localStorage, originalProducts);
    state.cart = restoredCart.cart;

    const renderCart = () => {
      cartList.replaceChildren();
      const totals = summarize(state.cart, originalProducts);
      summary.textContent = `소계 ${formatPrice(totals.subtotal)} · 배송비 ${formatPrice(totals.shipping)} · 합계 ${formatPrice(totals.payable)}`;

      if (state.cart.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.textContent = "장바구니가 비어 있습니다.";
        cartList.append(emptyItem);
        return;
      }

      for (const cartItem of state.cart) {
        const product = originalProducts.find((item) => item.id === cartItem.productId);
        const row = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = product.name;

        const price = document.createElement("span");
        price.textContent = formatPrice(product.price);

        const quantityLabel = document.createElement("label");
        const quantityInput = document.createElement("input");
        quantityInput.id = `cart-quantity-${product.id}`;
        quantityInput.type = "number";
        quantityInput.min = "1";
        quantityInput.max = "99";
        quantityInput.step = "1";
        quantityInput.value = String(cartItem.quantity);
        quantityLabel.htmlFor = quantityInput.id;
        quantityLabel.textContent = `${product.name} 수량`;
        quantityInput.addEventListener("change", () => {
          const quantity = Number(quantityInput.value);
          if (update(() => setQuantity(state.cart, product.id, quantity))) {
            renderCart();
          }
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = `${product.name} 삭제`;
        removeButton.addEventListener("click", () => {
          if (update(() => removeItem(state.cart, product.id))) {
            renderCart();
          }
        });

        row.append(name, price, quantityLabel, quantityInput, removeButton);
        cartList.append(row);
      }

    };

    function update(change) {
      try {
        state.cart = change();
      } catch (error) {
        if (!(error instanceof RangeError)) {
          throw error;
        }

        message.textContent = `${error.message} (1~99 사이의 정수만 입력할 수 있습니다)`;
        message.classList.add("is-error");
        renderCart();
        return false;
      }

      saveCart(localStorage, state.cart);

      if (message.textContent.startsWith("허용되지 않는 수량:")) {
        message.textContent = "";
        message.classList.remove("is-error");
      }
      return true;
    }

    const renderProducts = (productsToRender) => {
      productList.replaceChildren(
        ...productsToRender.map((product) =>
          createProductCard(product, () => {
            if (update(() => addItem(state.cart, product.id, 1))) {
              renderCart();
            }
          }),
        ),
      );
      count.textContent = `상품 ${productsToRender.length}개`;
    };

    renderCart();
    renderProducts(originalProducts);
    message.textContent =
      restoredCart.warning ||
      (originalProducts.length === 0 ? "등록된 상품이 없습니다." : "");

    searchInput.addEventListener("input", () => {
      const matchingProducts = filterProducts(originalProducts, searchInput.value);
      renderProducts(matchingProducts);
      message.textContent =
        matchingProducts.length === 0
          ? "검색 결과가 없습니다. 검색 초기화를 눌러 전체 상품을 보세요."
          : "";
    });

    resetButton.addEventListener("click", () => {
      searchInput.value = "";
      renderProducts(originalProducts);
      message.textContent =
        originalProducts.length === 0 ? "등록된 상품이 없습니다." : "";
    });
  } catch (error) {
    console.error("상품을 표시하지 못했습니다.", error);
    message.textContent = "상품 데이터를 불러오지 못했습니다.";
    message.classList.add("is-error");
  }
}

showProducts();
