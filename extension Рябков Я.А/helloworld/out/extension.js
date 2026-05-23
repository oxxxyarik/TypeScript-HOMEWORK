"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
const markdown_it_container_1 = __importDefault(require("markdown-it-container"));
function activate(context) {
    return {
        extendMarkdownIt(md) {
            // Контейнер Alert (:::alert)
            md.use(markdown_it_container_1.default, 'alert', {
                validate: () => true,
                render: (tokens, idx) => {
                    return tokens[idx].nesting === 1 ? '<div class="alert">' : '</div>';
                }
            });
            // Контейнер Spoiler (???spoiler)
            md.use(markdown_it_container_1.default, 'spoiler', {
                marker: '?',
                validate: () => true,
                render: (tokens, idx) => {
                    return tokens[idx].nesting === 1 ?
                        '<div class="spoiler"><details><summary>Нажми, чтобы раскрыть</summary>' :
                        '</details></div>';
                }
            });
            return md;
        }
    };
}
//# sourceMappingURL=extension.js.map