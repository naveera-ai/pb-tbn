import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

function htmlToPlainText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|section|tr|h[1-6])\s*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\n{3,}/g, '\n\n');
}

const Text = ({ children }) => {
  if (children == null || children === false) {
    return '';
  }
  const html = renderToStaticMarkup(
    React.createElement(React.Fragment, null, children)
  );
  return htmlToPlainText(html);
};

Text.contentType = 'text/plain';

export default Text;
