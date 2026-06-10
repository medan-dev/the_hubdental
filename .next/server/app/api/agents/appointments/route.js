/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/agents/appointments/route";
exports.ids = ["app/api/agents/appointments/route"];
exports.modules = {

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fagents%2Fappointments%2Froute&page=%2Fapi%2Fagents%2Fappointments%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fagents%2Fappointments%2Froute.ts&appDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=!":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fagents%2Fappointments%2Froute&page=%2Fapi%2Fagents%2Fappointments%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fagents%2Fappointments%2Froute.ts&appDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=! ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   handler: () => (/* binding */ handler),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! next/dist/server/request-meta */ \"(rsc)/./node_modules/next/dist/server/request-meta.js\");\n/* harmony import */ var next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! next/dist/server/lib/trace/tracer */ \"(rsc)/./node_modules/next/dist/server/lib/trace/tracer.js\");\n/* harmony import */ var next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! next/dist/shared/lib/router/utils/app-paths */ \"next/dist/shared/lib/router/utils/app-paths\");\n/* harmony import */ var next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! next/dist/server/base-http/node */ \"(rsc)/./node_modules/next/dist/server/base-http/node.js\");\n/* harmony import */ var next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__);\n/* harmony import */ var next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! next/dist/server/web/spec-extension/adapters/next-request */ \"(rsc)/./node_modules/next/dist/server/web/spec-extension/adapters/next-request.js\");\n/* harmony import */ var next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__);\n/* harmony import */ var next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! next/dist/server/lib/trace/constants */ \"(rsc)/./node_modules/next/dist/server/lib/trace/constants.js\");\n/* harmony import */ var next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__);\n/* harmony import */ var next_dist_server_instrumentation_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! next/dist/server/instrumentation/utils */ \"(rsc)/./node_modules/next/dist/server/instrumentation/utils.js\");\n/* harmony import */ var next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/dist/server/send-response */ \"(rsc)/./node_modules/next/dist/server/send-response.js\");\n/* harmony import */ var next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/dist/server/web/utils */ \"(rsc)/./node_modules/next/dist/server/web/utils.js\");\n/* harmony import */ var next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__);\n/* harmony import */ var next_dist_server_lib_cache_control__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! next/dist/server/lib/cache-control */ \"(rsc)/./node_modules/next/dist/server/lib/cache-control.js\");\n/* harmony import */ var next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! next/dist/lib/constants */ \"(rsc)/./node_modules/next/dist/lib/constants.js\");\n/* harmony import */ var next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__);\n/* harmony import */ var next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! next/dist/shared/lib/no-fallback-error.external */ \"next/dist/shared/lib/no-fallback-error.external\");\n/* harmony import */ var next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__);\n/* harmony import */ var next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! next/dist/server/response-cache */ \"(rsc)/./node_modules/next/dist/server/response-cache/index.js\");\n/* harmony import */ var next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__);\n/* harmony import */ var C_Users_NSHUTI_MEDAN_OneDrive_Desktop_thehubdental_src_app_api_agents_appointments_route_ts__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./src/app/api/agents/appointments/route.ts */ \"(rsc)/./src/app/api/agents/appointments/route.ts\");\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/agents/appointments/route\",\n        pathname: \"/api/agents/appointments\",\n        filename: \"route\",\n        bundlePath: \"app/api/agents/appointments/route\"\n    },\n    distDir: \".next\" || 0,\n    relativeProjectDir:  false || '',\n    resolvedPagePath: \"C:\\\\Users\\\\NSHUTI MEDAN\\\\OneDrive\\\\Desktop\\\\thehubdental\\\\src\\\\app\\\\api\\\\agents\\\\appointments\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_NSHUTI_MEDAN_OneDrive_Desktop_thehubdental_src_app_api_agents_appointments_route_ts__WEBPACK_IMPORTED_MODULE_16__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\nasync function handler(req, res, ctx) {\n    var _nextConfig_experimental;\n    let srcPage = \"/api/agents/appointments/route\";\n    // turbopack doesn't normalize `/index` in the page name\n    // so we need to to process dynamic routes properly\n    // TODO: fix turbopack providing differing value from webpack\n    if (false) {} else if (srcPage === '/index') {\n        // we always normalize /index specifically\n        srcPage = '/';\n    }\n    const multiZoneDraftMode = false;\n    const prepareResult = await routeModule.prepare(req, res, {\n        srcPage,\n        multiZoneDraftMode\n    });\n    if (!prepareResult) {\n        res.statusCode = 400;\n        res.end('Bad Request');\n        ctx.waitUntil == null ? void 0 : ctx.waitUntil.call(ctx, Promise.resolve());\n        return null;\n    }\n    const { buildId, params, nextConfig, isDraftMode, prerenderManifest, routerServerContext, isOnDemandRevalidate, revalidateOnlyGenerated, resolvedPathname } = prepareResult;\n    const normalizedSrcPage = (0,next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5__.normalizeAppPath)(srcPage);\n    let isIsr = Boolean(prerenderManifest.dynamicRoutes[normalizedSrcPage] || prerenderManifest.routes[resolvedPathname]);\n    if (isIsr && !isDraftMode) {\n        const isPrerendered = Boolean(prerenderManifest.routes[resolvedPathname]);\n        const prerenderInfo = prerenderManifest.dynamicRoutes[normalizedSrcPage];\n        if (prerenderInfo) {\n            if (prerenderInfo.fallback === false && !isPrerendered) {\n                throw new next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__.NoFallbackError();\n            }\n        }\n    }\n    let cacheKey = null;\n    if (isIsr && !routeModule.isDev && !isDraftMode) {\n        cacheKey = resolvedPathname;\n        // ensure /index and / is normalized to one key\n        cacheKey = cacheKey === '/index' ? '/' : cacheKey;\n    }\n    const supportsDynamicResponse = // If we're in development, we always support dynamic HTML\n    routeModule.isDev === true || // If this is not SSG or does not have static paths, then it supports\n    // dynamic HTML.\n    !isIsr;\n    // This is a revalidation request if the request is for a static\n    // page and it is not being resumed from a postponed render and\n    // it is not a dynamic RSC request then it is a revalidation\n    // request.\n    const isRevalidate = isIsr && !supportsDynamicResponse;\n    const method = req.method || 'GET';\n    const tracer = (0,next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__.getTracer)();\n    const activeSpan = tracer.getActiveScopeSpan();\n    const context = {\n        params,\n        prerenderManifest,\n        renderOpts: {\n            experimental: {\n                cacheComponents: Boolean(nextConfig.experimental.cacheComponents),\n                authInterrupts: Boolean(nextConfig.experimental.authInterrupts)\n            },\n            supportsDynamicResponse,\n            incrementalCache: (0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'incrementalCache'),\n            cacheLifeProfiles: (_nextConfig_experimental = nextConfig.experimental) == null ? void 0 : _nextConfig_experimental.cacheLife,\n            isRevalidate,\n            waitUntil: ctx.waitUntil,\n            onClose: (cb)=>{\n                res.on('close', cb);\n            },\n            onAfterTaskError: undefined,\n            onInstrumentationRequestError: (error, _request, errorContext)=>routeModule.onRequestError(req, error, errorContext, routerServerContext)\n        },\n        sharedContext: {\n            buildId\n        }\n    };\n    const nodeNextReq = new next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__.NodeNextRequest(req);\n    const nodeNextRes = new next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__.NodeNextResponse(res);\n    const nextReq = next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__.NextRequestAdapter.fromNodeNextRequest(nodeNextReq, (0,next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__.signalFromNodeResponse)(res));\n    try {\n        const invokeRouteModule = async (span)=>{\n            return routeModule.handle(nextReq, context).finally(()=>{\n                if (!span) return;\n                span.setAttributes({\n                    'http.status_code': res.statusCode,\n                    'next.rsc': false\n                });\n                const rootSpanAttributes = tracer.getRootSpanAttributes();\n                // We were unable to get attributes, probably OTEL is not enabled\n                if (!rootSpanAttributes) {\n                    return;\n                }\n                if (rootSpanAttributes.get('next.span_type') !== next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__.BaseServerSpan.handleRequest) {\n                    console.warn(`Unexpected root span type '${rootSpanAttributes.get('next.span_type')}'. Please report this Next.js issue https://github.com/vercel/next.js`);\n                    return;\n                }\n                const route = rootSpanAttributes.get('next.route');\n                if (route) {\n                    const name = `${method} ${route}`;\n                    span.setAttributes({\n                        'next.route': route,\n                        'http.route': route,\n                        'next.span_name': name\n                    });\n                    span.updateName(name);\n                } else {\n                    span.updateName(`${method} ${req.url}`);\n                }\n            });\n        };\n        const handleResponse = async (currentSpan)=>{\n            var _cacheEntry_value;\n            const responseGenerator = async ({ previousCacheEntry })=>{\n                try {\n                    if (!(0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'minimalMode') && isOnDemandRevalidate && revalidateOnlyGenerated && !previousCacheEntry) {\n                        res.statusCode = 404;\n                        // on-demand revalidate always sets this header\n                        res.setHeader('x-nextjs-cache', 'REVALIDATED');\n                        res.end('This page could not be found');\n                        return null;\n                    }\n                    const response = await invokeRouteModule(currentSpan);\n                    req.fetchMetrics = context.renderOpts.fetchMetrics;\n                    let pendingWaitUntil = context.renderOpts.pendingWaitUntil;\n                    // Attempt using provided waitUntil if available\n                    // if it's not we fallback to sendResponse's handling\n                    if (pendingWaitUntil) {\n                        if (ctx.waitUntil) {\n                            ctx.waitUntil(pendingWaitUntil);\n                            pendingWaitUntil = undefined;\n                        }\n                    }\n                    const cacheTags = context.renderOpts.collectedTags;\n                    // If the request is for a static response, we can cache it so long\n                    // as it's not edge.\n                    if (isIsr) {\n                        const blob = await response.blob();\n                        // Copy the headers from the response.\n                        const headers = (0,next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__.toNodeOutgoingHttpHeaders)(response.headers);\n                        if (cacheTags) {\n                            headers[next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.NEXT_CACHE_TAGS_HEADER] = cacheTags;\n                        }\n                        if (!headers['content-type'] && blob.type) {\n                            headers['content-type'] = blob.type;\n                        }\n                        const revalidate = typeof context.renderOpts.collectedRevalidate === 'undefined' || context.renderOpts.collectedRevalidate >= next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.INFINITE_CACHE ? false : context.renderOpts.collectedRevalidate;\n                        const expire = typeof context.renderOpts.collectedExpire === 'undefined' || context.renderOpts.collectedExpire >= next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.INFINITE_CACHE ? undefined : context.renderOpts.collectedExpire;\n                        // Create the cache entry for the response.\n                        const cacheEntry = {\n                            value: {\n                                kind: next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__.CachedRouteKind.APP_ROUTE,\n                                status: response.status,\n                                body: Buffer.from(await blob.arrayBuffer()),\n                                headers\n                            },\n                            cacheControl: {\n                                revalidate,\n                                expire\n                            }\n                        };\n                        return cacheEntry;\n                    } else {\n                        // send response without caching if not ISR\n                        await (0,next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__.sendResponse)(nodeNextReq, nodeNextRes, response, context.renderOpts.pendingWaitUntil);\n                        return null;\n                    }\n                } catch (err) {\n                    // if this is a background revalidate we need to report\n                    // the request error here as it won't be bubbled\n                    if (previousCacheEntry == null ? void 0 : previousCacheEntry.isStale) {\n                        await routeModule.onRequestError(req, err, {\n                            routerKind: 'App Router',\n                            routePath: srcPage,\n                            routeType: 'route',\n                            revalidateReason: (0,next_dist_server_instrumentation_utils__WEBPACK_IMPORTED_MODULE_9__.getRevalidateReason)({\n                                isRevalidate,\n                                isOnDemandRevalidate\n                            })\n                        }, routerServerContext);\n                    }\n                    throw err;\n                }\n            };\n            const cacheEntry = await routeModule.handleResponse({\n                req,\n                nextConfig,\n                cacheKey,\n                routeKind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n                isFallback: false,\n                prerenderManifest,\n                isRoutePPREnabled: false,\n                isOnDemandRevalidate,\n                revalidateOnlyGenerated,\n                responseGenerator,\n                waitUntil: ctx.waitUntil\n            });\n            // we don't create a cacheEntry for ISR\n            if (!isIsr) {\n                return null;\n            }\n            if ((cacheEntry == null ? void 0 : (_cacheEntry_value = cacheEntry.value) == null ? void 0 : _cacheEntry_value.kind) !== next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__.CachedRouteKind.APP_ROUTE) {\n                var _cacheEntry_value1;\n                throw Object.defineProperty(new Error(`Invariant: app-route received invalid cache entry ${cacheEntry == null ? void 0 : (_cacheEntry_value1 = cacheEntry.value) == null ? void 0 : _cacheEntry_value1.kind}`), \"__NEXT_ERROR_CODE\", {\n                    value: \"E701\",\n                    enumerable: false,\n                    configurable: true\n                });\n            }\n            if (!(0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'minimalMode')) {\n                res.setHeader('x-nextjs-cache', isOnDemandRevalidate ? 'REVALIDATED' : cacheEntry.isMiss ? 'MISS' : cacheEntry.isStale ? 'STALE' : 'HIT');\n            }\n            // Draft mode should never be cached\n            if (isDraftMode) {\n                res.setHeader('Cache-Control', 'private, no-cache, no-store, max-age=0, must-revalidate');\n            }\n            const headers = (0,next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__.fromNodeOutgoingHttpHeaders)(cacheEntry.value.headers);\n            if (!((0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'minimalMode') && isIsr)) {\n                headers.delete(next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.NEXT_CACHE_TAGS_HEADER);\n            }\n            // If cache control is already set on the response we don't\n            // override it to allow users to customize it via next.config\n            if (cacheEntry.cacheControl && !res.getHeader('Cache-Control') && !headers.get('Cache-Control')) {\n                headers.set('Cache-Control', (0,next_dist_server_lib_cache_control__WEBPACK_IMPORTED_MODULE_12__.getCacheControlHeader)(cacheEntry.cacheControl));\n            }\n            await (0,next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__.sendResponse)(nodeNextReq, nodeNextRes, new Response(cacheEntry.value.body, {\n                headers,\n                status: cacheEntry.value.status || 200\n            }));\n            return null;\n        };\n        // TODO: activeSpan code path is for when wrapped by\n        // next-server can be removed when this is no longer used\n        if (activeSpan) {\n            await handleResponse(activeSpan);\n        } else {\n            await tracer.withPropagatedContext(req.headers, ()=>tracer.trace(next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__.BaseServerSpan.handleRequest, {\n                    spanName: `${method} ${req.url}`,\n                    kind: next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__.SpanKind.SERVER,\n                    attributes: {\n                        'http.method': method,\n                        'http.target': req.url\n                    }\n                }, handleResponse));\n        }\n    } catch (err) {\n        if (!(err instanceof next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__.NoFallbackError)) {\n            await routeModule.onRequestError(req, err, {\n                routerKind: 'App Router',\n                routePath: normalizedSrcPage,\n                routeType: 'route',\n                revalidateReason: (0,next_dist_server_instrumentation_utils__WEBPACK_IMPORTED_MODULE_9__.getRevalidateReason)({\n                    isRevalidate,\n                    isOnDemandRevalidate\n                })\n            });\n        }\n        // rethrow so that we can handle serving error page\n        // If this is during static generation, throw the error again.\n        if (isIsr) throw err;\n        // Otherwise, send a 500 response.\n        await (0,next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__.sendResponse)(nodeNextReq, nodeNextRes, new Response(null, {\n            status: 500\n        }));\n        return null;\n    }\n}\n\n//# sourceMappingURL=app-route.js.map\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZhZ2VudHMlMkZhcHBvaW50bWVudHMlMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRmFnZW50cyUyRmFwcG9pbnRtZW50cyUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRmFnZW50cyUyRmFwcG9pbnRtZW50cyUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNOU0hVVEklMjBNRURBTiU1Q09uZURyaXZlJTVDRGVza3RvcCU1Q3RoZWh1YmRlbnRhbCU1Q3NyYyU1Q2FwcCZwYWdlRXh0ZW5zaW9ucz10c3gmcGFnZUV4dGVuc2lvbnM9dHMmcGFnZUV4dGVuc2lvbnM9anN4JnBhZ2VFeHRlbnNpb25zPWpzJnJvb3REaXI9QyUzQSU1Q1VzZXJzJTVDTlNIVVRJJTIwTUVEQU4lNUNPbmVEcml2ZSU1Q0Rlc2t0b3AlNUN0aGVodWJkZW50YWwmaXNEZXY9dHJ1ZSZ0c2NvbmZpZ1BhdGg9dHNjb25maWcuanNvbiZiYXNlUGF0aD0mYXNzZXRQcmVmaXg9Jm5leHRDb25maWdPdXRwdXQ9JnByZWZlcnJlZFJlZ2lvbj0mbWlkZGxld2FyZUNvbmZpZz1lMzAlM0QmaXNHbG9iYWxOb3RGb3VuZEVuYWJsZWQ9ISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUErRjtBQUN2QztBQUNxQjtBQUNkO0FBQ1M7QUFDTztBQUNLO0FBQ21DO0FBQ2pEO0FBQ087QUFDZjtBQUNzQztBQUN6QjtBQUNNO0FBQ0M7QUFDaEI7QUFDa0U7QUFDcEk7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLHlHQUFtQjtBQUMzQztBQUNBLGNBQWMsa0VBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0wsYUFBYSxPQUFvQyxJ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QjtBQUNyRDtBQUNBO0FBQ0E7QUFDQTtBQUNBLDZDQUE2QywwRkFBcUI7QUFDbEU7QUFDQSxrQkFBa0IsNkVBQVk7QUFDOUI7QUFDQTtBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1YsNkVBQTZFLGdGQUFjO0FBQzNGLGlDQUFpQyxRQUFRLEVBQUUsUUFBUTtBQUNuRCwwQkFBMEIsdUVBQVE7QUFDbEM7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpQkFBaUI7QUFDakI7QUFDQSxNQUFNO0FBQ04sNkJBQTZCLDZGQUFlO0FBQzVDO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esa0NBQWtDLDJGQUFtQjtBQUNyRDtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCLGFBQWE7QUFDYjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYyw2RUFBWTtBQUMxQjtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7O0FBRUEiLCJzb3VyY2VzIjpbIiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBcHBSb3V0ZVJvdXRlTW9kdWxlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgeyBnZXRSZXF1ZXN0TWV0YSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JlcXVlc3QtbWV0YVwiO1xuaW1wb3J0IHsgZ2V0VHJhY2VyLCBTcGFuS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi90cmFjZS90cmFjZXJcIjtcbmltcG9ydCB7IG5vcm1hbGl6ZUFwcFBhdGggfSBmcm9tIFwibmV4dC9kaXN0L3NoYXJlZC9saWIvcm91dGVyL3V0aWxzL2FwcC1wYXRoc1wiO1xuaW1wb3J0IHsgTm9kZU5leHRSZXF1ZXN0LCBOb2RlTmV4dFJlc3BvbnNlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvYmFzZS1odHRwL25vZGVcIjtcbmltcG9ydCB7IE5leHRSZXF1ZXN0QWRhcHRlciwgc2lnbmFsRnJvbU5vZGVSZXNwb25zZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3dlYi9zcGVjLWV4dGVuc2lvbi9hZGFwdGVycy9uZXh0LXJlcXVlc3RcIjtcbmltcG9ydCB7IEJhc2VTZXJ2ZXJTcGFuIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3RyYWNlL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgZ2V0UmV2YWxpZGF0ZVJlYXNvbiB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2luc3RydW1lbnRhdGlvbi91dGlsc1wiO1xuaW1wb3J0IHsgc2VuZFJlc3BvbnNlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvc2VuZC1yZXNwb25zZVwiO1xuaW1wb3J0IHsgZnJvbU5vZGVPdXRnb2luZ0h0dHBIZWFkZXJzLCB0b05vZGVPdXRnb2luZ0h0dHBIZWFkZXJzIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL3V0aWxzXCI7XG5pbXBvcnQgeyBnZXRDYWNoZUNvbnRyb2xIZWFkZXIgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvY2FjaGUtY29udHJvbFwiO1xuaW1wb3J0IHsgSU5GSU5JVEVfQ0FDSEUsIE5FWFRfQ0FDSEVfVEFHU19IRUFERVIgfSBmcm9tIFwibmV4dC9kaXN0L2xpYi9jb25zdGFudHNcIjtcbmltcG9ydCB7IE5vRmFsbGJhY2tFcnJvciB9IGZyb20gXCJuZXh0L2Rpc3Qvc2hhcmVkL2xpYi9uby1mYWxsYmFjay1lcnJvci5leHRlcm5hbFwiO1xuaW1wb3J0IHsgQ2FjaGVkUm91dGVLaW5kIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvcmVzcG9uc2UtY2FjaGVcIjtcbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCJDOlxcXFxVc2Vyc1xcXFxOU0hVVEkgTUVEQU5cXFxcT25lRHJpdmVcXFxcRGVza3RvcFxcXFx0aGVodWJkZW50YWxcXFxcc3JjXFxcXGFwcFxcXFxhcGlcXFxcYWdlbnRzXFxcXGFwcG9pbnRtZW50c1xcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvYWdlbnRzL2FwcG9pbnRtZW50cy9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL2FnZW50cy9hcHBvaW50bWVudHNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2FnZW50cy9hcHBvaW50bWVudHMvcm91dGVcIlxuICAgIH0sXG4gICAgZGlzdERpcjogcHJvY2Vzcy5lbnYuX19ORVhUX1JFTEFUSVZFX0RJU1RfRElSIHx8ICcnLFxuICAgIHJlbGF0aXZlUHJvamVjdERpcjogcHJvY2Vzcy5lbnYuX19ORVhUX1JFTEFUSVZFX1BST0pFQ1RfRElSIHx8ICcnLFxuICAgIHJlc29sdmVkUGFnZVBhdGg6IFwiQzpcXFxcVXNlcnNcXFxcTlNIVVRJIE1FREFOXFxcXE9uZURyaXZlXFxcXERlc2t0b3BcXFxcdGhlaHViZGVudGFsXFxcXHNyY1xcXFxhcHBcXFxcYXBpXFxcXGFnZW50c1xcXFxhcHBvaW50bWVudHNcXFxccm91dGUudHNcIixcbiAgICBuZXh0Q29uZmlnT3V0cHV0LFxuICAgIHVzZXJsYW5kXG59KTtcbi8vIFB1bGwgb3V0IHRoZSBleHBvcnRzIHRoYXQgd2UgbmVlZCB0byBleHBvc2UgZnJvbSB0aGUgbW9kdWxlLiBUaGlzIHNob3VsZFxuLy8gYmUgZWxpbWluYXRlZCB3aGVuIHdlJ3ZlIG1vdmVkIHRoZSBvdGhlciByb3V0ZXMgdG8gdGhlIG5ldyBmb3JtYXQuIFRoZXNlXG4vLyBhcmUgdXNlZCB0byBob29rIGludG8gdGhlIHJvdXRlLlxuY29uc3QgeyB3b3JrQXN5bmNTdG9yYWdlLCB3b3JrVW5pdEFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MgfSA9IHJvdXRlTW9kdWxlO1xuZnVuY3Rpb24gcGF0Y2hGZXRjaCgpIHtcbiAgICByZXR1cm4gX3BhdGNoRmV0Y2goe1xuICAgICAgICB3b3JrQXN5bmNTdG9yYWdlLFxuICAgICAgICB3b3JrVW5pdEFzeW5jU3RvcmFnZVxuICAgIH0pO1xufVxuZXhwb3J0IHsgcm91dGVNb2R1bGUsIHdvcmtBc3luY1N0b3JhZ2UsIHdvcmtVbml0QXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgcGF0Y2hGZXRjaCwgIH07XG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaGFuZGxlcihyZXEsIHJlcywgY3R4KSB7XG4gICAgdmFyIF9uZXh0Q29uZmlnX2V4cGVyaW1lbnRhbDtcbiAgICBsZXQgc3JjUGFnZSA9IFwiL2FwaS9hZ2VudHMvYXBwb2ludG1lbnRzL3JvdXRlXCI7XG4gICAgLy8gdHVyYm9wYWNrIGRvZXNuJ3Qgbm9ybWFsaXplIGAvaW5kZXhgIGluIHRoZSBwYWdlIG5hbWVcbiAgICAvLyBzbyB3ZSBuZWVkIHRvIHRvIHByb2Nlc3MgZHluYW1pYyByb3V0ZXMgcHJvcGVybHlcbiAgICAvLyBUT0RPOiBmaXggdHVyYm9wYWNrIHByb3ZpZGluZyBkaWZmZXJpbmcgdmFsdWUgZnJvbSB3ZWJwYWNrXG4gICAgaWYgKHByb2Nlc3MuZW52LlRVUkJPUEFDSykge1xuICAgICAgICBzcmNQYWdlID0gc3JjUGFnZS5yZXBsYWNlKC9cXC9pbmRleCQvLCAnJykgfHwgJy8nO1xuICAgIH0gZWxzZSBpZiAoc3JjUGFnZSA9PT0gJy9pbmRleCcpIHtcbiAgICAgICAgLy8gd2UgYWx3YXlzIG5vcm1hbGl6ZSAvaW5kZXggc3BlY2lmaWNhbGx5XG4gICAgICAgIHNyY1BhZ2UgPSAnLyc7XG4gICAgfVxuICAgIGNvbnN0IG11bHRpWm9uZURyYWZ0TW9kZSA9IHByb2Nlc3MuZW52Ll9fTkVYVF9NVUxUSV9aT05FX0RSQUZUX01PREU7XG4gICAgY29uc3QgcHJlcGFyZVJlc3VsdCA9IGF3YWl0IHJvdXRlTW9kdWxlLnByZXBhcmUocmVxLCByZXMsIHtcbiAgICAgICAgc3JjUGFnZSxcbiAgICAgICAgbXVsdGlab25lRHJhZnRNb2RlXG4gICAgfSk7XG4gICAgaWYgKCFwcmVwYXJlUmVzdWx0KSB7XG4gICAgICAgIHJlcy5zdGF0dXNDb2RlID0gNDAwO1xuICAgICAgICByZXMuZW5kKCdCYWQgUmVxdWVzdCcpO1xuICAgICAgICBjdHgud2FpdFVudGlsID09IG51bGwgPyB2b2lkIDAgOiBjdHgud2FpdFVudGlsLmNhbGwoY3R4LCBQcm9taXNlLnJlc29sdmUoKSk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBjb25zdCB7IGJ1aWxkSWQsIHBhcmFtcywgbmV4dENvbmZpZywgaXNEcmFmdE1vZGUsIHByZXJlbmRlck1hbmlmZXN0LCByb3V0ZXJTZXJ2ZXJDb250ZXh0LCBpc09uRGVtYW5kUmV2YWxpZGF0ZSwgcmV2YWxpZGF0ZU9ubHlHZW5lcmF0ZWQsIHJlc29sdmVkUGF0aG5hbWUgfSA9IHByZXBhcmVSZXN1bHQ7XG4gICAgY29uc3Qgbm9ybWFsaXplZFNyY1BhZ2UgPSBub3JtYWxpemVBcHBQYXRoKHNyY1BhZ2UpO1xuICAgIGxldCBpc0lzciA9IEJvb2xlYW4ocHJlcmVuZGVyTWFuaWZlc3QuZHluYW1pY1JvdXRlc1tub3JtYWxpemVkU3JjUGFnZV0gfHwgcHJlcmVuZGVyTWFuaWZlc3Qucm91dGVzW3Jlc29sdmVkUGF0aG5hbWVdKTtcbiAgICBpZiAoaXNJc3IgJiYgIWlzRHJhZnRNb2RlKSB7XG4gICAgICAgIGNvbnN0IGlzUHJlcmVuZGVyZWQgPSBCb29sZWFuKHByZXJlbmRlck1hbmlmZXN0LnJvdXRlc1tyZXNvbHZlZFBhdGhuYW1lXSk7XG4gICAgICAgIGNvbnN0IHByZXJlbmRlckluZm8gPSBwcmVyZW5kZXJNYW5pZmVzdC5keW5hbWljUm91dGVzW25vcm1hbGl6ZWRTcmNQYWdlXTtcbiAgICAgICAgaWYgKHByZXJlbmRlckluZm8pIHtcbiAgICAgICAgICAgIGlmIChwcmVyZW5kZXJJbmZvLmZhbGxiYWNrID09PSBmYWxzZSAmJiAhaXNQcmVyZW5kZXJlZCkge1xuICAgICAgICAgICAgICAgIHRocm93IG5ldyBOb0ZhbGxiYWNrRXJyb3IoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICBsZXQgY2FjaGVLZXkgPSBudWxsO1xuICAgIGlmIChpc0lzciAmJiAhcm91dGVNb2R1bGUuaXNEZXYgJiYgIWlzRHJhZnRNb2RlKSB7XG4gICAgICAgIGNhY2hlS2V5ID0gcmVzb2x2ZWRQYXRobmFtZTtcbiAgICAgICAgLy8gZW5zdXJlIC9pbmRleCBhbmQgLyBpcyBub3JtYWxpemVkIHRvIG9uZSBrZXlcbiAgICAgICAgY2FjaGVLZXkgPSBjYWNoZUtleSA9PT0gJy9pbmRleCcgPyAnLycgOiBjYWNoZUtleTtcbiAgICB9XG4gICAgY29uc3Qgc3VwcG9ydHNEeW5hbWljUmVzcG9uc2UgPSAvLyBJZiB3ZSdyZSBpbiBkZXZlbG9wbWVudCwgd2UgYWx3YXlzIHN1cHBvcnQgZHluYW1pYyBIVE1MXG4gICAgcm91dGVNb2R1bGUuaXNEZXYgPT09IHRydWUgfHwgLy8gSWYgdGhpcyBpcyBub3QgU1NHIG9yIGRvZXMgbm90IGhhdmUgc3RhdGljIHBhdGhzLCB0aGVuIGl0IHN1cHBvcnRzXG4gICAgLy8gZHluYW1pYyBIVE1MLlxuICAgICFpc0lzcjtcbiAgICAvLyBUaGlzIGlzIGEgcmV2YWxpZGF0aW9uIHJlcXVlc3QgaWYgdGhlIHJlcXVlc3QgaXMgZm9yIGEgc3RhdGljXG4gICAgLy8gcGFnZSBhbmQgaXQgaXMgbm90IGJlaW5nIHJlc3VtZWQgZnJvbSBhIHBvc3Rwb25lZCByZW5kZXIgYW5kXG4gICAgLy8gaXQgaXMgbm90IGEgZHluYW1pYyBSU0MgcmVxdWVzdCB0aGVuIGl0IGlzIGEgcmV2YWxpZGF0aW9uXG4gICAgLy8gcmVxdWVzdC5cbiAgICBjb25zdCBpc1JldmFsaWRhdGUgPSBpc0lzciAmJiAhc3VwcG9ydHNEeW5hbWljUmVzcG9uc2U7XG4gICAgY29uc3QgbWV0aG9kID0gcmVxLm1ldGhvZCB8fCAnR0VUJztcbiAgICBjb25zdCB0cmFjZXIgPSBnZXRUcmFjZXIoKTtcbiAgICBjb25zdCBhY3RpdmVTcGFuID0gdHJhY2VyLmdldEFjdGl2ZVNjb3BlU3BhbigpO1xuICAgIGNvbnN0IGNvbnRleHQgPSB7XG4gICAgICAgIHBhcmFtcyxcbiAgICAgICAgcHJlcmVuZGVyTWFuaWZlc3QsXG4gICAgICAgIHJlbmRlck9wdHM6IHtcbiAgICAgICAgICAgIGV4cGVyaW1lbnRhbDoge1xuICAgICAgICAgICAgICAgIGNhY2hlQ29tcG9uZW50czogQm9vbGVhbihuZXh0Q29uZmlnLmV4cGVyaW1lbnRhbC5jYWNoZUNvbXBvbmVudHMpLFxuICAgICAgICAgICAgICAgIGF1dGhJbnRlcnJ1cHRzOiBCb29sZWFuKG5leHRDb25maWcuZXhwZXJpbWVudGFsLmF1dGhJbnRlcnJ1cHRzKVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHN1cHBvcnRzRHluYW1pY1Jlc3BvbnNlLFxuICAgICAgICAgICAgaW5jcmVtZW50YWxDYWNoZTogZ2V0UmVxdWVzdE1ldGEocmVxLCAnaW5jcmVtZW50YWxDYWNoZScpLFxuICAgICAgICAgICAgY2FjaGVMaWZlUHJvZmlsZXM6IChfbmV4dENvbmZpZ19leHBlcmltZW50YWwgPSBuZXh0Q29uZmlnLmV4cGVyaW1lbnRhbCkgPT0gbnVsbCA/IHZvaWQgMCA6IF9uZXh0Q29uZmlnX2V4cGVyaW1lbnRhbC5jYWNoZUxpZmUsXG4gICAgICAgICAgICBpc1JldmFsaWRhdGUsXG4gICAgICAgICAgICB3YWl0VW50aWw6IGN0eC53YWl0VW50aWwsXG4gICAgICAgICAgICBvbkNsb3NlOiAoY2IpPT57XG4gICAgICAgICAgICAgICAgcmVzLm9uKCdjbG9zZScsIGNiKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBvbkFmdGVyVGFza0Vycm9yOiB1bmRlZmluZWQsXG4gICAgICAgICAgICBvbkluc3RydW1lbnRhdGlvblJlcXVlc3RFcnJvcjogKGVycm9yLCBfcmVxdWVzdCwgZXJyb3JDb250ZXh0KT0+cm91dGVNb2R1bGUub25SZXF1ZXN0RXJyb3IocmVxLCBlcnJvciwgZXJyb3JDb250ZXh0LCByb3V0ZXJTZXJ2ZXJDb250ZXh0KVxuICAgICAgICB9LFxuICAgICAgICBzaGFyZWRDb250ZXh0OiB7XG4gICAgICAgICAgICBidWlsZElkXG4gICAgICAgIH1cbiAgICB9O1xuICAgIGNvbnN0IG5vZGVOZXh0UmVxID0gbmV3IE5vZGVOZXh0UmVxdWVzdChyZXEpO1xuICAgIGNvbnN0IG5vZGVOZXh0UmVzID0gbmV3IE5vZGVOZXh0UmVzcG9uc2UocmVzKTtcbiAgICBjb25zdCBuZXh0UmVxID0gTmV4dFJlcXVlc3RBZGFwdGVyLmZyb21Ob2RlTmV4dFJlcXVlc3Qobm9kZU5leHRSZXEsIHNpZ25hbEZyb21Ob2RlUmVzcG9uc2UocmVzKSk7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgaW52b2tlUm91dGVNb2R1bGUgPSBhc3luYyAoc3Bhbik9PntcbiAgICAgICAgICAgIHJldHVybiByb3V0ZU1vZHVsZS5oYW5kbGUobmV4dFJlcSwgY29udGV4dCkuZmluYWxseSgoKT0+e1xuICAgICAgICAgICAgICAgIGlmICghc3BhbikgcmV0dXJuO1xuICAgICAgICAgICAgICAgIHNwYW4uc2V0QXR0cmlidXRlcyh7XG4gICAgICAgICAgICAgICAgICAgICdodHRwLnN0YXR1c19jb2RlJzogcmVzLnN0YXR1c0NvZGUsXG4gICAgICAgICAgICAgICAgICAgICduZXh0LnJzYyc6IGZhbHNlXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgY29uc3Qgcm9vdFNwYW5BdHRyaWJ1dGVzID0gdHJhY2VyLmdldFJvb3RTcGFuQXR0cmlidXRlcygpO1xuICAgICAgICAgICAgICAgIC8vIFdlIHdlcmUgdW5hYmxlIHRvIGdldCBhdHRyaWJ1dGVzLCBwcm9iYWJseSBPVEVMIGlzIG5vdCBlbmFibGVkXG4gICAgICAgICAgICAgICAgaWYgKCFyb290U3BhbkF0dHJpYnV0ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAocm9vdFNwYW5BdHRyaWJ1dGVzLmdldCgnbmV4dC5zcGFuX3R5cGUnKSAhPT0gQmFzZVNlcnZlclNwYW4uaGFuZGxlUmVxdWVzdCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oYFVuZXhwZWN0ZWQgcm9vdCBzcGFuIHR5cGUgJyR7cm9vdFNwYW5BdHRyaWJ1dGVzLmdldCgnbmV4dC5zcGFuX3R5cGUnKX0nLiBQbGVhc2UgcmVwb3J0IHRoaXMgTmV4dC5qcyBpc3N1ZSBodHRwczovL2dpdGh1Yi5jb20vdmVyY2VsL25leHQuanNgKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjb25zdCByb3V0ZSA9IHJvb3RTcGFuQXR0cmlidXRlcy5nZXQoJ25leHQucm91dGUnKTtcbiAgICAgICAgICAgICAgICBpZiAocm91dGUpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgbmFtZSA9IGAke21ldGhvZH0gJHtyb3V0ZX1gO1xuICAgICAgICAgICAgICAgICAgICBzcGFuLnNldEF0dHJpYnV0ZXMoe1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25leHQucm91dGUnOiByb3V0ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICdodHRwLnJvdXRlJzogcm91dGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbmV4dC5zcGFuX25hbWUnOiBuYW1lXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICBzcGFuLnVwZGF0ZU5hbWUobmFtZSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgc3Bhbi51cGRhdGVOYW1lKGAke21ldGhvZH0gJHtyZXEudXJsfWApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9O1xuICAgICAgICBjb25zdCBoYW5kbGVSZXNwb25zZSA9IGFzeW5jIChjdXJyZW50U3Bhbik9PntcbiAgICAgICAgICAgIHZhciBfY2FjaGVFbnRyeV92YWx1ZTtcbiAgICAgICAgICAgIGNvbnN0IHJlc3BvbnNlR2VuZXJhdG9yID0gYXN5bmMgKHsgcHJldmlvdXNDYWNoZUVudHJ5IH0pPT57XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCFnZXRSZXF1ZXN0TWV0YShyZXEsICdtaW5pbWFsTW9kZScpICYmIGlzT25EZW1hbmRSZXZhbGlkYXRlICYmIHJldmFsaWRhdGVPbmx5R2VuZXJhdGVkICYmICFwcmV2aW91c0NhY2hlRW50cnkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlcy5zdGF0dXNDb2RlID0gNDA0O1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gb24tZGVtYW5kIHJldmFsaWRhdGUgYWx3YXlzIHNldHMgdGhpcyBoZWFkZXJcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlcy5zZXRIZWFkZXIoJ3gtbmV4dGpzLWNhY2hlJywgJ1JFVkFMSURBVEVEJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXMuZW5kKCdUaGlzIHBhZ2UgY291bGQgbm90IGJlIGZvdW5kJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGludm9rZVJvdXRlTW9kdWxlKGN1cnJlbnRTcGFuKTtcbiAgICAgICAgICAgICAgICAgICAgcmVxLmZldGNoTWV0cmljcyA9IGNvbnRleHQucmVuZGVyT3B0cy5mZXRjaE1ldHJpY3M7XG4gICAgICAgICAgICAgICAgICAgIGxldCBwZW5kaW5nV2FpdFVudGlsID0gY29udGV4dC5yZW5kZXJPcHRzLnBlbmRpbmdXYWl0VW50aWw7XG4gICAgICAgICAgICAgICAgICAgIC8vIEF0dGVtcHQgdXNpbmcgcHJvdmlkZWQgd2FpdFVudGlsIGlmIGF2YWlsYWJsZVxuICAgICAgICAgICAgICAgICAgICAvLyBpZiBpdCdzIG5vdCB3ZSBmYWxsYmFjayB0byBzZW5kUmVzcG9uc2UncyBoYW5kbGluZ1xuICAgICAgICAgICAgICAgICAgICBpZiAocGVuZGluZ1dhaXRVbnRpbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGN0eC53YWl0VW50aWwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdHgud2FpdFVudGlsKHBlbmRpbmdXYWl0VW50aWwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBlbmRpbmdXYWl0VW50aWwgPSB1bmRlZmluZWQ7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgY2FjaGVUYWdzID0gY29udGV4dC5yZW5kZXJPcHRzLmNvbGxlY3RlZFRhZ3M7XG4gICAgICAgICAgICAgICAgICAgIC8vIElmIHRoZSByZXF1ZXN0IGlzIGZvciBhIHN0YXRpYyByZXNwb25zZSwgd2UgY2FuIGNhY2hlIGl0IHNvIGxvbmdcbiAgICAgICAgICAgICAgICAgICAgLy8gYXMgaXQncyBub3QgZWRnZS5cbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzSXNyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBibG9iID0gYXdhaXQgcmVzcG9uc2UuYmxvYigpO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gQ29weSB0aGUgaGVhZGVycyBmcm9tIHRoZSByZXNwb25zZS5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSB0b05vZGVPdXRnb2luZ0h0dHBIZWFkZXJzKHJlc3BvbnNlLmhlYWRlcnMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNhY2hlVGFncykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlYWRlcnNbTkVYVF9DQUNIRV9UQUdTX0hFQURFUl0gPSBjYWNoZVRhZ3M7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoIWhlYWRlcnNbJ2NvbnRlbnQtdHlwZSddICYmIGJsb2IudHlwZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlYWRlcnNbJ2NvbnRlbnQtdHlwZSddID0gYmxvYi50eXBlO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmV2YWxpZGF0ZSA9IHR5cGVvZiBjb250ZXh0LnJlbmRlck9wdHMuY29sbGVjdGVkUmV2YWxpZGF0ZSA9PT0gJ3VuZGVmaW5lZCcgfHwgY29udGV4dC5yZW5kZXJPcHRzLmNvbGxlY3RlZFJldmFsaWRhdGUgPj0gSU5GSU5JVEVfQ0FDSEUgPyBmYWxzZSA6IGNvbnRleHQucmVuZGVyT3B0cy5jb2xsZWN0ZWRSZXZhbGlkYXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZXhwaXJlID0gdHlwZW9mIGNvbnRleHQucmVuZGVyT3B0cy5jb2xsZWN0ZWRFeHBpcmUgPT09ICd1bmRlZmluZWQnIHx8IGNvbnRleHQucmVuZGVyT3B0cy5jb2xsZWN0ZWRFeHBpcmUgPj0gSU5GSU5JVEVfQ0FDSEUgPyB1bmRlZmluZWQgOiBjb250ZXh0LnJlbmRlck9wdHMuY29sbGVjdGVkRXhwaXJlO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gQ3JlYXRlIHRoZSBjYWNoZSBlbnRyeSBmb3IgdGhlIHJlc3BvbnNlLlxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgY2FjaGVFbnRyeSA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBraW5kOiBDYWNoZWRSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0dXM6IHJlc3BvbnNlLnN0YXR1cyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYm9keTogQnVmZmVyLmZyb20oYXdhaXQgYmxvYi5hcnJheUJ1ZmZlcigpKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaGVhZGVyc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FjaGVDb250cm9sOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldmFsaWRhdGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV4cGlyZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gY2FjaGVFbnRyeTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIHNlbmQgcmVzcG9uc2Ugd2l0aG91dCBjYWNoaW5nIGlmIG5vdCBJU1JcbiAgICAgICAgICAgICAgICAgICAgICAgIGF3YWl0IHNlbmRSZXNwb25zZShub2RlTmV4dFJlcSwgbm9kZU5leHRSZXMsIHJlc3BvbnNlLCBjb250ZXh0LnJlbmRlck9wdHMucGVuZGluZ1dhaXRVbnRpbCk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgICAgICAvLyBpZiB0aGlzIGlzIGEgYmFja2dyb3VuZCByZXZhbGlkYXRlIHdlIG5lZWQgdG8gcmVwb3J0XG4gICAgICAgICAgICAgICAgICAgIC8vIHRoZSByZXF1ZXN0IGVycm9yIGhlcmUgYXMgaXQgd29uJ3QgYmUgYnViYmxlZFxuICAgICAgICAgICAgICAgICAgICBpZiAocHJldmlvdXNDYWNoZUVudHJ5ID09IG51bGwgPyB2b2lkIDAgOiBwcmV2aW91c0NhY2hlRW50cnkuaXNTdGFsZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgYXdhaXQgcm91dGVNb2R1bGUub25SZXF1ZXN0RXJyb3IocmVxLCBlcnIsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByb3V0ZXJLaW5kOiAnQXBwIFJvdXRlcicsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcm91dGVQYXRoOiBzcmNQYWdlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJvdXRlVHlwZTogJ3JvdXRlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXZhbGlkYXRlUmVhc29uOiBnZXRSZXZhbGlkYXRlUmVhc29uKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNSZXZhbGlkYXRlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc09uRGVtYW5kUmV2YWxpZGF0ZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCByb3V0ZXJTZXJ2ZXJDb250ZXh0KTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGNvbnN0IGNhY2hlRW50cnkgPSBhd2FpdCByb3V0ZU1vZHVsZS5oYW5kbGVSZXNwb25zZSh7XG4gICAgICAgICAgICAgICAgcmVxLFxuICAgICAgICAgICAgICAgIG5leHRDb25maWcsXG4gICAgICAgICAgICAgICAgY2FjaGVLZXksXG4gICAgICAgICAgICAgICAgcm91dGVLaW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICAgICAgICAgIGlzRmFsbGJhY2s6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHByZXJlbmRlck1hbmlmZXN0LFxuICAgICAgICAgICAgICAgIGlzUm91dGVQUFJFbmFibGVkOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBpc09uRGVtYW5kUmV2YWxpZGF0ZSxcbiAgICAgICAgICAgICAgICByZXZhbGlkYXRlT25seUdlbmVyYXRlZCxcbiAgICAgICAgICAgICAgICByZXNwb25zZUdlbmVyYXRvcixcbiAgICAgICAgICAgICAgICB3YWl0VW50aWw6IGN0eC53YWl0VW50aWxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgLy8gd2UgZG9uJ3QgY3JlYXRlIGEgY2FjaGVFbnRyeSBmb3IgSVNSXG4gICAgICAgICAgICBpZiAoIWlzSXNyKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoKGNhY2hlRW50cnkgPT0gbnVsbCA/IHZvaWQgMCA6IChfY2FjaGVFbnRyeV92YWx1ZSA9IGNhY2hlRW50cnkudmFsdWUpID09IG51bGwgPyB2b2lkIDAgOiBfY2FjaGVFbnRyeV92YWx1ZS5raW5kKSAhPT0gQ2FjaGVkUm91dGVLaW5kLkFQUF9ST1VURSkge1xuICAgICAgICAgICAgICAgIHZhciBfY2FjaGVFbnRyeV92YWx1ZTE7XG4gICAgICAgICAgICAgICAgdGhyb3cgT2JqZWN0LmRlZmluZVByb3BlcnR5KG5ldyBFcnJvcihgSW52YXJpYW50OiBhcHAtcm91dGUgcmVjZWl2ZWQgaW52YWxpZCBjYWNoZSBlbnRyeSAke2NhY2hlRW50cnkgPT0gbnVsbCA/IHZvaWQgMCA6IChfY2FjaGVFbnRyeV92YWx1ZTEgPSBjYWNoZUVudHJ5LnZhbHVlKSA9PSBudWxsID8gdm9pZCAwIDogX2NhY2hlRW50cnlfdmFsdWUxLmtpbmR9YCksIFwiX19ORVhUX0VSUk9SX0NPREVcIiwge1xuICAgICAgICAgICAgICAgICAgICB2YWx1ZTogXCJFNzAxXCIsXG4gICAgICAgICAgICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICBjb25maWd1cmFibGU6IHRydWVcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICghZ2V0UmVxdWVzdE1ldGEocmVxLCAnbWluaW1hbE1vZGUnKSkge1xuICAgICAgICAgICAgICAgIHJlcy5zZXRIZWFkZXIoJ3gtbmV4dGpzLWNhY2hlJywgaXNPbkRlbWFuZFJldmFsaWRhdGUgPyAnUkVWQUxJREFURUQnIDogY2FjaGVFbnRyeS5pc01pc3MgPyAnTUlTUycgOiBjYWNoZUVudHJ5LmlzU3RhbGUgPyAnU1RBTEUnIDogJ0hJVCcpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gRHJhZnQgbW9kZSBzaG91bGQgbmV2ZXIgYmUgY2FjaGVkXG4gICAgICAgICAgICBpZiAoaXNEcmFmdE1vZGUpIHtcbiAgICAgICAgICAgICAgICByZXMuc2V0SGVhZGVyKCdDYWNoZS1Db250cm9sJywgJ3ByaXZhdGUsIG5vLWNhY2hlLCBuby1zdG9yZSwgbWF4LWFnZT0wLCBtdXN0LXJldmFsaWRhdGUnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBmcm9tTm9kZU91dGdvaW5nSHR0cEhlYWRlcnMoY2FjaGVFbnRyeS52YWx1ZS5oZWFkZXJzKTtcbiAgICAgICAgICAgIGlmICghKGdldFJlcXVlc3RNZXRhKHJlcSwgJ21pbmltYWxNb2RlJykgJiYgaXNJc3IpKSB7XG4gICAgICAgICAgICAgICAgaGVhZGVycy5kZWxldGUoTkVYVF9DQUNIRV9UQUdTX0hFQURFUik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBJZiBjYWNoZSBjb250cm9sIGlzIGFscmVhZHkgc2V0IG9uIHRoZSByZXNwb25zZSB3ZSBkb24ndFxuICAgICAgICAgICAgLy8gb3ZlcnJpZGUgaXQgdG8gYWxsb3cgdXNlcnMgdG8gY3VzdG9taXplIGl0IHZpYSBuZXh0LmNvbmZpZ1xuICAgICAgICAgICAgaWYgKGNhY2hlRW50cnkuY2FjaGVDb250cm9sICYmICFyZXMuZ2V0SGVhZGVyKCdDYWNoZS1Db250cm9sJykgJiYgIWhlYWRlcnMuZ2V0KCdDYWNoZS1Db250cm9sJykpIHtcbiAgICAgICAgICAgICAgICBoZWFkZXJzLnNldCgnQ2FjaGUtQ29udHJvbCcsIGdldENhY2hlQ29udHJvbEhlYWRlcihjYWNoZUVudHJ5LmNhY2hlQ29udHJvbCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYXdhaXQgc2VuZFJlc3BvbnNlKG5vZGVOZXh0UmVxLCBub2RlTmV4dFJlcywgbmV3IFJlc3BvbnNlKGNhY2hlRW50cnkudmFsdWUuYm9keSwge1xuICAgICAgICAgICAgICAgIGhlYWRlcnMsXG4gICAgICAgICAgICAgICAgc3RhdHVzOiBjYWNoZUVudHJ5LnZhbHVlLnN0YXR1cyB8fCAyMDBcbiAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9O1xuICAgICAgICAvLyBUT0RPOiBhY3RpdmVTcGFuIGNvZGUgcGF0aCBpcyBmb3Igd2hlbiB3cmFwcGVkIGJ5XG4gICAgICAgIC8vIG5leHQtc2VydmVyIGNhbiBiZSByZW1vdmVkIHdoZW4gdGhpcyBpcyBubyBsb25nZXIgdXNlZFxuICAgICAgICBpZiAoYWN0aXZlU3Bhbikge1xuICAgICAgICAgICAgYXdhaXQgaGFuZGxlUmVzcG9uc2UoYWN0aXZlU3Bhbik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBhd2FpdCB0cmFjZXIud2l0aFByb3BhZ2F0ZWRDb250ZXh0KHJlcS5oZWFkZXJzLCAoKT0+dHJhY2VyLnRyYWNlKEJhc2VTZXJ2ZXJTcGFuLmhhbmRsZVJlcXVlc3QsIHtcbiAgICAgICAgICAgICAgICAgICAgc3Bhbk5hbWU6IGAke21ldGhvZH0gJHtyZXEudXJsfWAsXG4gICAgICAgICAgICAgICAgICAgIGtpbmQ6IFNwYW5LaW5kLlNFUlZFUixcbiAgICAgICAgICAgICAgICAgICAgYXR0cmlidXRlczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2h0dHAubWV0aG9kJzogbWV0aG9kLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2h0dHAudGFyZ2V0JzogcmVxLnVybFxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSwgaGFuZGxlUmVzcG9uc2UpKTtcbiAgICAgICAgfVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBpZiAoIShlcnIgaW5zdGFuY2VvZiBOb0ZhbGxiYWNrRXJyb3IpKSB7XG4gICAgICAgICAgICBhd2FpdCByb3V0ZU1vZHVsZS5vblJlcXVlc3RFcnJvcihyZXEsIGVyciwge1xuICAgICAgICAgICAgICAgIHJvdXRlcktpbmQ6ICdBcHAgUm91dGVyJyxcbiAgICAgICAgICAgICAgICByb3V0ZVBhdGg6IG5vcm1hbGl6ZWRTcmNQYWdlLFxuICAgICAgICAgICAgICAgIHJvdXRlVHlwZTogJ3JvdXRlJyxcbiAgICAgICAgICAgICAgICByZXZhbGlkYXRlUmVhc29uOiBnZXRSZXZhbGlkYXRlUmVhc29uKHtcbiAgICAgICAgICAgICAgICAgICAgaXNSZXZhbGlkYXRlLFxuICAgICAgICAgICAgICAgICAgICBpc09uRGVtYW5kUmV2YWxpZGF0ZVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICAvLyByZXRocm93IHNvIHRoYXQgd2UgY2FuIGhhbmRsZSBzZXJ2aW5nIGVycm9yIHBhZ2VcbiAgICAgICAgLy8gSWYgdGhpcyBpcyBkdXJpbmcgc3RhdGljIGdlbmVyYXRpb24sIHRocm93IHRoZSBlcnJvciBhZ2Fpbi5cbiAgICAgICAgaWYgKGlzSXNyKSB0aHJvdyBlcnI7XG4gICAgICAgIC8vIE90aGVyd2lzZSwgc2VuZCBhIDUwMCByZXNwb25zZS5cbiAgICAgICAgYXdhaXQgc2VuZFJlc3BvbnNlKG5vZGVOZXh0UmVxLCBub2RlTmV4dFJlcywgbmV3IFJlc3BvbnNlKG51bGwsIHtcbiAgICAgICAgICAgIHN0YXR1czogNTAwXG4gICAgICAgIH0pKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufVxuXG4vLyMgc291cmNlTWFwcGluZ1VSTD1hcHAtcm91dGUuanMubWFwXG4iXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fagents%2Fappointments%2Froute&page=%2Fapi%2Fagents%2Fappointments%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fagents%2Fappointments%2Froute.ts&appDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(rsc)/./src/app/api/agents/appointments/route.ts":
/*!**************************************************!*\
  !*** ./src/app/api/agents/appointments/route.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var _src_lib_db__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/src/lib/db */ \"(rsc)/./src/lib/db.ts\");\n\n\nasync function GET(request) {\n    const { searchParams } = new URL(request.url);\n    const patientIdentifier = searchParams.get('patient');\n    let filteredList = _src_lib_db__WEBPACK_IMPORTED_MODULE_1__.medicalAppointmentsDatabase;\n    if (patientIdentifier) {\n        filteredList = _src_lib_db__WEBPACK_IMPORTED_MODULE_1__.medicalAppointmentsDatabase.filter((a)=>a.patientIdentifier === patientIdentifier);\n    }\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        recordCount: filteredList.length,\n        medicalAppointments: filteredList\n    });\n}\nasync function POST(request) {\n    const { patientIdentifier, patientFullName, serviceType, scheduledStartTime, clinicalNotes } = await request.json();\n    if (!patientFullName || !scheduledStartTime) {\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            errorMessage: \"Patient name and scheduled start time are required.\"\n        }, {\n            status: 400\n        });\n    }\n    const newAppointment = {\n        identifier: \"appointment-\" + Math.floor(1000 + Math.random() * 9000),\n        bookingStatus: \"pending\",\n        serviceCategory: [\n            {\n                clinicalCoding: [\n                    {\n                        codingSystem: \"http://snomed.info/sct\",\n                        clinicalCode: \"359671007\",\n                        displayTerm: \"Preventive dental service\"\n                    }\n                ],\n                descriptiveText: serviceType || \"General Routine Care\"\n            }\n        ],\n        appointmentDescription: `Scheduled Medical Care: ${serviceType || \"General Consultation\"}`,\n        scheduledStartTime: scheduledStartTime,\n        durationInMinutes: 40,\n        patientIdentifier: patientIdentifier || \"Anonymous\",\n        patientFullName: patientFullName,\n        practitionerFullName: \"Senior Medical Officer\",\n        creationTimestamp: new Date().toISOString(),\n        clinicalNotes: clinicalNotes || \"\"\n    };\n    _src_lib_db__WEBPACK_IMPORTED_MODULE_1__.medicalAppointmentsDatabase.unshift(newAppointment);\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json(newAppointment, {\n        status: 201\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvYXBwL2FwaS9hZ2VudHMvYXBwb2ludG1lbnRzL3JvdXRlLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBMkM7QUFDZ0I7QUFFcEQsZUFBZUUsSUFBSUMsT0FBZ0I7SUFDeEMsTUFBTSxFQUFFQyxZQUFZLEVBQUUsR0FBRyxJQUFJQyxJQUFJRixRQUFRRyxHQUFHO0lBQzVDLE1BQU1DLG9CQUFvQkgsYUFBYUksR0FBRyxDQUFDO0lBRTNDLElBQUlDLGVBQWVSLG9FQUEyQkE7SUFDOUMsSUFBSU0sbUJBQW1CO1FBQ3JCRSxlQUFlUixvRUFBMkJBLENBQUNTLE1BQU0sQ0FBQyxDQUFDQyxJQUFNQSxFQUFFSixpQkFBaUIsS0FBS0E7SUFDbkY7SUFDQSxPQUFPUCxxREFBWUEsQ0FBQ1ksSUFBSSxDQUFDO1FBQ3ZCQyxhQUFhSixhQUFhSyxNQUFNO1FBQ2hDQyxxQkFBcUJOO0lBQ3ZCO0FBQ0Y7QUFFTyxlQUFlTyxLQUFLYixPQUFnQjtJQUN6QyxNQUFNLEVBQUVJLGlCQUFpQixFQUFFVSxlQUFlLEVBQUVDLFdBQVcsRUFBRUMsa0JBQWtCLEVBQUVDLGFBQWEsRUFBRSxHQUFHLE1BQU1qQixRQUFRUyxJQUFJO0lBRWpILElBQUksQ0FBQ0ssbUJBQW1CLENBQUNFLG9CQUFvQjtRQUMzQyxPQUFPbkIscURBQVlBLENBQUNZLElBQUksQ0FBQztZQUFFUyxjQUFjO1FBQXNELEdBQUc7WUFBRUMsUUFBUTtRQUFJO0lBQ2xIO0lBRUEsTUFBTUMsaUJBQWlCO1FBQ3JCQyxZQUFZLGlCQUFpQkMsS0FBS0MsS0FBSyxDQUFDLE9BQU9ELEtBQUtFLE1BQU0sS0FBSztRQUMvREMsZUFBZTtRQUNmQyxpQkFBaUI7WUFDZjtnQkFDRUMsZ0JBQWdCO29CQUFDO3dCQUFFQyxjQUFjO3dCQUEwQkMsY0FBYzt3QkFBYUMsYUFBYTtvQkFBNEI7aUJBQUU7Z0JBQ2pJQyxpQkFBaUJoQixlQUFlO1lBQ2xDO1NBQ0Q7UUFDRGlCLHdCQUF3QixDQUFDLHdCQUF3QixFQUFFakIsZUFBZSx3QkFBd0I7UUFDMUZDLG9CQUFvQkE7UUFDcEJpQixtQkFBbUI7UUFDbkI3QixtQkFBbUJBLHFCQUFxQjtRQUN4Q1UsaUJBQWlCQTtRQUNqQm9CLHNCQUFzQjtRQUN0QkMsbUJBQW1CLElBQUlDLE9BQU9DLFdBQVc7UUFDekNwQixlQUFlQSxpQkFBaUI7SUFDbEM7SUFFQW5CLG9FQUEyQkEsQ0FBQ3dDLE9BQU8sQ0FBQ2xCO0lBQ3BDLE9BQU92QixxREFBWUEsQ0FBQ1ksSUFBSSxDQUFDVyxnQkFBZ0I7UUFBRUQsUUFBUTtJQUFJO0FBQ3pEIiwic291cmNlcyI6WyJDOlxcVXNlcnNcXE5TSFVUSSBNRURBTlxcT25lRHJpdmVcXERlc2t0b3BcXHRoZWh1YmRlbnRhbFxcc3JjXFxhcHBcXGFwaVxcYWdlbnRzXFxhcHBvaW50bWVudHNcXHJvdXRlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5leHRSZXNwb25zZSB9IGZyb20gJ25leHQvc2VydmVyJztcbmltcG9ydCB7IG1lZGljYWxBcHBvaW50bWVudHNEYXRhYmFzZSB9IGZyb20gJ0Avc3JjL2xpYi9kYic7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBHRVQocmVxdWVzdDogUmVxdWVzdCkge1xuICBjb25zdCB7IHNlYXJjaFBhcmFtcyB9ID0gbmV3IFVSTChyZXF1ZXN0LnVybCk7XG4gIGNvbnN0IHBhdGllbnRJZGVudGlmaWVyID0gc2VhcmNoUGFyYW1zLmdldCgncGF0aWVudCcpO1xuICBcbiAgbGV0IGZpbHRlcmVkTGlzdCA9IG1lZGljYWxBcHBvaW50bWVudHNEYXRhYmFzZTtcbiAgaWYgKHBhdGllbnRJZGVudGlmaWVyKSB7XG4gICAgZmlsdGVyZWRMaXN0ID0gbWVkaWNhbEFwcG9pbnRtZW50c0RhdGFiYXNlLmZpbHRlcigoYSkgPT4gYS5wYXRpZW50SWRlbnRpZmllciA9PT0gcGF0aWVudElkZW50aWZpZXIpO1xuICB9XG4gIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7XG4gICAgcmVjb3JkQ291bnQ6IGZpbHRlcmVkTGlzdC5sZW5ndGgsXG4gICAgbWVkaWNhbEFwcG9pbnRtZW50czogZmlsdGVyZWRMaXN0XG4gIH0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gUE9TVChyZXF1ZXN0OiBSZXF1ZXN0KSB7XG4gIGNvbnN0IHsgcGF0aWVudElkZW50aWZpZXIsIHBhdGllbnRGdWxsTmFtZSwgc2VydmljZVR5cGUsIHNjaGVkdWxlZFN0YXJ0VGltZSwgY2xpbmljYWxOb3RlcyB9ID0gYXdhaXQgcmVxdWVzdC5qc29uKCk7XG5cbiAgaWYgKCFwYXRpZW50RnVsbE5hbWUgfHwgIXNjaGVkdWxlZFN0YXJ0VGltZSkge1xuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yTWVzc2FnZTogXCJQYXRpZW50IG5hbWUgYW5kIHNjaGVkdWxlZCBzdGFydCB0aW1lIGFyZSByZXF1aXJlZC5cIiB9LCB7IHN0YXR1czogNDAwIH0pO1xuICB9XG5cbiAgY29uc3QgbmV3QXBwb2ludG1lbnQgPSB7XG4gICAgaWRlbnRpZmllcjogXCJhcHBvaW50bWVudC1cIiArIE1hdGguZmxvb3IoMTAwMCArIE1hdGgucmFuZG9tKCkgKiA5MDAwKSxcbiAgICBib29raW5nU3RhdHVzOiBcInBlbmRpbmdcIixcbiAgICBzZXJ2aWNlQ2F0ZWdvcnk6IFtcbiAgICAgIHtcbiAgICAgICAgY2xpbmljYWxDb2Rpbmc6IFt7IGNvZGluZ1N5c3RlbTogXCJodHRwOi8vc25vbWVkLmluZm8vc2N0XCIsIGNsaW5pY2FsQ29kZTogXCIzNTk2NzEwMDdcIiwgZGlzcGxheVRlcm06IFwiUHJldmVudGl2ZSBkZW50YWwgc2VydmljZVwiIH1dLFxuICAgICAgICBkZXNjcmlwdGl2ZVRleHQ6IHNlcnZpY2VUeXBlIHx8IFwiR2VuZXJhbCBSb3V0aW5lIENhcmVcIlxuICAgICAgfVxuICAgIF0sXG4gICAgYXBwb2ludG1lbnREZXNjcmlwdGlvbjogYFNjaGVkdWxlZCBNZWRpY2FsIENhcmU6ICR7c2VydmljZVR5cGUgfHwgXCJHZW5lcmFsIENvbnN1bHRhdGlvblwifWAsXG4gICAgc2NoZWR1bGVkU3RhcnRUaW1lOiBzY2hlZHVsZWRTdGFydFRpbWUsXG4gICAgZHVyYXRpb25Jbk1pbnV0ZXM6IDQwLFxuICAgIHBhdGllbnRJZGVudGlmaWVyOiBwYXRpZW50SWRlbnRpZmllciB8fCBcIkFub255bW91c1wiLFxuICAgIHBhdGllbnRGdWxsTmFtZTogcGF0aWVudEZ1bGxOYW1lLFxuICAgIHByYWN0aXRpb25lckZ1bGxOYW1lOiBcIlNlbmlvciBNZWRpY2FsIE9mZmljZXJcIixcbiAgICBjcmVhdGlvblRpbWVzdGFtcDogbmV3IERhdGUoKS50b0lTT1N0cmluZygpLFxuICAgIGNsaW5pY2FsTm90ZXM6IGNsaW5pY2FsTm90ZXMgfHwgXCJcIlxuICB9O1xuXG4gIG1lZGljYWxBcHBvaW50bWVudHNEYXRhYmFzZS51bnNoaWZ0KG5ld0FwcG9pbnRtZW50IGFzIGFueSk7XG4gIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbihuZXdBcHBvaW50bWVudCwgeyBzdGF0dXM6IDIwMSB9KTtcbn1cbiJdLCJuYW1lcyI6WyJOZXh0UmVzcG9uc2UiLCJtZWRpY2FsQXBwb2ludG1lbnRzRGF0YWJhc2UiLCJHRVQiLCJyZXF1ZXN0Iiwic2VhcmNoUGFyYW1zIiwiVVJMIiwidXJsIiwicGF0aWVudElkZW50aWZpZXIiLCJnZXQiLCJmaWx0ZXJlZExpc3QiLCJmaWx0ZXIiLCJhIiwianNvbiIsInJlY29yZENvdW50IiwibGVuZ3RoIiwibWVkaWNhbEFwcG9pbnRtZW50cyIsIlBPU1QiLCJwYXRpZW50RnVsbE5hbWUiLCJzZXJ2aWNlVHlwZSIsInNjaGVkdWxlZFN0YXJ0VGltZSIsImNsaW5pY2FsTm90ZXMiLCJlcnJvck1lc3NhZ2UiLCJzdGF0dXMiLCJuZXdBcHBvaW50bWVudCIsImlkZW50aWZpZXIiLCJNYXRoIiwiZmxvb3IiLCJyYW5kb20iLCJib29raW5nU3RhdHVzIiwic2VydmljZUNhdGVnb3J5IiwiY2xpbmljYWxDb2RpbmciLCJjb2RpbmdTeXN0ZW0iLCJjbGluaWNhbENvZGUiLCJkaXNwbGF5VGVybSIsImRlc2NyaXB0aXZlVGV4dCIsImFwcG9pbnRtZW50RGVzY3JpcHRpb24iLCJkdXJhdGlvbkluTWludXRlcyIsInByYWN0aXRpb25lckZ1bGxOYW1lIiwiY3JlYXRpb25UaW1lc3RhbXAiLCJEYXRlIiwidG9JU09TdHJpbmciLCJ1bnNoaWZ0Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./src/app/api/agents/appointments/route.ts\n");

