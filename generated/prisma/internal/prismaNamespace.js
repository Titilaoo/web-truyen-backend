"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.user_statusOrderByRelevanceFieldEnum = exports.user_rolesOrderByRelevanceFieldEnum = exports.notificationsOrderByRelevanceFieldEnum = exports.commentsOrderByRelevanceFieldEnum = exports.ratingsOrderByRelevanceFieldEnum = exports.bookmarksOrderByRelevanceFieldEnum = exports.history_readingOrderByRelevanceFieldEnum = exports.refresh_tokensOrderByRelevanceFieldEnum = exports.usersOrderByRelevanceFieldEnum = exports.story_genresOrderByRelevanceFieldEnum = exports.storiesOrderByRelevanceFieldEnum = exports.genresOrderByRelevanceFieldEnum = exports.chaptersOrderByRelevanceFieldEnum = exports.NullsOrder = exports.QueryMode = exports.JsonNullValueFilter = exports.JsonNullValueInput = exports.SortOrder = exports.User_statusScalarFieldEnum = exports.User_rolesScalarFieldEnum = exports.NotificationsScalarFieldEnum = exports.CommentsScalarFieldEnum = exports.RatingsScalarFieldEnum = exports.BookmarksScalarFieldEnum = exports.History_readingScalarFieldEnum = exports.Refresh_tokensScalarFieldEnum = exports.UsersScalarFieldEnum = exports.Story_genresScalarFieldEnum = exports.StoriesScalarFieldEnum = exports.GenresScalarFieldEnum = exports.ChaptersScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
exports.defineExtension = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.10.0",
    engine: "0edf323efd1d98336f3f0a68684b56f689b900d3"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    chapters: 'chapters',
    genres: 'genres',
    stories: 'stories',
    story_genres: 'story_genres',
    users: 'users',
    refresh_tokens: 'refresh_tokens',
    history_reading: 'history_reading',
    bookmarks: 'bookmarks',
    ratings: 'ratings',
    comments: 'comments',
    notifications: 'notifications',
    user_roles: 'user_roles',
    user_status: 'user_status'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.ChaptersScalarFieldEnum = {
    id: 'id',
    story_id: 'story_id',
    number: 'number',
    title: 'title',
    pages: 'pages',
    created_at: 'created_at',
    last_updated: 'last_updated',
    content: 'content'
};
exports.GenresScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug'
};
exports.StoriesScalarFieldEnum = {
    id: 'id',
    slug: 'slug',
    title: 'title',
    summary: 'summary',
    cover: 'cover',
    author: 'author',
    status: 'status',
    rating: 'rating',
    total_views: 'total_views',
    bookmark_count: 'bookmark_count',
    total_chapters: 'total_chapters',
    created_at: 'created_at',
    last_updated: 'last_updated',
    alternative_title: 'alternative_title',
    story_type: 'story_type',
    rating_average: 'rating_average'
};
exports.Story_genresScalarFieldEnum = {
    id: 'id',
    story_id: 'story_id',
    genre_id: 'genre_id'
};
exports.UsersScalarFieldEnum = {
    idUser: 'idUser',
    userName: 'userName',
    email: 'email',
    avatar: 'avatar',
    create_at: 'create_at',
    last_update: 'last_update',
    password: 'password',
    role_id: 'role_id',
    status_id: 'status_id'
};
exports.Refresh_tokensScalarFieldEnum = {
    id: 'id',
    token_hash: 'token_hash',
    user_id: 'user_id',
    expires_at: 'expires_at',
    revoked_at: 'revoked_at',
    created_at: 'created_at'
};
exports.History_readingScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    story_id: 'story_id',
    chapter_id: 'chapter_id',
    last_read_at: 'last_read_at'
};
exports.BookmarksScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    created_at: 'created_at',
    last_updated: 'last_updated',
    story_id: 'story_id'
};
exports.RatingsScalarFieldEnum = {
    id: 'id',
    score: 'score',
    created_at: 'created_at',
    last_updated: 'last_updated',
    user_id: 'user_id',
    story_id: 'story_id'
};
exports.CommentsScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    story_id: 'story_id',
    parent_id: 'parent_id',
    content: 'content',
    created_at: 'created_at'
};
exports.NotificationsScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    source_user_id: 'source_user_id',
    type: 'type',
    title: 'title',
    message: 'message',
    is_read: 'is_read',
    created_at: 'created_at',
    related_id: 'related_id',
    story_id: 'story_id',
    chapter_id: 'chapter_id',
    comment_id: 'comment_id'
};
exports.User_rolesScalarFieldEnum = {
    id: 'id',
    name: 'name'
};
exports.User_statusScalarFieldEnum = {
    id: 'id',
    name: 'name'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.JsonNullValueInput = {
    JsonNull: exports.JsonNull
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.chaptersOrderByRelevanceFieldEnum = {
    id: 'id',
    story_id: 'story_id',
    title: 'title',
    content: 'content'
};
exports.genresOrderByRelevanceFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug'
};
exports.storiesOrderByRelevanceFieldEnum = {
    id: 'id',
    slug: 'slug',
    title: 'title',
    summary: 'summary',
    cover: 'cover',
    author: 'author',
    alternative_title: 'alternative_title'
};
exports.story_genresOrderByRelevanceFieldEnum = {
    id: 'id',
    story_id: 'story_id',
    genre_id: 'genre_id'
};
exports.usersOrderByRelevanceFieldEnum = {
    userName: 'userName',
    email: 'email',
    avatar: 'avatar',
    password: 'password',
    role_id: 'role_id',
    status_id: 'status_id'
};
exports.refresh_tokensOrderByRelevanceFieldEnum = {
    id: 'id',
    token_hash: 'token_hash'
};
exports.history_readingOrderByRelevanceFieldEnum = {
    id: 'id',
    story_id: 'story_id',
    chapter_id: 'chapter_id'
};
exports.bookmarksOrderByRelevanceFieldEnum = {
    id: 'id',
    story_id: 'story_id'
};
exports.ratingsOrderByRelevanceFieldEnum = {
    id: 'id',
    story_id: 'story_id'
};
exports.commentsOrderByRelevanceFieldEnum = {
    id: 'id',
    story_id: 'story_id',
    parent_id: 'parent_id',
    content: 'content'
};
exports.notificationsOrderByRelevanceFieldEnum = {
    id: 'id',
    title: 'title',
    message: 'message',
    related_id: 'related_id',
    story_id: 'story_id',
    chapter_id: 'chapter_id',
    comment_id: 'comment_id'
};
exports.user_rolesOrderByRelevanceFieldEnum = {
    id: 'id'
};
exports.user_statusOrderByRelevanceFieldEnum = {
    id: 'id'
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map