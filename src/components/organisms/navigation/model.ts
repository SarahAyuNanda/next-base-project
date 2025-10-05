import { ComponentType, SVGProps } from "react";

/**
 * Navigation item interface
 * @interface
 * @property {string} id - Unique identifier for the navigation item
 * @property {string} label - Label for the navigation item
 * @property {string} href - URL for the navigation item
 * @property {NavigationItem[]} [submenu] - Submenu items for the navigation item (optional)
 * @property {ComponentType<SVGProps<SVGSVGElement>>} [icon] - Icon for the navigation item from lucide-react (optional)
 */
export interface NavigationItem {
  id: string;
  label: string | string[];
  href: string | string[];
  submenu?: NavigationItem[];
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  publishedAt?: string | Date;
}