/***/ }),

/***/ "(rsc)/./src/lib/db.ts":
/*!***********************!*\
  !*** ./src/lib/db.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   clinicalEncountersDatabase: () => (/* binding */ clinicalEncountersDatabase),\n/* harmony export */   financialInvoicesDatabase: () => (/* binding */ financialInvoicesDatabase),\n/* harmony export */   getGeminiClient: () => (/* binding */ getGeminiClient),\n/* harmony export */   handleRuleBasedTriage: () => (/* binding */ handleRuleBasedTriage),\n/* harmony export */   medicalAppointmentsDatabase: () => (/* binding */ medicalAppointmentsDatabase),\n/* harmony export */   medicalPatientsDatabase: () => (/* binding */ medicalPatientsDatabase),\n/* harmony export */   medicationPrescriptionsDatabase: () => (/* binding */ medicationPrescriptionsDatabase)\n/* harmony export */ });\n/* harmony import */ var _google_genai__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @google/genai */ \"(rsc)/./node_modules/@google/genai/dist/node/index.mjs\");\n\nlet artificialIntelligenceClient = null;\nfunction getGeminiClient() {\n    if (!artificialIntelligenceClient) {\n        const accessKey = process.env.GEMINI_API_KEY;\n        if (accessKey) {\n            artificialIntelligenceClient = new _google_genai__WEBPACK_IMPORTED_MODULE_0__.GoogleGenAI({\n                apiKey: accessKey,\n                httpOptions: {\n                    headers: {\n                        \"User-Agent\": \"aistudio-build\"\n                    }\n                }\n            });\n        }\n    }\n    return artificialIntelligenceClient;\n}\nconst medicalPatientsDatabase = [\n    {\n        identifier: \"patient-001\",\n        isActive: true,\n        patientName: [\n            {\n                nameUse: \"official\",\n                familyName: \"Musoke\",\n                givenNames: [\n                    \"Derrick\"\n                ],\n                fullName: \"Derrick Musoke\"\n            }\n        ],\n        telecommunications: [\n            {\n                communicationSystem: \"phone\",\n                contactValue: \"+256 701 554321\",\n                contactUse: \"mobile\"\n            },\n            {\n                communicationSystem: \"email\",\n                contactValue: \"derrick.m@gmail.com\",\n                contactUse: \"home\"\n            }\n        ],\n        genderIdentity: \"male\",\n        dateOfBirth: \"1994-08-12\",\n        residentialAddress: [\n            {\n                addressLines: [\n                    \"Kisementi, Kololo\"\n                ],\n                cityName: \"Kampala\",\n                countryName: \"Uganda\"\n            }\n        ]\n    },\n    {\n        identifier: \"patient-002\",\n        isActive: true,\n        patientName: [\n            {\n                nameUse: \"official\",\n                familyName: \"Namatovu\",\n                givenNames: [\n                    \"Priscila\"\n                ],\n                fullName: \"Priscila Namatovu\"\n            }\n        ],\n        telecommunications: [\n            {\n                communicationSystem: \"phone\",\n                contactValue: \"+256 772 101202\",\n                contactUse: \"mobile\"\n            },\n            {\n                communicationSystem: \"email\",\n                contactValue: \"namatovu.p@yahoo.com\",\n                contactUse: \"home\"\n            }\n        ],\n        genderIdentity: \"female\",\n        dateOfBirth: \"1989-11-23\",\n        residentialAddress: [\n            {\n                addressLines: [\n                    \"Mengo Hill Road\"\n                ],\n                cityName: \"Kampala\",\n                countryName: \"Uganda\"\n            }\n        ]\n    }\n];\nconst medicalAppointmentsDatabase = [\n    {\n        identifier: \"appointment-101\",\n        bookingStatus: \"booked\",\n        serviceCategory: [\n            {\n                clinicalCoding: [\n                    {\n                        codingSystem: \"http://snomed.info/sct\",\n                        clinicalCode: \"359671007\",\n                        displayTerm: \"Preventive dental service\"\n                    }\n                ],\n                descriptiveText: \"Routine Dental Cleaning and Scaling\"\n            }\n        ],\n        appointmentDescription: \"Bi-annual periodontal maintenance and prophylaxis\",\n        scheduledStartTime: \"2026-06-12T10:30:00\",\n        durationInMinutes: 45,\n        patientIdentifier: \"patient-001\",\n        patientFullName: \"Derrick Musoke\",\n        practitionerFullName: \"Dr. Raymond Kakonge, Dental Surgeon\",\n        creationTimestamp: \"2026-06-08T14:20:00\",\n        clinicalNotes: \"Patient reports mild scaling on molar 37.\"\n    }\n];\nconst clinicalEncountersDatabase = [];\nconst medicationPrescriptionsDatabase = [];\nconst financialInvoicesDatabase = [];\nfunction handleRuleBasedTriage(patientSymptoms) {\n    const lowerSymptoms = patientSymptoms.toLowerCase();\n    let recommendedCategory = \"General Consultation\";\n    let clinicalTerminology = \"401910008\";\n    let clinicalPriority = \"Routine\";\n    let keyCareAdvice = [\n        \"Schedule a clinical diagnostic appointment.\",\n        \"Avoid extreme temperatures in foods and beverages.\",\n        \"Maintain gentle oral hygiene.\"\n    ];\n    if (lowerSymptoms.includes(\"pain\") || lowerSymptoms.includes(\"throbbing\")) {\n        clinicalPriority = \"Urgent\";\n        recommendedCategory = \"Emergency Dental Care and Pain Relief\";\n        clinicalTerminology = \"387652009\";\n        keyCareAdvice = [\n            \"Take mild pain relievers as recommended by a pharmacist.\",\n            \"Rinse gently with warm salt water.\",\n            \"Seek emergency consultation if the pain prevents sleep.\"\n        ];\n    }\n    return {\n        observationIdentifier: \"triage-fallback-\" + Math.floor(Math.random() * 100000),\n        symptomsEvaluated: patientSymptoms,\n        recommendedCareCategory: recommendedCategory,\n        clinicalTerminologyCode: clinicalTerminology,\n        clinicalPriorityLevel: clinicalPriority,\n        homeCareInstructions: keyCareAdvice,\n        systemDiagnosisNotes: \"Computed using Hub Rule-Based Engine. Activate artificial intelligence for full evaluation.\"\n    };\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Vyx1QkFBdUJWO1FBQ3ZCVyxzQkFBc0JWO1FBQ3RCVyxzQkFBc0I7SUFDeEI7QUFDRiIsInNvdXJjZXMiOlsiQzpcXFVzZXJzXFxOU0hVVEkgTUVEQU5cXE9uZURyaXZlXFxEZXNrdG9wXFx0aGVodWJkZW50YWxcXHNyY1xcbGliXFxkYi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBHb29nbGVHZW5BSSB9IGZyb20gXCJAZ29vZ2xlL2dlbmFpXCI7XG5pbXBvcnQge1xuICBSZWdpc3RlcmVkTWVkaWNhbFBhdGllbnQsXG4gIFNjaGVkdWxlZE1lZGljYWxBcHBvaW50bWVudCxcbiAgTWVkaWNhbFRyaWFnZU9ic2VydmF0aW9uLFxuICBDbGluaWNhbE1lZGljYWxFbmNvdW50ZXIsXG4gIE1lZGljYXRpb25QcmVzY3JpcHRpb24sXG4gIEZpbmFuY2lhbFRyZWF0bWVudEludm9pY2Vcbn0gZnJvbSBcIi4uL3R5cGVzXCI7XG5cbmxldCBhcnRpZmljaWFsSW50ZWxsaWdlbmNlQ2xpZW50OiBHb29nbGVHZW5BSSB8IG51bGwgPSBudWxsO1xuZXhwb3J0IGZ1bmN0aW9uIGdldEdlbWluaUNsaWVudCgpOiBHb29nbGVHZW5BSSB8IG51bGwge1xuICBpZiAoIWFydGlmaWNpYWxJbnRlbGxpZ2VuY2VDbGllbnQpIHtcbiAgICBjb25zdCBhY2Nlc3NLZXkgPSBwcm9jZXNzLmVudi5HRU1JTklfQVBJX0tFWTtcbiAgICBpZiAoYWNjZXNzS2V5KSB7XG4gICAgICBhcnRpZmljaWFsSW50ZWxsaWdlbmNlQ2xpZW50ID0gbmV3IEdvb2dsZUdlbkFJKHtcbiAgICAgICAgYXBpS2V5OiBhY2Nlc3NLZXksXG4gICAgICAgIGh0dHBPcHRpb25zOiB7XG4gICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgXCJVc2VyLUFnZW50XCI6IFwiYWlzdHVkaW8tYnVpbGRcIixcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG4gIHJldHVybiBhcnRpZmljaWFsSW50ZWxsaWdlbmNlQ2xpZW50O1xufVxuXG5leHBvcnQgY29uc3QgbWVkaWNhbFBhdGllbnRzRGF0YWJhc2U6IFJlZ2lzdGVyZWRNZWRpY2FsUGF0aWVudFtdID0gW1xuICB7XG4gICAgaWRlbnRpZmllcjogXCJwYXRpZW50LTAwMVwiLFxuICAgIGlzQWN0aXZlOiB0cnVlLFxuICAgIHBhdGllbnROYW1lOiBbeyBuYW1lVXNlOiBcIm9mZmljaWFsXCIsIGZhbWlseU5hbWU6IFwiTXVzb2tlXCIsIGdpdmVuTmFtZXM6IFtcIkRlcnJpY2tcIl0sIGZ1bGxOYW1lOiBcIkRlcnJpY2sgTXVzb2tlXCIgfV0sXG4gICAgdGVsZWNvbW11bmljYXRpb25zOiBbXG4gICAgICB7IGNvbW11bmljYXRpb25TeXN0ZW06IFwicGhvbmVcIiwgY29udGFjdFZhbHVlOiBcIisyNTYgNzAxIDU1NDMyMVwiLCBjb250YWN0VXNlOiBcIm1vYmlsZVwiIH0sXG4gICAgICB7IGNvbW11bmljYXRpb25TeXN0ZW06IFwiZW1haWxcIiwgY29udGFjdFZhbHVlOiBcImRlcnJpY2subUBnbWFpbC5jb21cIiwgY29udGFjdFVzZTogXCJob21lXCIgfVxuICAgIF0sXG4gICAgZ2VuZGVySWRlbnRpdHk6IFwibWFsZVwiLFxuICAgIGRhdGVPZkJpcnRoOiBcIjE5OTQtMDgtMTJcIixcbiAgICByZXNpZGVudGlhbEFkZHJlc3M6IFt7IGFkZHJlc3NMaW5lczogW1wiS2lzZW1lbnRpLCBLb2xvbG9cIl0sIGNpdHlOYW1lOiBcIkthbXBhbGFcIiwgY291bnRyeU5hbWU6IFwiVWdhbmRhXCIgfV1cbiAgfSxcbiAge1xuICAgIGlkZW50aWZpZXI6IFwicGF0aWVudC0wMDJcIixcbiAgICBpc0FjdGl2ZTogdHJ1ZSxcbiAgICBwYXRpZW50TmFtZTogW3sgbmFtZVVzZTogXCJvZmZpY2lhbFwiLCBmYW1pbHlOYW1lOiBcIk5hbWF0b3Z1XCIsIGdpdmVuTmFtZXM6IFtcIlByaXNjaWxhXCJdLCBmdWxsTmFtZTogXCJQcmlzY2lsYSBOYW1hdG92dVwiIH1dLFxuICAgIHRlbGVjb21tdW5pY2F0aW9uczogW1xuICAgICAgeyBjb21tdW5pY2F0aW9uU3lzdGVtOiBcInBob25lXCIsIGNvbnRhY3RWYWx1ZTogXCIrMjU2IDc3MiAxMDEyMDJcIiwgY29udGFjdFVzZTogXCJtb2JpbGVcIiB9LFxuICAgICAgeyBjb21tdW5pY2F0aW9uU3lzdGVtOiBcImVtYWlsXCIsIGNvbnRhY3RWYWx1ZTogXCJuYW1hdG92dS5wQHlhaG9vLmNvbVwiLCBjb250YWN0VXNlOiBcImhvbWVcIiB9XG4gICAgXSxcbiAgICBnZW5kZXJJZGVudGl0eTogXCJmZW1hbGVcIixcbiAgICBkYXRlT2ZCaXJ0aDogXCIxOTg5LTExLTIzXCIsXG4gICAgcmVzaWRlbnRpYWxBZGRyZXNzOiBbeyBhZGRyZXNzTGluZXM6IFtcIk1lbmdvIEhpbGwgUm9hZFwiXSwgY2l0eU5hbWU6IFwiS2FtcGFsYVwiLCBjb3VudHJ5TmFtZTogXCJVZ2FuZGFcIiB9XVxuICB9XG5dO1xuXG5leHBvcnQgY29uc3QgbWVkaWNhbEFwcG9pbnRtZW50c0RhdGFiYXNlOiBTY2hlZHVsZWRNZWRpY2FsQXBwb2ludG1lbnRbXSA9IFtcbiAge1xuICAgIGlkZW50aWZpZXI6IFwiYXBwb2ludG1lbnQtMTAxXCIsXG4gICAgYm9va2luZ1N0YXR1czogXCJib29rZWRcIixcbiAgICBzZXJ2aWNlQ2F0ZWdvcnk6IFtcbiAgICAgIHtcbiAgICAgICAgY2xpbmljYWxDb2Rpbmc6IFt7IGNvZGluZ1N5c3RlbTogXCJodHRwOi8vc25vbWVkLmluZm8vc2N0XCIsIGNsaW5pY2FsQ29kZTogXCIzNTk2NzEwMDdcIiwgZGlzcGxheVRlcm06IFwiUHJldmVudGl2ZSBkZW50YWwgc2VydmljZVwiIH1dLFxuICAgICAgICBkZXNjcmlwdGl2ZVRleHQ6IFwiUm91dGluZSBEZW50YWwgQ2xlYW5pbmcgYW5kIFNjYWxpbmdcIlxuICAgICAgfVxuICAgIF0sXG4gICAgYXBwb2ludG1lbnREZXNjcmlwdGlvbjogXCJCaS1hbm51YWwgcGVyaW9kb250YWwgbWFpbnRlbmFuY2UgYW5kIHByb3BoeWxheGlzXCIsXG4gICAgc2NoZWR1bGVkU3RhcnRUaW1lOiBcIjIwMjYtMDYtMTJUMTA6MzA6MDBcIixcbiAgICBkdXJhdGlvbkluTWludXRlczogNDUsXG4gICAgcGF0aWVudElkZW50aWZpZXI6IFwicGF0aWVudC0wMDFcIixcbiAgICBwYXRpZW50RnVsbE5hbWU6IFwiRGVycmljayBNdXNva2VcIixcbiAgICBwcmFjdGl0aW9uZXJGdWxsTmFtZTogXCJEci4gUmF5bW9uZCBLYWtvbmdlLCBEZW50YWwgU3VyZ2VvblwiLFxuICAgIGNyZWF0aW9uVGltZXN0YW1wOiBcIjIwMjYtMDYtMDhUMTQ6MjA6MDBcIixcbiAgICBjbGluaWNhbE5vdGVzOiBcIlBhdGllbnQgcmVwb3J0cyBtaWxkIHNjYWxpbmcgb24gbW9sYXIgMzcuXCJcbiAgfVxuXTtcblxuZXhwb3J0IGNvbnN0IGNsaW5pY2FsRW5jb3VudGVyc0RhdGFiYXNlOiBDbGluaWNhbE1lZGljYWxFbmNvdW50ZXJbXSA9IFtdO1xuZXhwb3J0IGNvbnN0IG1lZGljYXRpb25QcmVzY3JpcHRpb25zRGF0YWJhc2U6IE1lZGljYXRpb25QcmVzY3JpcHRpb25bXSA9IFtdO1xuZXhwb3J0IGNvbnN0IGZpbmFuY2lhbEludm9pY2VzRGF0YWJhc2U6IEZpbmFuY2lhbFRyZWF0bWVudEludm9pY2VbXSA9IFtdO1xuXG5leHBvcnQgZnVuY3Rpb24gaGFuZGxlUnVsZUJhc2VkVHJpYWdlKHBhdGllbnRTeW1wdG9tczogc3RyaW5nKTogTWVkaWNhbFRyaWFnZU9ic2VydmF0aW9uIHtcbiAgY29uc3QgbG93ZXJTeW1wdG9tcyA9IHBhdGllbnRTeW1wdG9tcy50b0xvd2VyQ2FzZSgpO1xuICBsZXQgcmVjb21tZW5kZWRDYXRlZ29yeSA9IFwiR2VuZXJhbCBDb25zdWx0YXRpb25cIjtcbiAgbGV0IGNsaW5pY2FsVGVybWlub2xvZ3kgPSBcIjQwMTkxMDAwOFwiOyBcbiAgbGV0IGNsaW5pY2FsUHJpb3JpdHk6IFwiUm91dGluZVwiIHwgXCJVcmdlbnRcIiB8IFwiRW1lcmdlbmN5XCIgPSBcIlJvdXRpbmVcIjtcbiAgbGV0IGtleUNhcmVBZHZpY2UgPSBbXG4gICAgXCJTY2hlZHVsZSBhIGNsaW5pY2FsIGRpYWdub3N0aWMgYXBwb2ludG1lbnQuXCIsXG4gICAgXCJBdm9pZCBleHRyZW1lIHRlbXBlcmF0dXJlcyBpbiBmb29kcyBhbmQgYmV2ZXJhZ2VzLlwiLFxuICAgIFwiTWFpbnRhaW4gZ2VudGxlIG9yYWwgaHlnaWVuZS5cIlxuICBdO1xuXG4gIGlmIChsb3dlclN5bXB0b21zLmluY2x1ZGVzKFwicGFpblwiKSB8fCBsb3dlclN5bXB0b21zLmluY2x1ZGVzKFwidGhyb2JiaW5nXCIpKSB7XG4gICAgY2xpbmljYWxQcmlvcml0eSA9IFwiVXJnZW50XCI7XG4gICAgcmVjb21tZW5kZWRDYXRlZ29yeSA9IFwiRW1lcmdlbmN5IERlbnRhbCBDYXJlIGFuZCBQYWluIFJlbGllZlwiO1xuICAgIGNsaW5pY2FsVGVybWlub2xvZ3kgPSBcIjM4NzY1MjAwOVwiO1xuICAgIGtleUNhcmVBZHZpY2UgPSBbXG4gICAgICBcIlRha2UgbWlsZCBwYWluIHJlbGlldmVycyBhcyByZWNvbW1lbmRlZCBieSBhIHBoYXJtYWNpc3QuXCIsXG4gICAgICBcIlJpbnNlIGdlbnRseSB3aXRoIHdhcm0gc2FsdCB3YXRlci5cIixcbiAgICAgIFwiU2VlayBlbWVyZ2VuY3kgY29uc3VsdGF0aW9uIGlmIHRoZSBwYWluIHByZXZlbnRzIHNsZWVwLlwiXG4gICAgXTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgb2JzZXJ2YXRpb25JZGVudGlmaWVyOiBcInRyaWFnZS1mYWxsYmFjay1cIiArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDEwMDAwMCksXG4gICAgc3ltcHRvbXNFdmFsdWF0ZWQ6IHBhdGllbnRTeW1wdG9tcyxcbiAgICByZWNvbW1lbmRlZENhcmVDYXRlZ29yeTogcmVjb21tZW5kZWRDYXRlZ29yeSxcbiAgICBjbGluaWNhbFRlcm1pbm9sb2d5Q29kZTogY2xpbmljYWxUZXJtaW5vbG9neSxcbiAgICBjbGluaWNhbFByaW9yaXR5TGV2ZWw6IGNsaW5pY2FsUHJpb3JpdHksXG4gICAgaG9tZUNhcmVJbnN0cnVjdGlvbnM6IGtleUNhcmVBZHZpY2UsXG4gICAgc3lzdGVtRGlhZ25vc2lzTm90ZXM6IFwiQ29tcHV0ZWQgdXNpbmcgSHViIFJ1bGUtQmFzZWQgRW5naW5lLiBBY3RpdmF0ZSBhcnRpZmljaWFsIGludGVsbGlnZW5jZSBmb3IgZnVsbCBldmFsdWF0aW9uLlwiXG4gIH07XG59XG4iXSwibmFtZXMiOlsiR29vZ2xlR2VuQUkiLCJhcnRpZmljaWFsSW50ZWxsaWdlbmNlQ2xpZW50IiwiZ2V0R2VtaW5pQ2xpZW50IiwiYWNjZXNzS2V5IiwicHJvY2VzcyIsImVudiIsIkdFTUlOSV9BUElfS0VZIiwiYXBpS2V5IiwiaHR0cE9wdGlvbnMiLCJoZWFkZXJzIiwibWVkaWNhbFBhdGllbnRzRGF0YWJhc2UiLCJpZGVudGlmaWVyIiwiaXNBY3RpdmUiLCJwYXRpZW50TmFtZSIsIm5hbWVVc2UiLCJmYW1pbHlOYW1lIiwiZ2l2ZW5OYW1lcyIsImZ1bGxOYW1lIiwidGVsZWNvbW11bmljYXRpb25zIiwiY29tbXVuaWNhdGlvblN5c3RlbSIsImNvbnRhY3RWYWx1ZSIsImNvbnRhY3RVc2UiLCJnZW5kZXJJZGVudGl0eSIsImRhdGVPZkJpcnRoIiwicmVzaWRlbnRpYWxBZGRyZXNzIiwiYWRkcmVzc0xpbmVzIiwiY2l0eU5hbWUiLCJjb3VudHJ5TmFtZSIsIm1lZGljYWxBcHBvaW50bWVudHNEYXRhYmFzZSIsImJvb2tpbmdTdGF0dXMiLCJzZXJ2aWNlQ2F0ZWdvcnkiLCJjbGluaWNhbENvZGluZyIsImNvZGluZ1N5c3RlbSIsImNsaW5pY2FsQ29kZSIsImRpc3BsYXlUZXJtIiwiZGVzY3JpcHRpdmVUZXh0IiwiYXBwb2ludG1lbnREZXNjcmlwdGlvbiIsInNjaGVkdWxlZFN0YXJ0VGltZSIsImR1cmF0aW9uSW5NaW51dGVzIiwicGF0aWVudElkZW50aWZpZXIiLCJwYXRpZW50RnVsbE5hbWUiLCJwcmFjdGl0aW9uZXJGdWxsTmFtZSIsImNyZWF0aW9uVGltZXN0YW1wIiwiY2xpbmljYWxOb3RlcyIsImNsaW5pY2FsRW5jb3VudGVyc0RhdGFiYXNlIiwibWVkaWNhdGlvblByZXNjcmlwdGlvbnNEYXRhYmFzZSIsImZpbmFuY2lhbEludm9pY2VzRGF0YWJhc2UiLCJoYW5kbGVSdWxlQmFzZWRUcmlhZ2UiLCJwYXRpZW50U3ltcHRvbXMiLCJsb3dlclN5bXB0b21zIiwidG9Mb3dlckNhc2UiLCJyZWNvbW1lbmRlZENhdGVnb3J5IiwiY2xpbmljYWxUZXJtaW5vbG9neSIsImNsaW5pY2FsUHJpb3JpdHkiLCJrZXlDYXJlQWR2aWNlIiwiaW5jbHVkZXMiLCJvYnNlcnZhdGlvbklkZW50aWZpZXIiLCJNYXRoIiwiZmxvb3IiLCJyYW5kb20iLCJzeW1wdG9tc0V2YWx1YXRlZCIsInJlY29tbWVuZGVkQ2FyZUNhdGVnb3J5IiwiY2xpbmljYWxUZXJtaW5vbG9neUNvZGUiLCJjbGluaWNhbFByaW9yaXR5TGV2ZWwiLCJob21lQ2FyZUluc3RydWN0aW9ucyIsInN5c3RlbURpYWdub3Npc05vdGVzIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./src/lib/db.ts\n");

