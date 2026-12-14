const productList = document.querySelector("#product-list");
const loadingMessage = document.querySelector("#loading-message");

const productImages = {
  P01: "./assets/mug.png",
  P02: "./assets/pouch.png",
  P03: "./assets/notebook.png",
};

const formatPrice = (price) => `${new Intl.NumberFormat("ko-KR").format(price)}원`;

function createProductCard(product) {
  const card = document.createElement("article");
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

  artwork.append(image, id);
  details.append(name, caption);
  info.append(details, price);
  card.append(artwork, info);

  return card;
}

async function showProducts() {
  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error(`상품 목록을 불러오지 못했습니다. (${response.status})`);
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      throw new Error("상품 목록 형식이 올바르지 않습니다.");
    }

    productList.replaceChildren(...products.map(createProductCard));
    loadingMessage.textContent = "";
  } catch (error) {
    console.error("상품을 표시하지 못했습니다.", error);
    loadingMessage.textContent = "상품을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
    loadingMessage.classList.add("is-error");
  }
}

showProducts();
