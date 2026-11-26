import CatalogPage from "../../support/pages/CatalogPage";
import CartPage from "../../support/pages/CartPage";
import ProductPage from "../../support/pages/ProductPage";
import toast from "../../support/pages/components/Toast";

describe("Cart", () => {
  const catalogPage = new CatalogPage();
  const productPage = new ProductPage();
  const cartPage = new CartPage();
  let products;
  let messages;

  before(() => {
    cy.fixture("products").then((data) => {
      products = data;
    });
    cy.fixture("messages").then((data) => {
      messages = data;
    });
  });

  // Chega na página do produto clicando na listagem e adiciona ao carrinho
  const addProductFromDetailPage = (product) => {
    catalogPage.visit().openProduct(product.name);
    productPage.addToCart();
  };

  it("CART-01: deve adicionar um produto ao carrinho pela listagem", () => {
    let name;
    let price;

    catalogPage.visit();
    catalogPage.productNames.first().invoke("text").then((text) => {
      name = text.trim();
    });
    catalogPage.productPrices.first().invoke("text").then((text) => {
      price = text.trim();
    });

    catalogPage.addFirstProductToCart();
    cartPage.visit();

    cy.then(() => {
      cartPage.item(name).should("be.visible");
      cartPage.item(price).should("be.visible");
    });
  });

  it("CART-02: deve adicionar um produto ao carrinho pela página do produto", () => {
    const product = products.jblSpeaker;

    addProductFromDetailPage(product);
    cartPage.visit();

    cartPage.item(product.name).should("be.visible");
    cartPage.item(`$${product.price}`).should("be.visible");
  });

  it("CART-03: deve manter o carrinho ao recarregar a página", () => {
    const product = products.jblSpeaker;

    addProductFromDetailPage(product);
    cartPage.visit();
    cartPage.item(product.name).should("be.visible");

    cy.reload();

    cartPage.item(product.name).should("be.visible");
  });

  it("CART-04: não deve permitir mais de 9 unidades do mesmo produto", () => {
    addProductFromDetailPage(products.jblSpeaker);
    cartPage.visit();

    cartPage.increaseQuantity(8);
    cartPage.quantityValue.should("contain.text", "9");

    cartPage.increaseQuantity();

    toast.shouldContain(messages.cart.maxQuantity);
    cartPage.quantityValue.should("contain.text", "9");
  });

  it("CART-05: deve remover o produto ao clicar na lixeira", () => {
    const product = products.jblSpeaker;

    addProductFromDetailPage(product);
    cartPage.visit();
    cartPage.item(product.name).should("be.visible");

    cartPage.remove();

    toast.shouldContain(messages.cart.itemRemoved);
    toast.shouldContain(messages.cart.removed);
    cartPage.item(product.name).should("not.exist");
  });

  it("CART-06: não deve permitir diminuir a quantidade abaixo de 1", () => {
    addProductFromDetailPage(products.jblSpeaker);
    cartPage.visit();

    cartPage.quantityValue.should("contain.text", "1");
    cartPage.decreaseButton.should("be.disabled");
  });
});
