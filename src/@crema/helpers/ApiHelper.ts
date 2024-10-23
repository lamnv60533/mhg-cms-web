import dayjs from "dayjs";
import sanitizeHtml from "sanitize-html";

const sanitizeConfig = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
    "ul",
    "li",
    "span",
    "div",
    "p",
  ]), // Allowing additional tags if needed
  allowedAttributes: {
    "*": ["style"], // Allow style attribute on all elements
  },
  allowedStyles: {
    "*": {
      // Allow all styles for all tags using a regex
      margin: [/^\d+(?:px|em|%)$/],
      padding: [/^\d+(?:px|em|%)$/],
      color: [/^.*$/],
      width: [/^.*$/],
      height: [/^.*$/],
      "background:": [/^.*$/],
      "font-family": [/^.*$/],
      "font-weight": [
        /^bold$|^normal$|^bolder$|^lighter$|^\d{3}$|^\d{2}$|^\d{1}$/,
      ],
      "font-style": [/^normal$|^italic$|^oblique$/],
      "text-decoration": [
        /^none$|^underline$|^overline$|^line-through$|^blink$/,
      ],
      "text-transform": [/^none$|^capitalize$|^uppercase$|^lowercase$/],
      "text-decoration-color": [/^.*$/],
      "text-decoration-line": [
        /^none$|^underline$|^overline$|^line-through$|^blink$/,
      ],
      "text-decoration-style": [
        /^none$|^solid$|^double$|^dotted$|^dashed$|^wavy$/,
      ],
      "text-shadow": [/^.*$/],
      "text-overflow": [/^clip$|^ellipsis$/],
      "background-color": [/^.*$/],
      "font-size": [/^\d+(?:px|em|%)$/],
      "text-align": [/^left$|^right$|^center$|^justify$/],
      "margin-left": [/^\d+(?:px|em|%)$/], // Specific for margin-left
      "margin-right": [/^\d+(?:px|em|%)$/], // Specific for margin-right
      "*": [/^.*$/], // Allow all other styles
    },
  },
  allowedSchemes: ["http", "https", "ftp", "mailto"], // Optional: allow common URL schemes
  allowProtocolRelative: true, // Optional: allow protocol-relative URLs (e.g., //example.com)
};
/**
 * Sanitize Content
 * @param content any
 * @returns content any
 */
export const sanitizeContent = (content: any) => {
  if (typeof content === "string") {
    return sanitizeHtml(content, sanitizeConfig);
  }

  return content;
};

/**
 * Sanitize a Json Array
 * @param arrayOrObject Array or Object
 * @returns output Array or Object
 */
const sanitizeArrayObject = (arrayOrObject: any) => {
  const output = Array.isArray(arrayOrObject) ? [] : {};

  // loop for an array
  for (const key in arrayOrObject) {
    const item = arrayOrObject[key];
    if (typeof item === "object" && item instanceof FormData) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      output[key] = item;
    } else if (
      typeof item === "object" &&
      item !== null &&
      dayjs.isDayjs(item)
    ) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      output[key] = item;
    } else if (
      typeof item === "object" &&
      item !== null &&
      typeof item.getMonth === "function"
    ) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      output[key] = item;
    } else if (
      Array.isArray(item) ||
      (typeof item === "object" && item !== null)
    ) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      output[key] = sanitizeArrayObject(item);
    } else {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      output[key] = sanitizeContent(item);
    }
  }

  return output;
};

export const sanitizeData = (inputVal: any) => {
  try {
    if (typeof inputVal === "object" && inputVal instanceof FormData) {
      return inputVal;
    }

    if (
      Array.isArray(inputVal) ||
      (typeof inputVal === "object" && inputVal !== null)
    ) {
      return sanitizeArrayObject(inputVal);
    }

    return sanitizeContent(inputVal);
  } catch (e) {
    console.log("parse error", e);
  }
};

export const isRequestSuccessful = (code: number) => {
  return code >= 200 && code <= 204;
};

export const isEmptyObject = (obj = {}) => {
  for (const key in obj) {
    // eslint-disable-next-line no-prototype-builtins
    if (obj?.hasOwnProperty(key)) {
      return false;
    }
  }
  return true;
};
