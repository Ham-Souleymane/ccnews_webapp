import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Profile } from "./Profile-CwlVtVW_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-Dz1FncVB.js
var import_jsx_runtime = require_jsx_runtime();
function ProfileRoute() {
	return useRouterState({ select: (s) => s.location.pathname !== "/profile" }) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Profile, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})] });
}
//#endregion
export { ProfileRoute as component };