/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "../app-render/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/server/app-render/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/action-async-storage.external.js");

/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "./work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "?32c4":
/*!****************************!*\
  !*** bufferutil (ignored) ***!
  \****************************/
/***/ (() => {

/* (ignored) */

/***/ }),

/***/ "?66e9":
/*!********************************!*\
  !*** utf-8-validate (ignored) ***!
  \********************************/
/***/ (() => {

/* (ignored) */

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("assert");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("buffer");

/***/ }),

/***/ "child_process":
/*!********************************!*\
  !*** external "child_process" ***!
  \********************************/
/***/ ((module) => {

"use strict";
module.exports = require("child_process");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("events");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "fs/promises":
/*!******************************!*\
  !*** external "fs/promises" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("fs/promises");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("https");

/***/ }),

/***/ "net":
/*!**********************!*\
  !*** external "net" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("net");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "next/dist/shared/lib/no-fallback-error.external":
/*!******************************************************************!*\
  !*** external "next/dist/shared/lib/no-fallback-error.external" ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/no-fallback-error.external");

/***/ }),

/***/ "next/dist/shared/lib/router/utils/app-paths":
/*!**************************************************************!*\
  !*** external "next/dist/shared/lib/router/utils/app-paths" ***!
  \**************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/app-paths");

/***/ }),

