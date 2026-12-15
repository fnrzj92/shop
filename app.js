import { filterProducts } from "./search.js";

const productList = document.querySelector("#products");
const message = document.querySelector("#message");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");

const productImages = {
  P01: "./images/mug_photo.png",
  P02: "./images/pouch_photo.png",
  P03: "./images/desk_scene.png",
};

const formatPrice = (price) => `${new Intl.NumberFormat("ko-KR").format(price)}원`;

function createProductCard(product) {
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

    const renderProducts = (productsToRender) => {
      productList.replaceChildren(...productsToRender.map(createProductCard));
    };

    renderProducts(originalProducts);
    message.textContent = originalProducts.length === 0 ? "등록된 상품이 없습니다." : "";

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
