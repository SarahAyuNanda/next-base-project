import { KEY } from "@/lib/constants";

/* ------------------------------------ common ------------------------------------- */

/* ---------------------------------- end common ----------------------------------- */

/* ------------------------------------ request ------------------------------------ */
/**
 * Request interface for API calls with default property
 * @interface
 * @property {AbortSignal} [signal] - Abort signal for cancelling the request (optional)
 */
export interface Request {
  signal?: AbortSignal;
}

/**
 * Search params object interface for API calls
 * @interface
 * @description This interface represents the search parameters as an object for API calls,
 * dynamically generated from KEY.SEARCH_PARAMS constants
 * @example
 * const searchParams: SearchParams = {
 *   page: 1,
 *   pageSize: 20,
 *   judul: "UU No 12",
 *   bidangHukum: "Hukum",
 *   tahunPublikasi: "2023",
 *   nomor: "12"
 * };
 */
export type SearchParams = {
  [K in keyof typeof KEY.SEARCH_PARAMS]?: string | number;
};
/* ---------------------------------- end request ---------------------------------- */

/* ----------------------------------- response ------------------------------------ */
/**
 * Response interface for API calls with default property
 * @interface
 * @property {T} data - Data response with generic type T from the API
 * @property {Pagination} [meta] - Pagination from the API response (optional)
 */
export interface Response<T> {
  data: T;
  meta?: {
    pagination: Pagination;
  };
}

/**
 * Page size for API calls
 * @type {number}
 * @description This type represents the page size for API calls.
 * @example
 * const pageSize: PageSize = 10;
 * console.log(pageSize); // Output: 10
 */
export type PageSize = 10 | 25 | 50 | 100;

/**
 * Pagination interface
 * @interface
 * @property {number} page - Current page number
 * @property {number} pageSize - Number of items per page
 * @property {number} pageCount - Total number of pages
 * @property {number} total - Total number of items
 */
export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

/**
 * Timestamp interface
 * @interface
 * @property {string | Date} createdAt - When the record was created
 * @property {string | Date} updatedAt - When the record was last updated
 * @property {string | Date | null} publishedAt - When the record was published
 * @property {string | null} createdBy - Who created the record (optional)
 * @property {string | null} updatedBy - Who updated the record (optional)
 * @property {string | null} publishedBy - Who published the record (optional)
 */
export interface Timestamp {
  createdAt: string | Date;
  updatedAt: string | Date;
  publishedAt: string | Date | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  publishedBy?: string | null;
}

/**
 * MediaFormat interface
 * @interface
 * @property {string} url - URL of the media format
 * @property {string} name - Name of the media format
 * @property {string} [hash] - Hash of the media format (optional)
 * @property {string} [ext] - File extension (optional)
 * @property {string} [mime] - MIME type (optional)
 * @property {string} [path] - File path (optional)
 * @property {number} [width] - Width in pixels (optional)
 * @property {number} [height] - Height in pixels (optional)
 * @property {number} [size] - File size in kilobytes (optional)
 * @property {number} [sizeInBytes] - File size in bytes (optional)
 */
export interface MediaFormat {
  url: string;
  name: string;
  hash?: string;
  ext?: string;
  mime?: string;
  path?: string | null;
  width?: number;
  height?: number;
  size?: number;
  sizeInBytes?: number;
}

/**
 * Media interface
 * @interface
 * @property {number} id - ID of the media
 * @property {string} documentId - Document ID of the media
 * @property {string} name - Name of the media
 * @property {string} alternativeText - Alternative text of the media
 * @property {string} caption - Caption of the media
 * @property {number} width - Width of the media
 * @property {number} height - Height of the media
 * @property {MediaFormat} formats - Formats of the media
 * @property {string} hash - Hash of the media
 * @property {string} ext - File extension of the media
 * @property {string} mime - MIME type of the media
 * @property {number} size - Size of the media
 * @property {string} url - URL of the media
 * @property {string} previewUrl - Preview URL of the media
 * @property {string} provider - Provider of the media
 * @property {string} provider_metadata - Provider metadata of the media
 */
export interface Media extends Timestamp {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number | null;
  height: number | null;
  formats: {
    small?: MediaFormat;
    medium?: MediaFormat;
    large?: MediaFormat;
    thumbnail?: MediaFormat;
  } | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: string | null;
  folderPath?: string | null;
  locale?: string | null;
}

/**
 * Localization interface for translated resources
 * @interface
 * @extends Timestamp
 * @property {number} id - Unique identifier
 * @property {string} documentId - Persistent CMS identifier
 * @property {string} title - Localized title
 * @property {string} slug - Localized slug
 * @property {string} locale - BCP-47 locale code (e.g., "id-ID")
 * @property {string} name - Localized name
 */
export interface Localization extends Timestamp {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  locale: string;
  name: string;
}
/* --------------------------------- end response ---------------------------------- */
