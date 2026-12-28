/*! `robots-txt` grammar built and tested with Highlight.js 11.13.0 */

/*
Language: robots.txt
Author: Thomas LÉVEIL <thomasleveil@gmail.com>
Description: language definition for robots.txt files
Category: config
*/

function robotsTxt (hljs) {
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

export { robotsTxt as default };
