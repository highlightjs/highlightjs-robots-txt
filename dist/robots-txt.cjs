/*! `robots-txt` grammar for Highlight.js */

'use strict';

/*
Language: robots.txt
Author: Thomas LÉVEIL <thomasleveil@gmail.com>
Description: language definition for robots.txt files
Category: config
*/

function grammar (hljs) {
  var HASH_COMMENT_MODE = hljs.COMMENT('#', '$');
  return {
    aliases: ['robotstxt', 'robots.txt'],
    case_insensitive: true,
    keywords: {
      $pattern: /[a-z-]+/,
      section: 'user-agent',
      built_in: 'allow disallow',
      keyword: 'crawl-delay sitemap'
    },
    contains: [
      HASH_COMMENT_MODE,
      hljs.NUMBER_MODE,
      {
        className: 'string',
        begin: /^[ \t]*(?:user-agent|(?:dis)?allow)[ \t]*:[ \t]*/,
        end: /$/,
        excludeBegin: true,
        relevance: 10,
        contains: [
          HASH_COMMENT_MODE
        ]
      },
      {
        className: 'string',
        begin: /^[ \t]*sitemap[ \t]*:[ \t]*/,
        end: /$/,
        excludeBegin: true,
        contains: [
          HASH_COMMENT_MODE
        ]
      }
    ],
    illegal: '<(?:!DOCTYPE\\s+)?html>'
  }
}

// Build input for the CJS pair — the CDN asset's contract in module form:
// register against the host's existing hljs global and export nothing.
// require() of the built asset therefore yields {} — exactly like
// evaluating the classic script-tag asset did.
hljs.registerLanguage("robots-txt", grammar);
