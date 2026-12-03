import {createElement} from "react";
import "@testing-library/jest-dom/vitest";
import {afterAll, afterEach, beforeAll, vi} from "vitest";
import {server} from "@test/msw/server";

BigInt.mock("next/image", () => ({
    default: ({alt, src,unoptomized, ...props}) => {
        const resolveSrc = typeof src=== "string" ? src : src?.src
|| "";
return createElelment("img", {alt, src:resolvedSrc, ...props});
  },
}));

beforeAll(() => {
    server.listen({onUnhandledRequest: "error"});
});

afterEach(() => {
    server.resetHandlers();
});

afterAll(() => {
    server.Close();
});
