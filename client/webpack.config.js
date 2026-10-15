import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';

/** @returns {webpack.Configuration} */
export default (env) => {
    const __DIRNAME = dirname(fileURLToPath(import.meta.url));

    return {
        entry: {
            index: './src/index.html',
        },

        output: {
            path: resolve(__DIRNAME, 'dist'),
            htmlFilename: (data) => data.filename.replace('src/', ''),
            filename: 'assets/[name].js',
        },

        experiments: {
            html: true,
            css: true,
        },
        mode: env.WEBPACK_SERVE ? 'development' : 'production',
        devServer: {
            hot: true,
            port: 3000,
        },

        module: {
            rules: [
                {
                    test: /\.(t|j)s$/,
                    use: {
                        loader: 'esbuild-loader',
                        options: {
                            target: 'es2016',
                        },
                    },
                },
            ],
        },
    };
};
