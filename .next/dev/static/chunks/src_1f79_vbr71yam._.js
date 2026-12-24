(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/page.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProductCard$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ProductCard.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProductControls$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ProductControls.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Pagination$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Pagination.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
function Catalog() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(42);
    if ($[0] !== "f89384eec489ba4be98513da7132a9880c0b79072ce3f64a549f234b61b83832") {
        for(let $i = 0; $i < 42; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f89384eec489ba4be98513da7132a9880c0b79072ce3f64a549f234b61b83832";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    let t0;
    if ($[1] !== params) {
        t0 = params.get("q") || "";
        $[1] = params;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const q = t0;
    let t1;
    if ($[3] !== params) {
        t1 = params.get("category") || "";
        $[3] = params;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    const category = t1;
    let t2;
    if ($[5] !== params) {
        t2 = params.get("sort") || "newest";
        $[5] = params;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    const sort = t2;
    let t3;
    if ($[7] !== params) {
        t3 = Number(params.get("page")) || 1;
        $[7] = params;
        $[8] = t3;
    } else {
        t3 = $[8];
    }
    const page = t3;
    let t4;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            loading: true,
            error: "",
            data: null
        };
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t4);
    let t5;
    let t6;
    if ($[10] !== category || $[11] !== page || $[12] !== q || $[13] !== sort) {
        t5 = ({
            "Catalog[useEffect()]": ()=>{
                let cancelled = false;
                const qs = new URLSearchParams();
                if (q) {
                    qs.set("q", q);
                }
                if (category) {
                    qs.set("category", category);
                }
                qs.set("sort", sort);
                qs.set("page", String(page));
                qs.set("limit", "12");
                setState(_CatalogUseEffectSetState);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"])(`/api/products?${qs.toString()}`).then({
                    "Catalog[useEffect() > (anonymous)()]": (data)=>{
                        if (!cancelled) {
                            setState({
                                loading: false,
                                error: "",
                                data
                            });
                        }
                    }
                }["Catalog[useEffect() > (anonymous)()]"]).catch({
                    "Catalog[useEffect() > (anonymous)()]": (err)=>{
                        if (!cancelled) {
                            setState({
                                loading: false,
                                error: err.message,
                                data: null
                            });
                        }
                    }
                }["Catalog[useEffect() > (anonymous)()]"]);
                return ()=>{
                    cancelled = true;
                };
            }
        })["Catalog[useEffect()]"];
        t6 = [
            q,
            category,
            sort,
            page
        ];
        $[10] = category;
        $[11] = page;
        $[12] = q;
        $[13] = sort;
        $[14] = t5;
        $[15] = t6;
    } else {
        t5 = $[14];
        t6 = $[15];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t5, t6);
    let t7;
    if ($[16] !== params || $[17] !== router) {
        t7 = function update(patch) {
            const next = new URLSearchParams(params.toString());
            for (const [key, value] of Object.entries(patch)){
                if (value) {
                    next.set(key, String(value));
                } else {
                    next.delete(key);
                }
            }
            if (!("page" in patch)) {
                next.delete("page");
            }
            router.push(`/?${next.toString()}`);
        };
        $[16] = params;
        $[17] = router;
        $[18] = t7;
    } else {
        t7 = $[18];
    }
    const update = t7;
    const { loading, error, data: data_0 } = state;
    let t8;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "mb-4 text-2xl font-semibold",
            children: "Products"
        }, void 0, false, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 153,
            columnNumber: 10
        }, this);
        $[19] = t8;
    } else {
        t8 = $[19];
    }
    let t9;
    if ($[20] !== category || $[21] !== q || $[22] !== sort || $[23] !== update) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProductControls$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            q: q,
            category: category,
            sort: sort,
            onChange: update
        }, void 0, false, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 160,
            columnNumber: 10
        }, this);
        $[20] = category;
        $[21] = q;
        $[22] = sort;
        $[23] = update;
        $[24] = t9;
    } else {
        t9 = $[24];
    }
    let t10;
    if ($[25] !== error) {
        t10 = error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "alert",
            className: "mb-4 rounded bg-red-50 p-3 text-sm text-red-700",
            children: error
        }, void 0, false, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 171,
            columnNumber: 20
        }, this);
        $[25] = error;
        $[26] = t10;
    } else {
        t10 = $[26];
    }
    let t11;
    if ($[27] !== loading) {
        t11 = loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
            children: Array.from({
                length: 6
            }).map(_CatalogAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 179,
            columnNumber: 22
        }, this);
        $[27] = loading;
        $[28] = t11;
    } else {
        t11 = $[28];
    }
    let t12;
    if ($[29] !== data_0 || $[30] !== loading) {
        t12 = !loading && data_0 && data_0.items.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "rounded border p-8 text-center text-gray-500",
            children: "No products match your search."
        }, void 0, false, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 189,
            columnNumber: 62
        }, this);
        $[29] = data_0;
        $[30] = loading;
        $[31] = t12;
    } else {
        t12 = $[31];
    }
    let t13;
    if ($[32] !== data_0 || $[33] !== loading || $[34] !== update) {
        t13 = !loading && data_0 && data_0.items.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mb-3 text-sm text-gray-500",
                    children: [
                        data_0.total,
                        " products found"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.js",
                    lineNumber: 198,
                    columnNumber: 62
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
                    children: data_0.items.map(_CatalogData_0ItemsMap)
                }, void 0, false, {
                    fileName: "[project]/src/app/page.js",
                    lineNumber: 198,
                    columnNumber: 137
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Pagination$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    page: data_0.page,
                    totalPages: data_0.totalPages,
                    onChange: {
                        "Catalog[<Pagination>.onChange]": (p_0)=>update({
                                page: p_0
                            })
                    }["Catalog[<Pagination>.onChange]"]
                }, void 0, false, {
                    fileName: "[project]/src/app/page.js",
                    lineNumber: 198,
                    columnNumber: 255
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 198,
            columnNumber: 60
        }, this);
        $[32] = data_0;
        $[33] = loading;
        $[34] = update;
        $[35] = t13;
    } else {
        t13 = $[35];
    }
    let t14;
    if ($[36] !== t10 || $[37] !== t11 || $[38] !== t12 || $[39] !== t13 || $[40] !== t9) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "mx-auto max-w-6xl p-4",
            children: [
                t8,
                t9,
                t10,
                t11,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 212,
            columnNumber: 11
        }, this);
        $[36] = t10;
        $[37] = t11;
        $[38] = t12;
        $[39] = t13;
        $[40] = t9;
        $[41] = t14;
    } else {
        t14 = $[41];
    }
    return t14;
}
_s(Catalog, "+UBHZg8T4WZUk9MiMBfz/pmvGL0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = Catalog;
function _CatalogData_0ItemsMap(p) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProductCard$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        product: p
    }, p.id, false, {
        fileName: "[project]/src/app/page.js",
        lineNumber: 225,
        columnNumber: 10
    }, this);
}
function _CatalogAnonymous(_, i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "h-60 animate-pulse rounded bg-gray-100"
    }, i, false, {
        fileName: "[project]/src/app/page.js",
        lineNumber: 228,
        columnNumber: 10
    }, this);
}
function _CatalogUseEffectSetState(s) {
    return {
        ...s,
        loading: true,
        error: ""
    };
}
function HomePage() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "f89384eec489ba4be98513da7132a9880c0b79072ce3f64a549f234b61b83832") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f89384eec489ba4be98513da7132a9880c0b79072ce3f64a549f234b61b83832";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: null,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Catalog, {}, void 0, false, {
                fileName: "[project]/src/app/page.js",
                lineNumber: 247,
                columnNumber: 36
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/page.js",
            lineNumber: 247,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c1 = HomePage;
