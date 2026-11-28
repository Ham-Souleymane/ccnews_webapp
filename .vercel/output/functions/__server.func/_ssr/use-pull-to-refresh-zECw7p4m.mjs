import { i as __toESM } from "../_runtime.mjs";
import { c as sfx } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-pull-to-refresh-zECw7p4m.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var REFRESH_THRESHOLD = 76;
var MIN_REFRESH_MS = 480;
function usePullToRefresh(selector, refresh, onRefreshingChange) {
	const [pullDistance, setPullDistance] = (0, import_react.useState)(0);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const [indicatorVisible, setIndicatorVisible] = (0, import_react.useState)(false);
	const startY = (0, import_react.useRef)(null);
	const distance = (0, import_react.useRef)(0);
	const settleTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const scroller = document.querySelector(selector);
		if (!scroller) return;
		const scheduleIndicatorHide = () => {
			if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
			settleTimer.current = window.setTimeout(() => {
				setIndicatorVisible(false);
				settleTimer.current = null;
			}, 220);
		};
		const reset = () => {
			startY.current = null;
			distance.current = 0;
			setPullDistance(0);
			scheduleIndicatorHide();
		};
		const onTouchStart = (event) => {
			if (scroller.scrollTop <= 0 && !refreshing) startY.current = event.touches[0]?.clientY ?? null;
		};
		const onTouchMove = (event) => {
			if (startY.current === null) return;
			if (scroller.scrollTop > 0) {
				reset();
				return;
			}
			const currentY = event.touches[0]?.clientY;
			if (currentY === void 0) return;
			const nextDistance = Math.max(0, currentY - startY.current);
			distance.current = Math.min(112, nextDistance);
			setPullDistance(distance.current);
			if (distance.current > 0) {
				if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
				setIndicatorVisible(true);
			}
			if (nextDistance > 8) event.preventDefault();
		};
		const onTouchEnd = () => {
			const shouldRefresh = distance.current >= REFRESH_THRESHOLD;
			startY.current = null;
			distance.current = 0;
			if (!shouldRefresh) {
				reset();
				return;
			}
			if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
			setIndicatorVisible(true);
			setRefreshing(true);
			onRefreshingChange?.(true);
			setPullDistance(REFRESH_THRESHOLD);
			sfx("bloom");
			const refreshStartedAt = Date.now();
			refresh().catch(() => void 0).finally(() => {
				const remaining = Math.max(0, MIN_REFRESH_MS - (Date.now() - refreshStartedAt));
				window.setTimeout(() => {
					setRefreshing(false);
					onRefreshingChange?.(false);
					setPullDistance(0);
					scheduleIndicatorHide();
				}, remaining);
			});
		};
		scroller.addEventListener("touchstart", onTouchStart, { passive: true });
		scroller.addEventListener("touchmove", onTouchMove, { passive: false });
		scroller.addEventListener("touchend", onTouchEnd, { passive: true });
		scroller.addEventListener("touchcancel", reset, { passive: true });
		return () => {
			scroller.removeEventListener("touchstart", onTouchStart);
			scroller.removeEventListener("touchmove", onTouchMove);
			scroller.removeEventListener("touchend", onTouchEnd);
			scroller.removeEventListener("touchcancel", reset);
			if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
		};
	}, [
		onRefreshingChange,
		refresh,
		refreshing,
		selector
	]);
	return {
		pullDistance,
		refreshing,
		indicatorVisible
	};
}
//#endregion
export { usePullToRefresh as t };
