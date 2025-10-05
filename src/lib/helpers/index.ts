import dayjs from "dayjs";
import "dayjs/locale/id";

/**
 * Serializes parameters for API calls with special handling for pLevel parameter
 * @param params - Object containing query parameters
 * @returns Serialized query string
 */
export const serializeParams = (params: Record<string, unknown>): string => {
  return Object.entries(params)
    .map(([key, value]) => {
      if (key === "pLevel") {
        return `${key}${value ? `=${String(value)}` : ""}`;
      } else {
        return `${key}=${String(value)}`;
      }
    })
    .join("&");
};

/**
 * Capitalizes the first letter of each word in a string
 * @param str - The string to capitalize
 * @returns The capitalized string
 */
export const capitalizeEachWord = (str: string) => {
  return str.replace(/(^\w{1})|(\s+\w{1})/g, (letter) => letter.toUpperCase());
};

/**
 * Removes special symbols from a string and replaces them with spaces
 * @param str - The string to clear symbols from
 * @returns The string with special symbols replaced by spaces
 */
export const clearSymbol = (str: string) => {
  return str.replace(/[^a-zA-Z0-9\s]/g, " ").trim();
};

/**
 * Extracts phone numbers and identifies the prefix from an array of phone number strings
 * @param phoneNumbers - Array of phone number strings (e.g., ['021-3455024', '3455021'])
 * @returns Object containing extracted numbers and prefix
 */
export const extractPhoneNumbers = (phoneNumbers: string[]) => {
  const numbersWithPrefix = phoneNumbers.filter((phone) => phone.includes("-"));
  const prefix =
    numbersWithPrefix.length > 0 ? numbersWithPrefix[0].split("-")[0] : "";

  const extractedNumbers = phoneNumbers.map((phone) => {
    const withoutPrefix = phone.startsWith(prefix + "-")
      ? phone.replace(prefix + "-", "")
      : phone;

    return withoutPrefix.replace(/\D/g, "");
  });

  return {
    numbers: extractedNumbers,
    prefix,
  };
};

/**
 * Converts a title string to a URL-friendly slug
 * @param title - The title to convert
 * @returns URL-friendly slug
 */
export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters except spaces and hyphens
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
    .trim();
};

/**
 * Formats a date string to a localized date string
 * @param date - The date to format
 * @param format - The format of the date
 * @returns The formatted date string
 */
export const formatDate = (
  date: string | Date,
  format: string = "DD MMMM YYYY"
) => {
  return dayjs(date).locale("id").format(format);
};

/**
 * Generates a random ID by combining the current timestamp and a random number
 * @returns Randomized ID
 */
export const randomizeId = () => {
  return Math.floor(Date.now() * Math.random());
};
