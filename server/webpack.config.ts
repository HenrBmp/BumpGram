import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type webpack from 'webpack';

export default (env: webpack.env): webpack.Configuration => {
    const __DIRNAME = dirname(fileURLToPath(import.meta.url));

    return {
        entry: './src/server.ts',
        output: {
            filename: '[name].js',
            path: resolve(__DIRNAME, 'dist'),
        },
        module: {
            rules: [
                {
                    test: /\.(t|j)s$/,
                    use: 'esbuild-loader',
                },
            ],
        },
    };
};
