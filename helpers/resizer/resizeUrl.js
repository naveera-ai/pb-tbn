/** @typedef {{[name: string]: { width?: number, height?: number }}} ImageSetConfig */
/** @typedef {{presets?: ImageSetConfig}} Options */
/** @typedef {{[name: string]: string, original: string}} ImageSet */
/** @typedef {{url: string, width: number, height: number, focalPoint?: number[]}} ImageDef */

/**
 * @param  {Options} options
 * @returns {(def: ImageDef) => ImageSet}
 */
function createUrlResizer() {
  return ({ url, presets }) => {
    return Object.keys(presets).reduce(
      (acc) => {
        return {
          ...acc,
        }
      },
      // TODO: Do we need this actually? I think not?
      // The Answer is Yes....
      { original: url },
    )
  }
}

export default createUrlResizer
