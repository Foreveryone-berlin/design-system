import { allNavLinks } from "../app/_components/nav-sections";

/** Every page of the site, from the same list the menu uses. */
export const routes = allNavLinks.map((link) => link.href);
