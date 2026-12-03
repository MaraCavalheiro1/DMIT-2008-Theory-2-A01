import {defineConfig} from "vitest/config";
import react from "@vitejs/plugin-react";
import {transformationEsbuild} from "vite";
import {fileURLToPath, URL} from "node:url";

export default defineCongig({
    plguins:[
        {
        name: "treat-src-js-as-jsx",
        enforce: "pre",
        async transfomr(code, id){
            if(!/src[\ \/].*js/.test(id) || id.includes("node_modules")) {
                return null;
            }

            return transformationWithEsbuild(code, id, {
                loader: "jsx",
                jsx: "automatic",
            });
        },

        },
        react({
            include: /\.[jt]sx?$/,
        }),
    ],
    optimizeDeps: {
        esbuildOptions: {
            loader: {
                ".js": "jsx",
            },
        },
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta,url)),
        },
    },
    test: {
        environment: "jsdom",
        setupFiles: ["./src/test/setupTest.js"],
        globals: true,
        css: true,
        restoreMocks: true,
    },
});