/***/ "node:buffer":
/*!******************************!*\
  !*** external "node:buffer" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:buffer");

/***/ }),

/***/ "node:fs":
/*!**************************!*\
  !*** external "node:fs" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:fs");

/***/ }),

/***/ "node:http":
/*!****************************!*\
  !*** external "node:http" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:http");

/***/ }),

/***/ "node:https":
/*!*****************************!*\
  !*** external "node:https" ***!
  \*****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:https");

/***/ }),

/***/ "node:net":
/*!***************************!*\
  !*** external "node:net" ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:net");

/***/ }),

/***/ "node:path":
/*!****************************!*\
  !*** external "node:path" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:path");

/***/ }),

/***/ "node:process":
/*!*******************************!*\
  !*** external "node:process" ***!
  \*******************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:process");

/***/ }),

/***/ "node:stream":
/*!******************************!*\
  !*** external "node:stream" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:stream");

/***/ }),

/***/ "node:stream/promises":
/*!***************************************!*\
  !*** external "node:stream/promises" ***!
  \***************************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:stream/promises");

/***/ }),

/***/ "node:stream/web":
/*!**********************************!*\
  !*** external "node:stream/web" ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:stream/web");

/***/ }),

/***/ "node:url":
/*!***************************!*\
  !*** external "node:url" ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:url");

/***/ }),

