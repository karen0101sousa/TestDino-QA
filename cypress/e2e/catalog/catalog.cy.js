import CatalogPage from "../../support/pages/CatalogPage";
import header from "../../support/pages/components/Header";
import { parsePrice } from "../../support/utils/price";

describe("Catalog", () => {
  const catalogPage = new CatalogPage();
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

  it("CAT-01: deve listar os produtos ao acessar All Products pelo menu", () => {
    cy.visit("/");
    header.goToAllProducts();

    cy.location("pathname").should("eq", "/products");
    catalogPage.productNames.should("have.length.greaterThan", 0);
  });

  it("CAT-02: deve encontrar um produto existente pela busca", () => {
    catalogPage.visit().search(products.search.existing);

    catalogPage.productNames
      .should("have.length", 1)
      .and("contain.text", products.jblSpeaker.name)
      .and("be.visible");

    catalogPage.productNames
      .first()
      .should("have.text", products.jblSpeaker.name);
  });

  it("CAT-03: deve informar quando a busca não encontra produtos", () => {
    catalogPage.visit().search(products.search.nonexistent);

    catalogPage.noProductsTitle.should(
      "contain.text",
      messages.catalog.noProducts,
    );
    catalogPage.noProductsTitle.should("be.visible");
    catalogPage.productNames.should("not.exist");
  });

  it("CAT-04: deve filtrar os produtos pelo preço máximo", () => {
    const max = products.priceFilter.max;

    catalogPage.visit().openFilters().setMaxPrice(max);

    catalogPage.productPrices.should(($prices) => {
      expect($prices.length).to.be.greaterThan(0);
      $prices.each((_, el) => {
        expect(parsePrice(el.innerText)).to.be.at.most(max);
      });
    });
  });
});
