import { fallback } from './resizer-sets'
import createResizerCallback from './resizeUrl'

/**
 * Avoids a bug where typeof does not suffice
 * @param  {any} maybeFunc
 * @returns {boolean}
 */
const isFunc = (maybeFunc) => {
  return maybeFunc && {}.toString.call(maybeFunc) === '[object Function]'
}

/**
 * @param  {{resizerSecret: string, resizerUrl: string, presets?: object}} options
 * @returns {function}
 */
const getCallBackFromOptions = () => {
  return createResizerCallback()
}

/**
 * ANS data
 * @param  {object} data
 * @param  {{ resizerSecret: string, resizerUrl: string} | function} optionsOrCallBack
 * @returns {object}
 */
export const addResizedUrls = (data, optionsOrCallBack) => {
  if (!optionsOrCallBack) {
    throw new Error('Must supply an options object or a callback')
  }

  const creditsSizes = notLodashGet(
    optionsOrCallBack,
    'presets.credits',
    fallback,
  )
  const contentElementsSizes = notLodashGet(
    optionsOrCallBack,
    'presets.contentElements',
    fallback,
  )
  const promoItemsSizes = notLodashGet(
    optionsOrCallBack,
    'presets.promoItems',
    fallback,
  )

  const getImageSizes = isFunc(optionsOrCallBack)
    ? optionsOrCallBack
    : getCallBackFromOptions(optionsOrCallBack)

  const getFocalPoint = (element) => {
    const additionalProperties = element.additional_properties || {}
    const focalPoint = additionalProperties.focal_point || {}
    const focalPointInline = element.focal_point || {}
    if (!focalPoint.min && !(focalPointInline.x && focalPointInline.y))
      return undefined
    const values = focalPoint.min
      ? focalPoint.min
      : [focalPointInline.x, focalPointInline.y]
    return values
  }

  const resizePromoItems = (promoItems) => {
    return Object.assign(
      {},
      ...Object.keys(promoItems).map((promoItemKey) => {
        const promoItem = promoItems[promoItemKey]
        return {
          [promoItemKey]: {
            ...promoItem,
            // Resize basic image url
            ...(promoItem.url && {
              resized_urls: getImageSizes({
                url: promoItem.url,
                width: promoItem.width,
                height: promoItem.height,
                focalPoint: getFocalPoint(promoItem),
                presets: promoItemsSizes,
              }),
            }),
            ...(promoItem.content_elements && {
              // eslint-disable-next-line no-use-before-define
              content_elements: resizeContentElements(
                promoItem.content_elements,
              ),
            }),
            // If promo_item has promo_items, resize images
            ...(promoItem.promo_items && {
              promo_items: resizePromoItems(promoItem.promo_items),
            }),
          },
        }
      }),
    )
  }

  const resizeContentElements = (contentElements) => {
    return contentElements.map((contentElement) => {
      return {
        ...contentElement,
        // If element is image, resize it
        ...(contentElement.type === 'image' &&
          contentElement.url && {
            resized_urls: getImageSizes({
              url: contentElement.url,
              width: contentElement.width,
              height: contentElement.height,
              focalPoint: getFocalPoint(contentElement),
              presets: contentElementsSizes,
            }),
          }),
        // If element contains promo_items, resize its images
        ...(contentElement.promo_items && {
          promo_items: resizePromoItems(contentElement.promo_items),
        }),
        // If element contains content_elements, resize its images
        ...(contentElement.content_elements && {
          content_elements: resizeContentElements(
            contentElement.content_elements,
          ),
        }),
      }
    })
  }

  const {
    credits: { by = [], ...creditAdditional } = {},
    content_elements: contentElements = [],
    promo_items: promoItems = {},
  } = data
  return {
    ...data,
    credits: {
      ...creditAdditional,
      by: by.map((byItem) => {
        if (byItem.image && byItem.image.url) {
          return {
            ...byItem,
            image: {
              ...byItem.image,
              resized_urls: getImageSizes({
                url: byItem.image.url,
                width: byItem.image.width,
                height: byItem.image.height,
                presets: creditsSizes,
              }),
            },
          }
        }
        return byItem
      }),
    },
    content_elements: resizeContentElements(contentElements),
    promo_items: resizePromoItems(promoItems),
  }
}

const notLodashGet = (obj, path, defValue) => {
  if (!path) return undefined;
  const pathArray = Array.isArray(path) ? path : path.match(/([^[.\]])+/g);
  const result = pathArray.reduce((prevObj, key) => {
    return prevObj && prevObj[key];
  }, obj);
  return result === undefined ? defValue : result;
};

