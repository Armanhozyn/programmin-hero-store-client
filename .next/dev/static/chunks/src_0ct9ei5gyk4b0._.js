(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/cart/page.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CartPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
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
;
function CartPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(55);
    if ($[0] !== "ebe5e419a1dc3d9c8ded0644f29f192f127ae66384b7280e1d3948610c236641") {
        for(let $i = 0; $i < 55; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ebe5e419a1dc3d9c8ded0644f29f192f127ae66384b7280e1d3948610c236641";
    }
    const { items, setQuantity, removeItem } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const { user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let onCheckout;
    let t0;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    if ($[1] !== error || $[2] !== items || $[3] !== removeItem || $[4] !== router || $[5] !== setQuantity || $[6] !== user) {
        t8 = Symbol.for("react.early_return_sentinel");
        bb0: {
            const total = items.reduce(_CartPageItemsReduce, 0);
            let t9;
            if ($[17] !== items || $[18] !== router || $[19] !== user) {
                t9 = async function onCheckout() {
                    setError("");
                    if (!user) {
                        router.push(`/login?next=${encodeURIComponent("/cart")}`);
                        return;
                    }
                    if (user.role !== "CUSTOMER") {
                        setError("Only customer accounts can place orders. Log in with a customer account.");
                        return;
                    }
                    setBusy(true);
                    ;
                    try {
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"])("/api/orders/checkout", {
                            method: "POST",
                            body: {
                                items: items.map(_CartPageOnCheckoutItemsMap)
                            }
                        });
                        window.location.href = data.url;
                    } catch (t10) {
                        const err = t10;
                        setError(err.data?.errors?.[0]?.message || err.message);
                        setBusy(false);
                    }
                };
                $[17] = items;
                $[18] = router;
                $[19] = user;
                $[20] = t9;
            } else {
                t9 = $[20];
            }
            onCheckout = t9;
            if (items.length === 0) {
                let t10;
                if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
                    t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "mx-auto max-w-3xl p-6 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-semibold",
                                children: "Your cart"
                            }, void 0, false, {
                                fileName: "[project]/src/app/cart/page.jsx",
                                lineNumber: 83,
                                columnNumber: 69
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-4 rounded border p-8 text-gray-500",
                                children: "Your cart is empty."
                            }, void 0, false, {
                                fileName: "[project]/src/app/cart/page.jsx",
                                lineNumber: 83,
                                columnNumber: 122
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "mt-4 inline-block underline",
                                children: "Browse products"
                            }, void 0, false, {
                                fileName: "[project]/src/app/cart/page.jsx",
                                lineNumber: 83,
                                columnNumber: 198
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/cart/page.jsx",
                        lineNumber: 83,
                        columnNumber: 17
                    }, this);
                    $[21] = t10;
                } else {
                    t10 = $[21];
                }
                t8 = t10;
                break bb0;
            }
            t4 = "mx-auto max-w-3xl p-6";
            if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
                t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "mb-4 text-2xl font-semibold",
                    children: "Your cart"
                }, void 0, false, {
                    fileName: "[project]/src/app/cart/page.jsx",
                    lineNumber: 93,
                    columnNumber: 14
                }, this);
                $[22] = t5;
            } else {
                t5 = $[22];
            }
            if ($[23] !== error) {
                t6 = error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "alert",
                    className: "mb-3 rounded bg-red-50 p-3 text-sm text-red-700",
                    children: error
                }, void 0, false, {
                    fileName: "[project]/src/app/cart/page.jsx",
                    lineNumber: 99,
                    columnNumber: 23
                }, this);
                $[23] = error;
                $[24] = t6;
            } else {
                t6 = $[24];
            }
            let t10;
            if ($[25] !== items || $[26] !== removeItem || $[27] !== setQuantity) {
                let t11;
                if ($[29] !== removeItem || $[30] !== setQuantity) {
                    t11 = ({
                        "CartPage[items.map()]": (i_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex items-center justify-between gap-3 p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: `/products/${i_1.productId}`,
                                                className: "font-medium underline",
                                                children: i_1.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/cart/page.jsx",
                                                lineNumber: 110,
                                                columnNumber: 130
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-500",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(i_1.priceCents),
                                                    " each"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/cart/page.jsx",
                                                lineNumber: 110,
                                                columnNumber: 224
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/cart/page.jsx",
                                        lineNumber: 110,
                                        columnNumber: 125
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                min: 1,
                                                max: 99,
                                                value: i_1.quantity,
                                                onChange: {
                                                    "CartPage[items.map() > <input>.onChange]": (e)=>setQuantity(i_1.productId, Number(e.target.value) || 1)
                                                }["CartPage[items.map() > <input>.onChange]"],
                                                className: "w-16 rounded border p-1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/cart/page.jsx",
                                                lineNumber: 110,
                                                columnNumber: 346
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-20 text-right",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(i_1.priceCents * i_1.quantity)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/cart/page.jsx",
                                                lineNumber: 112,
                                                columnNumber: 102
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: {
                                                    "CartPage[items.map() > <button>.onClick]": ()=>removeItem(i_1.productId)
                                                }["CartPage[items.map() > <button>.onClick]"],
                                                className: "text-sm text-red-600 underline",
                                                children: "Remove"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/cart/page.jsx",
                                                lineNumber: 112,
                                                columnNumber: 187
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/cart/page.jsx",
                                        lineNumber: 110,
                                        columnNumber: 305
                                    }, this)
                                ]
                            }, i_1.productId, true, {
                                fileName: "[project]/src/app/cart/page.jsx",
                                lineNumber: 110,
                                columnNumber: 45
                            }, this)
                    })["CartPage[items.map()]"];
                    $[29] = removeItem;
                    $[30] = setQuantity;
                    $[31] = t11;
                } else {
                    t11 = $[31];
                }
                t10 = items.map(t11);
                $[25] = items;
                $[26] = removeItem;
                $[27] = setQuantity;
                $[28] = t10;
            } else {
                t10 = $[28];
            }
            if ($[32] !== t10) {
                t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "divide-y rounded border",
                    children: t10
                }, void 0, false, {
                    fileName: "[project]/src/app/cart/page.jsx",
                    lineNumber: 131,
                    columnNumber: 14
                }, this);
                $[32] = t10;
                $[33] = t7;
            } else {
                t7 = $[33];
            }
            t3 = "mt-4 flex items-center justify-between";
            t0 = "text-lg font-semibold";
            t1 = "Estimated total: ";
            t2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(total);
        }
        $[1] = error;
        $[2] = items;
        $[3] = removeItem;
        $[4] = router;
        $[5] = setQuantity;
        $[6] = user;
        $[7] = onCheckout;
        $[8] = t0;
        $[9] = t1;
        $[10] = t2;
        $[11] = t3;
        $[12] = t4;
        $[13] = t5;
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
    } else {
        onCheckout = $[7];
        t0 = $[8];
        t1 = $[9];
        t2 = $[10];
        t3 = $[11];
        t4 = $[12];
        t5 = $[13];
        t6 = $[14];
        t7 = $[15];
        t8 = $[16];
    }
    if (t8 !== Symbol.for("react.early_return_sentinel")) {
        return t8;
    }
    let t9;
    if ($[34] !== t0 || $[35] !== t1 || $[36] !== t2) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: t0,
            children: [
                t1,
                t2
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/cart/page.jsx",
            lineNumber: 175,
            columnNumber: 10
        }, this);
        $[34] = t0;
        $[35] = t1;
        $[36] = t2;
        $[37] = t9;
    } else {
        t9 = $[37];
    }
    let t10;
    if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-gray-500",
            children: "The final price is confirmed by the server at checkout."
        }, void 0, false, {
            fileName: "[project]/src/app/cart/page.jsx",
            lineNumber: 185,
            columnNumber: 11
        }, this);
        $[38] = t10;
    } else {
        t10 = $[38];
    }
    let t11;
    if ($[39] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/cart/page.jsx",
            lineNumber: 192,
            columnNumber: 11
        }, this);
        $[39] = t9;
        $[40] = t11;
    } else {
        t11 = $[40];
    }
    const t12 = busy ? "Redirecting\u2026" : "Checkout";
    let t13;
    if ($[41] !== busy || $[42] !== onCheckout || $[43] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onCheckout,
            disabled: busy,
            className: "rounded bg-black px-5 py-2 text-white disabled:opacity-50",
            children: t12
        }, void 0, false, {
            fileName: "[project]/src/app/cart/page.jsx",
            lineNumber: 201,
            columnNumber: 11
        }, this);
        $[41] = busy;
        $[42] = onCheckout;
        $[43] = t12;
        $[44] = t13;
    } else {
        t13 = $[44];
    }
    let t14;
    if ($[45] !== t11 || $[46] !== t13 || $[47] !== t3) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t11,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/cart/page.jsx",
            lineNumber: 211,
            columnNumber: 11
        }, this);
        $[45] = t11;
        $[46] = t13;
        $[47] = t3;
        $[48] = t14;
    } else {
        t14 = $[48];
    }
    let t15;
    if ($[49] !== t14 || $[50] !== t4 || $[51] !== t5 || $[52] !== t6 || $[53] !== t7) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: t4,
            children: [
                t5,
                t6,
                t7,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/cart/page.jsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[49] = t14;
        $[50] = t4;
        $[51] = t5;
        $[52] = t6;
        $[53] = t7;
        $[54] = t15;
    } else {
        t15 = $[54];
    }
    return t15;
}
_s(CartPage, "mS8fQtnDpbazfTW3Q/cIcOkE8gI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = CartPage;
function _CartPageOnCheckoutItemsMap(i_0) {
    return {
        productId: i_0.productId,
        quantity: i_0.quantity
    };
}
function _CartPageItemsReduce(sum, i) {
    return sum + i.priceCents * i.quantity;
}
var _c;
__turbopack_context__.k.register(_c, "CartPage");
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

//# sourceMappingURL=src_0ct9ei5gyk4b0._.js.map