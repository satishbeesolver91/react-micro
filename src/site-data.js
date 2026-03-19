import cidData from "./data/output-cid.json";
import contentData from "./data/output-content.json";

export const pageKeys = Object.keys(cidData);
export const defaultPage = pageKeys[0] ?? "roofing";

const staticSubpages = [
  "why-choose-us",
  "financing",
  "specials",
  "contact-us",
  "get-a-quote",
];

export function getSiteContent(page) {
  const currentPage = pageKeys.includes(page) ? page : defaultPage;

  return {
    currentPage,
    data: cidData[currentPage] ?? {},
    content: contentData[currentPage] ?? {},
  };
}

export const staticRoutes = [
  "/",
  ...pageKeys.flatMap((page) => {
    const content = contentData[page] ?? {};
    const routes = [`/${page}`];

    if (content.product?.page_name) {
      routes.push(`/${page}/${content.product.page_name}`);
    }

    for (const slug of staticSubpages) {
      if (content[slug]) {
        routes.push(`/${page}/${slug}`);
      }
    }

    return routes;
  }),
];
