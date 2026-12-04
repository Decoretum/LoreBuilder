import { NavigateFunction } from "react-router";

export default function GoBack(path: string, nav: NavigateFunction) {
    if (path === "/HomeLoginSuccess") nav("/", { state: { loginSuccess: true } })
    else nav(path);
}