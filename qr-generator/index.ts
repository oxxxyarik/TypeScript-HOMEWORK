import * as QRCode from 'qrcode';

async function main() {
    const args = process.argv.slice(2);
    const command = args[0];
    const text = args[1];

    if (command !== 'generate' || !text) {
        console.error('Ошибка: Укажите текст или ссылку');
        process.exit(1);
    }

    const sizeIndex = args.indexOf('--size');
    let marginSize = 4;

    if (sizeIndex !== -1 && args[sizeIndex + 1]) {
        const parsed = parseInt(String(args[sizeIndex + 1]), 10);
        if (!isNaN(parsed)) {
            marginSize = parsed;
        }
    }

    try {
        // Для терминала - type: 'terminal'
        const qrCodeAscii = await QRCode.toString(text, {
            type: 'terminal',
            errorCorrectionLevel: 'H',
            margin: marginSize,
            small: false
        });

        console.log(qrCodeAscii);
    } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : String(err);
        if (errorMessage.includes('too big')) {
            console.error('Ошибка: Текст слишком длинный.');
        } else {
            console.error('Ошибка при генерации:', errorMessage);
        }
        process.exit(1);
    }
}
// Для теста: npm start -- generate "I love TypeScript!" --size 4

main();