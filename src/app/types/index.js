/**
 * @typedef {Object} Schedule
 * @property {string} id
 * @property {string} idolId
 * @property {string} title
 * @property {'comeback' | 'concert' | 'fanmeeting' | 'broadcast' | 'birthday' | 'other'} type
 * @property {Date} date
 * @property {string} [time]
 * @property {string} [location]
 * @property {string} [memo]
 * @property {string} [color]
 */

/**
 * @typedef {Object} Photo
 * @property {string} id
 * @property {string} url
 * @property {number} width
 * @property {number} height
 * @property {number} [x]
 * @property {number} [y]
 * @property {number} [rotation]
 * @property {number} [scale]
 * @property {number} [layer]
 * @property {Sticker[]} [stickers]
 * @property {string} [caption]
 */

/**
 * @typedef {Object} Sticker
 * @property {string} id
 * @property {'emoji' | 'text' | 'shape'} type
 * @property {string} content
 * @property {number} x
 * @property {number} y
 * @property {number} size
 * @property {number} [rotation]
 * @property {string} [color]
 */

/**
 * @typedef {Object} PhotoAlbum
 * @property {string} id
 * @property {string} title
 * @property {string} idolId
 * @property {string} coverImage
 * @property {Photo[]} photos
 * @property {Date} createdAt
 * @property {'grid' | 'masonry' | 'scrapbook'} layout
 */

/**
 * @typedef {Object} Idol
 * @property {string} id
 * @property {string} name
 * @property {string} [groupName]
 * @property {string} imageUrl
 * @property {string} color
 */

/**
 * @typedef {Object} Post
 * @property {string} id
 * @property {string} userId
 * @property {string} userName
 * @property {string} userAvatar
 * @property {Idol} idol
 * @property {'goods' | 'concert' | 'review' | 'general'} category
 * @property {string} title
 * @property {string} content
 * @property {string} [imageUrl]
 * @property {number} likes
 * @property {number} comments
 * @property {number} bookmarks
 * @property {boolean} isLiked
 * @property {boolean} isBookmarked
 * @property {Date} createdAt
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} userName
 * @property {string} handle
 * @property {string} avatar
 * @property {string} coverImage
 * @property {string} bio
 * @property {Idol[]} favoriteIdols
 * @property {number} followers
 * @property {number} following
 * @property {number} posts
 */

/**
 * @typedef {'light' | 'dark' | 'idol-color'} Theme
 */

/**
 * @typedef {'blog' | 'sns' | 'magazine'} Layout
 */

/**
 * @typedef {Object} Settings
 * @property {Theme} theme
 * @property {Layout} layout
 * @property {boolean} cardShadow
 * @property {'sm' | 'md' | 'lg'} borderRadius
 * @property {'default' | 'serif' | 'mono'} font
 */

