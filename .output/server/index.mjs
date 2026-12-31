globalThis.__nitro_main__ = import.meta.url;
import { a as redirect$1, c as NodeResponse, i as defineLazyEventHandler, l as serve, n as HTTPError, o as toEventHandler, r as defineHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { a as withoutBase, i as withQuery, n as joinURL, o as withoutTrailingSlash, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { existsSync, promises, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
// node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
var redirect = ((m) => function redirectRouteRule(event) {
	let target = m.options?.to;
	if (!target) return;
	if (target.endsWith("/**")) {
		let targetPath = event.url.pathname + event.url.search;
		const strpBase = m.options._redirectStripBase;
		if (strpBase) {
			if (!isPathInScope(event.url.pathname, strpBase)) throw new HTTPError({ status: 400 });
			targetPath = withoutBase(targetPath, strpBase);
		} else if (targetPath.startsWith("//")) targetPath = targetPath.replace(/^\/+/, "/");
		target = joinURL(target.slice(0, -3), targetPath);
	} else if (event.url.search) target = withQuery(target, Object.fromEntries(event.url.searchParams));
	return redirect$1(target, m.options?.status);
});
function isPathInScope(pathname, base) {
	let canonical;
	try {
		const pre = pathname.replace(/%2f/gi, "/").replace(/%5c/gi, "\\");
		canonical = new URL(pre, "http://_").pathname;
	} catch {
		return false;
	}
	return !base || canonical === base || canonical.startsWith(base + "/");
}
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/android-chrome-192.png": {
		"type": "image/png",
		"etag": "\"3ac1-MqO60yy+U+zoK0YGRWx5NH7L2c4\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 15041,
		"path": "../public/android-chrome-192.png"
	},
	"/android-chrome-512.png": {
		"type": "image/png",
		"etag": "\"aabc-1Z32Jnpo2FVTQl9QBtHcNI8W2Wg\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 43708,
		"path": "../public/android-chrome-512.png"
	},
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"2f35-G4elOvZH7UN3PmpKHpx0c2FP6Qk\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 12085,
		"path": "../public/apple-touch-icon.png"
	},
	"/favicon-16.png": {
		"type": "image/png",
		"etag": "\"2f7-of+Cf6k1gU8J3Wv15nhNTukxNkA\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 759,
		"path": "../public/favicon-16.png"
	},
	"/favicon-32.png": {
		"type": "image/png",
		"etag": "\"761-vC/4AO/d3xEAkn+Tx4uSUW5vsiU\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 1889,
		"path": "../public/favicon-32.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"1714-3c7MF53eGh1SebASOgVQBwMUHcE\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 5908,
		"path": "../public/favicon.ico"
	},
	"/googled654f10d88eb6049.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"36-jlm+QGGsHFIMl58XvVh3bE09o1k\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 54,
		"path": "../public/googled654f10d88eb6049.html"
	},
	"/llms.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"793-KcYXYxm64W78a//pM+wwNkPGZhE\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 1939,
		"path": "../public/llms.txt"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"6f-6nZZ84CCHqMzEjJ0Ac+ZwdvzW18\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 111,
		"path": "../public/robots.txt"
	},
	"/site.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"1d7-Wn901BJdJXf3bcrU9RU4kzXGmWI\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 471,
		"path": "../public/site.webmanifest"
	},
	"/og.jpg": {
		"type": "image/jpeg",
		"etag": "\"d831-+tBR7wKUwqAELhqaebA/H1ilugI\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 55345,
		"path": "../public/og.jpg"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"42e-p5nH8fh1DXwZ1NRiV16XTs/S2Z8\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 1070,
		"path": "../public/sitemap.xml"
	},
	"/.htaccess": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"147-znrH5uR0Ir2G3zFuTe7Zg5S5/Ng\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 327,
		"path": "../public/.htaccess"
	},
	"/__grok/icon-180.png": {
		"type": "image/png",
		"etag": "\"834-Xk8vfS0DTFn7ggtkfEduWTcNWGE\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 2100,
		"path": "../public/__grok/icon-180.png"
	},
	"/assets/about-tUW6yVIg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"531-zcYkxVrLcdspLDmd9QXrjT8aNjk\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 1329,
		"path": "../public/assets/about-tUW6yVIg.js"
	},
	"/assets/booking-cancellation-BwbNv7iX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a6-lVXcbKTEfhB/9hyyNhAzUZjLq+s\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 166,
		"path": "../public/assets/booking-cancellation-BwbNv7iX.js"
	},
	"/assets/ceramic-coating-DOhixrSK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a6-K2Cp6lQCuf0WYyEk1/7ZzSlXA/0\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 166,
		"path": "../public/assets/ceramic-coating-DOhixrSK.js"
	},
	"/assets/legal-page-CvmgBRXo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5aa-ciedRx3M0WGYecrD1zLAp74RwbU\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 1450,
		"path": "../public/assets/legal-page-CvmgBRXo.js"
	},
	"/assets/policies-DLxUteTN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a6-GHVGGnBuTIbV+8LfkFyfYW5fx0c\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 166,
		"path": "../public/assets/policies-DLxUteTN.js"
	},
	"/assets/contact-DSRpr4Lf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"670-c47BkaOSS6aHzadxMNYGla/f+Z0\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 1648,
		"path": "../public/assets/contact-DSRpr4Lf.js"
	},
	"/assets/privacy-BouKL042.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a6-qgNPtxhlioVh0CYEwtqk8eLPIWc\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 166,
		"path": "../public/assets/privacy-BouKL042.js"
	},
	"/assets/service-satisfaction-DDaCzhpm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a1-RTI8J/qgN58JN2knhjT8LBAN8I0\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 161,
		"path": "../public/assets/service-satisfaction-DDaCzhpm.js"
	},
	"/assets/routes-DLng6ZzK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"567d-6+vnsrz4IH8OUQKWZqEcsQvtjoQ\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 22141,
		"path": "../public/assets/routes-DLng6ZzK.js"
	},
	"/assets/site-chrome-DjJcimr9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d3f-zAw1dVuspMr+Y2IeIL626/dUpm4\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 11583,
		"path": "../public/assets/site-chrome-DjJcimr9.js"
	},
	"/assets/index-RDrdwY5-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c4a1-+Gtz9kciO3UD9cCiLjwVHNCfpgk\"",
		"mtime": "2026-12-31T00:14:59.946Z",
		"size": 509089,
		"path": "../public/assets/index-RDrdwY5-.js"
	},
	"/assets/styles-ktDVsXUk.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"8d86-US3AdFnoroVyN3y0XYfyX87OhzI\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 36230,
		"path": "../public/assets/styles-ktDVsXUk.css"
	},
	"/assets/terms-BK1Zelo4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a6-iyJ5b4Yh1X6xFm8fw3Ga5uLMnMY\"",
		"mtime": "2026-12-31T00:14:59.950Z",
		"size": 166,
		"path": "../public/assets/terms-BK1Zelo4.js"
	},
	"/brand/logo-og.png": {
		"type": "image/png",
		"etag": "\"cffb-X0raFFtsOsWmC2pDQmkysJOIwps\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 53243,
		"path": "../public/brand/logo-og.png"
	},
	"/brand/logo.png": {
		"type": "image/png",
		"etag": "\"c5dc-dVEP5d6vX8nHaTGdnXkahv9DEiY\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 50652,
		"path": "../public/brand/logo.png"
	},
	"/brand/logo-mark.png": {
		"type": "image/png",
		"etag": "\"c5dc-dVEP5d6vX8nHaTGdnXkahv9DEiY\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 50652,
		"path": "../public/brand/logo-mark.png"
	},
	"/brand/logo.webp": {
		"type": "image/webp",
		"etag": "\"1f00-QvQcoD1DV1bMUJmiusLRPerkVAg\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 7936,
		"path": "../public/brand/logo.webp"
	},
	"/media/armor-shine.jpg": {
		"type": "image/jpeg",
		"etag": "\"64b45-/kSnBiBiZXKzrK4SJP0rcP5W2J4\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 412485,
		"path": "../public/media/armor-shine.jpg"
	},
	"/media/cabin-comfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"79ec7-FWV6EykdvId1K+WonbHxtG6O4iY\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 499399,
		"path": "../public/media/cabin-comfort.jpg"
	},
	"/media/ceramic.jpg": {
		"type": "image/jpeg",
		"etag": "\"38e4c-fTAWehyulT2m4RCm/y1yzw4svhQ\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 233036,
		"path": "../public/media/ceramic.jpg"
	},
	"/media/cybertruck.jpg": {
		"type": "image/jpeg",
		"etag": "\"59053-OyfegkoBwFVtLinDSi1JHl9JJQc\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 364627,
		"path": "../public/media/cybertruck.jpg"
	},
	"/media/hero-poster.jpg": {
		"type": "image/jpeg",
		"etag": "\"3c24b-0X22SpQngrrNeadRq/WQ7pi1Bfc\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 246347,
		"path": "../public/media/hero-poster.jpg"
	},
	"/media/rhino-refresh.jpg": {
		"type": "image/jpeg",
		"etag": "\"761fe-w5UU7OcfckEjAR1DYfcCEIN/9xI\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 483838,
		"path": "../public/media/rhino-refresh.jpg"
	},
	"/__grok/install/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a3d-VUsWOMAheo1/P30EqU5qaIkyvIQ\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 6717,
		"path": "../public/__grok/install/styles.css"
	},
	"/.well-known/mcp/server-card.json": {
		"type": "application/json",
		"etag": "\"60b-Bz7bdltgf6EwYKXSR6p1FbN37lk\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 1547,
		"path": "../public/.well-known/mcp/server-card.json"
	},
	"/media/areas/chesapeake.jpg": {
		"type": "image/jpeg",
		"etag": "\"1beda-Laxkhov6c+Em8/BGUpzKcPDcUow\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 114394,
		"path": "../public/media/areas/chesapeake.jpg"
	},
	"/media/areas/hampton.jpeg": {
		"type": "image/jpeg",
		"etag": "\"687f-tzfGjMPMDeOHVhM4nHNcDW+1QIg\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 26751,
		"path": "../public/media/areas/hampton.jpeg"
	},
	"/media/areas/norfolk.jpeg": {
		"type": "image/jpeg",
		"etag": "\"a47c-VYV7o+lKpLAjsqJMvu0FY3DtbzE\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 42108,
		"path": "../public/media/areas/norfolk.jpeg"
	},
	"/media/areas/portsmouth.jpeg": {
		"type": "image/jpeg",
		"etag": "\"afa3-cdCw6pdjZDMjMYMDjnG3sp6mIRo\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 44963,
		"path": "../public/media/areas/portsmouth.jpeg"
	},
	"/media/areas/vet-owned.png": {
		"type": "image/png",
		"etag": "\"6b31-3KNJ7KgK+I2N/CUJhbpCLMSvnv0\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 27441,
		"path": "../public/media/areas/vet-owned.png"
	},
	"/media/areas/north-carolina.jpeg": {
		"type": "image/jpeg",
		"etag": "\"15b5d-Vw5g9+DZg8vtiL6yorJuqjxi++U\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 88925,
		"path": "../public/media/areas/north-carolina.jpeg"
	},
	"/media/interior.jpg": {
		"type": "image/jpeg",
		"etag": "\"a3e35-O47d24BjAhkMabL6qgaoGl08xf0\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 671285,
		"path": "../public/media/interior.jpg"
	},
	"/media/rhino-recharge.jpg": {
		"type": "image/jpeg",
		"etag": "\"9b0ea-6NpdaX4w/8xSriircL5ev+C96F8\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 635114,
		"path": "../public/media/rhino-recharge.jpg"
	},
	"/media/rhino-reset.jpg": {
		"type": "image/jpeg",
		"etag": "\"92ce1-Fhy550EizujL+qTv5OFG0db/pZs\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 601313,
		"path": "../public/media/rhino-reset.jpg"
	},
	"/media/areas/virginia-beach.webp": {
		"type": "image/webp",
		"etag": "\"fce6-diUo9Ge46WYIjTOe0rXsI3RfvZc\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 64742,
		"path": "../public/media/areas/virginia-beach.webp"
	},
	"/media/areas/vet.jpg": {
		"type": "image/jpeg",
		"etag": "\"281b0-/F3NUebawdL0fcWiq0BUn/IGZ74\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 164272,
		"path": "../public/media/areas/vet.jpg"
	},
	"/media/work/acura.webp": {
		"type": "image/webp",
		"etag": "\"59b4a-eAV+UO3FwLaRkRKJW/S0cHwxt10\"",
		"mtime": "2026-12-31T00:15:00.277Z",
		"size": 367434,
		"path": "../public/media/work/acura.webp"
	},
	"/media/work/corvette-silver.webp": {
		"type": "image/webp",
		"etag": "\"39ec4-Q6Sg41OGQXSoRZDhuCezehO/GT8\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 237252,
		"path": "../public/media/work/corvette-silver.webp"
	},
	"/media/work/ford-interior.webp": {
		"type": "image/webp",
		"etag": "\"22190-UXDx5IN/UQiRpdK56TICvqQB/OA\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 139664,
		"path": "../public/media/work/ford-interior.webp"
	},
	"/media/work/f150.webp": {
		"type": "image/webp",
		"etag": "\"2ebda-x+Nq7Q0FF3o/sQ0g8plI5F5zDGI\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 191450,
		"path": "../public/media/work/f150.webp"
	},
	"/media/work/corvette-black.webp": {
		"type": "image/webp",
		"etag": "\"3459e-EpEgBtn7IMkc6IlmVFf88aQcuBU\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 214430,
		"path": "../public/media/work/corvette-black.webp"
	},
	"/media/work/explorer-interior.webp": {
		"type": "image/webp",
		"etag": "\"35e4a-fellSHhpGuZ+w/yxwM810kpfivM\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 220746,
		"path": "../public/media/work/explorer-interior.webp"
	},
	"/media/work/ram-blue.webp": {
		"type": "image/webp",
		"etag": "\"27ab2-rztP014yBwQ8WIEaevvMiowfJ1s\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 162482,
		"path": "../public/media/work/ram-blue.webp"
	},
	"/media/work/ram-red.webp": {
		"type": "image/webp",
		"etag": "\"4f72e-k92IEuzK83m63q5aqChw+Pkoxew\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 325422,
		"path": "../public/media/work/ram-red.webp"
	},
	"/media/work/ram-white.webp": {
		"type": "image/webp",
		"etag": "\"41f5a-qJ3/OFM9yh8nXkbCYTnasTvkOOc\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 270170,
		"path": "../public/media/work/ram-white.webp"
	},
	"/media/work/silverado.webp": {
		"type": "image/webp",
		"etag": "\"366fa-3w4sMh9B6DC0YiAyg9m1NCuzY3U\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 222970,
		"path": "../public/media/work/silverado.webp"
	},
	"/media/work/lucid.webp": {
		"type": "image/webp",
		"etag": "\"62f14-1jFKY/mynal7jm6Q+OyegaEYooM\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 405268,
		"path": "../public/media/work/lucid.webp"
	},
	"/media/work/subaru-front.webp": {
		"type": "image/webp",
		"etag": "\"2af22-civEJdnmz44YTduIQEbBP5UGK7I\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 175906,
		"path": "../public/media/work/subaru-front.webp"
	},
	"/media/work/subaru-rear.webp": {
		"type": "image/webp",
		"etag": "\"1627e-GH9shIviEeDTIosAEKXkZZlCks0\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 90750,
		"path": "../public/media/work/subaru-rear.webp"
	},
	"/media/work/toyota-interior.webp": {
		"type": "image/webp",
		"etag": "\"1a114-NB/1ZuH9Njdu/gr+JVwcYAy04Rc\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 106772,
		"path": "../public/media/work/toyota-interior.webp"
	},
	"/media/work/toyota.webp": {
		"type": "image/webp",
		"etag": "\"306cc-yJ7xL78tX++4y1cJhUcaUNDGu+c\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 198348,
		"path": "../public/media/work/toyota.webp"
	},
	"/media/work/urus.webp": {
		"type": "image/webp",
		"etag": "\"61018-Gv5XSGSG6fnFnLEYeEpCHZZqUA4\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 397336,
		"path": "../public/media/work/urus.webp"
	},
	"/media/work/volvo.webp": {
		"type": "image/webp",
		"etag": "\"36156-2108JxGXGL5+Bdz5A77SWnWSPjY\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 221526,
		"path": "../public/media/work/volvo.webp"
	},
	"/__grok/install/assets/homescreen/glass-puzzle.svg": {
		"type": "image/svg+xml",
		"etag": "\"713-AP2wG8KChAGjse1Fn+f/+vDN+sQ\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 1811,
		"path": "../public/__grok/install/assets/homescreen/glass-puzzle.svg"
	},
	"/__grok/install/assets/homescreen/glass-share.svg": {
		"type": "image/svg+xml",
		"etag": "\"954-jb3ATcKjqgMOYrA/4w1v21j0Jvg\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 2388,
		"path": "../public/__grok/install/assets/homescreen/glass-share.svg"
	},
	"/__grok/install/assets/homescreen/logo-grok.svg": {
		"type": "image/svg+xml",
		"etag": "\"423-5mXO+yh9KW40jM3to5JlWPhxNK8\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 1059,
		"path": "../public/__grok/install/assets/homescreen/logo-grok.svg"
	},
	"/__grok/install/assets/homescreen/ob-ipad.png": {
		"type": "image/png",
		"etag": "\"18dd3-wlRwrpmBImStuiu+4poVz7ANin4\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 101843,
		"path": "../public/__grok/install/assets/homescreen/ob-ipad.png"
	},
	"/media/hero-bg.webm": {
		"type": "video/webm",
		"etag": "\"360ec3-Dyw//S7g9F5A5HWD6TsUWvfYgjI\"",
		"mtime": "2026-12-31T00:15:00.285Z",
		"size": 3542723,
		"path": "../public/media/hero-bg.webm"
	},
	"/__grok/install/assets/homescreen/ob-phone.png": {
		"type": "image/png",
		"etag": "\"194bc-oZradWHIHO68q2glHU0Gk5ttpWA\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 103612,
		"path": "../public/__grok/install/assets/homescreen/ob-phone.png"
	},
	"/__grok/install/assets/homescreen/plus.svg": {
		"type": "image/svg+xml",
		"etag": "\"961-sSBPunx/13vbMNAlPxb7UeO3l3A\"",
		"mtime": "2026-12-31T00:15:00.289Z",
		"size": 2401,
		"path": "../public/__grok/install/assets/homescreen/plus.svg"
	},
	"/media/hero-bg.mp4": {
		"type": "video/mp4",
		"etag": "\"660c92-tBMh2aD2AwSOE6O13rMeK7QYHGE\"",
		"mtime": "2026-12-31T00:15:00.281Z",
		"size": 6687890,
		"path": "../public/media/hero-bg.mp4"
	}
};
// #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
// #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
// node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
// scripts/agent-content.mjs
var SITE = "https://rhinoridesllc.com";
var business = {
	name: "Rhino Rides LLC",
	phone: "757.276.1298",
	phoneTel: "tel:+17572761298",
	email: "rhinoridesllc@gmail.com",
	hours: "Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm.",
	address: "2811 Number 10 Lane, Chesapeake, VA 23323",
	areas: "Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina",
	tagline: "Detailed. Convenient. Professional."
};
var packages = [
	{
		id: "recharge",
		name: "Rhino Recharge",
		subtitle: "Exterior Ceramic Coating",
		prices: {
			small: 790,
			medium: 890,
			large: 1040,
			xl: 1190
		},
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442767/new"
	},
	{
		id: "reset",
		name: "Rhino Reset",
		subtitle: "Complete Interior & Exterior",
		prices: {
			small: 290,
			medium: 340,
			large: 390,
			xl: 440
		},
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442766/new"
	},
	{
		id: "armor",
		name: "Armor Shine",
		subtitle: "Exterior-Only",
		prices: {
			small: 170,
			medium: 190,
			large: 210,
			xl: 230
		},
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442772/new"
	},
	{
		id: "cabin",
		name: "Cabin Comfort",
		subtitle: "Interior-Only",
		prices: {
			small: 170,
			medium: 190,
			large: 210,
			xl: 230
		},
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442779/new"
	},
	{
		id: "refresh",
		name: "Rhino Refresh",
		subtitle: "Interior & Exterior Maintenance",
		prices: {
			small: 150,
			medium: 165,
			large: 185,
			xl: 200
		},
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5443180/new"
	}
];
var toolDefs = [
	{
		name: "get_business_info",
		description: "Phone, email, hours, and service area for Rhino Rides.",
		inputSchema: {
			type: "object",
			properties: {},
			additionalProperties: false
		}
	},
	{
		name: "list_packages",
		description: "List detailing packages and the price for a vehicle size.",
		inputSchema: {
			type: "object",
			properties: { size: {
				type: "string",
				enum: [
					"small",
					"medium",
					"large",
					"xl"
				]
			} },
			additionalProperties: false
		}
	},
	{
		name: "get_booking_link",
		description: "Booking URL for a package id: recharge, reset, armor, cabin, or refresh.",
		inputSchema: {
			type: "object",
			properties: { packageId: { type: "string" } },
			required: ["packageId"],
			additionalProperties: false
		}
	}
];
var serverCard = {
	$schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
	name: "Rhino Rides",
	version: "1.0.0",
	endpoint: `${SITE}/mcp`,
	protocolVersion: "2025-06-18",
	serverInfo: {
		name: "rhino-rides",
		title: "Rhino Rides",
		version: "1.0.0"
	},
	description: "Packages, prices, hours, and booking links for Rhino Rides mobile auto detailing.",
	documentationUrl: `${SITE}/llms.txt`,
	transport: {
		type: "streamable-http",
		endpoint: `${SITE}/mcp`
	},
	capabilities: { tools: { listChanged: false } },
	tools: toolDefs
};
/** @param {{ prices: { small: number, medium: number, large: number, xl: number } }} pkg */
function pricesLine(pkg) {
	return `Small $${pkg.prices.small}, Medium $${pkg.prices.medium}, Large $${pkg.prices.large}, Extra Large $${pkg.prices.xl}`;
}
/** @param {string} pathname */
function markdownFor(pathname) {
	const path = pathname.replace(/\/$/, "") || "/";
	const links = `- [Home](${SITE}/): packages and prices
- [About](${SITE}/about): who we are
- [Contact](${SITE}/contact): phone, email, and hours
- [Terms](${SITE}/terms): terms of service
- [Policies](${SITE}/policies): all policies
- [Booking & Cancellation Policy](${SITE}/policies/booking-cancellation)
- [Service & Satisfaction Policy](${SITE}/policies/service-satisfaction)
- [Ceramic Coating Warranty & Aftercare](${SITE}/policies/ceramic-coating)
- [Privacy Policy](${SITE}/policies/privacy)`;
	if (path === "/about") return `# About Rhino Rides

${business.tagline}

Rhino Rides LLC is a veteran-owned mobile auto detailing company in Chesapeake, Virginia. We come to the driveway, the work lot, or an apartment. Customers can also drop a car at our garage in Chesapeake and get a shuttle both ways.

Service area: ${business.areas}.

${links}
`;
	if (path === "/contact") return `# Contact Rhino Rides

- Phone: [${business.phone}](${business.phoneTel})
- Email: [${business.email}](mailto:${business.email})
- Hours: ${business.hours}
- Address: ${business.address}

${links}
`;
	if (path === "/terms") return `# Terms of Service

*Last updated: December 28, 2026*

These Terms of Service apply when you book or receive services from Rhino Rides LLC ("Rhino Rides," "we," "us"). By booking with us, online, by phone, or by message, you agree to these terms and to the policies linked below. Please read them before your appointment.

## 1. Who we are

Rhino Rides LLC is a veteran-owned mobile auto detailing and ceramic coating business based in Chesapeake, Virginia. We serve Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina. We come to your driveway, work lot, or apartment lot. You can also drop your vehicle off at our garage in Chesapeake.

## 2. Our policies

These policies are part of these terms:

- [Booking & Cancellation Policy](${SITE}/policies/booking-cancellation): booking, pricing and upcharges, payment, cancellations, rescheduling, no-shows, weather, drop-off and shuttle service, discounts, and Rhino Refresh eligibility.
- [Service & Satisfaction Policy](${SITE}/policies/service-satisfaction): preparing your vehicle, personal belongings, inspection and pre-existing damage, our satisfaction promise, and photos.
- [Ceramic Coating Warranty & Aftercare](${SITE}/policies/ceramic-coating): what a ceramic coating does and does not do, and how to care for it.
- [Privacy Policy](${SITE}/policies/privacy): what information we collect, how we use it, and how to opt out of texts and emails.

## 3. Booking and services

Booking requests are made through our online request forms, by phone, or by email. A request is not confirmed until we confirm it with you. We confirm your vehicle size, package, and any add-ons before we start. If you are between sizes, we confirm the closest size before we start.

## 4. Payment

Payment is due when the service is complete. We accept credit and debit cards, cash, Zelle, Venmo, Cash App, and checks. A 25% non-refundable deposit is required to reserve ceramic coating appointments. The balance is due when the service is complete. No deposit is required for other services.

## 5. Cancellations

Cancellations need at least 24 hours' notice, or a $25 cancellation fee may apply. You can reschedule a ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Reschedule requests made with less than 24 hours' notice are handled case by case. If you cancel a ceramic coating appointment, the 25% deposit is not refunded. See the Booking & Cancellation Policy for rescheduling, no-shows, and weather.

## 6. Satisfaction

Not happy with the work? Let us know within 48 hours and we'll make it right. See the Service & Satisfaction Policy for details.

## 7. Personal belongings

Please remove personal belongings and valuables from the vehicle before we arrive. We are not responsible for loss of or damage to belongings left in the vehicle.

## 8. Limitation of liability

We take care with every vehicle. Our responsibility for any claim related to our services is limited to redoing the affected service or the amount paid for it. We are not responsible for pre-existing damage or wear, or for damage caused by conditions that were not visible or were not disclosed to us before we started. Nothing in these terms limits any right you have that cannot be limited under Virginia law.

## 9. Changes to these terms

We may update these terms and our policies from time to time. The version posted on this website at the time of your appointment applies to that appointment.

## 10. Governing law

These terms are governed by the laws of the Commonwealth of Virginia.

## 11. Contact

Rhino Rides LLC
2811 Number 10 Lane, Chesapeake, VA 23323
Phone: 757.276.1298
Email: rhinoridesllc@gmail.com

Detailed. Convenient. Professional.

${links}
`;
	if (path === "/policies") return `# Policies

*Last updated: December 29, 2026*

Detailed. Convenient. Professional. Here is how we handle bookings, your vehicle, and your information. These policies are part of our [Terms of Service](${SITE}/terms).

## Booking & Cancellation Policy

Booking, pricing and upcharges, payment, cancellations, rescheduling, no-shows, weather, drop-off at our garage in Chesapeake, shuttle service, discounts, and Rhino Refresh eligibility.
[Read the Booking & Cancellation Policy](${SITE}/policies/booking-cancellation)

## Service & Satisfaction Policy

Preparing your vehicle for mobile service, personal belongings, inspection and pre-existing damage, our 48-hour satisfaction promise, and photos of our work.
[Read the Service & Satisfaction Policy](${SITE}/policies/service-satisfaction)

## Ceramic Coating Warranty & Aftercare

What ceramic coating protects against, what it does not, and how to keep it performing.
[Read the Ceramic Coating Warranty & Aftercare](${SITE}/policies/ceramic-coating)

## Privacy Policy

What information we collect, how we use it, who helps us provide our services, and how to opt out of texts and emails.
[Read the Privacy Policy](${SITE}/policies/privacy)

## Ceramic Coating Deposit

Rhino Recharge, our exterior ceramic coating, requires a 25% non-refundable deposit to reserve your appointment. Once your appointment is booked, Rhino Rides will send you an invoice for the deposit before we perform the service. The balance is due when the work is done. No deposit is required for other services.

You can reschedule a Rhino Recharge ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Changes made with less than 24 hours' notice are handled case by case. If you cancel a Rhino Recharge ceramic coating appointment, the 25% deposit is forfeited.

[Read the Booking & Cancellation Policy](${SITE}/policies/booking-cancellation)

## Questions?

Call or text 757.276.1298 or email rhinoridesllc@gmail.com. We take calls every day, 8 am to 8 pm.

${links}
`;
	if (path === "/policies/booking-cancellation") return `# Booking & Cancellation Policy

*Last updated: December 28, 2026*

## Booking

- You can request an appointment through the booking forms on our website, by phone, or by email. We confirm every request with you before it is scheduled.
- Please send the service address when you book. We serve Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina, and we will confirm we can reach you.
- Please tell us when you book about anything that takes extra time, such as heavy sand, pet hair, stains, or odors, so the time on the schedule is honest.
- We take calls every day, 8 am to 8 pm. Detailing appointments are currently on Saturdays and Sundays, 8 am to 8 pm.

## Pricing and upcharges

- Prices are based on your package and vehicle size. Small is a sedan or coupe. Medium covers most two-row crossovers and smaller trucks. Large is a three-row SUV, full-size truck, or minivan. Extra large is a big van or heavy truck. If you are between sizes, pick the closest one. We confirm before we start.
- A heavy load of sand or pet hair takes longer and may add a charge. Stains, odors, excess trash, or other conditions beyond a normal detail may also add a charge or call for a different package. We will tell you before we do any extra work.

## Payment

- Payment is due when the service is complete.
- We accept credit and debit cards, cash, Zelle, Venmo, Cash App, and checks.
- A 25% non-refundable deposit is required to reserve ceramic coating appointments. The balance is due when the service is complete. No deposit is required for other services.

## Cancellations and rescheduling

- Cancellations need at least 24 hours' notice, or a $25 cancellation fee may apply.
- You can reschedule a ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Reschedule requests made with less than 24 hours' notice are handled case by case. If you cancel a ceramic coating appointment, the 25% deposit is not refunded.
- To reschedule, please give us at least 24 hours' notice. Rescheduling with enough notice has no fee.
- To cancel or reschedule, call or text 757.276.1298 or email rhinoridesllc@gmail.com.

## No-shows and access

- If we arrive and cannot reach the vehicle or get the keys, and we cannot reach you within 15 minutes, the appointment may be treated as a cancellation without notice, and the $25 cancellation fee may apply.
- Please leave the vehicle where we can work safely around it, with room to open the doors and walk around it.

## Late arrival

- We work to arrive on time. If we are running late, we will call or text you. If you are running late, please let us know as soon as you can so we can adjust the schedule.

## Weather

- Exterior work needs a decent day. If the morning looks wrong for the job, we will call and move it.
- Or drop the vehicle off at our garage in Chesapeake. We can shuttle you both ways, and the work does not have to wait on the sky.
- Weather rescheduling has no cancellation fee.

## Drop-off and shuttle service

- You can drop your vehicle off at our garage in Chesapeake, rain or shine.
- We offer shuttle service both ways. Let us know when you book if you would like a ride.
- Please pick up your vehicle at the agreed pickup time.

## Keys and vehicle access

- You do not have to wait around. Leave the vehicle where we can work and a way for us to get the keys.

## Discounts

- Active duty military and veterans receive a discount. Mention it when you book. Military ID is verified at service.
- Recurring clients enjoy a discounted rate.
- Discounts cannot be combined unless we say so.

## Rhino Refresh eligibility

Rhino Refresh is our interior and exterior maintenance detail, back by popular demand, for vehicles that are already in good shape. We recommend it every 60–90 days to keep your vehicle fresh between full details.

- Rhino Refresh is available for vehicles serviced with a Rhino Reset, Rhino Recharge, or Rhino Refresh within the last 90 days, or newer vehicles in maintained condition.
- If it has been longer, please book a Rhino Reset.
- Steam cleaning and leather conditioning are available as add-ons or included in Rhino Reset.
- Pet hair and sand may incur an additional charge.

## Questions

Call or text 757.276.1298 or email rhinoridesllc@gmail.com.

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
	if (path === "/policies/service-satisfaction") return `# Service & Satisfaction Policy

*Last updated: December 24, 2026*

## Preparing your vehicle

- Please remove personal belongings and valuables from the vehicle before we arrive. This includes items in the trunk, glove box, center console, and door pockets, and child car seats if you would like the seats underneath cleaned.
- Please tell us about anything we should know before we start, such as alarms, aftermarket electronics, loose or damaged trim, fresh paint, or a vehicle that should not be moved.

## Personal belongings

We are not responsible for loss of or damage to personal belongings or valuables left in the vehicle.

## Mobile service: space, water, and restroom access

- Please leave the vehicle where we can work safely around it, such as a driveway, work lot, or apartment lot.
- For mobile service, we need access to an outdoor water spigot and a restroom. We can bring our own water if notified in advance.
- If the location does not allow us to work safely, we may need to move the vehicle, reschedule, or suggest drop-off at our garage in Chesapeake.

## Inspection and pre-existing damage

- We look over the vehicle before we start. If we see existing damage, such as scratches, dents, chips, cracked trim, or worn or torn upholstery, we may point it out or photograph it and let you know.
- Detailing and paint correction improve appearance, but they cannot repair damage that is already there. Some stains, scratches, or odors may not come out completely. We will tell you if we expect that.
- Please tell us about any existing damage or concerns when you book or before we start.

## Vehicle condition and safety

- If a vehicle has conditions that are unsafe or unsanitary, such as mold, bodily fluids, pests, or hazardous materials, we may decline the service or recommend a different service. We will discuss this with you before any work begins.

## Satisfaction promise

Not happy with the work? Let us know within 48 hours and we'll make it right.

- Contact us within 48 hours of your service by calling or texting 757.276.1298 or emailing rhinoridesllc@gmail.com. Photos of the area of concern help us understand the issue.
- We will inspect the area and, if the concern is with our work, return to correct it at no charge.
- Please give us the chance to make it right before having the vehicle cleaned or detailed elsewhere.
- Our satisfaction promise covers the quality of our work. It does not cover normal wear, new dirt or debris after the service, or issues caused by not following aftercare instructions.
- If we can't resolve the concern, we'll work out a fair solution with you.

## Photos of our work

- We may take before-and-after photos of your vehicle to document our work and to share on our website and social media.
- We will not post your license plate, address, or personal information.
- If you would rather we not photograph your vehicle or share photos of it, just tell us. We will respect your choice.

## Questions

Call or text 757.276.1298 or email rhinoridesllc@gmail.com.

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
	if (path === "/policies/ceramic-coating") return `# Ceramic Coating Warranty & Aftercare

*Last updated: December 24, 2026*

## About our ceramic coatings

Rhino Recharge is our exterior ceramic coating. It is a hard layer on the paint, not a spray wax from a tunnel wash. It is a 3-year ceramic coating, with a 7-year upgrade. Around Hampton Roads it earns its keep against salt, UV, and the yellow dust that sticks every April.

A ceramic coating:

- Shields against dirt, bird droppings, tree sap, acid rain, and UV rays.
- Helps water bead and roll off, taking dirt with it for easier cleaning.
- Enhances paint's reflective properties for a deep, glossy shine.
- Adds a hard layer that resists minor scratches and swirl marks.
- Withstands exposure to harsh chemicals and solvents.
- Helps prevent paint oxidation and fading.

## What ceramic coating does not do

It is not a force field. The car still needs a wash. Ceramic coating does not make paint scratch-proof, chip-proof, or damage-proof, and it does not repair existing scratches, chips, or paint defects. Paint correction, when needed, is assessed in person.

## Warranty

- Our ceramic coating warranty matches the rated durability of the coating package you choose, which is 3 to 7 years depending on the package. Following the aftercare instructions below is expected.
- The warranty does not cover damage from accidents, rock chips, brush or automatic car washes, abrasive products, or neglect.
- To ask about your coating, call or text 757.276.1298 or email rhinoridesllc@gmail.com.

## Aftercare

- Keep the coating dry for the first 24–48 hours after application. We will tell you the exact time when we hand back your vehicle.
- Wait 7 days before the first wash.
- Wash by hand with a pH-neutral car soap and clean microfiber towels. Avoid automatic brush car washes.
- Rinse off bird droppings, bug splatter, tree sap, and salt as soon as you can.
- Avoid abrasive polishes, rubbing compounds, and harsh chemicals on coated surfaces.
- A Rhino Refresh is a good way to keep a coated vehicle maintained. It includes a silica top-up for ceramic-coated vehicles, and we recommend it every 60–90 days.

## Questions

Call or text 757.276.1298 or email rhinoridesllc@gmail.com.

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
	if (path === "/policies/privacy") return `# Privacy Policy

*Last updated: December 28, 2026*

Rhino Rides LLC ("Rhino Rides," "we," "us") respects your privacy. This policy explains what information we collect, how we use it, and the choices you have.

## Information we collect

When you request a booking, contact us, or become a client, we may collect:

- Your name, phone number, email address, and service address.
- Details about your vehicle, such as year, make, model, size, and condition.
- Your appointment details, service history, quotes, invoices, and payment status.
- Messages you send us by phone, text, email, or through our website contact form.

When you visit our website, we may also collect usage information, such as pages visited, buttons clicked, device or browser type, and how you arrived at the site.

We do not store full payment card numbers ourselves. Online payments are processed by our scheduling and payment provider.

## How we use it

- To schedule, confirm, and provide your service, including drop-off and shuttle service.
- To send appointment confirmations, reminders, invoices, and receipts.
- To follow up after your service and to send Rhino Refresh maintenance reminders.
- To send occasional updates or offers, only where you have agreed to receive them.
- To respond to your questions and keep records for our business.
- To understand how the website is used and to improve booking and contact.

## Who we share it with

We do not sell your personal information. We share it only with service providers that help us run our business, such as our scheduling, invoicing, and payment platform (Jobber and its payment processor) and our website analytics providers (Google Analytics and Microsoft Clarity), and only as needed to provide or improve our services, or when required by law.

## Text messages (SMS)

- If you give us your mobile number, we may text you about your appointments, such as confirmations, reminders, schedule changes, and weather updates.
- By providing your phone number, you agree to receive text messages from Rhino Rides LLC about your appointments. Message and data rates may apply. Message frequency varies. Reply STOP to opt out and HELP for help.
- You can opt out of text messages at any time by replying STOP, or by calling or emailing us.

## Email

You can unsubscribe from marketing emails at any time using the unsubscribe link in the email or by contacting us. We may still send you messages about your appointments and invoices.

## Photos

We may take photos of your vehicle to document our work. See our [Service & Satisfaction Policy](${SITE}/policies/service-satisfaction) for how we handle photos.

## Cookies and website analytics

Our website uses Google Analytics and Microsoft Clarity to understand how people use the site, such as which pages are visited and which booking or contact buttons are clicked. These services may set cookies or use similar browser storage. We also keep campaign and referring-page details in your browser for the current visit so we can see how people found us.

We do not use advertising cookies to sell your information or to show ads on other websites.

You can block or delete cookies in your browser settings. The site still works if you do.

## Keeping your information safe

We use reasonable measures to protect your information and keep it only as long as needed for our services, our records, and legal requirements.

## Your choices

To see, correct, or ask us to delete the personal information we have about you, contact us. We will respond as required by applicable law.

## Children

Our services are for adults. We do not knowingly collect personal information from children.

## Changes to this policy

We may update this policy from time to time. The "Last updated" date above shows when it last changed.

## Contact

Rhino Rides LLC
2811 Number 10 Lane, Chesapeake, VA 23323
Phone: 757.276.1298
Email: rhinoridesllc@gmail.com

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
	if (path !== "/") return null;
	const packageLines = packages.map((pkg) => {
		const details = pkg.id === "refresh" ? " Recommended every 60–90 days. 90-day eligibility window. Interior wet dust of hard surfaces; no steam cleaning or leather conditioning included." : "";
		return `- ${pkg.name} (${pkg.subtitle}): ${pricesLine(pkg)}.${details} Book: ${pkg.bookUrl}`;
	}).join("\n");
	return `# Rhino Rides

> Veteran-owned mobile auto detailing and ceramic coating in Chesapeake, VA. ${business.tagline}

- Phone: [${business.phone}](${business.phoneTel})
- Email: [${business.email}](mailto:${business.email})
- Hours: ${business.hours}
- Service area: ${business.areas}

## Packages

${packageLines}

## Pages

${links}
`;
}
/**
* @param {string} name
* @param {unknown} args
*/
function toolResult(name, args) {
	const input = args && typeof args === "object" ? args : {};
	if (name === "get_business_info") return business;
	if (name === "list_packages") {
		const size = [
			"small",
			"medium",
			"large",
			"xl"
		].includes(input.size ?? "") ? input.size : "small";
		return packages.map((pkg) => ({
			id: pkg.id,
			name: pkg.name,
			subtitle: pkg.subtitle,
			size,
			price: pkg.prices[size],
			bookUrl: pkg.bookUrl
		}));
	}
	if (name === "get_booking_link") {
		const id = String(input.packageId || "").toLowerCase();
		const match = packages.find((pkg) => pkg.id === id || pkg.name.toLowerCase() === id);
		if (!match) return { error: "Unknown package. Use recharge, reset, armor, cabin, or refresh." };
		return {
			name: match.name,
			bookUrl: match.bookUrl
		};
	}
	return { error: "Unknown tool" };
}
/** @param {string} body */
function mcpResponse(body) {
	let message;
	try {
		message = JSON.parse(body || "{}");
	} catch {
		return {
			status: 400,
			body: {
				jsonrpc: "2.0",
				error: {
					code: -32700,
					message: "Parse error"
				},
				id: null
			}
		};
	}
	const id = message.id ?? null;
	if (message.method === "notifications/initialized") return {
		status: 202,
		body: null
	};
	if (message.method === "initialize") return {
		status: 200,
		body: {
			jsonrpc: "2.0",
			id,
			result: {
				protocolVersion: "2025-06-18",
				capabilities: { tools: { listChanged: false } },
				serverInfo: {
					name: "rhino-rides",
					version: "1.0.0"
				}
			}
		}
	};
	if (message.method === "tools/list") return {
		status: 200,
		body: {
			jsonrpc: "2.0",
			id,
			result: { tools: toolDefs }
		}
	};
	if (message.method === "tools/call") {
		const name = message.params?.name;
		const result = toolResult(name, message.params?.arguments);
		return {
			status: 200,
			body: {
				jsonrpc: "2.0",
				id,
				result: {
					content: [{
						type: "text",
						text: JSON.stringify(result)
					}],
					structuredContent: result
				}
			}
		};
	}
	return {
		status: 200,
		body: {
			jsonrpc: "2.0",
			id,
			error: {
				code: -32601,
				message: "Method not found"
			}
		}
	};
}
/** @param {string | null} acceptHeader */
function wantsMarkdown(acceptHeader) {
	return String(acceptHeader || "").toLowerCase().includes("text/markdown");
}
// server/middleware/agent-routes.ts
/** Production: markdown for agents, plus the MCP card and endpoint. */
async function agentRoutes(event, next) {
	const method = (event.req.method ?? "GET").toUpperCase();
	const path = event.url.pathname;
	if ((method === "GET" || method === "HEAD") && path === "/.well-known/mcp/server-card.json") return new Response(JSON.stringify(serverCard), { headers: { "content-type": "application/json; charset=utf-8" } });
	if (path === "/mcp" && method === "POST") {
		const result = mcpResponse(typeof event.req.text === "function" ? await event.req.text() : "");
		return new Response(result.body == null ? null : JSON.stringify(result.body), {
			status: result.status,
			headers: { "content-type": "application/json; charset=utf-8" }
		});
	}
	if ((method === "GET" || method === "HEAD") && wantsMarkdown(event.req.headers.get("accept"))) {
		const markdown = markdownFor(path);
		if (markdown) return new Response(method === "HEAD" ? null : markdown, { headers: { "content-type": "text/markdown; charset=utf-8" } });
	}
	return next();
}
// server/middleware/canonical-host.ts
function requestHost$1(event) {
	return event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
}
/** Production: one 301 from www.rhinoridesllc.com to the same path on the bare domain. */
function canonicalHost(event, next) {
	if ((requestHost$1(event).split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "") !== "www.rhinoridesllc.com") return next();
	const location = `https://rhinoridesllc.com${event.url.pathname}${event.url.search}`;
	return new Response("Moved Permanently", {
		status: 301,
		headers: {
			location,
			"content-type": "text/plain; charset=utf-8"
		}
	});
}
// scripts/install-page.html?raw
var install_page_default = "<!DOCTYPE html>\n<html lang=\"en\" class=\"device-desktop\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, viewport-fit=cover\"\n    />\n    <meta name=\"color-scheme\" content=\"dark\" />\n    <meta name=\"theme-color\" content=\"#000000\" />\n    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\" />\n    <meta name=\"apple-mobile-web-app-title\" content=\"{{APP_NAME}}\" />\n    <title>Add {{APP_NAME}} to your Home Screen</title>\n    <link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\" />\n    <link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\" />\n    <link rel=\"stylesheet\" href=\"/__grok/install/styles.css\" />\n    <script>\n      (function () {\n        var ua = navigator.userAgent || \"\";\n        var touch = navigator.maxTouchPoints || 0;\n        var isiPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);\n        var isiPhone = /iPhone|iPod/.test(ua);\n        var isIOS = isiPhone || isiPad;\n        var isAndroid = /Android/i.test(ua);\n        var isAndroidPhone = isAndroid && /Mobile/i.test(ua);\n        var isAndroidTablet = isAndroid && !/Mobile/i.test(ua);\n        var minSide = Math.min(screen.width || 0, screen.height || 0);\n        var maxSide = Math.max(screen.width || 0, screen.height || 0);\n\n        var type = \"desktop\";\n        if (isiPhone) type = \"phone\";\n        else if (isiPad || isAndroidTablet) type = \"tablet\";\n        else if (isAndroidPhone) type = \"phone\";\n        else if (touch > 0 && minSide > 0 && minSide <= 500) type = \"phone\";\n        else if (touch > 0 && minSide > 500 && maxSide <= 1400) type = \"tablet\";\n\n        var iosMajor = null;\n        var osToken = null;\n        var safariToken = null;\n        var iphoneOs = ua.match(/iPhone OS (\\d+)[._]/);\n        var ipadOs = ua.match(/CPU OS (\\d+)[._](\\d+) like Mac OS X/);\n        var safariVer = ua.match(/Version\\/(\\d+)[._]/);\n        if (iphoneOs) osToken = parseInt(iphoneOs[1], 10);\n        else if (ipadOs) osToken = parseInt(ipadOs[1], 10);\n        if (isIOS && safariVer) safariToken = parseInt(safariVer[1], 10);\n        if (osToken != null || safariToken != null) {\n          iosMajor = Math.max(osToken || 0, safariToken || 0);\n        }\n\n        var root = document.documentElement;\n        var classes = [\"device-\" + type];\n        if (iosMajor != null) {\n          root.dataset.ios = String(iosMajor);\n          classes.push(iosMajor >= 27 ? \"ios-27-plus\" : \"ios-below-27\");\n        }\n        root.className = classes.join(\" \");\n      })();\n    <\/script>\n  </head>\n  <body>\n    <div class=\"page\">\n      <header class=\"powered\" aria-label=\"Powered by Grok\">\n        <span class=\"powered-by\">Powered by</span>\n        <span class=\"powered-brand\">\n          <img\n            class=\"grok-logo\"\n            src=\"/__grok/install/assets/homescreen/logo-grok.svg\"\n            width=\"14\"\n            height=\"14\"\n            alt=\"\"\n          />\n          <span class=\"powered-grok\">Grok</span>\n        </span>\n      </header>\n\n      <main class=\"content\">\n        <div class=\"ob\" aria-hidden=\"true\">\n          <img\n            class=\"ob-img ob-phone\"\n            src=\"/__grok/install/assets/homescreen/ob-phone.png\"\n            width=\"338\"\n            height=\"294\"\n            alt=\"\"\n          />\n          <img\n            class=\"ob-img ob-ipad\"\n            src=\"/__grok/install/assets/homescreen/ob-ipad.png\"\n            width=\"634\"\n            height=\"294\"\n            alt=\"\"\n          />\n        </div>\n\n        <section class=\"copy\">\n          <h1>Add {{APP_NAME}} to your&nbsp;Home&nbsp;Screen</h1>\n\n          <div class=\"steps\">\n            <p class=\"step step-tap step-ios27\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-puzzle.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar, then</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar, then</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n            </p>\n\n            <p class=\"step step-tap step-ios-legacy\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar</span>\n            </p>\n\n            <p class=\"step step-select\">\n              <span class=\"muted\">Select</span>\n              <span class=\"add-label\">\n                <img\n                  class=\"plus-icon\"\n                  src=\"/__grok/install/assets/homescreen/plus.svg\"\n                  width=\"16\"\n                  height=\"16\"\n                  alt=\"\"\n                />\n                <span class=\"add-text\">Add to Home Screen</span>\n              </span>\n            </p>\n          </div>\n        </section>\n      </main>\n\n      <main class=\"content content-desktop\">\n        <section class=\"copy\">\n          <h1>Open this link on your iPhone&nbsp;or&nbsp;iPad</h1>\n          <p class=\"desktop-note\">\n            This page shows how to add {{APP_NAME}} to an iOS Home Screen.\n          </p>\n          <a class=\"desktop-open\" href=\"{{APP_URL}}\">Open {{APP_NAME}}</a>\n        </section>\n      </main>\n    </div>\n  </body>\n</html>\n";
// \0virtual:grok-og-identity
var grokOgIdentity = { "site": {
	"title": "Rhino Rides",
	"card": "custom",
	"image": "/og.jpg"
} };
// scripts/grok-pwa-shared.mjs
/**
* Single source of truth for platform head chrome (PWA, extensions.js, OG),
* shared by the Vite plugin and Nitro middleware. Plain ESM so `node --test`
* and the Nitro bundler can both consume it.
*/
var DEFAULT_APP_NAME = "Grok App";
var OG_SITE_REL_PATH = "src/lib/og/site.json";
var SHARE_META_KEYS = /* @__PURE__ */ new Set([
	"og:title",
	"og:description",
	"og:image",
	"og:image:width",
	"og:image:height",
	"og:type",
	"og:url",
	"og:site_name",
	"twitter:card",
	"twitter:title",
	"twitter:image",
	"twitter:description",
	"x:game:image",
	"x:game:image:width",
	"x:game:image:height"
]);
function escapeHtml(value) {
	return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
/** Inverse of escapeHtml. Decode &amp; last so a single pass undoes one encode. */
function unescapeHtml(value) {
	return String(value).replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", "\"").replaceAll("&#39;", "'").replaceAll("&amp;", "&");
}
/** 6-digit hex for the og.grok.me placeholder, or "" if site.color is missing/invalid. */
function placeholderCardColor(site = {}) {
	const raw = String(site.color ?? "").trim();
	const hex = raw.startsWith("#") ? raw.slice(1) : raw;
	return /^[0-9a-fA-F]{6}$/.test(hex) ? hex : "";
}
/**
* "wild-race.grok.me" → "Wild Race". Only published app hosts encode the
* display name in the first label. Preview / guest hosts are image origins
* only — slugifying them produced internal names like "Hds Abc 3000 Xy".
*/
function appNameFromHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host.endsWith(".grok.me")) return DEFAULT_APP_NAME;
	const slug = host.split(".")[0] ?? "";
	if (!slug || slug === "www" || !/^[a-z0-9-]{1,63}$/.test(slug)) return DEFAULT_APP_NAME;
	return slug.split("-").filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ") || "Grok App";
}
/** True for Vercel system domains. Envoy rewrites origin Host to these; they SSO-protect `/og.jpg`. */
function isVercelSystemHost(host) {
	return host === "vercel.app" || host.endsWith(".vercel.app") || host === "vercel.com" || host.endsWith(".vercel.com");
}
/** Hostname suitable for absolute og:image URLs. Preview guests (X-Forwarded-Host) are allowed. */
function publicAppHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
	if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
	if (isVercelSystemHost(host)) return "";
	return host;
}
/**
* Published apps always use `VITE_PUBLIC_HOSTNAME` (the grok.me host the
* deployer injects). Live preview has no such env, so fall back to the
* request host / X-Forwarded-Host. Never prefer request Host on a published
* app — Envoy rewrites it to `*.vercel.app`.
*/
function resolvePublicHost(hostHeader) {
	return publicAppHost(process.env?.VITE_PUBLIC_HOSTNAME) || publicAppHost(hostHeader);
}
function isInstallQuery(url) {
	const query = String(url ?? "").split("?", 2)[1] ?? "";
	const params = new URLSearchParams(query);
	const install = params.get("install");
	const platform = (params.get("platform") ?? "").toLowerCase();
	return (install === "1" || install === "true") && platform === "ios";
}
/** Paths that can carry an app document (vs assets / API / internals). */
function isDocumentPath(pathname) {
	const path = String(pathname ?? "");
	return !path.startsWith("/__grok/") && !path.startsWith("/api/") && !path.startsWith("/@") && !path.startsWith("/node_modules") && !/\.[a-z0-9]+$/i.test(path);
}
function acceptsHtml(accept) {
	const value = String(accept ?? "");
	return value === "" || value.includes("text/html") || value.includes("*/*");
}
/** The same URL without the install-tutorial params (used as the app link). */
function stripInstallParams(url) {
	const [path = "/", query = ""] = String(url ?? "/").split("?", 2);
	const params = new URLSearchParams(query);
	params.delete("install");
	params.delete("platform");
	const rest = params.toString();
	return rest ? `${path}?${rest}` : path;
}
function renderInstallPageHtml(template, { host, url } = {}) {
	return String(template).replaceAll("{{APP_NAME}}", escapeHtml(appNameFromHost(host))).replaceAll("{{APP_URL}}", escapeHtml(stripInstallParams(url)));
}
function renderWebManifest(hostHeader, site) {
	const fromHost = appNameFromHost(hostHeader);
	const fromSite = String(site && site.title ? site.title : "").trim();
	const name = fromHost !== "Grok App" ? fromHost : fromSite || fromHost;
	return JSON.stringify({
		name,
		short_name: name,
		id: "/",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#000000",
		theme_color: "#000000",
		icons: [{
			src: "/__grok/icon-180.png",
			sizes: "180x180",
			type: "image/png"
		}]
	}, null, 2);
}
function grokPwaHeadTags(appName = DEFAULT_APP_NAME) {
	return [
		["manifest", "<link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\">"],
		["apple-touch-icon", "<link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\">"],
		["apple-mobile-web-app-title", `<meta name="apple-mobile-web-app-title" content="${escapeHtml(appName)}">`],
		["apple-mobile-web-app-status-bar-style", "<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">"],
		["theme-color", "<meta name=\"theme-color\" content=\"#000000\">"]
	];
}
var GROK_EXTENSIONS_SCRIPT_SRC = "https://grok.com/grok-app-builder/extensions.js";
function readGrokProjectId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_PROJECT_ID : "";
	return String(fromProcess ?? "").trim();
}
function readGrokExtensionsEnabled() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_GROK_EXTENSIONS : "";
	return String(fromProcess ?? "").trim() !== "0";
}
function readXCreator() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR : "";
	return String(fromProcess ?? "").trim();
}
function readXCreatorId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR_ID : "";
	return String(fromProcess ?? "").trim();
}
function grokXCreatorHeadTags(creator = readXCreator(), creatorId = readXCreatorId()) {
	const name = String(creator ?? "").trim();
	const id = String(creatorId ?? "").trim();
	if (!name || !id) return [];
	return [`<meta property="x:creator" content="${escapeHtml(name)}">`, `<meta property="x:creator:id" content="${escapeHtml(id)}">`];
}
/** Platform "Created with Grok" banner — injected into every HTML document. */
function grokExtensionsHeadTags(projectId = readGrokProjectId()) {
	const id = escapeHtml(projectId);
	const tags = [];
	if (projectId) tags.push(`<meta name="grok-project-id" content="${id}">`);
	if (!readGrokExtensionsEnabled()) return tags;
	tags.push(`<script src="${GROK_EXTENSIONS_SCRIPT_SRC}"${projectId ? ` data-project-id="${id}"` : ""} defer><\/script>`);
	return tags;
}
function readOgSite(cwd = process.cwd()) {
	try {
		const raw = readFileSync(join(cwd, OG_SITE_REL_PATH), "utf8");
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
	} catch {
		return {};
	}
}
/** Public path of an on-disk share card, or "" if neither file exists. */
function ogCardPublicPath(cwd = process.cwd()) {
	if (existsSync(join(cwd, "public/og.jpg"))) return "/og.jpg";
	if (existsSync(join(cwd, "public/og.png"))) return "/og.png";
	return "";
}
function detectCustomOgCard(cwd = process.cwd(), site = {}) {
	if (ogCardPublicPath(cwd)) return true;
	return siteHasCustomCard(site) || Boolean(String(site.image ?? "").trim());
}
/** Snapshot for Vite/Nitro to bake into the server bundle (Vercel has no workspace FS). */
function snapshotOgIdentity(cwd = process.cwd()) {
	const site = { ...readOgSite(cwd) };
	const disk = ogCardPublicPath(cwd);
	if (disk) {
		site.card = "custom";
		site.image = disk;
	} else {
		if (siteHasCustomCard(site)) delete site.card;
		if (site.image) delete site.image;
	}
	if (existsSync(join(cwd, "public/x-banner.jpg"))) site.banner = site.banner || "/x-banner.jpg";
	return { site };
}
function ogServiceUrl() {
	return (String(process.env?.VITE_OG_SERVICE_URL ?? "").trim() || "https://og.grok.me").replace(/\/+$/, "");
}
function titleFromDocument(html) {
	const match = String(html ?? "").match(/<title\b[^>]*>([^<]*)<\/title>/i);
	return match ? unescapeHtml(match[1]).trim() : "";
}
function resolveOgTitle(site = {}, appName = DEFAULT_APP_NAME, host = "", documentTitle = "") {
	const fromSite = String(site.title ?? "").trim();
	if (fromSite) return fromSite;
	const fromDoc = String(documentTitle ?? "").trim();
	if (fromDoc) return fromDoc;
	const fromHost = appNameFromHost(host);
	if (fromHost && fromHost !== "Grok App") return fromHost;
	return String(appName ?? "").trim() || "Grok App";
}
function siteHasCustomCard(site = {}) {
	return String(site.card ?? "").toLowerCase() === "custom";
}
/**
* Preview: public/og.jpg|png on disk.
* Vercel: the bake (`card=custom` / `image`) because the function cannot stat public/.
* Otherwise empty — caller emits the og.grok.me placeholder.
*/
function resolveOgCardAsset(site = {}, cwd = process.cwd()) {
	return ogCardPublicPath(cwd) || (detectCustomOgCard(cwd, site) ? String(site.image ?? "").trim() || "/og.jpg" : "");
}
/** Stamp `card=custom` when public/og.jpg or public/og.png is on disk. */
function applyCustomCardFromFs(site, cwd) {
	const disk = ogCardPublicPath(cwd);
	if (!disk) return site;
	return {
		...site,
		card: "custom",
		image: disk
	};
}
function grokOgHeadTags({ host = "", appName = DEFAULT_APP_NAME, site = {}, documentTitle = "", cwd = process.cwd() } = {}) {
	const title = resolveOgTitle(site, appName, host, documentTitle);
	const publicHost = resolvePublicHost(host);
	const tags = [`<meta name="twitter:card" content="summary_large_image">`, `<meta property="og:title" content="${escapeHtml(title)}">`];
	const description = String(site.description ?? "").trim();
	if (description) tags.push(`<meta property="og:description" content="${escapeHtml(description)}">`);
	if (String(site.type ?? "").toLowerCase() === "x:game") tags.push(`<meta property="og:type" content="x:game">`);
	if (publicHost) {
		const asset = resolveOgCardAsset(site, cwd);
		const custom = Boolean(asset);
		let image = custom ? `https://${publicHost}${asset.startsWith("/") ? asset : `/${asset}`}` : `${ogServiceUrl()}/v1/card.png?host=${encodeURIComponent(publicHost)}&title=${encodeURIComponent(title)}`;
		const color = !custom ? placeholderCardColor(site) : "";
		if (color) image += `&color=${encodeURIComponent(color)}`;
		tags.push(`<meta property="og:image" content="${escapeHtml(image)}">`);
		tags.push(`<meta property="og:image:width" content="1200">`);
		tags.push(`<meta property="og:image:height" content="630">`);
		const banner = String(site.banner ?? "").trim();
		if (banner) {
			const bannerUrl = `https://${publicHost}${banner.startsWith("/") ? banner : `/${banner}`}`;
			tags.push(`<meta property="x:game:image" content="${escapeHtml(bannerUrl)}">`);
			tags.push(`<meta property="x:game:image:width" content="1200">`);
			tags.push(`<meta property="x:game:image:height" content="264">`);
		}
	}
	return tags;
}
function stripGrokExtensionsScript(html) {
	return String(html).replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*\/grok-app-builder\/extensions\.js[^"']*["'][^>]*>\s*<\/script>/gi, "");
}
function stripShareMetaTags(html) {
	return String(html).replace(/<meta\b[^>]*>/gi, (tag) => {
		const attrs = [...tag.matchAll(/\b(?:property|name)\s*=\s*["']([^"']+)["']/gi)];
		for (const match of attrs) if (SHARE_META_KEYS.has(String(match[1]).toLowerCase())) return "";
		return tag;
	});
}
function insertAfterHeadOpen(html, snippet) {
	if (/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i, (open) => `${open}${snippet}`);
	if (/<html\b[^>]*>/i.test(html)) return html.replace(/<html\b[^>]*>/i, (open) => `${open}<head>${snippet}</head>`);
	return `<!doctype html><html><head>${snippet}</head>${html}`;
}
function insertBeforeHeadClose(html, snippet) {
	if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${snippet}</head>`);
	return insertAfterHeadOpen(html, snippet);
}
function normalizeHeadContext(ctx = {}) {
	const cwd = ctx.cwd ?? process.cwd();
	const site = applyCustomCardFromFs(ctx.site !== void 0 ? ctx.site : snapshotOgIdentity(cwd).site, cwd);
	return {
		appName: resolveOgTitle(site, ctx.appName ?? "Grok App", ctx.host ?? ""),
		projectId: ctx.projectId ?? readGrokProjectId(),
		creator: ctx.creator ?? readXCreator(),
		creatorId: ctx.creatorId ?? readXCreatorId(),
		host: ctx.host ?? "",
		cwd,
		site
	};
}
function injectGrokPwaHead(html, ctx = {}) {
	if (typeof html !== "string") return html;
	const { site, projectId, creator, creatorId, host, cwd } = normalizeHeadContext(ctx);
	const documentTitle = titleFromDocument(html);
	const appName = resolveOgTitle(site, ctx.appName ?? "Grok App", host, documentTitle);
	let next = stripShareMetaTags(html);
	if (!readGrokExtensionsEnabled()) next = stripGrokExtensionsScript(next);
	const missing = grokPwaHeadTags(appName).filter(([key]) => {
		if (key === "manifest") return !/rel=["']manifest["']/.test(next);
		if (key === "apple-touch-icon") return !/rel=["']apple-touch-icon["']/.test(next);
		return !next.includes(`name="${key}"`);
	}).map(([, tag]) => tag);
	next = insertAfterHeadOpen(next, grokOgHeadTags({
		host,
		appName,
		site,
		documentTitle,
		cwd
	}).join(""));
	if (readGrokExtensionsEnabled() && !next.includes("/grok-app-builder/extensions.js")) missing.push(...grokExtensionsHeadTags(projectId));
	else if (projectId && !next.includes("name=\"grok-project-id\"")) missing.push(`<meta name="grok-project-id" content="${escapeHtml(projectId)}">`);
	if (projectId && !next.includes("property=\"grok:app_id\"") && !next.includes("property='grok:app_id'")) missing.push(`<meta property="grok:app_id" content="${escapeHtml(projectId)}">`);
	const creatorTags = grokXCreatorHeadTags(creator, creatorId);
	if (creatorTags.length > 0) {
		if (!(next.includes("property=\"x:creator\" content=") || next.includes("property='x:creator' content="))) missing.push(creatorTags[0]);
		if (!next.includes("property=\"x:creator:id\"")) missing.push(creatorTags[1]);
	}
	if (missing.length === 0) return next;
	return insertBeforeHeadClose(next, missing.join(""));
}
function findHeadClose(buf) {
	return buf.toString("latin1").search(/<\/head>/i);
}
/**
* Streaming head injector: buffers only until `</head>` (ASCII marker; never
* appears inside a UTF-8 continuation byte), overwrites share-card metas,
* then passes later chunks through so streaming SSR keeps streaming.
*/
function createHeadInjector(ctx = {}) {
	const normalized = normalizeHeadContext(ctx);
	/** @type {Buffer[]} */
	let pending = [];
	let done = false;
	const apply = (html) => injectGrokPwaHead(html, {
		appName: normalized.appName,
		projectId: normalized.projectId,
		creator: normalized.creator,
		creatorId: normalized.creatorId,
		host: normalized.host,
		cwd: normalized.cwd,
		site: normalized.site
	});
	return {
		/** @param {Uint8Array | string} chunk @returns {Buffer[]} chunks ready to emit */
		push(chunk) {
			const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
			if (done) return [buf];
			pending.push(buf);
			const joined = Buffer.concat(pending);
			const at = findHeadClose(joined);
			if (at === -1) return [];
			done = true;
			pending = [];
			const closeLen = joined.toString("latin1", at).match(/^<\/head>/i)[0].length;
			const head = apply(joined.subarray(0, at + closeLen).toString("utf8"));
			return [Buffer.concat([Buffer.from(head, "utf8"), joined.subarray(at + closeLen)])];
		},
		/** @returns {Buffer[]} whatever is still buffered (no `</head>` seen) */
		flush() {
			if (done || pending.length === 0) return [];
			const rest = Buffer.concat(pending);
			pending = [];
			done = true;
			return [Buffer.from(apply(rest.toString("utf8")), "utf8")];
		}
	};
}
// server/middleware/grok-pwa.ts
/**
* Deployed-app (Nitro) half of the platform PWA chrome. Auto-registered as
* global h3 middleware because vite.config.ts sets `serverDir: "./server"` —
* without that option Nitro v3 never scans this directory.
*
* - `?install=1&platform=ios` on a document path → the Home Screen tutorial,
*   bundled into the server build via `?raw` (the public/ directory is CDN
*   static output on Vercel and not readable from the function).
* - `/__grok/manifest.webmanifest` → per-app-named manifest (kept out of
*   public/ so this dynamic response is the only one).
* - Other HTML documents → stream-inject PWA + OG head tags at `</head>`.
*   OG identity is baked via `virtual:grok-og-identity` at `vite build`
*   (this function cannot read `src/lib/og/site.json` or `public/og.jpg`).
*   This must be a middleware transforming `next()`: h3 discards the `response`
*   runtime hook's return value, and `render:html` does not exist in Nitro v3.
*/
function requestHost(event) {
	return event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
}
function injectHeadStreaming(response, host) {
	const injector = createHeadInjector({
		host,
		site: grokOgIdentity.site
	});
	const transformed = response.body.pipeThrough(new TransformStream({
		transform(chunk, controller) {
			for (const out of injector.push(chunk)) controller.enqueue(out);
		},
		flush(controller) {
			for (const out of injector.flush()) controller.enqueue(out);
		}
	}));
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	return new Response(transformed, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
async function grokPwaMiddleware(event, next) {
	process.env.VITE_GROK_EXTENSIONS = "0";
	if ((event.req.method ?? "GET").toUpperCase() !== "GET") return next();
	const path = event.url.pathname;
	const urlWithQuery = path + event.url.search;
	if (path === "/__grok/manifest.webmanifest" || path === "/__grok/manifest.json") return new Response(renderWebManifest(requestHost(event), grokOgIdentity.site), { headers: {
		"content-type": "application/manifest+json; charset=utf-8",
		"cache-control": "no-cache"
	} });
	if (isInstallQuery(urlWithQuery) && isDocumentPath(path) && acceptsHtml(event.req.headers.get("accept"))) {
		const html = renderInstallPageHtml(install_page_default, {
			host: requestHost(event),
			url: urlWithQuery
		});
		return new Response(html, { headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-cache"
		} });
	}
	if (!isDocumentPath(path)) return next();
	const result = await next();
	if (result instanceof Response && result.body && String(result.headers.get("content-type") ?? "").includes("text/html") && !result.headers.get("content-encoding")) return injectHeadStreaming(result, requestHost(event));
	return result;
}
// scripts/legacy-redirects.mjs
/** Old WordPress URLs. /about, /contact, and /terms are real pages now. */
var LEGACY_REDIRECT_TARGET = "https://rhinoridesllc.com/";
/** pathname -> absolute or site path */
var LEGACY_REDIRECTS = Object.fromEntries([
	...[
		"/hamptonroads",
		"/hamptonroads-ceramic",
		"/hamptonroads-services",
		"/hamptonroadsextra",
		"/careers",
		"/services",
		"/gallery",
		"/blog",
		"/education",
		"/landing",
		"/home"
	].map((path) => [path, LEGACY_REDIRECT_TARGET]),
	["/about-us", "/about"],
	["/contact-us", "/contact"],
	["/hamptonroads-contactus", "/contact"],
	["/terms-and-conditions", "/terms"]
]);
Object.keys(LEGACY_REDIRECTS);
/** Pathname with or without a trailing slash. Returns a redirect target, or "". */
/** @param {string} pathname */
function legacyRedirectTarget(pathname) {
	const path = String(pathname ?? "/");
	const bare = path.length > 1 ? path.replace(/\/+$/, "") : path;
	if (bare === "/coastalmaine" || bare.startsWith("/coastalmaine/")) return LEGACY_REDIRECT_TARGET;
	return LEGACY_REDIRECTS[bare] ?? "";
}
// server/middleware/legacy-redirects.ts
/** Production: real HTTP 301s for the old WordPress URLs. */
function legacyRedirects(event, next) {
	const target = legacyRedirectTarget(event.url.pathname);
	if (!target) return next();
	return new Response("Moved Permanently", {
		status: 301,
		headers: {
			location: target,
			"content-type": "text/plain; charset=utf-8"
		}
	});
}
// server/middleware/wordpress-404.ts
var PREFIXES = [
	"/author",
	"/category",
	"/tag",
	"/wp-json",
	"/wp-content",
	"/wp-admin",
	"/feed",
	"/why-use-a-grit-guard"
];
function isGoneWordPressPath(pathname) {
	const bare = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
	return PREFIXES.some((prefix) => bare === prefix || bare.startsWith(`${prefix}/`));
}
/** These old WordPress paths stay missing. Answer 404 before a trailing-slash redirect. */
function wordpress404(event, next) {
	if (!isGoneWordPressPath(event.url.pathname)) return next();
	return new Response("Not Found", {
		status: 404,
		headers: { "content-type": "text/plain; charset=utf-8" }
	});
}
// #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "redirect",
		route: "/hamptonroads",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $1 = [{
		name: "redirect",
		route: "/hamptonroads/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $2 = [{
		name: "redirect",
		route: "/hamptonroads-ceramic",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $3 = [{
		name: "redirect",
		route: "/hamptonroads-ceramic/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $4 = [{
		name: "redirect",
		route: "/hamptonroads-services",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $5 = [{
		name: "redirect",
		route: "/hamptonroads-services/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $6 = [{
		name: "redirect",
		route: "/hamptonroadsextra",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $7 = [{
		name: "redirect",
		route: "/hamptonroadsextra/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $8 = [{
		name: "redirect",
		route: "/careers",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $9 = [{
		name: "redirect",
		route: "/careers/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $10 = [{
		name: "redirect",
		route: "/services",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $11 = [{
		name: "redirect",
		route: "/services/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $12 = [{
		name: "redirect",
		route: "/gallery",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $13 = [{
		name: "redirect",
		route: "/gallery/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $14 = [{
		name: "redirect",
		route: "/blog",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $15 = [{
		name: "redirect",
		route: "/blog/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $16 = [{
		name: "redirect",
		route: "/education",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $17 = [{
		name: "redirect",
		route: "/education/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $18 = [{
		name: "redirect",
		route: "/landing",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $19 = [{
		name: "redirect",
		route: "/landing/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $20 = [{
		name: "redirect",
		route: "/home",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $21 = [{
		name: "redirect",
		route: "/home/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $22 = [{
		name: "redirect",
		route: "/about-us",
		handler: redirect,
		options: {
			"to": "/about",
			"status": 301
		}
	}], $23 = [{
		name: "redirect",
		route: "/about-us/",
		handler: redirect,
		options: {
			"to": "/about",
			"status": 301
		}
	}], $24 = [{
		name: "redirect",
		route: "/contact-us",
		handler: redirect,
		options: {
			"to": "/contact",
			"status": 301
		}
	}], $25 = [{
		name: "redirect",
		route: "/contact-us/",
		handler: redirect,
		options: {
			"to": "/contact",
			"status": 301
		}
	}], $26 = [{
		name: "redirect",
		route: "/hamptonroads-contactus",
		handler: redirect,
		options: {
			"to": "/contact",
			"status": 301
		}
	}], $27 = [{
		name: "redirect",
		route: "/hamptonroads-contactus/",
		handler: redirect,
		options: {
			"to": "/contact",
			"status": 301
		}
	}], $28 = [{
		name: "redirect",
		route: "/terms-and-conditions",
		handler: redirect,
		options: {
			"to": "/terms",
			"status": 301
		}
	}], $29 = [{
		name: "redirect",
		route: "/terms-and-conditions/",
		handler: redirect,
		options: {
			"to": "/terms",
			"status": 301
		}
	}], $30 = [{
		name: "redirect",
		route: "/coastalmaine",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $31 = [{
		name: "redirect",
		route: "/coastalmaine/",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301
		}
	}], $32 = [{
		name: "redirect",
		route: "/coastalmaine/**",
		handler: redirect,
		options: {
			"to": "https://rhinoridesllc.com/",
			"status": 301,
			"_redirectStripBase": "/coastalmaine"
		}
	}], $33 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		if (p === "/hamptonroads") {
			r.unshift({ data: $0 });
			r.unshift({ data: $1 });
		} else if (p === "/hamptonroads-ceramic") {
			r.unshift({ data: $2 });
			r.unshift({ data: $3 });
		} else if (p === "/hamptonroads-services") {
			r.unshift({ data: $4 });
			r.unshift({ data: $5 });
		} else if (p === "/hamptonroadsextra") {
			r.unshift({ data: $6 });
			r.unshift({ data: $7 });
		} else if (p === "/careers") {
			r.unshift({ data: $8 });
			r.unshift({ data: $9 });
		} else if (p === "/services") {
			r.unshift({ data: $10 });
			r.unshift({ data: $11 });
		} else if (p === "/gallery") {
			r.unshift({ data: $12 });
			r.unshift({ data: $13 });
		} else if (p === "/blog") {
			r.unshift({ data: $14 });
			r.unshift({ data: $15 });
		} else if (p === "/education") {
			r.unshift({ data: $16 });
			r.unshift({ data: $17 });
		} else if (p === "/landing") {
			r.unshift({ data: $18 });
			r.unshift({ data: $19 });
		} else if (p === "/home") {
			r.unshift({ data: $20 });
			r.unshift({ data: $21 });
		} else if (p === "/about-us") {
			r.unshift({ data: $22 });
			r.unshift({ data: $23 });
		} else if (p === "/contact-us") {
			r.unshift({ data: $24 });
			r.unshift({ data: $25 });
		} else if (p === "/hamptonroads-contactus") {
			r.unshift({ data: $26 });
			r.unshift({ data: $27 });
		} else if (p === "/terms-and-conditions") {
			r.unshift({ data: $28 });
			r.unshift({ data: $29 });
		} else if (p === "/coastalmaine") {
			r.unshift({ data: $30 });
			r.unshift({ data: $31 });
		}
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "coastalmaine") r.unshift({
				data: $32,
				params: { "_": s.slice(2).join("/") }
			});
			else if (s[1] === "assets") r.unshift({
				data: $33,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_BJhBEH = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_BJhBEH
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [
	toEventHandler(static_default),
	toEventHandler(agentRoutes),
	toEventHandler(canonicalHost),
	toEventHandler(grokPwaMiddleware),
	toEventHandler(legacyRedirects),
	toEventHandler(wordpress404)
].filter(Boolean);
// node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
// node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
// node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
