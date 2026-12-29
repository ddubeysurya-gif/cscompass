"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChapterSlug = getChapterSlug;
exports.getSectionSlug = getSectionSlug;
function slugify(value) {
    return value
        .toLowerCase()
        .trim()
        .replace(/&/g, " and ")
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}
function getChapterSlug(chapter) {
    if (chapter.slug) {
        return chapter.slug;
    }
    return `chapter-${chapter.number}-${slugify(chapter.title)}`;
}
function getSectionSlug(section) {
    if (section.slug) {
        return section.slug;
    }
    return `${String(section.number).replace(/\./g, "-")}-${slugify(section.title)}`;
}
