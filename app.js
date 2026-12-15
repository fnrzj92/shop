const productList = document.querySelector("#products");
const message = document.querySelector("#message");

const productImages = {
  P01: "./images/mug.png",
  P02: "./images/pouch.png",
  P03: "./images/notebook.png",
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

    const validProducts = products.filter(
      (product) => product && Number.isInteger(product.price) && product.price >= 0,
    );
    if (validProducts.length === 0) {
      message.textContent = "등록된 상품이 없습니다.";
      return;
    }

    productList.replaceChildren(...validProducts.map(createProductCard));
    message.textContent = "";
  } catch (error) {
    console.error("상품을 표시하지 못했습니다.", error);
    message.textContent = "상품 데이터를 불러오지 못했습니다.";
    message.classList.add("is-error");
  }
}

showProducts();
