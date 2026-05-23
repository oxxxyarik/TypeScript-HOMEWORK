import * as vscode from 'vscode';
import markdownItContainer from 'markdown-it-container';

export function activate(context: vscode.ExtensionContext) {
    return {
        extendMarkdownIt(md: any) {
            // Контейнер Alert (:::alert)
            md.use(markdownItContainer, 'alert', {
                validate: () => true,
                render: (tokens: any, idx: number) => {
                    return tokens[idx].nesting === 1 ? '<div class="alert">' : '</div>';
                }
            });

            // Контейнер Spoiler (???spoiler)
            md.use(markdownItContainer, 'spoiler', {
                marker: '?',
                validate: () => true,
                render: (tokens: any, idx: number) => {
                    return tokens[idx].nesting === 1 ? 
                        '<div class="spoiler"><details><summary>Нажми, чтобы раскрыть</summary>' : 
                        '</details></div>';
                }
            });
            return md;
        }
    };
}