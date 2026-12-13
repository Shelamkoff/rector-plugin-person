import type {} from './locale/keys.js'
/**
 * @typedef {Object} PersonV2Config
 * @property {(file:File,context:{signal:AbortSignal})=>Promise<{url:string}>} [uploadFile] Upload a person avatar image.
 * @property {Array<{test:RegExp|((url:string)=>boolean),type:string,icon?:string}>} [socialResolvers] Custom URL-to-social-type resolvers.
 * @property {boolean} [injectStyles=true] Whether to acquire the built-in Person styles.
 * @property {string} [css] Additional stylesheet URL acquired with the definition.
 */
/** Create an immutable Person block definition.\n * @param {PersonV2Config} [config] Consumer-owned configuration snapshotted by the factory.\n * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<any>}\n */
export function createPersonPlugin(config?: PersonV2Config): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<any>;
export type PersonV2Config = {
    /**
     * Upload a person avatar image.
     */
    uploadFile?: (file: File, context: {
        signal: AbortSignal;
    }) => Promise<{
        url: string;
    }>;
    /**
     * Custom URL-to-social-type resolvers.
     */
    socialResolvers?: Array<{
        test: RegExp | ((url: string) => boolean);
        type: string;
        icon?: string;
    }>;
    /**
     * Whether to acquire the built-in Person styles.
     */
    injectStyles?: boolean;
    /**
     * Additional stylesheet URL acquired with the definition.
     */
    css?: string;
};
