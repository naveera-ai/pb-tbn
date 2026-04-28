import React from 'react';

// Strip layout wrappers so text/plain bodies (e.g. ads.txt) are not HTML.
function textFromReactTree(node) {
  if (node == null || node === false) return '';
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(textFromReactTree).join('');
  }
  if (React.isValidElement(node)) {
    return textFromReactTree(node.props.children);
  }
  return '';
}

const Text = ({ children }) => textFromReactTree(children);

Text.contentType = 'text/plain';

export default Text;
