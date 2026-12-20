import { attach, Attach } from '@chemzqm/neovim';
type NeovimClient = ReturnType<typeof attach>;
interface IApp {
    refreshPage: (param: {
        bufnr: number | string;
        data: unknown;
    }) => void;
    closePage: (params: {
        bufnr: number | string;
    }) => void;
    closeAllPages: () => void;
    openBrowser: (params: {
        bufnr: number | string;
    }) => void;
}
interface IPlugin {
    init: (app: IApp) => void;
    nvim: NeovimClient;
}
export default function (options: Attach): IPlugin;
export {};
