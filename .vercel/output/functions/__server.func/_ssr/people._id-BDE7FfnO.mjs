import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Route$1 } from "./router-BiBpQTIU.mjs";
import { t as Profile } from "./Profile-CwlVtVW_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/people._id-BDE7FfnO.js
var import_jsx_runtime = require_jsx_runtime();
function PersonPage() {
	const { id } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Profile, { id });
}
//#endregion
export { PersonPage as component };
