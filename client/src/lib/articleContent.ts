/**
 * Article body normalisation lives in `shared/` because both the React pages and
 * the server-rendered fallback must apply the exact same rules. This module is a
 * re-export kept so existing imports keep resolving.
 */
export { prepareArticleMarkdown } from "@shared/articleContent";