var _c, _c1;
__turbopack_context__.k.register(_c, "Catalog");
__turbopack_context__.k.register(_c1, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Pagination.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Pagination
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
;
;
function Pagination(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(20);
    if ($[0] !== "d20ae903b926d3137788978d4969cd3f2ba040ba39e25856c74218a34ac36586") {
        for(let $i = 0; $i < 20; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d20ae903b926d3137788978d4969cd3f2ba040ba39e25856c74218a34ac36586";
    }
    const { page, totalPages, onChange } = t0;
    if (totalPages <= 1) {
        return null;
    }
    const t1 = page <= 1;
    let t2;
    if ($[1] !== onChange || $[2] !== page) {
        t2 = ({
            "Pagination[<button>.onClick]": ()=>onChange(page - 1)
        })["Pagination[<button>.onClick]"];
        $[1] = onChange;
        $[2] = page;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== t1 || $[5] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            disabled: t1,
            onClick: t2,
            className: "rounded border px-3 py-1 disabled:opacity-40",
            children: "Previous"
        }, void 0, false, {
            fileName: "[project]/src/components/Pagination.jsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] !== page || $[8] !== totalPages) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-sm",
            children: [
                "Page ",
                page,
                " of ",
                totalPages
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Pagination.jsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[7] = page;
        $[8] = totalPages;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    const t5 = page >= totalPages;
    let t6;
    if ($[10] !== onChange || $[11] !== page) {
        t6 = ({
            "Pagination[<button>.onClick]": ()=>onChange(page + 1)
        })["Pagination[<button>.onClick]"];
        $[10] = onChange;
        $[11] = page;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== t5 || $[14] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            disabled: t5,
            onClick: t6,
            className: "rounded border px-3 py-1 disabled:opacity-40",
            children: "Next"
        }, void 0, false, {
            fileName: "[project]/src/components/Pagination.jsx",
            lineNumber: 62,
            columnNumber: 10
        }, this);
        $[13] = t5;
        $[14] = t6;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    let t8;
    if ($[16] !== t3 || $[17] !== t4 || $[18] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-6 flex items-center justify-center gap-4",
            children: [
                t3,
                t4,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Pagination.jsx",
            lineNumber: 71,
            columnNumber: 10
        }, this);
        $[16] = t3;
        $[17] = t4;
        $[18] = t7;
        $[19] = t8;
    } else {
        t8 = $[19];
    }
    return t8;
}
_c = Pagination;
var _c;
__turbopack_context__.k.register(_c, "Pagination");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ProductCard.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProductCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-client] (ecmascript)");
;
;
;
;
function ProductCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(23);
    if ($[0] !== "2820f5f1e3133d78887e903678083fa159d19c335e68169ba56277cc1a819bab") {
        for(let $i = 0; $i < 23; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2820f5f1e3133d78887e903678083fa159d19c335e68169ba56277cc1a819bab";
    }
    const { product } = t0;
    const outOfStock = product.stock <= 0;
    const t1 = `/products/${product.id}`;
    let t2;
    if ($[1] !== product.category) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-3 flex h-32 items-center justify-center rounded bg-gray-100 text-sm text-gray-400",
            children: product.category
        }, void 0, false, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = product.category;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== product.title) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "font-medium",
            children: product.title
        }, void 0, false, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 27,
            columnNumber: 10
        }, this);
        $[3] = product.title;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== product.sellerName) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-500",
            children: [
                "by ",
                product.sellerName
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 35,
            columnNumber: 10
        }, this);
        $[5] = product.sellerName;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== product.priceCents) {
        t5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(product.priceCents);
        $[7] = product.priceCents;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-semibold",
            children: t5
        }, void 0, false, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 51,
            columnNumber: 10
        }, this);
        $[9] = t5;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== outOfStock || $[12] !== product.stock) {
        t7 = outOfStock ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs text-red-600",
            children: "Out of stock"
        }, void 0, false, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 59,
            columnNumber: 23
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs text-green-700",
            children: [
                product.stock,
                " in stock"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 59,
            columnNumber: 84
        }, this);
        $[11] = outOfStock;
        $[12] = product.stock;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== t6 || $[15] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-2 flex items-center justify-between",
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 68,
            columnNumber: 10
        }, this);
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== t1 || $[18] !== t2 || $[19] !== t3 || $[20] !== t4 || $[21] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t1,
            className: "block rounded border bg-dark p-4 transition hover:shadow",
            children: [
                t2,
                t3,
                t4,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductCard.jsx",
            lineNumber: 77,
            columnNumber: 10
        }, this);
        $[17] = t1;
        $[18] = t2;
        $[19] = t3;
        $[20] = t4;
        $[21] = t8;
        $[22] = t9;
    } else {
        t9 = $[22];
    }
    return t9;
}
_c = ProductCard;
var _c;
__turbopack_context__.k.register(_c, "ProductCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ProductControls.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProductControls
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.js [app-client] (ecmascript)");
'use client';
;
;
;
function ProductControls(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(27);
    if ($[0] !== "2c485efb7509b72ae565736df3ed0e74698528b70ec488c89fcc8e790dc8b69d") {
        for(let $i = 0; $i < 27; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2c485efb7509b72ae565736df3ed0e74698528b70ec488c89fcc8e790dc8b69d";
    }
    const { q, category, sort, onChange } = t0;
    let t1;
    if ($[1] !== onChange) {
        t1 = ({
            "ProductControls[<form>.onSubmit]": (e)=>{
                e.preventDefault();
                onChange({
                    q: new FormData(e.currentTarget).get("q")
                });
            }
        })["ProductControls[<form>.onSubmit]"];
        $[1] = onChange;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== q) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "q",
            defaultValue: q,
            placeholder: "Search products\u2026",
            className: "flex-1 rounded border p-2"
        }, void 0, false, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[3] = q;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== onChange) {
        t3 = ({
            "ProductControls[<select>.onChange]": (e_0)=>onChange({
                    category: e_0.target.value
                })
        })["ProductControls[<select>.onChange]"];
        $[5] = onChange;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    let t5;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "",
            children: "All categories"
        }, void 0, false, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        t5 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].map(_ProductControlsCATEGORIESMap);
        $[7] = t4;
        $[8] = t5;
    } else {
        t4 = $[7];
        t5 = $[8];
    }
    let t6;
    if ($[9] !== category || $[10] !== t3) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
            value: category,
            onChange: t3,
            className: "rounded border p-2",
            children: [
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 67,
            columnNumber: 10
        }, this);
        $[9] = category;
        $[10] = t3;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== onChange) {
        t7 = ({
            "ProductControls[<select>.onChange]": (e_1)=>onChange({
                    sort: e_1.target.value
                })
        })["ProductControls[<select>.onChange]"];
        $[12] = onChange;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t10;
    let t8;
    let t9;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "newest",
            children: "Newest"
        }, void 0, false, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "price_asc",
            children: "Price: low to high"
        }, void 0, false, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 91,
            columnNumber: 10
        }, this);
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "price_desc",
            children: "Price: high to low"
        }, void 0, false, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 92,
            columnNumber: 11
        }, this);
        $[14] = t10;
        $[15] = t8;
        $[16] = t9;
    } else {
        t10 = $[14];
        t8 = $[15];
        t9 = $[16];
    }
    let t11;
    if ($[17] !== sort || $[18] !== t7) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
            value: sort,
            onChange: t7,
            className: "rounded border p-2",
            children: [
                t8,
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[17] = sort;
        $[18] = t7;
        $[19] = t11;
    } else {
        t11 = $[19];
    }
    let t12;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "rounded bg-black px-4 py-2 text-white",
            children: "Search"
        }, void 0, false, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 112,
            columnNumber: 11
        }, this);
        $[20] = t12;
    } else {
        t12 = $[20];
    }
    let t13;
    if ($[21] !== q || $[22] !== t1 || $[23] !== t11 || $[24] !== t2 || $[25] !== t6) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: t1,
            className: "mb-6 flex flex-col gap-3 md:flex-row",
            children: [
                t2,
                t6,
                t11,
                t12
            ]
        }, q, true, {
            fileName: "[project]/src/components/ProductControls.jsx",
            lineNumber: 119,
            columnNumber: 11
        }, this);
        $[21] = q;
        $[22] = t1;
        $[23] = t11;
        $[24] = t2;
        $[25] = t6;
        $[26] = t13;
    } else {
        t13 = $[26];
    }
    return t13;
}
_c = ProductControls;
function _ProductControlsCATEGORIESMap(c) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
        value: c,
        children: c
    }, c, false, {
        fileName: "[project]/src/components/ProductControls.jsx",
        lineNumber: 132,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "ProductControls");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/categories.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES
]);
const CATEGORIES = [
    'Electronics',
    'Books',
    'Fashion',
    'Home',
    'Other'
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/format.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatPrice",
    ()=>formatPrice
]);
function formatPrice(cents) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format((cents || 0) / 100);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1f79_vbr71yam._.js.map