/***/ "node:util":
/*!****************************!*\
  !*** external "node:util" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:util");

/***/ }),

/***/ "node:zlib":
/*!****************************!*\
  !*** external "node:zlib" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:zlib");

/***/ }),

/***/ "os":
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("os");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("path");

/***/ }),

/***/ "process":
/*!**************************!*\
  !*** external "process" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = require("process");

/***/ }),

/***/ "querystring":
/*!******************************!*\
  !*** external "querystring" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("querystring");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "tls":
/*!**********************!*\
  !*** external "tls" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("tls");

/***/ }),

/***/ "tty":
/*!**********************!*\
  !*** external "tty" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("tty");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("util");

/***/ }),

/***/ "worker_threads":
/*!*********************************!*\
  !*** external "worker_threads" ***!
  \*********************************/
/***/ ((module) => {

"use strict";
module.exports = require("worker_threads");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("zlib");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@google","vendor-chunks/google-auth-library","vendor-chunks/ws","vendor-chunks/bignumber.js","vendor-chunks/gaxios","vendor-chunks/json-bigint","vendor-chunks/google-logging-utils","vendor-chunks/gcp-metadata","vendor-chunks/jws","vendor-chunks/jwa","vendor-chunks/retry","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/base64-js","vendor-chunks/extend","vendor-chunks/p-retry","vendor-chunks/safe-buffer","vendor-chunks/buffer-equal-constant-time"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fagents%2Fappointments%2Froute&page=%2Fapi%2Fagents%2Fappointments%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fagents%2Fappointments%2Froute.ts&appDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CNSHUTI%20MEDAN%5COneDrive%5CDesktop%5Cthehubdental&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=!")));
module.exports = __webpack_exports__;

})();