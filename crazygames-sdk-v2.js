"use strict";

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _wrapNativeSuper(Class) { var _cache = typeof Map === "function" ? new Map() : undefined; _wrapNativeSuper = function _wrapNativeSuper(Class) { if (Class === null || !_isNativeFunction(Class)) return Class; if (typeof Class !== "function") { throw new TypeError("Super expression must either be null or a function"); } if (typeof _cache !== "undefined") { if (_cache.has(Class)) return _cache.get(Class); _cache.set(Class, Wrapper); } function Wrapper() { return _construct(Class, arguments, _getPrototypeOf(this).constructor); } Wrapper.prototype = Object.create(Class.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }); return _setPrototypeOf(Wrapper, Class); }; return _wrapNativeSuper(Class); }
function _construct(Parent, args, Class) { if (_isNativeReflectConstruct()) { _construct = Reflect.construct.bind(); } else { _construct = function _construct(Parent, args, Class) { var a = [null]; a.push.apply(a, args); var Constructor = Function.bind.apply(Parent, a); var instance = new Constructor(); if (Class) _setPrototypeOf(instance, Class.prototype); return instance; }; } return _construct.apply(null, arguments); }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _isNativeFunction(fn) { return Function.toString.call(fn).indexOf("[native code]") !== -1; }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(arr, i) { var _i = null == arr ? null : "undefined" != typeof Symbol && arr[Symbol.iterator] || arr["@@iterator"]; if (null != _i) { var _s, _e, _x, _r, _arr = [], _n = !0, _d = !1; try { if (_x = (_i = _i.call(arr)).next, 0 === i) { if (Object(_i) !== _i) return; _n = !1; } else for (; !(_n = (_s = _x.call(_i)).done) && (_arr.push(_s.value), _arr.length !== i); _n = !0); } catch (err) { _d = !0, _e = err; } finally { try { if (!_n && null != _i["return"] && (_r = _i["return"](), Object(_r) !== _r)) return; } finally { if (_d) throw _e; } } return _arr; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return exports; }; var exports = {}, Op = Object.prototype, hasOwn = Op.hasOwnProperty, defineProperty = Object.defineProperty || function (obj, key, desc) { obj[key] = desc.value; }, $Symbol = "function" == typeof Symbol ? Symbol : {}, iteratorSymbol = $Symbol.iterator || "@@iterator", asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator", toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag"; function define(obj, key, value) { return Object.defineProperty(obj, key, { value: value, enumerable: !0, configurable: !0, writable: !0 }), obj[key]; } try { define({}, ""); } catch (err) { define = function define(obj, key, value) { return obj[key] = value; }; } function wrap(innerFn, outerFn, self, tryLocsList) { var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator, generator = Object.create(protoGenerator.prototype), context = new Context(tryLocsList || []); return defineProperty(generator, "_invoke", { value: makeInvokeMethod(innerFn, self, context) }), generator; } function tryCatch(fn, obj, arg) { try { return { type: "normal", arg: fn.call(obj, arg) }; } catch (err) { return { type: "throw", arg: err }; } } exports.wrap = wrap; var ContinueSentinel = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var IteratorPrototype = {}; define(IteratorPrototype, iteratorSymbol, function () { return this; }); var getProto = Object.getPrototypeOf, NativeIteratorPrototype = getProto && getProto(getProto(values([]))); NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol) && (IteratorPrototype = NativeIteratorPrototype); var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype); function defineIteratorMethods(prototype) { ["next", "throw", "return"].forEach(function (method) { define(prototype, method, function (arg) { return this._invoke(method, arg); }); }); } function AsyncIterator(generator, PromiseImpl) { function invoke(method, arg, resolve, reject) { var record = tryCatch(generator[method], generator, arg); if ("throw" !== record.type) { var result = record.arg, value = result.value; return value && "object" == _typeof(value) && hasOwn.call(value, "__await") ? PromiseImpl.resolve(value.__await).then(function (value) { invoke("next", value, resolve, reject); }, function (err) { invoke("throw", err, resolve, reject); }) : PromiseImpl.resolve(value).then(function (unwrapped) { result.value = unwrapped, resolve(result); }, function (error) { return invoke("throw", error, resolve, reject); }); } reject(record.arg); } var previousPromise; defineProperty(this, "_invoke", { value: function value(method, arg) { function callInvokeWithMethodAndArg() { return new PromiseImpl(function (resolve, reject) { invoke(method, arg, resolve, reject); }); } return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(innerFn, self, context) { var state = "suspendedStart"; return function (method, arg) { if ("executing" === state) throw new Error("Generator is already running"); if ("completed" === state) { if ("throw" === method) throw arg; return doneResult(); } for (context.method = method, context.arg = arg;;) { var delegate = context.delegate; if (delegate) { var delegateResult = maybeInvokeDelegate(delegate, context); if (delegateResult) { if (delegateResult === ContinueSentinel) continue; return delegateResult; } } if ("next" === context.method) context.sent = context._sent = context.arg;else if ("throw" === context.method) { if ("suspendedStart" === state) throw state = "completed", context.arg; context.dispatchException(context.arg); } else "return" === context.method && context.abrupt("return", context.arg); state = "executing"; var record = tryCatch(innerFn, self, context); if ("normal" === record.type) { if (state = context.done ? "completed" : "suspendedYield", record.arg === ContinueSentinel) continue; return { value: record.arg, done: context.done }; } "throw" === record.type && (state = "completed", context.method = "throw", context.arg = record.arg); } }; } function maybeInvokeDelegate(delegate, context) { var methodName = context.method, method = delegate.iterator[methodName]; if (undefined === method) return context.delegate = null, "throw" === methodName && delegate.iterator["return"] && (context.method = "return", context.arg = undefined, maybeInvokeDelegate(delegate, context), "throw" === context.method) || "return" !== methodName && (context.method = "throw", context.arg = new TypeError("The iterator does not provide a '" + methodName + "' method")), ContinueSentinel; var record = tryCatch(method, delegate.iterator, context.arg); if ("throw" === record.type) return context.method = "throw", context.arg = record.arg, context.delegate = null, ContinueSentinel; var info = record.arg; return info ? info.done ? (context[delegate.resultName] = info.value, context.next = delegate.nextLoc, "return" !== context.method && (context.method = "next", context.arg = undefined), context.delegate = null, ContinueSentinel) : info : (context.method = "throw", context.arg = new TypeError("iterator result is not an object"), context.delegate = null, ContinueSentinel); } function pushTryEntry(locs) { var entry = { tryLoc: locs[0] }; 1 in locs && (entry.catchLoc = locs[1]), 2 in locs && (entry.finallyLoc = locs[2], entry.afterLoc = locs[3]), this.tryEntries.push(entry); } function resetTryEntry(entry) { var record = entry.completion || {}; record.type = "normal", delete record.arg, entry.completion = record; } function Context(tryLocsList) { this.tryEntries = [{ tryLoc: "root" }], tryLocsList.forEach(pushTryEntry, this), this.reset(!0); } function values(iterable) { if (iterable) { var iteratorMethod = iterable[iteratorSymbol]; if (iteratorMethod) return iteratorMethod.call(iterable); if ("function" == typeof iterable.next) return iterable; if (!isNaN(iterable.length)) { var i = -1, next = function next() { for (; ++i < iterable.length;) if (hasOwn.call(iterable, i)) return next.value = iterable[i], next.done = !1, next; return next.value = undefined, next.done = !0, next; }; return next.next = next; } } return { next: doneResult }; } function doneResult() { return { value: undefined, done: !0 }; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, defineProperty(Gp, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), defineProperty(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction"), exports.isGeneratorFunction = function (genFun) { var ctor = "function" == typeof genFun && genFun.constructor; return !!ctor && (ctor === GeneratorFunction || "GeneratorFunction" === (ctor.displayName || ctor.name)); }, exports.mark = function (genFun) { return Object.setPrototypeOf ? Object.setPrototypeOf(genFun, GeneratorFunctionPrototype) : (genFun.__proto__ = GeneratorFunctionPrototype, define(genFun, toStringTagSymbol, "GeneratorFunction")), genFun.prototype = Object.create(Gp), genFun; }, exports.awrap = function (arg) { return { __await: arg }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, asyncIteratorSymbol, function () { return this; }), exports.AsyncIterator = AsyncIterator, exports.async = function (innerFn, outerFn, self, tryLocsList, PromiseImpl) { void 0 === PromiseImpl && (PromiseImpl = Promise); var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList), PromiseImpl); return exports.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) { return result.done ? result.value : iter.next(); }); }, defineIteratorMethods(Gp), define(Gp, toStringTagSymbol, "Generator"), define(Gp, iteratorSymbol, function () { return this; }), define(Gp, "toString", function () { return "[object Generator]"; }), exports.keys = function (val) { var object = Object(val), keys = []; for (var key in object) keys.push(key); return keys.reverse(), function next() { for (; keys.length;) { var key = keys.pop(); if (key in object) return next.value = key, next.done = !1, next; } return next.done = !0, next; }; }, exports.values = values, Context.prototype = { constructor: Context, reset: function reset(skipTempReset) { if (this.prev = 0, this.next = 0, this.sent = this._sent = undefined, this.done = !1, this.delegate = null, this.method = "next", this.arg = undefined, this.tryEntries.forEach(resetTryEntry), !skipTempReset) for (var name in this) "t" === name.charAt(0) && hasOwn.call(this, name) && !isNaN(+name.slice(1)) && (this[name] = undefined); }, stop: function stop() { this.done = !0; var rootRecord = this.tryEntries[0].completion; if ("throw" === rootRecord.type) throw rootRecord.arg; return this.rval; }, dispatchException: function dispatchException(exception) { if (this.done) throw exception; var context = this; function handle(loc, caught) { return record.type = "throw", record.arg = exception, context.next = loc, caught && (context.method = "next", context.arg = undefined), !!caught; } for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i], record = entry.completion; if ("root" === entry.tryLoc) return handle("end"); if (entry.tryLoc <= this.prev) { var hasCatch = hasOwn.call(entry, "catchLoc"), hasFinally = hasOwn.call(entry, "finallyLoc"); if (hasCatch && hasFinally) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } else if (hasCatch) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); } else { if (!hasFinally) throw new Error("try statement without catch or finally"); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } } } }, abrupt: function abrupt(type, arg) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) { var finallyEntry = entry; break; } } finallyEntry && ("break" === type || "continue" === type) && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc && (finallyEntry = null); var record = finallyEntry ? finallyEntry.completion : {}; return record.type = type, record.arg = arg, finallyEntry ? (this.method = "next", this.next = finallyEntry.finallyLoc, ContinueSentinel) : this.complete(record); }, complete: function complete(record, afterLoc) { if ("throw" === record.type) throw record.arg; return "break" === record.type || "continue" === record.type ? this.next = record.arg : "return" === record.type ? (this.rval = this.arg = record.arg, this.method = "return", this.next = "end") : "normal" === record.type && afterLoc && (this.next = afterLoc), ContinueSentinel; }, finish: function finish(finallyLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.finallyLoc === finallyLoc) return this.complete(entry.completion, entry.afterLoc), resetTryEntry(entry), ContinueSentinel; } }, "catch": function _catch(tryLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc === tryLoc) { var record = entry.completion; if ("throw" === record.type) { var thrown = record.arg; resetTryEntry(entry); } return thrown; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(iterable, resultName, nextLoc) { return this.delegate = { iterator: values(iterable), resultName: resultName, nextLoc: nextLoc }, "next" === this.method && (this.arg = undefined), ContinueSentinel; } }, exports; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }
/*! For license information please see bundle.js.LICENSE.txt */
(function () {
  var e = {
      198: function _(e, t, n) {
        var r = 9007199254740991,
          i = "[object Map]",
          a = "[object Promise]",
          s = "[object Set]",
          o = "[object WeakMap]",
          u = "[object DataView]",
          l = /^\s+|\s+$/g,
          c = /^[-+]0x[0-9a-f]+$/i,
          h = /^0b[01]+$/i,
          d = /^\[object .+?Constructor\]$/,
          f = /^0o[0-7]+$/i,
          p = /^(?:0|[1-9]\d*)$/,
          g = "\\ud800-\\udfff",
          v = "\\u0300-\\u036f\\ufe20-\\ufe23",
          y = "\\u20d0-\\u20f0",
          w = "\\ufe0e\\ufe0f",
          _ = "[" + g + "]",
          b = "[" + v + y + "]",
          m = "\\ud83c[\\udffb-\\udfff]",
          k = "[^" + g + "]",
          I = "(?:\\ud83c[\\udde6-\\uddff]){2}",
          E = "[\\ud800-\\udbff][\\udc00-\\udfff]",
          S = "\\u200d",
          A = "(?:" + b + "|" + m + ")?",
          T = "[" + w + "]?",
          R = T + A + "(?:" + S + "(?:" + [k, I, E].join("|") + ")" + T + A + ")*",
          x = "(?:" + [k + b + "?", b, I, E, _].join("|") + ")",
          D = RegExp(m + "(?=" + m + ")|" + x + R, "g"),
          W = RegExp("[" + S + g + v + y + w + "]"),
          z = parseInt,
          L = "object" == _typeof(n.g) && n.g && n.g.Object === Object && n.g,
          M = "object" == (typeof self === "undefined" ? "undefined" : _typeof(self)) && self && self.Object === Object && self,
          U = L || M || Function("return this")();
        function B(e) {
          var t = -1,
            n = Array(e.size);
          return e.forEach(function (e, r) {
            n[++t] = [r, e];
          }), n;
        }
        function P(e) {
          var t = -1,
            n = Array(e.size);
          return e.forEach(function (e) {
            n[++t] = e;
          }), n;
        }
        var C,
          q,
          j,
          F = Function.prototype,
          O = Object.prototype,
          N = U["__core-js_shared__"],
          K = (C = /[^.]+$/.exec(N && N.keys && N.keys.IE_PROTO || "")) ? "Symbol(src)_1." + C : "",
          G = F.toString,
          V = O.hasOwnProperty,
          Q = O.toString,
          Z = RegExp("^" + G.call(V).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
          Y = U.Symbol,
          $ = Y ? Y.iterator : void 0,
          X = O.propertyIsEnumerable,
          H = Math.floor,
          J = (q = Object.keys, j = Object, function (e) {
            return q(j(e));
          }),
          ee = Math.random,
          te = de(U, "DataView"),
          ne = de(U, "Map"),
          re = de(U, "Promise"),
          ie = de(U, "Set"),
          ae = de(U, "WeakMap"),
          se = ge(te),
          oe = ge(ne),
          ue = ge(re),
          le = ge(ie),
          ce = ge(ae);
        function he(e, t) {
          return e + H(ee() * (t - e + 1));
        }
        function de(e, t) {
          var n = function (e, t) {
            return null == e ? void 0 : e[t];
          }(e, t);
          return function (e) {
            if (!be(e) || function (e) {
              return !!K && K in e;
            }(e)) return !1;
            var t = _e(e) || function (e) {
              var t = !1;
              if (null != e && "function" != typeof e.toString) try {
                t = !!(e + "");
              } catch (e) {}
              return t;
            }(e) ? Z : d;
            return t.test(ge(e));
          }(n) ? n : void 0;
        }
        var fe = function fe(e) {
          return Q.call(e);
        };
        function pe(e, t) {
          return !!(t = null == t ? r : t) && ("number" == typeof e || p.test(e)) && e > -1 && e % 1 == 0 && e < t;
        }
        function ge(e) {
          if (null != e) {
            try {
              return G.call(e);
            } catch (e) {}
            try {
              return e + "";
            } catch (e) {}
          }
          return "";
        }
        function ve(e, t, n) {
          var r,
            a,
            o = -1,
            u = function (e) {
              if (!e) return [];
              if (we(e)) return function (e) {
                return "string" == typeof e || !ye(e) && me(e) && "[object String]" == Q.call(e);
              }(e) ? function (e) {
                return W.test(e);
              }(t = e) ? function (e) {
                return e.match(D) || [];
              }(t) : function (e) {
                return e.split("");
              }(t) : function (e, t) {
                var n = -1,
                  r = e.length;
                for (t || (t = Array(r)); ++n < r;) t[n] = e[n];
                return t;
              }(e);
              var t;
              if ($ && e[$]) return function (e) {
                for (var t, n = []; !(t = e.next()).done;) n.push(t.value);
                return n;
              }(e[$]());
              var n = fe(e);
              return (n == i ? B : n == s ? P : ke)(e);
            }(e),
            d = u.length,
            p = d - 1;
          for ((n ? function (e, t, n) {
            if (!be(n)) return !1;
            var r = _typeof(t);
            return !!("number" == r ? we(n) && pe(t, n.length) : "string" == r && (t in n)) && function (e, t) {
              return e === t || e != e && t != t;
            }(n[t], e);
          }(e, t, n) : void 0 === t) ? t = 1 : (r = function (e) {
            var t = function (e) {
                return e ? Infinity === (e = function (e) {
                  if ("number" == typeof e) return e;
                  if (function (e) {
                    return "symbol" == _typeof(e) || me(e) && "[object Symbol]" == Q.call(e);
                  }(e)) return NaN;
                  if (be(e)) {
                    var t = "function" == typeof e.valueOf ? e.valueOf() : e;
                    e = be(t) ? t + "" : t;
                  }
                  if ("string" != typeof e) return 0 === e ? e : +e;
                  e = e.replace(l, "");
                  var n = h.test(e);
                  return n || f.test(e) ? z(e.slice(2), n ? 2 : 8) : c.test(e) ? NaN : +e;
                }(e)) || e === -1 / 0 ? 17976931348623157e292 * (e < 0 ? -1 : 1) : e == e ? e : 0 : 0 === e ? e : 0;
              }(e),
              n = t % 1;
            return t == t ? n ? t - n : t : 0;
          }(t), a = d, r == r && (void 0 !== a && (r = r <= a ? r : a), r = r >= 0 ? r : 0), t = r); ++o < t;) {
            var g = he(o, p),
              v = u[g];
            u[g] = u[o], u[o] = v;
          }
          return u.length = t, u;
        }
        (te && fe(new te(new ArrayBuffer(1))) != u || ne && fe(new ne()) != i || re && fe(re.resolve()) != a || ie && fe(new ie()) != s || ae && fe(new ae()) != o) && (fe = function fe(e) {
          var t = Q.call(e),
            n = "[object Object]" == t ? e.constructor : void 0,
            r = n ? ge(n) : void 0;
          if (r) switch (r) {
            case se:
              return u;
            case oe:
              return i;
            case ue:
              return a;
            case le:
              return s;
            case ce:
              return o;
          }
          return t;
        });
        var ye = Array.isArray;
        function we(e) {
          return null != e && function (e) {
            return "number" == typeof e && e > -1 && e % 1 == 0 && e <= r;
          }(e.length) && !_e(e);
        }
        function _e(e) {
          var t = be(e) ? Q.call(e) : "";
          return "[object Function]" == t || "[object GeneratorFunction]" == t;
        }
        function be(e) {
          var t = _typeof(e);
          return !!e && ("object" == t || "function" == t);
        }
        function me(e) {
          return !!e && "object" == _typeof(e);
        }
        function ke(e) {
          return e ? function (e, t) {
            return function (t) {
              for (var n = -1, r = t ? t.length : 0, i = Array(r); ++n < r;) i[n] = (a = t[n], e[a]);
              var a;
              return i;
            }(t);
          }(e, function (e) {
            return we(e) ? function (e, t) {
              var n = ye(e) || function (e) {
                  return function (e) {
                    return me(e) && we(e);
                  }(e) && V.call(e, "callee") && (!X.call(e, "callee") || "[object Arguments]" == Q.call(e));
                }(e) ? function (e, t) {
                  for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
                  return r;
                }(e.length, String) : [],
                r = n.length,
                i = !!r;
              for (var a in e) !V.call(e, a) || i && ("length" == a || pe(a, r)) || n.push(a);
              return n;
            }(e) : function (e) {
              if (n = (t = e) && t.constructor, t !== ("function" == typeof n && n.prototype || O)) return J(e);
              var t,
                n,
                r = [];
              for (var i in Object(e)) V.call(e, i) && "constructor" != i && r.push(i);
              return r;
            }(e);
          }(e)) : [];
        }
        e.exports = function (e) {
          return ve(e, 4294967295);
        };
      },
      486: function _(e, t, n) {
        var r;
        e = n.nmd(e), function () {
          var i,
            a = "Expected a function",
            s = "__lodash_hash_undefined__",
            o = "__lodash_placeholder__",
            u = 32,
            l = 128,
            c = 1 / 0,
            h = 9007199254740991,
            d = NaN,
            f = 4294967295,
            p = [["ary", l], ["bind", 1], ["bindKey", 2], ["curry", 8], ["curryRight", 16], ["flip", 512], ["partial", u], ["partialRight", 64], ["rearg", 256]],
            g = "[object Arguments]",
            v = "[object Array]",
            y = "[object Boolean]",
            w = "[object Date]",
            _ = "[object Error]",
            b = "[object Function]",
            m = "[object GeneratorFunction]",
            k = "[object Map]",
            I = "[object Number]",
            E = "[object Object]",
            S = "[object Promise]",
            A = "[object RegExp]",
            T = "[object Set]",
            R = "[object String]",
            x = "[object Symbol]",
            D = "[object WeakMap]",
            W = "[object ArrayBuffer]",
            z = "[object DataView]",
            L = "[object Float32Array]",
            M = "[object Float64Array]",
            U = "[object Int8Array]",
            B = "[object Int16Array]",
            P = "[object Int32Array]",
            C = "[object Uint8Array]",
            q = "[object Uint8ClampedArray]",
            j = "[object Uint16Array]",
            F = "[object Uint32Array]",
            O = /\b__p \+= '';/g,
            N = /\b(__p \+=) '' \+/g,
            K = /(__e\(.*?\)|\b__t\)) \+\n'';/g,
            G = /&(?:amp|lt|gt|quot|#39);/g,
            V = /[&<>"']/g,
            Q = RegExp(G.source),
            Z = RegExp(V.source),
            Y = /<%-([\s\S]+?)%>/g,
            $ = /<%([\s\S]+?)%>/g,
            X = /<%=([\s\S]+?)%>/g,
            H = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
            J = /^\w*$/,
            ee = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
            te = /[\\^$.*+?()[\]{}|]/g,
            ne = RegExp(te.source),
            re = /^\s+/,
            ie = /\s/,
            ae = /\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,
            se = /\{\n\/\* \[wrapped with (.+)\] \*/,
            oe = /,? & /,
            ue = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
            le = /[()=,{}\[\]\/\s]/,
            ce = /\\(\\)?/g,
            he = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,
            de = /\w*$/,
            fe = /^[-+]0x[0-9a-f]+$/i,
            pe = /^0b[01]+$/i,
            ge = /^\[object .+?Constructor\]$/,
            ve = /^0o[0-7]+$/i,
            ye = /^(?:0|[1-9]\d*)$/,
            we = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
            _e = /($^)/,
            be = /['\n\r\u2028\u2029\\]/g,
            me = "\\ud800-\\udfff",
            ke = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff",
            Ie = "\\u2700-\\u27bf",
            Ee = "a-z\\xdf-\\xf6\\xf8-\\xff",
            Se = "A-Z\\xc0-\\xd6\\xd8-\\xde",
            Ae = "\\ufe0e\\ufe0f",
            Te = "\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",
            Re = "[" + me + "]",
            xe = "[" + Te + "]",
            De = "[" + ke + "]",
            We = "\\d+",
            ze = "[" + Ie + "]",
            Le = "[" + Ee + "]",
            Me = "[^" + me + Te + We + Ie + Ee + Se + "]",
            Ue = "\\ud83c[\\udffb-\\udfff]",
            Be = "[^" + me + "]",
            Pe = "(?:\\ud83c[\\udde6-\\uddff]){2}",
            Ce = "[\\ud800-\\udbff][\\udc00-\\udfff]",
            qe = "[" + Se + "]",
            je = "\\u200d",
            Fe = "(?:" + Le + "|" + Me + ")",
            Oe = "(?:" + qe + "|" + Me + ")",
            Ne = "(?:['’](?:d|ll|m|re|s|t|ve))?",
            Ke = "(?:['’](?:D|LL|M|RE|S|T|VE))?",
            Ge = "(?:" + De + "|" + Ue + ")?",
            Ve = "[" + Ae + "]?",
            Qe = Ve + Ge + "(?:" + je + "(?:" + [Be, Pe, Ce].join("|") + ")" + Ve + Ge + ")*",
            Ze = "(?:" + [ze, Pe, Ce].join("|") + ")" + Qe,
            Ye = "(?:" + [Be + De + "?", De, Pe, Ce, Re].join("|") + ")",
            $e = RegExp("['’]", "g"),
            Xe = RegExp(De, "g"),
            He = RegExp(Ue + "(?=" + Ue + ")|" + Ye + Qe, "g"),
            Je = RegExp([qe + "?" + Le + "+" + Ne + "(?=" + [xe, qe, "$"].join("|") + ")", Oe + "+" + Ke + "(?=" + [xe, qe + Fe, "$"].join("|") + ")", qe + "?" + Fe + "+" + Ne, qe + "+" + Ke, "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", We, Ze].join("|"), "g"),
            et = RegExp("[" + je + me + ke + Ae + "]"),
            tt = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
            nt = ["Array", "Buffer", "DataView", "Date", "Error", "Float32Array", "Float64Array", "Function", "Int8Array", "Int16Array", "Int32Array", "Map", "Math", "Object", "Promise", "RegExp", "Set", "String", "Symbol", "TypeError", "Uint8Array", "Uint8ClampedArray", "Uint16Array", "Uint32Array", "WeakMap", "_", "clearTimeout", "isFinite", "parseInt", "setTimeout"],
            rt = -1,
            it = {};
          it[L] = it[M] = it[U] = it[B] = it[P] = it[C] = it[q] = it[j] = it[F] = !0, it[g] = it[v] = it[W] = it[y] = it[z] = it[w] = it[_] = it[b] = it[k] = it[I] = it[E] = it[A] = it[T] = it[R] = it[D] = !1;
          var at = {};
          at[g] = at[v] = at[W] = at[z] = at[y] = at[w] = at[L] = at[M] = at[U] = at[B] = at[P] = at[k] = at[I] = at[E] = at[A] = at[T] = at[R] = at[x] = at[C] = at[q] = at[j] = at[F] = !0, at[_] = at[b] = at[D] = !1;
          var st = {
              "\\": "\\",
              "'": "'",
              "\n": "n",
              "\r": "r",
              "\u2028": "u2028",
              "\u2029": "u2029"
            },
            ot = parseFloat,
            ut = parseInt,
            lt = "object" == _typeof(n.g) && n.g && n.g.Object === Object && n.g,
            ct = "object" == (typeof self === "undefined" ? "undefined" : _typeof(self)) && self && self.Object === Object && self,
            ht = lt || ct || Function("return this")(),
            dt = t && !t.nodeType && t,
            ft = dt && e && !e.nodeType && e,
            pt = ft && ft.exports === dt,
            gt = pt && lt.process,
            vt = function () {
              try {
                return ft && ft.require && ft.require("util").types || gt && gt.binding && gt.binding("util");
              } catch (e) {}
            }(),
            yt = vt && vt.isArrayBuffer,
            wt = vt && vt.isDate,
            _t = vt && vt.isMap,
            bt = vt && vt.isRegExp,
            mt = vt && vt.isSet,
            kt = vt && vt.isTypedArray;
          function It(e, t, n) {
            switch (n.length) {
              case 0:
                return e.call(t);
              case 1:
                return e.call(t, n[0]);
              case 2:
                return e.call(t, n[0], n[1]);
              case 3:
                return e.call(t, n[0], n[1], n[2]);
            }
            return e.apply(t, n);
          }
          function Et(e, t, n, r) {
            for (var i = -1, a = null == e ? 0 : e.length; ++i < a;) {
              var s = e[i];
              t(r, s, n(s), e);
            }
            return r;
          }
          function St(e, t) {
            for (var n = -1, r = null == e ? 0 : e.length; ++n < r && !1 !== t(e[n], n, e););
            return e;
          }
          function At(e, t) {
            for (var n = null == e ? 0 : e.length; n-- && !1 !== t(e[n], n, e););
            return e;
          }
          function Tt(e, t) {
            for (var n = -1, r = null == e ? 0 : e.length; ++n < r;) if (!t(e[n], n, e)) return !1;
            return !0;
          }
          function Rt(e, t) {
            for (var n = -1, r = null == e ? 0 : e.length, i = 0, a = []; ++n < r;) {
              var s = e[n];
              t(s, n, e) && (a[i++] = s);
            }
            return a;
          }
          function xt(e, t) {
            return !(null == e || !e.length) && qt(e, t, 0) > -1;
          }
          function Dt(e, t, n) {
            for (var r = -1, i = null == e ? 0 : e.length; ++r < i;) if (n(t, e[r])) return !0;
            return !1;
          }
          function Wt(e, t) {
            for (var n = -1, r = null == e ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
            return i;
          }
          function zt(e, t) {
            for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
            return e;
          }
          function Lt(e, t, n, r) {
            var i = -1,
              a = null == e ? 0 : e.length;
            for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
            return n;
          }
          function Mt(e, t, n, r) {
            var i = null == e ? 0 : e.length;
            for (r && i && (n = e[--i]); i--;) n = t(n, e[i], i, e);
            return n;
          }
          function Ut(e, t) {
            for (var n = -1, r = null == e ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
            return !1;
          }
          var Bt = Nt("length");
          function Pt(e, t, n) {
            var r;
            return n(e, function (e, n, i) {
              if (t(e, n, i)) return r = n, !1;
            }), r;
          }
          function Ct(e, t, n, r) {
            for (var i = e.length, a = n + (r ? 1 : -1); r ? a-- : ++a < i;) if (t(e[a], a, e)) return a;
            return -1;
          }
          function qt(e, t, n) {
            return t == t ? function (e, t, n) {
              for (var r = n - 1, i = e.length; ++r < i;) if (e[r] === t) return r;
              return -1;
            }(e, t, n) : Ct(e, Ft, n);
          }
          function jt(e, t, n, r) {
            for (var i = n - 1, a = e.length; ++i < a;) if (r(e[i], t)) return i;
            return -1;
          }
          function Ft(e) {
            return e != e;
          }
          function Ot(e, t) {
            var n = null == e ? 0 : e.length;
            return n ? Vt(e, t) / n : d;
          }
          function Nt(e) {
            return function (t) {
              return null == t ? i : t[e];
            };
          }
          function Kt(e) {
            return function (t) {
              return null == e ? i : e[t];
            };
          }
          function Gt(e, t, n, r, i) {
            return i(e, function (e, i, a) {
              n = r ? (r = !1, e) : t(n, e, i, a);
            }), n;
          }
          function Vt(e, t) {
            for (var n, r = -1, a = e.length; ++r < a;) {
              var s = t(e[r]);
              s !== i && (n = n === i ? s : n + s);
            }
            return n;
          }
          function Qt(e, t) {
            for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
            return r;
          }
          function Zt(e) {
            return e ? e.slice(0, hn(e) + 1).replace(re, "") : e;
          }
          function Yt(e) {
            return function (t) {
              return e(t);
            };
          }
          function $t(e, t) {
            return Wt(t, function (t) {
              return e[t];
            });
          }
          function Xt(e, t) {
            return e.has(t);
          }
          function Ht(e, t) {
            for (var n = -1, r = e.length; ++n < r && qt(t, e[n], 0) > -1;);
            return n;
          }
          function Jt(e, t) {
            for (var n = e.length; n-- && qt(t, e[n], 0) > -1;);
            return n;
          }
          var en = Kt({
              "À": "A",
              "Á": "A",
              "Â": "A",
              "Ã": "A",
              "Ä": "A",
              "Å": "A",
              "à": "a",
              "á": "a",
              "â": "a",
              "ã": "a",
              "ä": "a",
              "å": "a",
              "Ç": "C",
              "ç": "c",
              "Ð": "D",
              "ð": "d",
              "È": "E",
              "É": "E",
              "Ê": "E",
              "Ë": "E",
              "è": "e",
              "é": "e",
              "ê": "e",
              "ë": "e",
              "Ì": "I",
              "Í": "I",
              "Î": "I",
              "Ï": "I",
              "ì": "i",
              "í": "i",
              "î": "i",
              "ï": "i",
              "Ñ": "N",
              "ñ": "n",
              "Ò": "O",
              "Ó": "O",
              "Ô": "O",
              "Õ": "O",
              "Ö": "O",
              "Ø": "O",
              "ò": "o",
              "ó": "o",
              "ô": "o",
              "õ": "o",
              "ö": "o",
              "ø": "o",
              "Ù": "U",
              "Ú": "U",
              "Û": "U",
              "Ü": "U",
              "ù": "u",
              "ú": "u",
              "û": "u",
              "ü": "u",
              "Ý": "Y",
              "ý": "y",
              "ÿ": "y",
              "Æ": "Ae",
              "æ": "ae",
              "Þ": "Th",
              "þ": "th",
              "ß": "ss",
              "Ā": "A",
              "Ă": "A",
              "Ą": "A",
              "ā": "a",
              "ă": "a",
              "ą": "a",
              "Ć": "C",
              "Ĉ": "C",
              "Ċ": "C",
              "Č": "C",
              "ć": "c",
              "ĉ": "c",
              "ċ": "c",
              "č": "c",
              "Ď": "D",
              "Đ": "D",
              "ď": "d",
              "đ": "d",
              "Ē": "E",
              "Ĕ": "E",
              "Ė": "E",
              "Ę": "E",
              "Ě": "E",
              "ē": "e",
              "ĕ": "e",
              "ė": "e",
              "ę": "e",
              "ě": "e",
              "Ĝ": "G",
              "Ğ": "G",
              "Ġ": "G",
              "Ģ": "G",
              "ĝ": "g",
              "ğ": "g",
              "ġ": "g",
              "ģ": "g",
              "Ĥ": "H",
              "Ħ": "H",
              "ĥ": "h",
              "ħ": "h",
              "Ĩ": "I",
              "Ī": "I",
              "Ĭ": "I",
              "Į": "I",
              "İ": "I",
              "ĩ": "i",
              "ī": "i",
              "ĭ": "i",
              "į": "i",
              "ı": "i",
              "Ĵ": "J",
              "ĵ": "j",
              "Ķ": "K",
              "ķ": "k",
              "ĸ": "k",
              "Ĺ": "L",
              "Ļ": "L",
              "Ľ": "L",
              "Ŀ": "L",
              "Ł": "L",
              "ĺ": "l",
              "ļ": "l",
              "ľ": "l",
              "ŀ": "l",
              "ł": "l",
              "Ń": "N",
              "Ņ": "N",
              "Ň": "N",
              "Ŋ": "N",
              "ń": "n",
              "ņ": "n",
              "ň": "n",
              "ŋ": "n",
              "Ō": "O",
              "Ŏ": "O",
              "Ő": "O",
              "ō": "o",
              "ŏ": "o",
              "ő": "o",
              "Ŕ": "R",
              "Ŗ": "R",
              "Ř": "R",
              "ŕ": "r",
              "ŗ": "r",
              "ř": "r",
              "Ś": "S",
              "Ŝ": "S",
              "Ş": "S",
              "Š": "S",
              "ś": "s",
              "ŝ": "s",
              "ş": "s",
              "š": "s",
              "Ţ": "T",
              "Ť": "T",
              "Ŧ": "T",
              "ţ": "t",
              "ť": "t",
              "ŧ": "t",
              "Ũ": "U",
              "Ū": "U",
              "Ŭ": "U",
              "Ů": "U",
              "Ű": "U",
              "Ų": "U",
              "ũ": "u",
              "ū": "u",
              "ŭ": "u",
              "ů": "u",
              "ű": "u",
              "ų": "u",
              "Ŵ": "W",
              "ŵ": "w",
              "Ŷ": "Y",
              "ŷ": "y",
              "Ÿ": "Y",
              "Ź": "Z",
              "Ż": "Z",
              "Ž": "Z",
              "ź": "z",
              "ż": "z",
              "ž": "z",
              "Ĳ": "IJ",
              "ĳ": "ij",
              "Œ": "Oe",
              "œ": "oe",
              "ŉ": "'n",
              "ſ": "s"
            }),
            tn = Kt({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;"
            });
          function nn(e) {
            return "\\" + st[e];
          }
          function rn(e) {
            return et.test(e);
          }
          function an(e) {
            var t = -1,
              n = Array(e.size);
            return e.forEach(function (e, r) {
              n[++t] = [r, e];
            }), n;
          }
          function sn(e, t) {
            return function (n) {
              return e(t(n));
            };
          }
          function on(e, t) {
            for (var n = -1, r = e.length, i = 0, a = []; ++n < r;) {
              var s = e[n];
              s !== t && s !== o || (e[n] = o, a[i++] = n);
            }
            return a;
          }
          function un(e) {
            var t = -1,
              n = Array(e.size);
            return e.forEach(function (e) {
              n[++t] = e;
            }), n;
          }
          function ln(e) {
            return rn(e) ? function (e) {
              for (var t = He.lastIndex = 0; He.test(e);) ++t;
              return t;
            }(e) : Bt(e);
          }
          function cn(e) {
            return rn(e) ? function (e) {
              return e.match(He) || [];
            }(e) : function (e) {
              return e.split("");
            }(e);
          }
          function hn(e) {
            for (var t = e.length; t-- && ie.test(e.charAt(t)););
            return t;
          }
          var dn = Kt({
              "&amp;": "&",
              "&lt;": "<",
              "&gt;": ">",
              "&quot;": '"',
              "&#39;": "'"
            }),
            fn = function e(t) {
              var n,
                r = (t = null == t ? ht : fn.defaults(ht.Object(), t, fn.pick(ht, nt))).Array,
                ie = t.Date,
                me = t.Error,
                ke = t.Function,
                Ie = t.Math,
                Ee = t.Object,
                Se = t.RegExp,
                Ae = t.String,
                Te = t.TypeError,
                Re = r.prototype,
                xe = ke.prototype,
                De = Ee.prototype,
                We = t["__core-js_shared__"],
                ze = xe.toString,
                Le = De.hasOwnProperty,
                Me = 0,
                Ue = (n = /[^.]+$/.exec(We && We.keys && We.keys.IE_PROTO || "")) ? "Symbol(src)_1." + n : "",
                Be = De.toString,
                Pe = ze.call(Ee),
                Ce = ht._,
                qe = Se("^" + ze.call(Le).replace(te, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
                je = pt ? t.Buffer : i,
                Fe = t.Symbol,
                Oe = t.Uint8Array,
                Ne = je ? je.allocUnsafe : i,
                Ke = sn(Ee.getPrototypeOf, Ee),
                Ge = Ee.create,
                Ve = De.propertyIsEnumerable,
                Qe = Re.splice,
                Ze = Fe ? Fe.isConcatSpreadable : i,
                Ye = Fe ? Fe.iterator : i,
                He = Fe ? Fe.toStringTag : i,
                et = function () {
                  try {
                    var e = oa(Ee, "defineProperty");
                    return e({}, "", {}), e;
                  } catch (e) {}
                }(),
                st = t.clearTimeout !== ht.clearTimeout && t.clearTimeout,
                lt = ie && ie.now !== ht.Date.now && ie.now,
                ct = t.setTimeout !== ht.setTimeout && t.setTimeout,
                dt = Ie.ceil,
                ft = Ie.floor,
                gt = Ee.getOwnPropertySymbols,
                vt = je ? je.isBuffer : i,
                Bt = t.isFinite,
                Kt = Re.join,
                pn = sn(Ee.keys, Ee),
                gn = Ie.max,
                vn = Ie.min,
                yn = ie.now,
                wn = t.parseInt,
                _n = Ie.random,
                bn = Re.reverse,
                mn = oa(t, "DataView"),
                kn = oa(t, "Map"),
                In = oa(t, "Promise"),
                En = oa(t, "Set"),
                Sn = oa(t, "WeakMap"),
                An = oa(Ee, "create"),
                Tn = Sn && new Sn(),
                Rn = {},
                xn = Ua(mn),
                Dn = Ua(kn),
                Wn = Ua(In),
                zn = Ua(En),
                Ln = Ua(Sn),
                Mn = Fe ? Fe.prototype : i,
                Un = Mn ? Mn.valueOf : i,
                Bn = Mn ? Mn.toString : i;
              function Pn(e) {
                if (Hs(e) && !Fs(e) && !(e instanceof Fn)) {
                  if (e instanceof jn) return e;
                  if (Le.call(e, "__wrapped__")) return Ba(e);
                }
                return new jn(e);
              }
              var Cn = function () {
                function e() {}
                return function (t) {
                  if (!Xs(t)) return {};
                  if (Ge) return Ge(t);
                  e.prototype = t;
                  var n = new e();
                  return e.prototype = i, n;
                };
              }();
              function qn() {}
              function jn(e, t) {
                this.__wrapped__ = e, this.__actions__ = [], this.__chain__ = !!t, this.__index__ = 0, this.__values__ = i;
              }
              function Fn(e) {
                this.__wrapped__ = e, this.__actions__ = [], this.__dir__ = 1, this.__filtered__ = !1, this.__iteratees__ = [], this.__takeCount__ = f, this.__views__ = [];
              }
              function On(e) {
                var t = -1,
                  n = null == e ? 0 : e.length;
                for (this.clear(); ++t < n;) {
                  var r = e[t];
                  this.set(r[0], r[1]);
                }
              }
              function Nn(e) {
                var t = -1,
                  n = null == e ? 0 : e.length;
                for (this.clear(); ++t < n;) {
                  var r = e[t];
                  this.set(r[0], r[1]);
                }
              }
              function Kn(e) {
                var t = -1,
                  n = null == e ? 0 : e.length;
                for (this.clear(); ++t < n;) {
                  var r = e[t];
                  this.set(r[0], r[1]);
                }
              }
              function Gn(e) {
                var t = -1,
                  n = null == e ? 0 : e.length;
                for (this.__data__ = new Kn(); ++t < n;) this.add(e[t]);
              }
              function Vn(e) {
                var t = this.__data__ = new Nn(e);
                this.size = t.size;
              }
              function Qn(e, t) {
                var n = Fs(e),
                  r = !n && js(e),
                  i = !n && !r && Gs(e),
                  a = !n && !r && !i && so(e),
                  s = n || r || i || a,
                  o = s ? Qt(e.length, Ae) : [],
                  u = o.length;
                for (var l in e) !t && !Le.call(e, l) || s && ("length" == l || i && ("offset" == l || "parent" == l) || a && ("buffer" == l || "byteLength" == l || "byteOffset" == l) || pa(l, u)) || o.push(l);
                return o;
              }
              function Zn(e) {
                var t = e.length;
                return t ? e[Kr(0, t - 1)] : i;
              }
              function Yn(e, t) {
                return Da(Si(e), ir(t, 0, e.length));
              }
              function $n(e) {
                return Da(Si(e));
              }
              function Xn(e, t, n) {
                (n !== i && !Ps(e[t], n) || n === i && !(t in e)) && nr(e, t, n);
              }
              function Hn(e, t, n) {
                var r = e[t];
                Le.call(e, t) && Ps(r, n) && (n !== i || t in e) || nr(e, t, n);
              }
              function Jn(e, t) {
                for (var n = e.length; n--;) if (Ps(e[n][0], t)) return n;
                return -1;
              }
              function er(e, t, n, r) {
                return lr(e, function (e, i, a) {
                  t(r, e, n(e), a);
                }), r;
              }
              function tr(e, t) {
                return e && Ai(t, xo(t), e);
              }
              function nr(e, t, n) {
                "__proto__" == t && et ? et(e, t, {
                  configurable: !0,
                  enumerable: !0,
                  value: n,
                  writable: !0
                }) : e[t] = n;
              }
              function rr(e, t) {
                for (var n = -1, a = t.length, s = r(a), o = null == e; ++n < a;) s[n] = o ? i : Eo(e, t[n]);
                return s;
              }
              function ir(e, t, n) {
                return e == e && (n !== i && (e = e <= n ? e : n), t !== i && (e = e >= t ? e : t)), e;
              }
              function ar(e, t, n, r, a, s) {
                var o,
                  u = 1 & t,
                  l = 2 & t,
                  c = 4 & t;
                if (n && (o = a ? n(e, r, a, s) : n(e)), o !== i) return o;
                if (!Xs(e)) return e;
                var h = Fs(e);
                if (h) {
                  if (o = function (e) {
                    var t = e.length,
                      n = new e.constructor(t);
                    return t && "string" == typeof e[0] && Le.call(e, "index") && (n.index = e.index, n.input = e.input), n;
                  }(e), !u) return Si(e, o);
                } else {
                  var d = ca(e),
                    f = d == b || d == m;
                  if (Gs(e)) return _i(e, u);
                  if (d == E || d == g || f && !a) {
                    if (o = l || f ? {} : da(e), !u) return l ? function (e, t) {
                      return Ai(e, la(e), t);
                    }(e, function (e, t) {
                      return e && Ai(t, Do(t), e);
                    }(o, e)) : function (e, t) {
                      return Ai(e, ua(e), t);
                    }(e, tr(o, e));
                  } else {
                    if (!at[d]) return a ? e : {};
                    o = function (e, t, n) {
                      var r,
                        i = e.constructor;
                      switch (t) {
                        case W:
                          return bi(e);
                        case y:
                        case w:
                          return new i(+e);
                        case z:
                          return function (e, t) {
                            var n = t ? bi(e.buffer) : e.buffer;
                            return new e.constructor(n, e.byteOffset, e.byteLength);
                          }(e, n);
                        case L:
                        case M:
                        case U:
                        case B:
                        case P:
                        case C:
                        case q:
                        case j:
                        case F:
                          return mi(e, n);
                        case k:
                          return new i();
                        case I:
                        case R:
                          return new i(e);
                        case A:
                          return function (e) {
                            var t = new e.constructor(e.source, de.exec(e));
                            return t.lastIndex = e.lastIndex, t;
                          }(e);
                        case T:
                          return new i();
                        case x:
                          return r = e, Un ? Ee(Un.call(r)) : {};
                      }
                    }(e, d, u);
                  }
                }
                s || (s = new Vn());
                var p = s.get(e);
                if (p) return p;
                s.set(e, o), ro(e) ? e.forEach(function (r) {
                  o.add(ar(r, t, n, r, e, s));
                }) : Js(e) && e.forEach(function (r, i) {
                  o.set(i, ar(r, t, n, i, e, s));
                });
                var v = h ? i : (c ? l ? ea : Ji : l ? Do : xo)(e);
                return St(v || e, function (r, i) {
                  v && (r = e[i = r]), Hn(o, i, ar(r, t, n, i, e, s));
                }), o;
              }
              function sr(e, t, n) {
                var r = n.length;
                if (null == e) return !r;
                for (e = Ee(e); r--;) {
                  var a = n[r],
                    s = t[a],
                    o = e[a];
                  if (o === i && !(a in e) || !s(o)) return !1;
                }
                return !0;
              }
              function or(e, t, n) {
                if ("function" != typeof e) throw new Te(a);
                return Aa(function () {
                  e.apply(i, n);
                }, t);
              }
              function ur(e, t, n, r) {
                var i = -1,
                  a = xt,
                  s = !0,
                  o = e.length,
                  u = [],
                  l = t.length;
                if (!o) return u;
                n && (t = Wt(t, Yt(n))), r ? (a = Dt, s = !1) : t.length >= 200 && (a = Xt, s = !1, t = new Gn(t));
                e: for (; ++i < o;) {
                  var c = e[i],
                    h = null == n ? c : n(c);
                  if (c = r || 0 !== c ? c : 0, s && h == h) {
                    for (var d = l; d--;) if (t[d] === h) continue e;
                    u.push(c);
                  } else a(t, h, r) || u.push(c);
                }
                return u;
              }
              Pn.templateSettings = {
                escape: Y,
                evaluate: $,
                interpolate: X,
                variable: "",
                imports: {
                  _: Pn
                }
              }, Pn.prototype = qn.prototype, Pn.prototype.constructor = Pn, jn.prototype = Cn(qn.prototype), jn.prototype.constructor = jn, Fn.prototype = Cn(qn.prototype), Fn.prototype.constructor = Fn, On.prototype.clear = function () {
                this.__data__ = An ? An(null) : {}, this.size = 0;
              }, On.prototype["delete"] = function (e) {
                var t = this.has(e) && delete this.__data__[e];
                return this.size -= t ? 1 : 0, t;
              }, On.prototype.get = function (e) {
                var t = this.__data__;
                if (An) {
                  var n = t[e];
                  return n === s ? i : n;
                }
                return Le.call(t, e) ? t[e] : i;
              }, On.prototype.has = function (e) {
                var t = this.__data__;
                return An ? t[e] !== i : Le.call(t, e);
              }, On.prototype.set = function (e, t) {
                var n = this.__data__;
                return this.size += this.has(e) ? 0 : 1, n[e] = An && t === i ? s : t, this;
              }, Nn.prototype.clear = function () {
                this.__data__ = [], this.size = 0;
              }, Nn.prototype["delete"] = function (e) {
                var t = this.__data__,
                  n = Jn(t, e);
                return !(n < 0 || (n == t.length - 1 ? t.pop() : Qe.call(t, n, 1), --this.size, 0));
              }, Nn.prototype.get = function (e) {
                var t = this.__data__,
                  n = Jn(t, e);
                return n < 0 ? i : t[n][1];
              }, Nn.prototype.has = function (e) {
                return Jn(this.__data__, e) > -1;
              }, Nn.prototype.set = function (e, t) {
                var n = this.__data__,
                  r = Jn(n, e);
                return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
              }, Kn.prototype.clear = function () {
                this.size = 0, this.__data__ = {
                  hash: new On(),
                  map: new (kn || Nn)(),
                  string: new On()
                };
              }, Kn.prototype["delete"] = function (e) {
                var t = aa(this, e)["delete"](e);
                return this.size -= t ? 1 : 0, t;
              }, Kn.prototype.get = function (e) {
                return aa(this, e).get(e);
              }, Kn.prototype.has = function (e) {
                return aa(this, e).has(e);
              }, Kn.prototype.set = function (e, t) {
                var n = aa(this, e),
                  r = n.size;
                return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
              }, Gn.prototype.add = Gn.prototype.push = function (e) {
                return this.__data__.set(e, s), this;
              }, Gn.prototype.has = function (e) {
                return this.__data__.has(e);
              }, Vn.prototype.clear = function () {
                this.__data__ = new Nn(), this.size = 0;
              }, Vn.prototype["delete"] = function (e) {
                var t = this.__data__,
                  n = t["delete"](e);
                return this.size = t.size, n;
              }, Vn.prototype.get = function (e) {
                return this.__data__.get(e);
              }, Vn.prototype.has = function (e) {
                return this.__data__.has(e);
              }, Vn.prototype.set = function (e, t) {
                var n = this.__data__;
                if (n instanceof Nn) {
                  var r = n.__data__;
                  if (!kn || r.length < 199) return r.push([e, t]), this.size = ++n.size, this;
                  n = this.__data__ = new Kn(r);
                }
                return n.set(e, t), this.size = n.size, this;
              };
              var lr = xi(yr),
                cr = xi(wr, !0);
              function hr(e, t) {
                var n = !0;
                return lr(e, function (e, r, i) {
                  return n = !!t(e, r, i);
                }), n;
              }
              function dr(e, t, n) {
                for (var r = -1, a = e.length; ++r < a;) {
                  var s = e[r],
                    o = t(s);
                  if (null != o && (u === i ? o == o && !ao(o) : n(o, u))) var u = o,
                    l = s;
                }
                return l;
              }
              function fr(e, t) {
                var n = [];
                return lr(e, function (e, r, i) {
                  t(e, r, i) && n.push(e);
                }), n;
              }
              function pr(e, t, n, r, i) {
                var a = -1,
                  s = e.length;
                for (n || (n = fa), i || (i = []); ++a < s;) {
                  var o = e[a];
                  t > 0 && n(o) ? t > 1 ? pr(o, t - 1, n, r, i) : zt(i, o) : r || (i[i.length] = o);
                }
                return i;
              }
              var gr = Di(),
                vr = Di(!0);
              function yr(e, t) {
                return e && gr(e, t, xo);
              }
              function wr(e, t) {
                return e && vr(e, t, xo);
              }
              function _r(e, t) {
                return Rt(t, function (t) {
                  return Zs(e[t]);
                });
              }
              function br(e, t) {
                for (var n = 0, r = (t = gi(t, e)).length; null != e && n < r;) e = e[Ma(t[n++])];
                return n && n == r ? e : i;
              }
              function mr(e, t, n) {
                var r = t(e);
                return Fs(e) ? r : zt(r, n(e));
              }
              function kr(e) {
                return null == e ? e === i ? "[object Undefined]" : "[object Null]" : He && He in Ee(e) ? function (e) {
                  var t = Le.call(e, He),
                    n = e[He];
                  try {
                    e[He] = i;
                    var r = !0;
                  } catch (e) {}
                  var a = Be.call(e);
                  return r && (t ? e[He] = n : delete e[He]), a;
                }(e) : function (e) {
                  return Be.call(e);
                }(e);
              }
              function Ir(e, t) {
                return e > t;
              }
              function Er(e, t) {
                return null != e && Le.call(e, t);
              }
              function Sr(e, t) {
                return null != e && t in Ee(e);
              }
              function Ar(e, t, n) {
                for (var a = n ? Dt : xt, s = e[0].length, o = e.length, u = o, l = r(o), c = 1 / 0, h = []; u--;) {
                  var d = e[u];
                  u && t && (d = Wt(d, Yt(t))), c = vn(d.length, c), l[u] = !n && (t || s >= 120 && d.length >= 120) ? new Gn(u && d) : i;
                }
                d = e[0];
                var f = -1,
                  p = l[0];
                e: for (; ++f < s && h.length < c;) {
                  var g = d[f],
                    v = t ? t(g) : g;
                  if (g = n || 0 !== g ? g : 0, !(p ? Xt(p, v) : a(h, v, n))) {
                    for (u = o; --u;) {
                      var y = l[u];
                      if (!(y ? Xt(y, v) : a(e[u], v, n))) continue e;
                    }
                    p && p.push(v), h.push(g);
                  }
                }
                return h;
              }
              function Tr(e, t, n) {
                var r = null == (e = Ia(e, t = gi(t, e))) ? e : e[Ma(Qa(t))];
                return null == r ? i : It(r, e, n);
              }
              function Rr(e) {
                return Hs(e) && kr(e) == g;
              }
              function xr(e, t, n, r, a) {
                return e === t || (null == e || null == t || !Hs(e) && !Hs(t) ? e != e && t != t : function (e, t, n, r, a, s) {
                  var o = Fs(e),
                    u = Fs(t),
                    l = o ? v : ca(e),
                    c = u ? v : ca(t),
                    h = (l = l == g ? E : l) == E,
                    d = (c = c == g ? E : c) == E,
                    f = l == c;
                  if (f && Gs(e)) {
                    if (!Gs(t)) return !1;
                    o = !0, h = !1;
                  }
                  if (f && !h) return s || (s = new Vn()), o || so(e) ? Xi(e, t, n, r, a, s) : function (e, t, n, r, i, a, s) {
                    switch (n) {
                      case z:
                        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
                        e = e.buffer, t = t.buffer;
                      case W:
                        return !(e.byteLength != t.byteLength || !a(new Oe(e), new Oe(t)));
                      case y:
                      case w:
                      case I:
                        return Ps(+e, +t);
                      case _:
                        return e.name == t.name && e.message == t.message;
                      case A:
                      case R:
                        return e == t + "";
                      case k:
                        var o = an;
                      case T:
                        var u = 1 & r;
                        if (o || (o = un), e.size != t.size && !u) return !1;
                        var l = s.get(e);
                        if (l) return l == t;
                        r |= 2, s.set(e, t);
                        var c = Xi(o(e), o(t), r, i, a, s);
                        return s["delete"](e), c;
                      case x:
                        if (Un) return Un.call(e) == Un.call(t);
                    }
                    return !1;
                  }(e, t, l, n, r, a, s);
                  if (!(1 & n)) {
                    var p = h && Le.call(e, "__wrapped__"),
                      b = d && Le.call(t, "__wrapped__");
                    if (p || b) {
                      var m = p ? e.value() : e,
                        S = b ? t.value() : t;
                      return s || (s = new Vn()), a(m, S, n, r, s);
                    }
                  }
                  return !!f && (s || (s = new Vn()), function (e, t, n, r, a, s) {
                    var o = 1 & n,
                      u = Ji(e),
                      l = u.length;
                    if (l != Ji(t).length && !o) return !1;
                    for (var c = l; c--;) {
                      var h = u[c];
                      if (!(o ? h in t : Le.call(t, h))) return !1;
                    }
                    var d = s.get(e),
                      f = s.get(t);
                    if (d && f) return d == t && f == e;
                    var p = !0;
                    s.set(e, t), s.set(t, e);
                    for (var g = o; ++c < l;) {
                      var v = e[h = u[c]],
                        y = t[h];
                      if (r) var w = o ? r(y, v, h, t, e, s) : r(v, y, h, e, t, s);
                      if (!(w === i ? v === y || a(v, y, n, r, s) : w)) {
                        p = !1;
                        break;
                      }
                      g || (g = "constructor" == h);
                    }
                    if (p && !g) {
                      var _ = e.constructor,
                        b = t.constructor;
                      _ == b || !("constructor" in e) || !("constructor" in t) || "function" == typeof _ && _ instanceof _ && "function" == typeof b && b instanceof b || (p = !1);
                    }
                    return s["delete"](e), s["delete"](t), p;
                  }(e, t, n, r, a, s));
                }(e, t, n, r, xr, a));
              }
              function Dr(e, t, n, r) {
                var a = n.length,
                  s = a,
                  o = !r;
                if (null == e) return !s;
                for (e = Ee(e); a--;) {
                  var u = n[a];
                  if (o && u[2] ? u[1] !== e[u[0]] : !(u[0] in e)) return !1;
                }
                for (; ++a < s;) {
                  var l = (u = n[a])[0],
                    c = e[l],
                    h = u[1];
                  if (o && u[2]) {
                    if (c === i && !(l in e)) return !1;
                  } else {
                    var d = new Vn();
                    if (r) var f = r(c, h, l, e, t, d);
                    if (!(f === i ? xr(h, c, 3, r, d) : f)) return !1;
                  }
                }
                return !0;
              }
              function Wr(e) {
                return !(!Xs(e) || (t = e, Ue && Ue in t)) && (Zs(e) ? qe : ge).test(Ua(e));
                var t;
              }
              function zr(e) {
                return "function" == typeof e ? e : null == e ? tu : "object" == _typeof(e) ? Fs(e) ? Pr(e[0], e[1]) : Br(e) : cu(e);
              }
              function Lr(e) {
                if (!_a(e)) return pn(e);
                var t = [];
                for (var n in Ee(e)) Le.call(e, n) && "constructor" != n && t.push(n);
                return t;
              }
              function Mr(e, t) {
                return e < t;
              }
              function Ur(e, t) {
                var n = -1,
                  i = Ns(e) ? r(e.length) : [];
                return lr(e, function (e, r, a) {
                  i[++n] = t(e, r, a);
                }), i;
              }
              function Br(e) {
                var t = sa(e);
                return 1 == t.length && t[0][2] ? ma(t[0][0], t[0][1]) : function (n) {
                  return n === e || Dr(n, e, t);
                };
              }
              function Pr(e, t) {
                return va(e) && ba(t) ? ma(Ma(e), t) : function (n) {
                  var r = Eo(n, e);
                  return r === i && r === t ? So(n, e) : xr(t, r, 3);
                };
              }
              function Cr(e, t, n, r, a) {
                e !== t && gr(t, function (s, o) {
                  if (a || (a = new Vn()), Xs(s)) !function (e, t, n, r, a, s, o) {
                    var u = Ea(e, n),
                      l = Ea(t, n),
                      c = o.get(l);
                    if (c) Xn(e, n, c);else {
                      var h = s ? s(u, l, n + "", e, t, o) : i,
                        d = h === i;
                      if (d) {
                        var f = Fs(l),
                          p = !f && Gs(l),
                          g = !f && !p && so(l);
                        h = l, f || p || g ? Fs(u) ? h = u : Ks(u) ? h = Si(u) : p ? (d = !1, h = _i(l, !0)) : g ? (d = !1, h = mi(l, !0)) : h = [] : to(l) || js(l) ? (h = u, js(u) ? h = go(u) : Xs(u) && !Zs(u) || (h = da(l))) : d = !1;
                      }
                      d && (o.set(l, h), a(h, l, r, s, o), o["delete"](l)), Xn(e, n, h);
                    }
                  }(e, t, o, n, Cr, r, a);else {
                    var u = r ? r(Ea(e, o), s, o + "", e, t, a) : i;
                    u === i && (u = s), Xn(e, o, u);
                  }
                }, Do);
              }
              function qr(e, t) {
                var n = e.length;
                if (n) return pa(t += t < 0 ? n : 0, n) ? e[t] : i;
              }
              function jr(e, t, n) {
                t = t.length ? Wt(t, function (e) {
                  return Fs(e) ? function (t) {
                    return br(t, 1 === e.length ? e[0] : e);
                  } : e;
                }) : [tu];
                var r = -1;
                t = Wt(t, Yt(ia()));
                var i = Ur(e, function (e, n, i) {
                  var a = Wt(t, function (t) {
                    return t(e);
                  });
                  return {
                    criteria: a,
                    index: ++r,
                    value: e
                  };
                });
                return function (e) {
                  var t = e.length;
                  for (e.sort(function (e, t) {
                    return function (e, t, n) {
                      for (var r = -1, i = e.criteria, a = t.criteria, s = i.length, o = n.length; ++r < s;) {
                        var u = ki(i[r], a[r]);
                        if (u) return r >= o ? u : u * ("desc" == n[r] ? -1 : 1);
                      }
                      return e.index - t.index;
                    }(e, t, n);
                  }); t--;) e[t] = e[t].value;
                  return e;
                }(i);
              }
              function Fr(e, t, n) {
                for (var r = -1, i = t.length, a = {}; ++r < i;) {
                  var s = t[r],
                    o = br(e, s);
                  n(o, s) && Yr(a, gi(s, e), o);
                }
                return a;
              }
              function Or(e, t, n, r) {
                var i = r ? jt : qt,
                  a = -1,
                  s = t.length,
                  o = e;
                for (e === t && (t = Si(t)), n && (o = Wt(e, Yt(n))); ++a < s;) for (var u = 0, l = t[a], c = n ? n(l) : l; (u = i(o, c, u, r)) > -1;) o !== e && Qe.call(o, u, 1), Qe.call(e, u, 1);
                return e;
              }
              function Nr(e, t) {
                for (var n = e ? t.length : 0, r = n - 1; n--;) {
                  var i = t[n];
                  if (n == r || i !== a) {
                    var a = i;
                    pa(i) ? Qe.call(e, i, 1) : oi(e, i);
                  }
                }
                return e;
              }
              function Kr(e, t) {
                return e + ft(_n() * (t - e + 1));
              }
              function Gr(e, t) {
                var n = "";
                if (!e || t < 1 || t > h) return n;
                do {
                  t % 2 && (n += e), (t = ft(t / 2)) && (e += e);
                } while (t);
                return n;
              }
              function Vr(e, t) {
                return Ta(ka(e, t, tu), e + "");
              }
              function Qr(e) {
                return Zn(Co(e));
              }
              function Zr(e, t) {
                var n = Co(e);
                return Da(n, ir(t, 0, n.length));
              }
              function Yr(e, t, n, r) {
                if (!Xs(e)) return e;
                for (var a = -1, s = (t = gi(t, e)).length, o = s - 1, u = e; null != u && ++a < s;) {
                  var l = Ma(t[a]),
                    c = n;
                  if ("__proto__" === l || "constructor" === l || "prototype" === l) return e;
                  if (a != o) {
                    var h = u[l];
                    (c = r ? r(h, l, u) : i) === i && (c = Xs(h) ? h : pa(t[a + 1]) ? [] : {});
                  }
                  Hn(u, l, c), u = u[l];
                }
                return e;
              }
              var $r = Tn ? function (e, t) {
                  return Tn.set(e, t), e;
                } : tu,
                Xr = et ? function (e, t) {
                  return et(e, "toString", {
                    configurable: !0,
                    enumerable: !1,
                    value: Ho(t),
                    writable: !0
                  });
                } : tu;
              function Hr(e) {
                return Da(Co(e));
              }
              function Jr(e, t, n) {
                var i = -1,
                  a = e.length;
                t < 0 && (t = -t > a ? 0 : a + t), (n = n > a ? a : n) < 0 && (n += a), a = t > n ? 0 : n - t >>> 0, t >>>= 0;
                for (var s = r(a); ++i < a;) s[i] = e[i + t];
                return s;
              }
              function ei(e, t) {
                var n;
                return lr(e, function (e, r, i) {
                  return !(n = t(e, r, i));
                }), !!n;
              }
              function ti(e, t, n) {
                var r = 0,
                  i = null == e ? r : e.length;
                if ("number" == typeof t && t == t && i <= 2147483647) {
                  for (; r < i;) {
                    var a = r + i >>> 1,
                      s = e[a];
                    null !== s && !ao(s) && (n ? s <= t : s < t) ? r = a + 1 : i = a;
                  }
                  return i;
                }
                return ni(e, t, tu, n);
              }
              function ni(e, t, n, r) {
                var a = 0,
                  s = null == e ? 0 : e.length;
                if (0 === s) return 0;
                for (var o = (t = n(t)) != t, u = null === t, l = ao(t), c = t === i; a < s;) {
                  var h = ft((a + s) / 2),
                    d = n(e[h]),
                    f = d !== i,
                    p = null === d,
                    g = d == d,
                    v = ao(d);
                  if (o) var y = r || g;else y = c ? g && (r || f) : u ? g && f && (r || !p) : l ? g && f && !p && (r || !v) : !p && !v && (r ? d <= t : d < t);
                  y ? a = h + 1 : s = h;
                }
                return vn(s, 4294967294);
              }
              function ri(e, t) {
                for (var n = -1, r = e.length, i = 0, a = []; ++n < r;) {
                  var s = e[n],
                    o = t ? t(s) : s;
                  if (!n || !Ps(o, u)) {
                    var u = o;
                    a[i++] = 0 === s ? 0 : s;
                  }
                }
                return a;
              }
              function ii(e) {
                return "number" == typeof e ? e : ao(e) ? d : +e;
              }
              function ai(e) {
                if ("string" == typeof e) return e;
                if (Fs(e)) return Wt(e, ai) + "";
                if (ao(e)) return Bn ? Bn.call(e) : "";
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
              }
              function si(e, t, n) {
                var r = -1,
                  i = xt,
                  a = e.length,
                  s = !0,
                  o = [],
                  u = o;
                if (n) s = !1, i = Dt;else if (a >= 200) {
                  var l = t ? null : Gi(e);
                  if (l) return un(l);
                  s = !1, i = Xt, u = new Gn();
                } else u = t ? [] : o;
                e: for (; ++r < a;) {
                  var c = e[r],
                    h = t ? t(c) : c;
                  if (c = n || 0 !== c ? c : 0, s && h == h) {
                    for (var d = u.length; d--;) if (u[d] === h) continue e;
                    t && u.push(h), o.push(c);
                  } else i(u, h, n) || (u !== o && u.push(h), o.push(c));
                }
                return o;
              }
              function oi(e, t) {
                return null == (e = Ia(e, t = gi(t, e))) || delete e[Ma(Qa(t))];
              }
              function ui(e, t, n, r) {
                return Yr(e, t, n(br(e, t)), r);
              }
              function li(e, t, n, r) {
                for (var i = e.length, a = r ? i : -1; (r ? a-- : ++a < i) && t(e[a], a, e););
                return n ? Jr(e, r ? 0 : a, r ? a + 1 : i) : Jr(e, r ? a + 1 : 0, r ? i : a);
              }
              function ci(e, t) {
                var n = e;
                return n instanceof Fn && (n = n.value()), Lt(t, function (e, t) {
                  return t.func.apply(t.thisArg, zt([e], t.args));
                }, n);
              }
              function hi(e, t, n) {
                var i = e.length;
                if (i < 2) return i ? si(e[0]) : [];
                for (var a = -1, s = r(i); ++a < i;) for (var o = e[a], u = -1; ++u < i;) u != a && (s[a] = ur(s[a] || o, e[u], t, n));
                return si(pr(s, 1), t, n);
              }
              function di(e, t, n) {
                for (var r = -1, a = e.length, s = t.length, o = {}; ++r < a;) {
                  var u = r < s ? t[r] : i;
                  n(o, e[r], u);
                }
                return o;
              }
              function fi(e) {
                return Ks(e) ? e : [];
              }
              function pi(e) {
                return "function" == typeof e ? e : tu;
              }
              function gi(e, t) {
                return Fs(e) ? e : va(e, t) ? [e] : La(vo(e));
              }
              var vi = Vr;
              function yi(e, t, n) {
                var r = e.length;
                return n = n === i ? r : n, !t && n >= r ? e : Jr(e, t, n);
              }
              var wi = st || function (e) {
                return ht.clearTimeout(e);
              };
              function _i(e, t) {
                if (t) return e.slice();
                var n = e.length,
                  r = Ne ? Ne(n) : new e.constructor(n);
                return e.copy(r), r;
              }
              function bi(e) {
                var t = new e.constructor(e.byteLength);
                return new Oe(t).set(new Oe(e)), t;
              }
              function mi(e, t) {
                var n = t ? bi(e.buffer) : e.buffer;
                return new e.constructor(n, e.byteOffset, e.length);
              }
              function ki(e, t) {
                if (e !== t) {
                  var n = e !== i,
                    r = null === e,
                    a = e == e,
                    s = ao(e),
                    o = t !== i,
                    u = null === t,
                    l = t == t,
                    c = ao(t);
                  if (!u && !c && !s && e > t || s && o && l && !u && !c || r && o && l || !n && l || !a) return 1;
                  if (!r && !s && !c && e < t || c && n && a && !r && !s || u && n && a || !o && a || !l) return -1;
                }
                return 0;
              }
              function Ii(e, t, n, i) {
                for (var a = -1, s = e.length, o = n.length, u = -1, l = t.length, c = gn(s - o, 0), h = r(l + c), d = !i; ++u < l;) h[u] = t[u];
                for (; ++a < o;) (d || a < s) && (h[n[a]] = e[a]);
                for (; c--;) h[u++] = e[a++];
                return h;
              }
              function Ei(e, t, n, i) {
                for (var a = -1, s = e.length, o = -1, u = n.length, l = -1, c = t.length, h = gn(s - u, 0), d = r(h + c), f = !i; ++a < h;) d[a] = e[a];
                for (var p = a; ++l < c;) d[p + l] = t[l];
                for (; ++o < u;) (f || a < s) && (d[p + n[o]] = e[a++]);
                return d;
              }
              function Si(e, t) {
                var n = -1,
                  i = e.length;
                for (t || (t = r(i)); ++n < i;) t[n] = e[n];
                return t;
              }
              function Ai(e, t, n, r) {
                var a = !n;
                n || (n = {});
                for (var s = -1, o = t.length; ++s < o;) {
                  var u = t[s],
                    l = r ? r(n[u], e[u], u, n, e) : i;
                  l === i && (l = e[u]), a ? nr(n, u, l) : Hn(n, u, l);
                }
                return n;
              }
              function Ti(e, t) {
                return function (n, r) {
                  var i = Fs(n) ? Et : er,
                    a = t ? t() : {};
                  return i(n, e, ia(r, 2), a);
                };
              }
              function Ri(e) {
                return Vr(function (t, n) {
                  var r = -1,
                    a = n.length,
                    s = a > 1 ? n[a - 1] : i,
                    o = a > 2 ? n[2] : i;
                  for (s = e.length > 3 && "function" == typeof s ? (a--, s) : i, o && ga(n[0], n[1], o) && (s = a < 3 ? i : s, a = 1), t = Ee(t); ++r < a;) {
                    var u = n[r];
                    u && e(t, u, r, s);
                  }
                  return t;
                });
              }
              function xi(e, t) {
                return function (n, r) {
                  if (null == n) return n;
                  if (!Ns(n)) return e(n, r);
                  for (var i = n.length, a = t ? i : -1, s = Ee(n); (t ? a-- : ++a < i) && !1 !== r(s[a], a, s););
                  return n;
                };
              }
              function Di(e) {
                return function (t, n, r) {
                  for (var i = -1, a = Ee(t), s = r(t), o = s.length; o--;) {
                    var u = s[e ? o : ++i];
                    if (!1 === n(a[u], u, a)) break;
                  }
                  return t;
                };
              }
              function Wi(e) {
                return function (t) {
                  var n = rn(t = vo(t)) ? cn(t) : i,
                    r = n ? n[0] : t.charAt(0),
                    a = n ? yi(n, 1).join("") : t.slice(1);
                  return r[e]() + a;
                };
              }
              function zi(e) {
                return function (t) {
                  return Lt(Yo(Fo(t).replace($e, "")), e, "");
                };
              }
              function Li(e) {
                return function () {
                  var t = arguments;
                  switch (t.length) {
                    case 0:
                      return new e();
                    case 1:
                      return new e(t[0]);
                    case 2:
                      return new e(t[0], t[1]);
                    case 3:
                      return new e(t[0], t[1], t[2]);
                    case 4:
                      return new e(t[0], t[1], t[2], t[3]);
                    case 5:
                      return new e(t[0], t[1], t[2], t[3], t[4]);
                    case 6:
                      return new e(t[0], t[1], t[2], t[3], t[4], t[5]);
                    case 7:
                      return new e(t[0], t[1], t[2], t[3], t[4], t[5], t[6]);
                  }
                  var n = Cn(e.prototype),
                    r = e.apply(n, t);
                  return Xs(r) ? r : n;
                };
              }
              function Mi(e) {
                return function (t, n, r) {
                  var a = Ee(t);
                  if (!Ns(t)) {
                    var s = ia(n, 3);
                    t = xo(t), n = function n(e) {
                      return s(a[e], e, a);
                    };
                  }
                  var o = e(t, n, r);
                  return o > -1 ? a[s ? t[o] : o] : i;
                };
              }
              function Ui(e) {
                return Hi(function (t) {
                  var n = t.length,
                    r = n,
                    s = jn.prototype.thru;
                  for (e && t.reverse(); r--;) {
                    var o = t[r];
                    if ("function" != typeof o) throw new Te(a);
                    if (s && !u && "wrapper" == na(o)) var u = new jn([], !0);
                  }
                  for (r = u ? r : n; ++r < n;) {
                    var l = na(o = t[r]),
                      c = "wrapper" == l ? ta(o) : i;
                    u = c && ya(c[0]) && 424 == c[1] && !c[4].length && 1 == c[9] ? u[na(c[0])].apply(u, c[3]) : 1 == o.length && ya(o) ? u[l]() : u.thru(o);
                  }
                  return function () {
                    var e = arguments,
                      r = e[0];
                    if (u && 1 == e.length && Fs(r)) return u.plant(r).value();
                    for (var i = 0, a = n ? t[i].apply(this, e) : r; ++i < n;) a = t[i].call(this, a);
                    return a;
                  };
                });
              }
              function Bi(e, t, n, a, s, o, u, c, h, d) {
                var f = t & l,
                  p = 1 & t,
                  g = 2 & t,
                  v = 24 & t,
                  y = 512 & t,
                  w = g ? i : Li(e);
                return function l() {
                  for (var _ = arguments.length, b = r(_), m = _; m--;) b[m] = arguments[m];
                  if (v) var k = ra(l),
                    I = function (e, t) {
                      for (var n = e.length, r = 0; n--;) e[n] === t && ++r;
                      return r;
                    }(b, k);
                  if (a && (b = Ii(b, a, s, v)), o && (b = Ei(b, o, u, v)), _ -= I, v && _ < d) {
                    var E = on(b, k);
                    return Ni(e, t, Bi, l.placeholder, n, b, E, c, h, d - _);
                  }
                  var S = p ? n : this,
                    A = g ? S[e] : e;
                  return _ = b.length, c ? b = function (e, t) {
                    for (var n = e.length, r = vn(t.length, n), a = Si(e); r--;) {
                      var s = t[r];
                      e[r] = pa(s, n) ? a[s] : i;
                    }
                    return e;
                  }(b, c) : y && _ > 1 && b.reverse(), f && h < _ && (b.length = h), this && this !== ht && this instanceof l && (A = w || Li(A)), A.apply(S, b);
                };
              }
              function Pi(e, t) {
                return function (n, r) {
                  return function (e, t, n, r) {
                    return yr(e, function (e, i, a) {
                      t(r, n(e), i, a);
                    }), r;
                  }(n, e, t(r), {});
                };
              }
              function Ci(e, t) {
                return function (n, r) {
                  var a;
                  if (n === i && r === i) return t;
                  if (n !== i && (a = n), r !== i) {
                    if (a === i) return r;
                    "string" == typeof n || "string" == typeof r ? (n = ai(n), r = ai(r)) : (n = ii(n), r = ii(r)), a = e(n, r);
                  }
                  return a;
                };
              }
              function qi(e) {
                return Hi(function (t) {
                  return t = Wt(t, Yt(ia())), Vr(function (n) {
                    var r = this;
                    return e(t, function (e) {
                      return It(e, r, n);
                    });
                  });
                });
              }
              function ji(e, t) {
                var n = (t = t === i ? " " : ai(t)).length;
                if (n < 2) return n ? Gr(t, e) : t;
                var r = Gr(t, dt(e / ln(t)));
                return rn(t) ? yi(cn(r), 0, e).join("") : r.slice(0, e);
              }
              function Fi(e) {
                return function (t, n, a) {
                  return a && "number" != typeof a && ga(t, n, a) && (n = a = i), t = co(t), n === i ? (n = t, t = 0) : n = co(n), function (e, t, n, i) {
                    for (var a = -1, s = gn(dt((t - e) / (n || 1)), 0), o = r(s); s--;) o[i ? s : ++a] = e, e += n;
                    return o;
                  }(t, n, a = a === i ? t < n ? 1 : -1 : co(a), e);
                };
              }
              function Oi(e) {
                return function (t, n) {
                  return "string" == typeof t && "string" == typeof n || (t = po(t), n = po(n)), e(t, n);
                };
              }
              function Ni(e, t, n, r, a, s, o, l, c, h) {
                var d = 8 & t;
                t |= d ? u : 64, 4 & (t &= ~(d ? 64 : u)) || (t &= -4);
                var f = [e, t, a, d ? s : i, d ? o : i, d ? i : s, d ? i : o, l, c, h],
                  p = n.apply(i, f);
                return ya(e) && Sa(p, f), p.placeholder = r, Ra(p, e, t);
              }
              function Ki(e) {
                var t = Ie[e];
                return function (e, n) {
                  if (e = po(e), (n = null == n ? 0 : vn(ho(n), 292)) && Bt(e)) {
                    var r = (vo(e) + "e").split("e");
                    return +((r = (vo(t(r[0] + "e" + (+r[1] + n))) + "e").split("e"))[0] + "e" + (+r[1] - n));
                  }
                  return t(e);
                };
              }
              var Gi = En && 1 / un(new En([, -0]))[1] == c ? function (e) {
                return new En(e);
              } : su;
              function Vi(e) {
                return function (t) {
                  var n = ca(t);
                  return n == k ? an(t) : n == T ? function (e) {
                    var t = -1,
                      n = Array(e.size);
                    return e.forEach(function (e) {
                      n[++t] = [e, e];
                    }), n;
                  }(t) : function (e, t) {
                    return Wt(t, function (t) {
                      return [t, e[t]];
                    });
                  }(t, e(t));
                };
              }
              function Qi(e, t, n, s, c, h, d, f) {
                var p = 2 & t;
                if (!p && "function" != typeof e) throw new Te(a);
                var g = s ? s.length : 0;
                if (g || (t &= -97, s = c = i), d = d === i ? d : gn(ho(d), 0), f = f === i ? f : ho(f), g -= c ? c.length : 0, 64 & t) {
                  var v = s,
                    y = c;
                  s = c = i;
                }
                var w = p ? i : ta(e),
                  _ = [e, t, n, s, c, v, y, h, d, f];
                if (w && function (e, t) {
                  var n = e[1],
                    r = t[1],
                    i = n | r,
                    a = i < 131,
                    s = r == l && 8 == n || r == l && 256 == n && e[7].length <= t[8] || 384 == r && t[7].length <= t[8] && 8 == n;
                  if (!a && !s) return e;
                  1 & r && (e[2] = t[2], i |= 1 & n ? 0 : 4);
                  var u = t[3];
                  if (u) {
                    var c = e[3];
                    e[3] = c ? Ii(c, u, t[4]) : u, e[4] = c ? on(e[3], o) : t[4];
                  }
                  (u = t[5]) && (c = e[5], e[5] = c ? Ei(c, u, t[6]) : u, e[6] = c ? on(e[5], o) : t[6]), (u = t[7]) && (e[7] = u), r & l && (e[8] = null == e[8] ? t[8] : vn(e[8], t[8])), null == e[9] && (e[9] = t[9]), e[0] = t[0], e[1] = i;
                }(_, w), e = _[0], t = _[1], n = _[2], s = _[3], c = _[4], !(f = _[9] = _[9] === i ? p ? 0 : e.length : gn(_[9] - g, 0)) && 24 & t && (t &= -25), t && 1 != t) b = 8 == t || 16 == t ? function (e, t, n) {
                  var a = Li(e);
                  return function s() {
                    for (var o = arguments.length, u = r(o), l = o, c = ra(s); l--;) u[l] = arguments[l];
                    var h = o < 3 && u[0] !== c && u[o - 1] !== c ? [] : on(u, c);
                    return (o -= h.length) < n ? Ni(e, t, Bi, s.placeholder, i, u, h, i, i, n - o) : It(this && this !== ht && this instanceof s ? a : e, this, u);
                  };
                }(e, t, f) : t != u && 33 != t || c.length ? Bi.apply(i, _) : function (e, t, n, i) {
                  var a = 1 & t,
                    s = Li(e);
                  return function t() {
                    for (var o = -1, u = arguments.length, l = -1, c = i.length, h = r(c + u), d = this && this !== ht && this instanceof t ? s : e; ++l < c;) h[l] = i[l];
                    for (; u--;) h[l++] = arguments[++o];
                    return It(d, a ? n : this, h);
                  };
                }(e, t, n, s);else var b = function (e, t, n) {
                  var r = 1 & t,
                    i = Li(e);
                  return function t() {
                    return (this && this !== ht && this instanceof t ? i : e).apply(r ? n : this, arguments);
                  };
                }(e, t, n);
                return Ra((w ? $r : Sa)(b, _), e, t);
              }
              function Zi(e, t, n, r) {
                return e === i || Ps(e, De[n]) && !Le.call(r, n) ? t : e;
              }
              function Yi(e, t, n, r, a, s) {
                return Xs(e) && Xs(t) && (s.set(t, e), Cr(e, t, i, Yi, s), s["delete"](t)), e;
              }
              function $i(e) {
                return to(e) ? i : e;
              }
              function Xi(e, t, n, r, a, s) {
                var o = 1 & n,
                  u = e.length,
                  l = t.length;
                if (u != l && !(o && l > u)) return !1;
                var c = s.get(e),
                  h = s.get(t);
                if (c && h) return c == t && h == e;
                var d = -1,
                  f = !0,
                  p = 2 & n ? new Gn() : i;
                for (s.set(e, t), s.set(t, e); ++d < u;) {
                  var g = e[d],
                    v = t[d];
                  if (r) var y = o ? r(v, g, d, t, e, s) : r(g, v, d, e, t, s);
                  if (y !== i) {
                    if (y) continue;
                    f = !1;
                    break;
                  }
                  if (p) {
                    if (!Ut(t, function (e, t) {
                      if (!Xt(p, t) && (g === e || a(g, e, n, r, s))) return p.push(t);
                    })) {
                      f = !1;
                      break;
                    }
                  } else if (g !== v && !a(g, v, n, r, s)) {
                    f = !1;
                    break;
                  }
                }
                return s["delete"](e), s["delete"](t), f;
              }
              function Hi(e) {
                return Ta(ka(e, i, Oa), e + "");
              }
              function Ji(e) {
                return mr(e, xo, ua);
              }
              function ea(e) {
                return mr(e, Do, la);
              }
              var ta = Tn ? function (e) {
                return Tn.get(e);
              } : su;
              function na(e) {
                for (var t = e.name + "", n = Rn[t], r = Le.call(Rn, t) ? n.length : 0; r--;) {
                  var i = n[r],
                    a = i.func;
                  if (null == a || a == e) return i.name;
                }
                return t;
              }
              function ra(e) {
                return (Le.call(Pn, "placeholder") ? Pn : e).placeholder;
              }
              function ia() {
                var e = Pn.iteratee || nu;
                return e = e === nu ? zr : e, arguments.length ? e(arguments[0], arguments[1]) : e;
              }
              function aa(e, t) {
                var n,
                  r,
                  i = e.__data__;
                return ("string" == (r = _typeof(n = t)) || "number" == r || "symbol" == r || "boolean" == r ? "__proto__" !== n : null === n) ? i["string" == typeof t ? "string" : "hash"] : i.map;
              }
              function sa(e) {
                for (var t = xo(e), n = t.length; n--;) {
                  var r = t[n],
                    i = e[r];
                  t[n] = [r, i, ba(i)];
                }
                return t;
              }
              function oa(e, t) {
                var n = function (e, t) {
                  return null == e ? i : e[t];
                }(e, t);
                return Wr(n) ? n : i;
              }
              var ua = gt ? function (e) {
                  return null == e ? [] : (e = Ee(e), Rt(gt(e), function (t) {
                    return Ve.call(e, t);
                  }));
                } : fu,
                la = gt ? function (e) {
                  for (var t = []; e;) zt(t, ua(e)), e = Ke(e);
                  return t;
                } : fu,
                ca = kr;
              function ha(e, t, n) {
                for (var r = -1, i = (t = gi(t, e)).length, a = !1; ++r < i;) {
                  var s = Ma(t[r]);
                  if (!(a = null != e && n(e, s))) break;
                  e = e[s];
                }
                return a || ++r != i ? a : !!(i = null == e ? 0 : e.length) && $s(i) && pa(s, i) && (Fs(e) || js(e));
              }
              function da(e) {
                return "function" != typeof e.constructor || _a(e) ? {} : Cn(Ke(e));
              }
              function fa(e) {
                return Fs(e) || js(e) || !!(Ze && e && e[Ze]);
              }
              function pa(e, t) {
                var n = _typeof(e);
                return !!(t = null == t ? h : t) && ("number" == n || "symbol" != n && ye.test(e)) && e > -1 && e % 1 == 0 && e < t;
              }
              function ga(e, t, n) {
                if (!Xs(n)) return !1;
                var r = _typeof(t);
                return !!("number" == r ? Ns(n) && pa(t, n.length) : "string" == r && t in n) && Ps(n[t], e);
              }
              function va(e, t) {
                if (Fs(e)) return !1;
                var n = _typeof(e);
                return !("number" != n && "symbol" != n && "boolean" != n && null != e && !ao(e)) || J.test(e) || !H.test(e) || null != t && e in Ee(t);
              }
              function ya(e) {
                var t = na(e),
                  n = Pn[t];
                if ("function" != typeof n || !(t in Fn.prototype)) return !1;
                if (e === n) return !0;
                var r = ta(n);
                return !!r && e === r[0];
              }
              (mn && ca(new mn(new ArrayBuffer(1))) != z || kn && ca(new kn()) != k || In && ca(In.resolve()) != S || En && ca(new En()) != T || Sn && ca(new Sn()) != D) && (ca = function ca(e) {
                var t = kr(e),
                  n = t == E ? e.constructor : i,
                  r = n ? Ua(n) : "";
                if (r) switch (r) {
                  case xn:
                    return z;
                  case Dn:
                    return k;
                  case Wn:
                    return S;
                  case zn:
                    return T;
                  case Ln:
                    return D;
                }
                return t;
              });
              var wa = We ? Zs : pu;
              function _a(e) {
                var t = e && e.constructor;
                return e === ("function" == typeof t && t.prototype || De);
              }
              function ba(e) {
                return e == e && !Xs(e);
              }
              function ma(e, t) {
                return function (n) {
                  return null != n && n[e] === t && (t !== i || e in Ee(n));
                };
              }
              function ka(e, t, n) {
                return t = gn(t === i ? e.length - 1 : t, 0), function () {
                  for (var i = arguments, a = -1, s = gn(i.length - t, 0), o = r(s); ++a < s;) o[a] = i[t + a];
                  a = -1;
                  for (var u = r(t + 1); ++a < t;) u[a] = i[a];
                  return u[t] = n(o), It(e, this, u);
                };
              }
              function Ia(e, t) {
                return t.length < 2 ? e : br(e, Jr(t, 0, -1));
              }
              function Ea(e, t) {
                if (("constructor" !== t || "function" != typeof e[t]) && "__proto__" != t) return e[t];
              }
              var Sa = xa($r),
                Aa = ct || function (e, t) {
                  return ht.setTimeout(e, t);
                },
                Ta = xa(Xr);
              function Ra(e, t, n) {
                var r = t + "";
                return Ta(e, function (e, t) {
                  var n = t.length;
                  if (!n) return e;
                  var r = n - 1;
                  return t[r] = (n > 1 ? "& " : "") + t[r], t = t.join(n > 2 ? ", " : " "), e.replace(ae, "{\n/* [wrapped with " + t + "] */\n");
                }(r, function (e, t) {
                  return St(p, function (n) {
                    var r = "_." + n[0];
                    t & n[1] && !xt(e, r) && e.push(r);
                  }), e.sort();
                }(function (e) {
                  var t = e.match(se);
                  return t ? t[1].split(oe) : [];
                }(r), n)));
              }
              function xa(e) {
                var t = 0,
                  n = 0;
                return function () {
                  var r = yn(),
                    a = 16 - (r - n);
                  if (n = r, a > 0) {
                    if (++t >= 800) return arguments[0];
                  } else t = 0;
                  return e.apply(i, arguments);
                };
              }
              function Da(e, t) {
                var n = -1,
                  r = e.length,
                  a = r - 1;
                for (t = t === i ? r : t; ++n < t;) {
                  var s = Kr(n, a),
                    o = e[s];
                  e[s] = e[n], e[n] = o;
                }
                return e.length = t, e;
              }
              var Wa,
                za,
                La = (Wa = Ws(function (e) {
                  var t = [];
                  return 46 === e.charCodeAt(0) && t.push(""), e.replace(ee, function (e, n, r, i) {
                    t.push(r ? i.replace(ce, "$1") : n || e);
                  }), t;
                }, function (e) {
                  return 500 === za.size && za.clear(), e;
                }), za = Wa.cache, Wa);
              function Ma(e) {
                if ("string" == typeof e || ao(e)) return e;
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
              }
              function Ua(e) {
                if (null != e) {
                  try {
                    return ze.call(e);
                  } catch (e) {}
                  try {
                    return e + "";
                  } catch (e) {}
                }
                return "";
              }
              function Ba(e) {
                if (e instanceof Fn) return e.clone();
                var t = new jn(e.__wrapped__, e.__chain__);
                return t.__actions__ = Si(e.__actions__), t.__index__ = e.__index__, t.__values__ = e.__values__, t;
              }
              var Pa = Vr(function (e, t) {
                  return Ks(e) ? ur(e, pr(t, 1, Ks, !0)) : [];
                }),
                Ca = Vr(function (e, t) {
                  var n = Qa(t);
                  return Ks(n) && (n = i), Ks(e) ? ur(e, pr(t, 1, Ks, !0), ia(n, 2)) : [];
                }),
                qa = Vr(function (e, t) {
                  var n = Qa(t);
                  return Ks(n) && (n = i), Ks(e) ? ur(e, pr(t, 1, Ks, !0), i, n) : [];
                });
              function ja(e, t, n) {
                var r = null == e ? 0 : e.length;
                if (!r) return -1;
                var i = null == n ? 0 : ho(n);
                return i < 0 && (i = gn(r + i, 0)), Ct(e, ia(t, 3), i);
              }
              function Fa(e, t, n) {
                var r = null == e ? 0 : e.length;
                if (!r) return -1;
                var a = r - 1;
                return n !== i && (a = ho(n), a = n < 0 ? gn(r + a, 0) : vn(a, r - 1)), Ct(e, ia(t, 3), a, !0);
              }
              function Oa(e) {
                return null != e && e.length ? pr(e, 1) : [];
              }
              function Na(e) {
                return e && e.length ? e[0] : i;
              }
              var Ka = Vr(function (e) {
                  var t = Wt(e, fi);
                  return t.length && t[0] === e[0] ? Ar(t) : [];
                }),
                Ga = Vr(function (e) {
                  var t = Qa(e),
                    n = Wt(e, fi);
                  return t === Qa(n) ? t = i : n.pop(), n.length && n[0] === e[0] ? Ar(n, ia(t, 2)) : [];
                }),
                Va = Vr(function (e) {
                  var t = Qa(e),
                    n = Wt(e, fi);
                  return (t = "function" == typeof t ? t : i) && n.pop(), n.length && n[0] === e[0] ? Ar(n, i, t) : [];
                });
              function Qa(e) {
                var t = null == e ? 0 : e.length;
                return t ? e[t - 1] : i;
              }
              var Za = Vr(Ya);
              function Ya(e, t) {
                return e && e.length && t && t.length ? Or(e, t) : e;
              }
              var $a = Hi(function (e, t) {
                var n = null == e ? 0 : e.length,
                  r = rr(e, t);
                return Nr(e, Wt(t, function (e) {
                  return pa(e, n) ? +e : e;
                }).sort(ki)), r;
              });
              function Xa(e) {
                return null == e ? e : bn.call(e);
              }
              var Ha = Vr(function (e) {
                  return si(pr(e, 1, Ks, !0));
                }),
                Ja = Vr(function (e) {
                  var t = Qa(e);
                  return Ks(t) && (t = i), si(pr(e, 1, Ks, !0), ia(t, 2));
                }),
                es = Vr(function (e) {
                  var t = Qa(e);
                  return t = "function" == typeof t ? t : i, si(pr(e, 1, Ks, !0), i, t);
                });
              function ts(e) {
                if (!e || !e.length) return [];
                var t = 0;
                return e = Rt(e, function (e) {
                  if (Ks(e)) return t = gn(e.length, t), !0;
                }), Qt(t, function (t) {
                  return Wt(e, Nt(t));
                });
              }
              function ns(e, t) {
                if (!e || !e.length) return [];
                var n = ts(e);
                return null == t ? n : Wt(n, function (e) {
                  return It(t, i, e);
                });
              }
              var rs = Vr(function (e, t) {
                  return Ks(e) ? ur(e, t) : [];
                }),
                is = Vr(function (e) {
                  return hi(Rt(e, Ks));
                }),
                as = Vr(function (e) {
                  var t = Qa(e);
                  return Ks(t) && (t = i), hi(Rt(e, Ks), ia(t, 2));
                }),
                ss = Vr(function (e) {
                  var t = Qa(e);
                  return t = "function" == typeof t ? t : i, hi(Rt(e, Ks), i, t);
                }),
                os = Vr(ts),
                us = Vr(function (e) {
                  var t = e.length,
                    n = t > 1 ? e[t - 1] : i;
                  return n = "function" == typeof n ? (e.pop(), n) : i, ns(e, n);
                });
              function ls(e) {
                var t = Pn(e);
                return t.__chain__ = !0, t;
              }
              function cs(e, t) {
                return t(e);
              }
              var hs = Hi(function (e) {
                  var t = e.length,
                    n = t ? e[0] : 0,
                    r = this.__wrapped__,
                    a = function a(t) {
                      return rr(t, e);
                    };
                  return !(t > 1 || this.__actions__.length) && r instanceof Fn && pa(n) ? ((r = r.slice(n, +n + (t ? 1 : 0))).__actions__.push({
                    func: cs,
                    args: [a],
                    thisArg: i
                  }), new jn(r, this.__chain__).thru(function (e) {
                    return t && !e.length && e.push(i), e;
                  })) : this.thru(a);
                }),
                ds = Ti(function (e, t, n) {
                  Le.call(e, n) ? ++e[n] : nr(e, n, 1);
                }),
                fs = Mi(ja),
                ps = Mi(Fa);
              function gs(e, t) {
                return (Fs(e) ? St : lr)(e, ia(t, 3));
              }
              function vs(e, t) {
                return (Fs(e) ? At : cr)(e, ia(t, 3));
              }
              var ys = Ti(function (e, t, n) {
                  Le.call(e, n) ? e[n].push(t) : nr(e, n, [t]);
                }),
                ws = Vr(function (e, t, n) {
                  var i = -1,
                    a = "function" == typeof t,
                    s = Ns(e) ? r(e.length) : [];
                  return lr(e, function (e) {
                    s[++i] = a ? It(t, e, n) : Tr(e, t, n);
                  }), s;
                }),
                _s = Ti(function (e, t, n) {
                  nr(e, n, t);
                });
              function bs(e, t) {
                return (Fs(e) ? Wt : Ur)(e, ia(t, 3));
              }
              var ms = Ti(function (e, t, n) {
                  e[n ? 0 : 1].push(t);
                }, function () {
                  return [[], []];
                }),
                ks = Vr(function (e, t) {
                  if (null == e) return [];
                  var n = t.length;
                  return n > 1 && ga(e, t[0], t[1]) ? t = [] : n > 2 && ga(t[0], t[1], t[2]) && (t = [t[0]]), jr(e, pr(t, 1), []);
                }),
                Is = lt || function () {
                  return ht.Date.now();
                };
              function Es(e, t, n) {
                return t = n ? i : t, t = e && null == t ? e.length : t, Qi(e, l, i, i, i, i, t);
              }
              function Ss(e, t) {
                var n;
                if ("function" != typeof t) throw new Te(a);
                return e = ho(e), function () {
                  return --e > 0 && (n = t.apply(this, arguments)), e <= 1 && (t = i), n;
                };
              }
              var As = Vr(function (e, t, n) {
                  var r = 1;
                  if (n.length) {
                    var i = on(n, ra(As));
                    r |= u;
                  }
                  return Qi(e, r, t, n, i);
                }),
                Ts = Vr(function (e, t, n) {
                  var r = 3;
                  if (n.length) {
                    var i = on(n, ra(Ts));
                    r |= u;
                  }
                  return Qi(t, r, e, n, i);
                });
              function Rs(e, t, n) {
                var r,
                  s,
                  o,
                  u,
                  l,
                  c,
                  h = 0,
                  d = !1,
                  f = !1,
                  p = !0;
                if ("function" != typeof e) throw new Te(a);
                function g(t) {
                  var n = r,
                    a = s;
                  return r = s = i, h = t, u = e.apply(a, n);
                }
                function v(e) {
                  var n = e - c;
                  return c === i || n >= t || n < 0 || f && e - h >= o;
                }
                function y() {
                  var e = Is();
                  if (v(e)) return w(e);
                  l = Aa(y, function (e) {
                    var n = t - (e - c);
                    return f ? vn(n, o - (e - h)) : n;
                  }(e));
                }
                function w(e) {
                  return l = i, p && r ? g(e) : (r = s = i, u);
                }
                function _() {
                  var e = Is(),
                    n = v(e);
                  if (r = arguments, s = this, c = e, n) {
                    if (l === i) return function (e) {
                      return h = e, l = Aa(y, t), d ? g(e) : u;
                    }(c);
                    if (f) return wi(l), l = Aa(y, t), g(c);
                  }
                  return l === i && (l = Aa(y, t)), u;
                }
                return t = po(t) || 0, Xs(n) && (d = !!n.leading, o = (f = "maxWait" in n) ? gn(po(n.maxWait) || 0, t) : o, p = "trailing" in n ? !!n.trailing : p), _.cancel = function () {
                  l !== i && wi(l), h = 0, r = c = s = l = i;
                }, _.flush = function () {
                  return l === i ? u : w(Is());
                }, _;
              }
              var xs = Vr(function (e, t) {
                  return or(e, 1, t);
                }),
                Ds = Vr(function (e, t, n) {
                  return or(e, po(t) || 0, n);
                });
              function Ws(e, t) {
                if ("function" != typeof e || null != t && "function" != typeof t) throw new Te(a);
                var n = function n() {
                  var r = arguments,
                    i = t ? t.apply(this, r) : r[0],
                    a = n.cache;
                  if (a.has(i)) return a.get(i);
                  var s = e.apply(this, r);
                  return n.cache = a.set(i, s) || a, s;
                };
                return n.cache = new (Ws.Cache || Kn)(), n;
              }
              function zs(e) {
                if ("function" != typeof e) throw new Te(a);
                return function () {
                  var t = arguments;
                  switch (t.length) {
                    case 0:
                      return !e.call(this);
                    case 1:
                      return !e.call(this, t[0]);
                    case 2:
                      return !e.call(this, t[0], t[1]);
                    case 3:
                      return !e.call(this, t[0], t[1], t[2]);
                  }
                  return !e.apply(this, t);
                };
              }
              Ws.Cache = Kn;
              var Ls = vi(function (e, t) {
                  var n = (t = 1 == t.length && Fs(t[0]) ? Wt(t[0], Yt(ia())) : Wt(pr(t, 1), Yt(ia()))).length;
                  return Vr(function (r) {
                    for (var i = -1, a = vn(r.length, n); ++i < a;) r[i] = t[i].call(this, r[i]);
                    return It(e, this, r);
                  });
                }),
                Ms = Vr(function (e, t) {
                  var n = on(t, ra(Ms));
                  return Qi(e, u, i, t, n);
                }),
                Us = Vr(function (e, t) {
                  var n = on(t, ra(Us));
                  return Qi(e, 64, i, t, n);
                }),
                Bs = Hi(function (e, t) {
                  return Qi(e, 256, i, i, i, t);
                });
              function Ps(e, t) {
                return e === t || e != e && t != t;
              }
              var Cs = Oi(Ir),
                qs = Oi(function (e, t) {
                  return e >= t;
                }),
                js = Rr(function () {
                  return arguments;
                }()) ? Rr : function (e) {
                  return Hs(e) && Le.call(e, "callee") && !Ve.call(e, "callee");
                },
                Fs = r.isArray,
                Os = yt ? Yt(yt) : function (e) {
                  return Hs(e) && kr(e) == W;
                };
              function Ns(e) {
                return null != e && $s(e.length) && !Zs(e);
              }
              function Ks(e) {
                return Hs(e) && Ns(e);
              }
              var Gs = vt || pu,
                Vs = wt ? Yt(wt) : function (e) {
                  return Hs(e) && kr(e) == w;
                };
              function Qs(e) {
                if (!Hs(e)) return !1;
                var t = kr(e);
                return t == _ || "[object DOMException]" == t || "string" == typeof e.message && "string" == typeof e.name && !to(e);
              }
              function Zs(e) {
                if (!Xs(e)) return !1;
                var t = kr(e);
                return t == b || t == m || "[object AsyncFunction]" == t || "[object Proxy]" == t;
              }
              function Ys(e) {
                return "number" == typeof e && e == ho(e);
              }
              function $s(e) {
                return "number" == typeof e && e > -1 && e % 1 == 0 && e <= h;
              }
              function Xs(e) {
                var t = _typeof(e);
                return null != e && ("object" == t || "function" == t);
              }
              function Hs(e) {
                return null != e && "object" == _typeof(e);
              }
              var Js = _t ? Yt(_t) : function (e) {
                return Hs(e) && ca(e) == k;
              };
              function eo(e) {
                return "number" == typeof e || Hs(e) && kr(e) == I;
              }
              function to(e) {
                if (!Hs(e) || kr(e) != E) return !1;
                var t = Ke(e);
                if (null === t) return !0;
                var n = Le.call(t, "constructor") && t.constructor;
                return "function" == typeof n && n instanceof n && ze.call(n) == Pe;
              }
              var no = bt ? Yt(bt) : function (e) {
                  return Hs(e) && kr(e) == A;
                },
                ro = mt ? Yt(mt) : function (e) {
                  return Hs(e) && ca(e) == T;
                };
              function io(e) {
                return "string" == typeof e || !Fs(e) && Hs(e) && kr(e) == R;
              }
              function ao(e) {
                return "symbol" == _typeof(e) || Hs(e) && kr(e) == x;
              }
              var so = kt ? Yt(kt) : function (e) {
                  return Hs(e) && $s(e.length) && !!it[kr(e)];
                },
                oo = Oi(Mr),
                uo = Oi(function (e, t) {
                  return e <= t;
                });
              function lo(e) {
                if (!e) return [];
                if (Ns(e)) return io(e) ? cn(e) : Si(e);
                if (Ye && e[Ye]) return function (e) {
                  for (var t, n = []; !(t = e.next()).done;) n.push(t.value);
                  return n;
                }(e[Ye]());
                var t = ca(e);
                return (t == k ? an : t == T ? un : Co)(e);
              }
              function co(e) {
                return e ? (e = po(e)) === c || e === -1 / 0 ? 17976931348623157e292 * (e < 0 ? -1 : 1) : e == e ? e : 0 : 0 === e ? e : 0;
              }
              function ho(e) {
                var t = co(e),
                  n = t % 1;
                return t == t ? n ? t - n : t : 0;
              }
              function fo(e) {
                return e ? ir(ho(e), 0, f) : 0;
              }
              function po(e) {
                if ("number" == typeof e) return e;
                if (ao(e)) return d;
                if (Xs(e)) {
                  var t = "function" == typeof e.valueOf ? e.valueOf() : e;
                  e = Xs(t) ? t + "" : t;
                }
                if ("string" != typeof e) return 0 === e ? e : +e;
                e = Zt(e);
                var n = pe.test(e);
                return n || ve.test(e) ? ut(e.slice(2), n ? 2 : 8) : fe.test(e) ? d : +e;
              }
              function go(e) {
                return Ai(e, Do(e));
              }
              function vo(e) {
                return null == e ? "" : ai(e);
              }
              var yo = Ri(function (e, t) {
                  if (_a(t) || Ns(t)) Ai(t, xo(t), e);else for (var n in t) Le.call(t, n) && Hn(e, n, t[n]);
                }),
                wo = Ri(function (e, t) {
                  Ai(t, Do(t), e);
                }),
                _o = Ri(function (e, t, n, r) {
                  Ai(t, Do(t), e, r);
                }),
                bo = Ri(function (e, t, n, r) {
                  Ai(t, xo(t), e, r);
                }),
                mo = Hi(rr),
                ko = Vr(function (e, t) {
                  e = Ee(e);
                  var n = -1,
                    r = t.length,
                    a = r > 2 ? t[2] : i;
                  for (a && ga(t[0], t[1], a) && (r = 1); ++n < r;) for (var s = t[n], o = Do(s), u = -1, l = o.length; ++u < l;) {
                    var c = o[u],
                      h = e[c];
                    (h === i || Ps(h, De[c]) && !Le.call(e, c)) && (e[c] = s[c]);
                  }
                  return e;
                }),
                Io = Vr(function (e) {
                  return e.push(i, Yi), It(zo, i, e);
                });
              function Eo(e, t, n) {
                var r = null == e ? i : br(e, t);
                return r === i ? n : r;
              }
              function So(e, t) {
                return null != e && ha(e, t, Sr);
              }
              var Ao = Pi(function (e, t, n) {
                  null != t && "function" != typeof t.toString && (t = Be.call(t)), e[t] = n;
                }, Ho(tu)),
                To = Pi(function (e, t, n) {
                  null != t && "function" != typeof t.toString && (t = Be.call(t)), Le.call(e, t) ? e[t].push(n) : e[t] = [n];
                }, ia),
                Ro = Vr(Tr);
              function xo(e) {
                return Ns(e) ? Qn(e) : Lr(e);
              }
              function Do(e) {
                return Ns(e) ? Qn(e, !0) : function (e) {
                  if (!Xs(e)) return function (e) {
                    var t = [];
                    if (null != e) for (var n in Ee(e)) t.push(n);
                    return t;
                  }(e);
                  var t = _a(e),
                    n = [];
                  for (var r in e) ("constructor" != r || !t && Le.call(e, r)) && n.push(r);
                  return n;
                }(e);
              }
              var Wo = Ri(function (e, t, n) {
                  Cr(e, t, n);
                }),
                zo = Ri(function (e, t, n, r) {
                  Cr(e, t, n, r);
                }),
                Lo = Hi(function (e, t) {
                  var n = {};
                  if (null == e) return n;
                  var r = !1;
                  t = Wt(t, function (t) {
                    return t = gi(t, e), r || (r = t.length > 1), t;
                  }), Ai(e, ea(e), n), r && (n = ar(n, 7, $i));
                  for (var i = t.length; i--;) oi(n, t[i]);
                  return n;
                }),
                Mo = Hi(function (e, t) {
                  return null == e ? {} : function (e, t) {
                    return Fr(e, t, function (t, n) {
                      return So(e, n);
                    });
                  }(e, t);
                });
              function Uo(e, t) {
                if (null == e) return {};
                var n = Wt(ea(e), function (e) {
                  return [e];
                });
                return t = ia(t), Fr(e, n, function (e, n) {
                  return t(e, n[0]);
                });
              }
              var Bo = Vi(xo),
                Po = Vi(Do);
              function Co(e) {
                return null == e ? [] : $t(e, xo(e));
              }
              var qo = zi(function (e, t, n) {
                return t = t.toLowerCase(), e + (n ? jo(t) : t);
              });
              function jo(e) {
                return Zo(vo(e).toLowerCase());
              }
              function Fo(e) {
                return (e = vo(e)) && e.replace(we, en).replace(Xe, "");
              }
              var Oo = zi(function (e, t, n) {
                  return e + (n ? "-" : "") + t.toLowerCase();
                }),
                No = zi(function (e, t, n) {
                  return e + (n ? " " : "") + t.toLowerCase();
                }),
                Ko = Wi("toLowerCase"),
                Go = zi(function (e, t, n) {
                  return e + (n ? "_" : "") + t.toLowerCase();
                }),
                Vo = zi(function (e, t, n) {
                  return e + (n ? " " : "") + Zo(t);
                }),
                Qo = zi(function (e, t, n) {
                  return e + (n ? " " : "") + t.toUpperCase();
                }),
                Zo = Wi("toUpperCase");
              function Yo(e, t, n) {
                return e = vo(e), (t = n ? i : t) === i ? function (e) {
                  return tt.test(e);
                }(e) ? function (e) {
                  return e.match(Je) || [];
                }(e) : function (e) {
                  return e.match(ue) || [];
                }(e) : e.match(t) || [];
              }
              var $o = Vr(function (e, t) {
                  try {
                    return It(e, i, t);
                  } catch (e) {
                    return Qs(e) ? e : new me(e);
                  }
                }),
                Xo = Hi(function (e, t) {
                  return St(t, function (t) {
                    t = Ma(t), nr(e, t, As(e[t], e));
                  }), e;
                });
              function Ho(e) {
                return function () {
                  return e;
                };
              }
              var Jo = Ui(),
                eu = Ui(!0);
              function tu(e) {
                return e;
              }
              function nu(e) {
                return zr("function" == typeof e ? e : ar(e, 1));
              }
              var ru = Vr(function (e, t) {
                  return function (n) {
                    return Tr(n, e, t);
                  };
                }),
                iu = Vr(function (e, t) {
                  return function (n) {
                    return Tr(e, n, t);
                  };
                });
              function au(e, t, n) {
                var r = xo(t),
                  i = _r(t, r);
                null != n || Xs(t) && (i.length || !r.length) || (n = t, t = e, e = this, i = _r(t, xo(t)));
                var a = !(Xs(n) && "chain" in n && !n.chain),
                  s = Zs(e);
                return St(i, function (n) {
                  var r = t[n];
                  e[n] = r, s && (e.prototype[n] = function () {
                    var t = this.__chain__;
                    if (a || t) {
                      var n = e(this.__wrapped__);
                      return (n.__actions__ = Si(this.__actions__)).push({
                        func: r,
                        args: arguments,
                        thisArg: e
                      }), n.__chain__ = t, n;
                    }
                    return r.apply(e, zt([this.value()], arguments));
                  });
                }), e;
              }
              function su() {}
              var ou = qi(Wt),
                uu = qi(Tt),
                lu = qi(Ut);
              function cu(e) {
                return va(e) ? Nt(Ma(e)) : function (e) {
                  return function (t) {
                    return br(t, e);
                  };
                }(e);
              }
              var hu = Fi(),
                du = Fi(!0);
              function fu() {
                return [];
              }
              function pu() {
                return !1;
              }
              var gu,
                vu = Ci(function (e, t) {
                  return e + t;
                }, 0),
                yu = Ki("ceil"),
                wu = Ci(function (e, t) {
                  return e / t;
                }, 1),
                _u = Ki("floor"),
                bu = Ci(function (e, t) {
                  return e * t;
                }, 1),
                mu = Ki("round"),
                ku = Ci(function (e, t) {
                  return e - t;
                }, 0);
              return Pn.after = function (e, t) {
                if ("function" != typeof t) throw new Te(a);
                return e = ho(e), function () {
                  if (--e < 1) return t.apply(this, arguments);
                };
              }, Pn.ary = Es, Pn.assign = yo, Pn.assignIn = wo, Pn.assignInWith = _o, Pn.assignWith = bo, Pn.at = mo, Pn.before = Ss, Pn.bind = As, Pn.bindAll = Xo, Pn.bindKey = Ts, Pn.castArray = function () {
                if (!arguments.length) return [];
                var e = arguments[0];
                return Fs(e) ? e : [e];
              }, Pn.chain = ls, Pn.chunk = function (e, t, n) {
                t = (n ? ga(e, t, n) : t === i) ? 1 : gn(ho(t), 0);
                var a = null == e ? 0 : e.length;
                if (!a || t < 1) return [];
                for (var s = 0, o = 0, u = r(dt(a / t)); s < a;) u[o++] = Jr(e, s, s += t);
                return u;
              }, Pn.compact = function (e) {
                for (var t = -1, n = null == e ? 0 : e.length, r = 0, i = []; ++t < n;) {
                  var a = e[t];
                  a && (i[r++] = a);
                }
                return i;
              }, Pn.concat = function () {
                var e = arguments.length;
                if (!e) return [];
                for (var t = r(e - 1), n = arguments[0], i = e; i--;) t[i - 1] = arguments[i];
                return zt(Fs(n) ? Si(n) : [n], pr(t, 1));
              }, Pn.cond = function (e) {
                var t = null == e ? 0 : e.length,
                  n = ia();
                return e = t ? Wt(e, function (e) {
                  if ("function" != typeof e[1]) throw new Te(a);
                  return [n(e[0]), e[1]];
                }) : [], Vr(function (n) {
                  for (var r = -1; ++r < t;) {
                    var i = e[r];
                    if (It(i[0], this, n)) return It(i[1], this, n);
                  }
                });
              }, Pn.conforms = function (e) {
                return function (e) {
                  var t = xo(e);
                  return function (n) {
                    return sr(n, e, t);
                  };
                }(ar(e, 1));
              }, Pn.constant = Ho, Pn.countBy = ds, Pn.create = function (e, t) {
                var n = Cn(e);
                return null == t ? n : tr(n, t);
              }, Pn.curry = function e(t, n, r) {
                var a = Qi(t, 8, i, i, i, i, i, n = r ? i : n);
                return a.placeholder = e.placeholder, a;
              }, Pn.curryRight = function e(t, n, r) {
                var a = Qi(t, 16, i, i, i, i, i, n = r ? i : n);
                return a.placeholder = e.placeholder, a;
              }, Pn.debounce = Rs, Pn.defaults = ko, Pn.defaultsDeep = Io, Pn.defer = xs, Pn.delay = Ds, Pn.difference = Pa, Pn.differenceBy = Ca, Pn.differenceWith = qa, Pn.drop = function (e, t, n) {
                var r = null == e ? 0 : e.length;
                return r ? Jr(e, (t = n || t === i ? 1 : ho(t)) < 0 ? 0 : t, r) : [];
              }, Pn.dropRight = function (e, t, n) {
                var r = null == e ? 0 : e.length;
                return r ? Jr(e, 0, (t = r - (t = n || t === i ? 1 : ho(t))) < 0 ? 0 : t) : [];
              }, Pn.dropRightWhile = function (e, t) {
                return e && e.length ? li(e, ia(t, 3), !0, !0) : [];
              }, Pn.dropWhile = function (e, t) {
                return e && e.length ? li(e, ia(t, 3), !0) : [];
              }, Pn.fill = function (e, t, n, r) {
                var a = null == e ? 0 : e.length;
                return a ? (n && "number" != typeof n && ga(e, t, n) && (n = 0, r = a), function (e, t, n, r) {
                  var a = e.length;
                  for ((n = ho(n)) < 0 && (n = -n > a ? 0 : a + n), (r = r === i || r > a ? a : ho(r)) < 0 && (r += a), r = n > r ? 0 : fo(r); n < r;) e[n++] = t;
                  return e;
                }(e, t, n, r)) : [];
              }, Pn.filter = function (e, t) {
                return (Fs(e) ? Rt : fr)(e, ia(t, 3));
              }, Pn.flatMap = function (e, t) {
                return pr(bs(e, t), 1);
              }, Pn.flatMapDeep = function (e, t) {
                return pr(bs(e, t), c);
              }, Pn.flatMapDepth = function (e, t, n) {
                return n = n === i ? 1 : ho(n), pr(bs(e, t), n);
              }, Pn.flatten = Oa, Pn.flattenDeep = function (e) {
                return null != e && e.length ? pr(e, c) : [];
              }, Pn.flattenDepth = function (e, t) {
                return null != e && e.length ? pr(e, t = t === i ? 1 : ho(t)) : [];
              }, Pn.flip = function (e) {
                return Qi(e, 512);
              }, Pn.flow = Jo, Pn.flowRight = eu, Pn.fromPairs = function (e) {
                for (var t = -1, n = null == e ? 0 : e.length, r = {}; ++t < n;) {
                  var i = e[t];
                  r[i[0]] = i[1];
                }
                return r;
              }, Pn.functions = function (e) {
                return null == e ? [] : _r(e, xo(e));
              }, Pn.functionsIn = function (e) {
                return null == e ? [] : _r(e, Do(e));
              }, Pn.groupBy = ys, Pn.initial = function (e) {
                return null != e && e.length ? Jr(e, 0, -1) : [];
              }, Pn.intersection = Ka, Pn.intersectionBy = Ga, Pn.intersectionWith = Va, Pn.invert = Ao, Pn.invertBy = To, Pn.invokeMap = ws, Pn.iteratee = nu, Pn.keyBy = _s, Pn.keys = xo, Pn.keysIn = Do, Pn.map = bs, Pn.mapKeys = function (e, t) {
                var n = {};
                return t = ia(t, 3), yr(e, function (e, r, i) {
                  nr(n, t(e, r, i), e);
                }), n;
              }, Pn.mapValues = function (e, t) {
                var n = {};
                return t = ia(t, 3), yr(e, function (e, r, i) {
                  nr(n, r, t(e, r, i));
                }), n;
              }, Pn.matches = function (e) {
                return Br(ar(e, 1));
              }, Pn.matchesProperty = function (e, t) {
                return Pr(e, ar(t, 1));
              }, Pn.memoize = Ws, Pn.merge = Wo, Pn.mergeWith = zo, Pn.method = ru, Pn.methodOf = iu, Pn.mixin = au, Pn.negate = zs, Pn.nthArg = function (e) {
                return e = ho(e), Vr(function (t) {
                  return qr(t, e);
                });
              }, Pn.omit = Lo, Pn.omitBy = function (e, t) {
                return Uo(e, zs(ia(t)));
              }, Pn.once = function (e) {
                return Ss(2, e);
              }, Pn.orderBy = function (e, t, n, r) {
                return null == e ? [] : (Fs(t) || (t = null == t ? [] : [t]), Fs(n = r ? i : n) || (n = null == n ? [] : [n]), jr(e, t, n));
              }, Pn.over = ou, Pn.overArgs = Ls, Pn.overEvery = uu, Pn.overSome = lu, Pn.partial = Ms, Pn.partialRight = Us, Pn.partition = ms, Pn.pick = Mo, Pn.pickBy = Uo, Pn.property = cu, Pn.propertyOf = function (e) {
                return function (t) {
                  return null == e ? i : br(e, t);
                };
              }, Pn.pull = Za, Pn.pullAll = Ya, Pn.pullAllBy = function (e, t, n) {
                return e && e.length && t && t.length ? Or(e, t, ia(n, 2)) : e;
              }, Pn.pullAllWith = function (e, t, n) {
                return e && e.length && t && t.length ? Or(e, t, i, n) : e;
              }, Pn.pullAt = $a, Pn.range = hu, Pn.rangeRight = du, Pn.rearg = Bs, Pn.reject = function (e, t) {
                return (Fs(e) ? Rt : fr)(e, zs(ia(t, 3)));
              }, Pn.remove = function (e, t) {
                var n = [];
                if (!e || !e.length) return n;
                var r = -1,
                  i = [],
                  a = e.length;
                for (t = ia(t, 3); ++r < a;) {
                  var s = e[r];
                  t(s, r, e) && (n.push(s), i.push(r));
                }
                return Nr(e, i), n;
              }, Pn.rest = function (e, t) {
                if ("function" != typeof e) throw new Te(a);
                return Vr(e, t = t === i ? t : ho(t));
              }, Pn.reverse = Xa, Pn.sampleSize = function (e, t, n) {
                return t = (n ? ga(e, t, n) : t === i) ? 1 : ho(t), (Fs(e) ? Yn : Zr)(e, t);
              }, Pn.set = function (e, t, n) {
                return null == e ? e : Yr(e, t, n);
              }, Pn.setWith = function (e, t, n, r) {
                return r = "function" == typeof r ? r : i, null == e ? e : Yr(e, t, n, r);
              }, Pn.shuffle = function (e) {
                return (Fs(e) ? $n : Hr)(e);
              }, Pn.slice = function (e, t, n) {
                var r = null == e ? 0 : e.length;
                return r ? (n && "number" != typeof n && ga(e, t, n) ? (t = 0, n = r) : (t = null == t ? 0 : ho(t), n = n === i ? r : ho(n)), Jr(e, t, n)) : [];
              }, Pn.sortBy = ks, Pn.sortedUniq = function (e) {
                return e && e.length ? ri(e) : [];
              }, Pn.sortedUniqBy = function (e, t) {
                return e && e.length ? ri(e, ia(t, 2)) : [];
              }, Pn.split = function (e, t, n) {
                return n && "number" != typeof n && ga(e, t, n) && (t = n = i), (n = n === i ? f : n >>> 0) ? (e = vo(e)) && ("string" == typeof t || null != t && !no(t)) && !(t = ai(t)) && rn(e) ? yi(cn(e), 0, n) : e.split(t, n) : [];
              }, Pn.spread = function (e, t) {
                if ("function" != typeof e) throw new Te(a);
                return t = null == t ? 0 : gn(ho(t), 0), Vr(function (n) {
                  var r = n[t],
                    i = yi(n, 0, t);
                  return r && zt(i, r), It(e, this, i);
                });
              }, Pn.tail = function (e) {
                var t = null == e ? 0 : e.length;
                return t ? Jr(e, 1, t) : [];
              }, Pn.take = function (e, t, n) {
                return e && e.length ? Jr(e, 0, (t = n || t === i ? 1 : ho(t)) < 0 ? 0 : t) : [];
              }, Pn.takeRight = function (e, t, n) {
                var r = null == e ? 0 : e.length;
                return r ? Jr(e, (t = r - (t = n || t === i ? 1 : ho(t))) < 0 ? 0 : t, r) : [];
              }, Pn.takeRightWhile = function (e, t) {
                return e && e.length ? li(e, ia(t, 3), !1, !0) : [];
              }, Pn.takeWhile = function (e, t) {
                return e && e.length ? li(e, ia(t, 3)) : [];
              }, Pn.tap = function (e, t) {
                return t(e), e;
              }, Pn.throttle = function (e, t, n) {
                var r = !0,
                  i = !0;
                if ("function" != typeof e) throw new Te(a);
                return Xs(n) && (r = "leading" in n ? !!n.leading : r, i = "trailing" in n ? !!n.trailing : i), Rs(e, t, {
                  leading: r,
                  maxWait: t,
                  trailing: i
                });
              }, Pn.thru = cs, Pn.toArray = lo, Pn.toPairs = Bo, Pn.toPairsIn = Po, Pn.toPath = function (e) {
                return Fs(e) ? Wt(e, Ma) : ao(e) ? [e] : Si(La(vo(e)));
              }, Pn.toPlainObject = go, Pn.transform = function (e, t, n) {
                var r = Fs(e),
                  i = r || Gs(e) || so(e);
                if (t = ia(t, 4), null == n) {
                  var a = e && e.constructor;
                  n = i ? r ? new a() : [] : Xs(e) && Zs(a) ? Cn(Ke(e)) : {};
                }
                return (i ? St : yr)(e, function (e, r, i) {
                  return t(n, e, r, i);
                }), n;
              }, Pn.unary = function (e) {
                return Es(e, 1);
              }, Pn.union = Ha, Pn.unionBy = Ja, Pn.unionWith = es, Pn.uniq = function (e) {
                return e && e.length ? si(e) : [];
              }, Pn.uniqBy = function (e, t) {
                return e && e.length ? si(e, ia(t, 2)) : [];
              }, Pn.uniqWith = function (e, t) {
                return t = "function" == typeof t ? t : i, e && e.length ? si(e, i, t) : [];
              }, Pn.unset = function (e, t) {
                return null == e || oi(e, t);
              }, Pn.unzip = ts, Pn.unzipWith = ns, Pn.update = function (e, t, n) {
                return null == e ? e : ui(e, t, pi(n));
              }, Pn.updateWith = function (e, t, n, r) {
                return r = "function" == typeof r ? r : i, null == e ? e : ui(e, t, pi(n), r);
              }, Pn.values = Co, Pn.valuesIn = function (e) {
                return null == e ? [] : $t(e, Do(e));
              }, Pn.without = rs, Pn.words = Yo, Pn.wrap = function (e, t) {
                return Ms(pi(t), e);
              }, Pn.xor = is, Pn.xorBy = as, Pn.xorWith = ss, Pn.zip = os, Pn.zipObject = function (e, t) {
                return di(e || [], t || [], Hn);
              }, Pn.zipObjectDeep = function (e, t) {
                return di(e || [], t || [], Yr);
              }, Pn.zipWith = us, Pn.entries = Bo, Pn.entriesIn = Po, Pn.extend = wo, Pn.extendWith = _o, au(Pn, Pn), Pn.add = vu, Pn.attempt = $o, Pn.camelCase = qo, Pn.capitalize = jo, Pn.ceil = yu, Pn.clamp = function (e, t, n) {
                return n === i && (n = t, t = i), n !== i && (n = (n = po(n)) == n ? n : 0), t !== i && (t = (t = po(t)) == t ? t : 0), ir(po(e), t, n);
              }, Pn.clone = function (e) {
                return ar(e, 4);
              }, Pn.cloneDeep = function (e) {
                return ar(e, 5);
              }, Pn.cloneDeepWith = function (e, t) {
                return ar(e, 5, t = "function" == typeof t ? t : i);
              }, Pn.cloneWith = function (e, t) {
                return ar(e, 4, t = "function" == typeof t ? t : i);
              }, Pn.conformsTo = function (e, t) {
                return null == t || sr(e, t, xo(t));
              }, Pn.deburr = Fo, Pn.defaultTo = function (e, t) {
                return null == e || e != e ? t : e;
              }, Pn.divide = wu, Pn.endsWith = function (e, t, n) {
                e = vo(e), t = ai(t);
                var r = e.length,
                  a = n = n === i ? r : ir(ho(n), 0, r);
                return (n -= t.length) >= 0 && e.slice(n, a) == t;
              }, Pn.eq = Ps, Pn.escape = function (e) {
                return (e = vo(e)) && Z.test(e) ? e.replace(V, tn) : e;
              }, Pn.escapeRegExp = function (e) {
                return (e = vo(e)) && ne.test(e) ? e.replace(te, "\\$&") : e;
              }, Pn.every = function (e, t, n) {
                var r = Fs(e) ? Tt : hr;
                return n && ga(e, t, n) && (t = i), r(e, ia(t, 3));
              }, Pn.find = fs, Pn.findIndex = ja, Pn.findKey = function (e, t) {
                return Pt(e, ia(t, 3), yr);
              }, Pn.findLast = ps, Pn.findLastIndex = Fa, Pn.findLastKey = function (e, t) {
                return Pt(e, ia(t, 3), wr);
              }, Pn.floor = _u, Pn.forEach = gs, Pn.forEachRight = vs, Pn.forIn = function (e, t) {
                return null == e ? e : gr(e, ia(t, 3), Do);
              }, Pn.forInRight = function (e, t) {
                return null == e ? e : vr(e, ia(t, 3), Do);
              }, Pn.forOwn = function (e, t) {
                return e && yr(e, ia(t, 3));
              }, Pn.forOwnRight = function (e, t) {
                return e && wr(e, ia(t, 3));
              }, Pn.get = Eo, Pn.gt = Cs, Pn.gte = qs, Pn.has = function (e, t) {
                return null != e && ha(e, t, Er);
              }, Pn.hasIn = So, Pn.head = Na, Pn.identity = tu, Pn.includes = function (e, t, n, r) {
                e = Ns(e) ? e : Co(e), n = n && !r ? ho(n) : 0;
                var i = e.length;
                return n < 0 && (n = gn(i + n, 0)), io(e) ? n <= i && e.indexOf(t, n) > -1 : !!i && qt(e, t, n) > -1;
              }, Pn.indexOf = function (e, t, n) {
                var r = null == e ? 0 : e.length;
                if (!r) return -1;
                var i = null == n ? 0 : ho(n);
                return i < 0 && (i = gn(r + i, 0)), qt(e, t, i);
              }, Pn.inRange = function (e, t, n) {
                return t = co(t), n === i ? (n = t, t = 0) : n = co(n), function (e, t, n) {
                  return e >= vn(t, n) && e < gn(t, n);
                }(e = po(e), t, n);
              }, Pn.invoke = Ro, Pn.isArguments = js, Pn.isArray = Fs, Pn.isArrayBuffer = Os, Pn.isArrayLike = Ns, Pn.isArrayLikeObject = Ks, Pn.isBoolean = function (e) {
                return !0 === e || !1 === e || Hs(e) && kr(e) == y;
              }, Pn.isBuffer = Gs, Pn.isDate = Vs, Pn.isElement = function (e) {
                return Hs(e) && 1 === e.nodeType && !to(e);
              }, Pn.isEmpty = function (e) {
                if (null == e) return !0;
                if (Ns(e) && (Fs(e) || "string" == typeof e || "function" == typeof e.splice || Gs(e) || so(e) || js(e))) return !e.length;
                var t = ca(e);
                if (t == k || t == T) return !e.size;
                if (_a(e)) return !Lr(e).length;
                for (var n in e) if (Le.call(e, n)) return !1;
                return !0;
              }, Pn.isEqual = function (e, t) {
                return xr(e, t);
              }, Pn.isEqualWith = function (e, t, n) {
                var r = (n = "function" == typeof n ? n : i) ? n(e, t) : i;
                return r === i ? xr(e, t, i, n) : !!r;
              }, Pn.isError = Qs, Pn.isFinite = function (e) {
                return "number" == typeof e && Bt(e);
              }, Pn.isFunction = Zs, Pn.isInteger = Ys, Pn.isLength = $s, Pn.isMap = Js, Pn.isMatch = function (e, t) {
                return e === t || Dr(e, t, sa(t));
              }, Pn.isMatchWith = function (e, t, n) {
                return n = "function" == typeof n ? n : i, Dr(e, t, sa(t), n);
              }, Pn.isNaN = function (e) {
                return eo(e) && e != +e;
              }, Pn.isNative = function (e) {
                if (wa(e)) throw new me("Unsupported core-js use. Try https://npms.io/search?q=ponyfill.");
                return Wr(e);
              }, Pn.isNil = function (e) {
                return null == e;
              }, Pn.isNull = function (e) {
                return null === e;
              }, Pn.isNumber = eo, Pn.isObject = Xs, Pn.isObjectLike = Hs, Pn.isPlainObject = to, Pn.isRegExp = no, Pn.isSafeInteger = function (e) {
                return Ys(e) && e >= -9007199254740991 && e <= h;
              }, Pn.isSet = ro, Pn.isString = io, Pn.isSymbol = ao, Pn.isTypedArray = so, Pn.isUndefined = function (e) {
                return e === i;
              }, Pn.isWeakMap = function (e) {
                return Hs(e) && ca(e) == D;
              }, Pn.isWeakSet = function (e) {
                return Hs(e) && "[object WeakSet]" == kr(e);
              }, Pn.join = function (e, t) {
                return null == e ? "" : Kt.call(e, t);
              }, Pn.kebabCase = Oo, Pn.last = Qa, Pn.lastIndexOf = function (e, t, n) {
                var r = null == e ? 0 : e.length;
                if (!r) return -1;
                var a = r;
                return n !== i && (a = (a = ho(n)) < 0 ? gn(r + a, 0) : vn(a, r - 1)), t == t ? function (e, t, n) {
                  for (var r = n + 1; r--;) if (e[r] === t) return r;
                  return r;
                }(e, t, a) : Ct(e, Ft, a, !0);
              }, Pn.lowerCase = No, Pn.lowerFirst = Ko, Pn.lt = oo, Pn.lte = uo, Pn.max = function (e) {
                return e && e.length ? dr(e, tu, Ir) : i;
              }, Pn.maxBy = function (e, t) {
                return e && e.length ? dr(e, ia(t, 2), Ir) : i;
              }, Pn.mean = function (e) {
                return Ot(e, tu);
              }, Pn.meanBy = function (e, t) {
                return Ot(e, ia(t, 2));
              }, Pn.min = function (e) {
                return e && e.length ? dr(e, tu, Mr) : i;
              }, Pn.minBy = function (e, t) {
                return e && e.length ? dr(e, ia(t, 2), Mr) : i;
              }, Pn.stubArray = fu, Pn.stubFalse = pu, Pn.stubObject = function () {
                return {};
              }, Pn.stubString = function () {
                return "";
              }, Pn.stubTrue = function () {
                return !0;
              }, Pn.multiply = bu, Pn.nth = function (e, t) {
                return e && e.length ? qr(e, ho(t)) : i;
              }, Pn.noConflict = function () {
                return ht._ === this && (ht._ = Ce), this;
              }, Pn.noop = su, Pn.now = Is, Pn.pad = function (e, t, n) {
                e = vo(e);
                var r = (t = ho(t)) ? ln(e) : 0;
                if (!t || r >= t) return e;
                var i = (t - r) / 2;
                return ji(ft(i), n) + e + ji(dt(i), n);
              }, Pn.padEnd = function (e, t, n) {
                e = vo(e);
                var r = (t = ho(t)) ? ln(e) : 0;
                return t && r < t ? e + ji(t - r, n) : e;
              }, Pn.padStart = function (e, t, n) {
                e = vo(e);
                var r = (t = ho(t)) ? ln(e) : 0;
                return t && r < t ? ji(t - r, n) + e : e;
              }, Pn.parseInt = function (e, t, n) {
                return n || null == t ? t = 0 : t && (t = +t), wn(vo(e).replace(re, ""), t || 0);
              }, Pn.random = function (e, t, n) {
                if (n && "boolean" != typeof n && ga(e, t, n) && (t = n = i), n === i && ("boolean" == typeof t ? (n = t, t = i) : "boolean" == typeof e && (n = e, e = i)), e === i && t === i ? (e = 0, t = 1) : (e = co(e), t === i ? (t = e, e = 0) : t = co(t)), e > t) {
                  var r = e;
                  e = t, t = r;
                }
                if (n || e % 1 || t % 1) {
                  var a = _n();
                  return vn(e + a * (t - e + ot("1e-" + ((a + "").length - 1))), t);
                }
                return Kr(e, t);
              }, Pn.reduce = function (e, t, n) {
                var r = Fs(e) ? Lt : Gt,
                  i = arguments.length < 3;
                return r(e, ia(t, 4), n, i, lr);
              }, Pn.reduceRight = function (e, t, n) {
                var r = Fs(e) ? Mt : Gt,
                  i = arguments.length < 3;
                return r(e, ia(t, 4), n, i, cr);
              }, Pn.repeat = function (e, t, n) {
                return t = (n ? ga(e, t, n) : t === i) ? 1 : ho(t), Gr(vo(e), t);
              }, Pn.replace = function () {
                var e = arguments,
                  t = vo(e[0]);
                return e.length < 3 ? t : t.replace(e[1], e[2]);
              }, Pn.result = function (e, t, n) {
                var r = -1,
                  a = (t = gi(t, e)).length;
                for (a || (a = 1, e = i); ++r < a;) {
                  var s = null == e ? i : e[Ma(t[r])];
                  s === i && (r = a, s = n), e = Zs(s) ? s.call(e) : s;
                }
                return e;
              }, Pn.round = mu, Pn.runInContext = e, Pn.sample = function (e) {
                return (Fs(e) ? Zn : Qr)(e);
              }, Pn.size = function (e) {
                if (null == e) return 0;
                if (Ns(e)) return io(e) ? ln(e) : e.length;
                var t = ca(e);
                return t == k || t == T ? e.size : Lr(e).length;
              }, Pn.snakeCase = Go, Pn.some = function (e, t, n) {
                var r = Fs(e) ? Ut : ei;
                return n && ga(e, t, n) && (t = i), r(e, ia(t, 3));
              }, Pn.sortedIndex = function (e, t) {
                return ti(e, t);
              }, Pn.sortedIndexBy = function (e, t, n) {
                return ni(e, t, ia(n, 2));
              }, Pn.sortedIndexOf = function (e, t) {
                var n = null == e ? 0 : e.length;
                if (n) {
                  var r = ti(e, t);
                  if (r < n && Ps(e[r], t)) return r;
                }
                return -1;
              }, Pn.sortedLastIndex = function (e, t) {
                return ti(e, t, !0);
              }, Pn.sortedLastIndexBy = function (e, t, n) {
                return ni(e, t, ia(n, 2), !0);
              }, Pn.sortedLastIndexOf = function (e, t) {
                if (null != e && e.length) {
                  var n = ti(e, t, !0) - 1;
                  if (Ps(e[n], t)) return n;
                }
                return -1;
              }, Pn.startCase = Vo, Pn.startsWith = function (e, t, n) {
                return e = vo(e), n = null == n ? 0 : ir(ho(n), 0, e.length), t = ai(t), e.slice(n, n + t.length) == t;
              }, Pn.subtract = ku, Pn.sum = function (e) {
                return e && e.length ? Vt(e, tu) : 0;
              }, Pn.sumBy = function (e, t) {
                return e && e.length ? Vt(e, ia(t, 2)) : 0;
              }, Pn.template = function (e, t, n) {
                var r = Pn.templateSettings;
                n && ga(e, t, n) && (t = i), e = vo(e), t = _o({}, t, r, Zi);
                var a,
                  s,
                  o = _o({}, t.imports, r.imports, Zi),
                  u = xo(o),
                  l = $t(o, u),
                  c = 0,
                  h = t.interpolate || _e,
                  d = "__p += '",
                  f = Se((t.escape || _e).source + "|" + h.source + "|" + (h === X ? he : _e).source + "|" + (t.evaluate || _e).source + "|$", "g"),
                  p = "//# sourceURL=" + (Le.call(t, "sourceURL") ? (t.sourceURL + "").replace(/\s/g, " ") : "lodash.templateSources[" + ++rt + "]") + "\n";
                e.replace(f, function (t, n, r, i, o, u) {
                  return r || (r = i), d += e.slice(c, u).replace(be, nn), n && (a = !0, d += "' +\n__e(" + n + ") +\n'"), o && (s = !0, d += "';\n" + o + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), c = u + t.length, t;
                }), d += "';\n";
                var g = Le.call(t, "variable") && t.variable;
                if (g) {
                  if (le.test(g)) throw new me("Invalid `variable` option passed into `_.template`");
                } else d = "with (obj) {\n" + d + "\n}\n";
                d = (s ? d.replace(O, "") : d).replace(N, "$1").replace(K, "$1;"), d = "function(" + (g || "obj") + ") {\n" + (g ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (a ? ", __e = _.escape" : "") + (s ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
                var v = $o(function () {
                  return ke(u, p + "return " + d).apply(i, l);
                });
                if (v.source = d, Qs(v)) throw v;
                return v;
              }, Pn.times = function (e, t) {
                if ((e = ho(e)) < 1 || e > h) return [];
                var n = f,
                  r = vn(e, f);
                t = ia(t), e -= f;
                for (var i = Qt(r, t); ++n < e;) t(n);
                return i;
              }, Pn.toFinite = co, Pn.toInteger = ho, Pn.toLength = fo, Pn.toLower = function (e) {
                return vo(e).toLowerCase();
              }, Pn.toNumber = po, Pn.toSafeInteger = function (e) {
                return e ? ir(ho(e), -9007199254740991, h) : 0 === e ? e : 0;
              }, Pn.toString = vo, Pn.toUpper = function (e) {
                return vo(e).toUpperCase();
              }, Pn.trim = function (e, t, n) {
                if ((e = vo(e)) && (n || t === i)) return Zt(e);
                if (!e || !(t = ai(t))) return e;
                var r = cn(e),
                  a = cn(t);
                return yi(r, Ht(r, a), Jt(r, a) + 1).join("");
              }, Pn.trimEnd = function (e, t, n) {
                if ((e = vo(e)) && (n || t === i)) return e.slice(0, hn(e) + 1);
                if (!e || !(t = ai(t))) return e;
                var r = cn(e);
                return yi(r, 0, Jt(r, cn(t)) + 1).join("");
              }, Pn.trimStart = function (e, t, n) {
                if ((e = vo(e)) && (n || t === i)) return e.replace(re, "");
                if (!e || !(t = ai(t))) return e;
                var r = cn(e);
                return yi(r, Ht(r, cn(t))).join("");
              }, Pn.truncate = function (e, t) {
                var n = 30,
                  r = "...";
                if (Xs(t)) {
                  var a = "separator" in t ? t.separator : a;
                  n = "length" in t ? ho(t.length) : n, r = "omission" in t ? ai(t.omission) : r;
                }
                var s = (e = vo(e)).length;
                if (rn(e)) {
                  var o = cn(e);
                  s = o.length;
                }
                if (n >= s) return e;
                var u = n - ln(r);
                if (u < 1) return r;
                var l = o ? yi(o, 0, u).join("") : e.slice(0, u);
                if (a === i) return l + r;
                if (o && (u += l.length - u), no(a)) {
                  if (e.slice(u).search(a)) {
                    var c,
                      h = l;
                    for (a.global || (a = Se(a.source, vo(de.exec(a)) + "g")), a.lastIndex = 0; c = a.exec(h);) var d = c.index;
                    l = l.slice(0, d === i ? u : d);
                  }
                } else if (e.indexOf(ai(a), u) != u) {
                  var f = l.lastIndexOf(a);
                  f > -1 && (l = l.slice(0, f));
                }
                return l + r;
              }, Pn.unescape = function (e) {
                return (e = vo(e)) && Q.test(e) ? e.replace(G, dn) : e;
              }, Pn.uniqueId = function (e) {
                var t = ++Me;
                return vo(e) + t;
              }, Pn.upperCase = Qo, Pn.upperFirst = Zo, Pn.each = gs, Pn.eachRight = vs, Pn.first = Na, au(Pn, (gu = {}, yr(Pn, function (e, t) {
                Le.call(Pn.prototype, t) || (gu[t] = e);
              }), gu), {
                chain: !1
              }), Pn.VERSION = "4.17.21", St(["bind", "bindKey", "curry", "curryRight", "partial", "partialRight"], function (e) {
                Pn[e].placeholder = Pn;
              }), St(["drop", "take"], function (e, t) {
                Fn.prototype[e] = function (n) {
                  n = n === i ? 1 : gn(ho(n), 0);
                  var r = this.__filtered__ && !t ? new Fn(this) : this.clone();
                  return r.__filtered__ ? r.__takeCount__ = vn(n, r.__takeCount__) : r.__views__.push({
                    size: vn(n, f),
                    type: e + (r.__dir__ < 0 ? "Right" : "")
                  }), r;
                }, Fn.prototype[e + "Right"] = function (t) {
                  return this.reverse()[e](t).reverse();
                };
              }), St(["filter", "map", "takeWhile"], function (e, t) {
                var n = t + 1,
                  r = 1 == n || 3 == n;
                Fn.prototype[e] = function (e) {
                  var t = this.clone();
                  return t.__iteratees__.push({
                    iteratee: ia(e, 3),
                    type: n
                  }), t.__filtered__ = t.__filtered__ || r, t;
                };
              }), St(["head", "last"], function (e, t) {
                var n = "take" + (t ? "Right" : "");
                Fn.prototype[e] = function () {
                  return this[n](1).value()[0];
                };
              }), St(["initial", "tail"], function (e, t) {
                var n = "drop" + (t ? "" : "Right");
                Fn.prototype[e] = function () {
                  return this.__filtered__ ? new Fn(this) : this[n](1);
                };
              }), Fn.prototype.compact = function () {
                return this.filter(tu);
              }, Fn.prototype.find = function (e) {
                return this.filter(e).head();
              }, Fn.prototype.findLast = function (e) {
                return this.reverse().find(e);
              }, Fn.prototype.invokeMap = Vr(function (e, t) {
                return "function" == typeof e ? new Fn(this) : this.map(function (n) {
                  return Tr(n, e, t);
                });
              }), Fn.prototype.reject = function (e) {
                return this.filter(zs(ia(e)));
              }, Fn.prototype.slice = function (e, t) {
                e = ho(e);
                var n = this;
                return n.__filtered__ && (e > 0 || t < 0) ? new Fn(n) : (e < 0 ? n = n.takeRight(-e) : e && (n = n.drop(e)), t !== i && (n = (t = ho(t)) < 0 ? n.dropRight(-t) : n.take(t - e)), n);
              }, Fn.prototype.takeRightWhile = function (e) {
                return this.reverse().takeWhile(e).reverse();
              }, Fn.prototype.toArray = function () {
                return this.take(f);
              }, yr(Fn.prototype, function (e, t) {
                var n = /^(?:filter|find|map|reject)|While$/.test(t),
                  r = /^(?:head|last)$/.test(t),
                  a = Pn[r ? "take" + ("last" == t ? "Right" : "") : t],
                  s = r || /^find/.test(t);
                a && (Pn.prototype[t] = function () {
                  var t = this.__wrapped__,
                    o = r ? [1] : arguments,
                    u = t instanceof Fn,
                    l = o[0],
                    c = u || Fs(t),
                    h = function h(e) {
                      var t = a.apply(Pn, zt([e], o));
                      return r && d ? t[0] : t;
                    };
                  c && n && "function" == typeof l && 1 != l.length && (u = c = !1);
                  var d = this.__chain__,
                    f = !!this.__actions__.length,
                    p = s && !d,
                    g = u && !f;
                  if (!s && c) {
                    t = g ? t : new Fn(this);
                    var v = e.apply(t, o);
                    return v.__actions__.push({
                      func: cs,
                      args: [h],
                      thisArg: i
                    }), new jn(v, d);
                  }
                  return p && g ? e.apply(this, o) : (v = this.thru(h), p ? r ? v.value()[0] : v.value() : v);
                });
              }), St(["pop", "push", "shift", "sort", "splice", "unshift"], function (e) {
                var t = Re[e],
                  n = /^(?:push|sort|unshift)$/.test(e) ? "tap" : "thru",
                  r = /^(?:pop|shift)$/.test(e);
                Pn.prototype[e] = function () {
                  var e = arguments;
                  if (r && !this.__chain__) {
                    var i = this.value();
                    return t.apply(Fs(i) ? i : [], e);
                  }
                  return this[n](function (n) {
                    return t.apply(Fs(n) ? n : [], e);
                  });
                };
              }), yr(Fn.prototype, function (e, t) {
                var n = Pn[t];
                if (n) {
                  var r = n.name + "";
                  Le.call(Rn, r) || (Rn[r] = []), Rn[r].push({
                    name: t,
                    func: n
                  });
                }
              }), Rn[Bi(i, 2).name] = [{
                name: "wrapper",
                func: i
              }], Fn.prototype.clone = function () {
                var e = new Fn(this.__wrapped__);
                return e.__actions__ = Si(this.__actions__), e.__dir__ = this.__dir__, e.__filtered__ = this.__filtered__, e.__iteratees__ = Si(this.__iteratees__), e.__takeCount__ = this.__takeCount__, e.__views__ = Si(this.__views__), e;
              }, Fn.prototype.reverse = function () {
                if (this.__filtered__) {
                  var e = new Fn(this);
                  e.__dir__ = -1, e.__filtered__ = !0;
                } else (e = this.clone()).__dir__ *= -1;
                return e;
              }, Fn.prototype.value = function () {
                var e = this.__wrapped__.value(),
                  t = this.__dir__,
                  n = Fs(e),
                  r = t < 0,
                  i = n ? e.length : 0,
                  a = function (e, t, n) {
                    for (var r = -1, i = n.length; ++r < i;) {
                      var a = n[r],
                        s = a.size;
                      switch (a.type) {
                        case "drop":
                          e += s;
                          break;
                        case "dropRight":
                          t -= s;
                          break;
                        case "take":
                          t = vn(t, e + s);
                          break;
                        case "takeRight":
                          e = gn(e, t - s);
                      }
                    }
                    return {
                      start: e,
                      end: t
                    };
                  }(0, i, this.__views__),
                  s = a.start,
                  o = a.end,
                  u = o - s,
                  l = r ? o : s - 1,
                  c = this.__iteratees__,
                  h = c.length,
                  d = 0,
                  f = vn(u, this.__takeCount__);
                if (!n || !r && i == u && f == u) return ci(e, this.__actions__);
                var p = [];
                e: for (; u-- && d < f;) {
                  for (var g = -1, v = e[l += t]; ++g < h;) {
                    var y = c[g],
                      w = y.iteratee,
                      _ = y.type,
                      b = w(v);
                    if (2 == _) v = b;else if (!b) {
                      if (1 == _) continue e;
                      break e;
                    }
                  }
                  p[d++] = v;
                }
                return p;
              }, Pn.prototype.at = hs, Pn.prototype.chain = function () {
                return ls(this);
              }, Pn.prototype.commit = function () {
                return new jn(this.value(), this.__chain__);
              }, Pn.prototype.next = function () {
                this.__values__ === i && (this.__values__ = lo(this.value()));
                var e = this.__index__ >= this.__values__.length;
                return {
                  done: e,
                  value: e ? i : this.__values__[this.__index__++]
                };
              }, Pn.prototype.plant = function (e) {
                for (var t, n = this; n instanceof qn;) {
                  var r = Ba(n);
                  r.__index__ = 0, r.__values__ = i, t ? a.__wrapped__ = r : t = r;
                  var a = r;
                  n = n.__wrapped__;
                }
                return a.__wrapped__ = e, t;
              }, Pn.prototype.reverse = function () {
                var e = this.__wrapped__;
                if (e instanceof Fn) {
                  var t = e;
                  return this.__actions__.length && (t = new Fn(this)), (t = t.reverse()).__actions__.push({
                    func: cs,
                    args: [Xa],
                    thisArg: i
                  }), new jn(t, this.__chain__);
                }
                return this.thru(Xa);
              }, Pn.prototype.toJSON = Pn.prototype.valueOf = Pn.prototype.value = function () {
                return ci(this.__wrapped__, this.__actions__);
              }, Pn.prototype.first = Pn.prototype.head, Ye && (Pn.prototype[Ye] = function () {
                return this;
              }), Pn;
            }();
          ht._ = fn, (r = function () {
            return fn;
          }.call(t, n, t, e)) === i || (e.exports = r);
        }.call(this);
      },
      236: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = r(n(767)),
          s = {
            adFinished: function adFinished() {},
            adError: function adError() {},
            adStarted: function adStarted() {}
          };
        t["default"] = /*#__PURE__*/function () {
          function _class(e) {
            var _this = this;
            _classCallCheck(this, _class);
            this.sdk = e, this.adCallbacks = s, this.requestInProgress = !1, this.adblockDetectionResolvers = [], this.logger = new a["default"]("ad"), this.adblockDetectionTimeout = window.setTimeout(function () {
              _this.logger.log("Adblock timeout executed since there wasn't an adblock event in 5000ms"), _this.setAdblockDetectionResult(!1);
            }, 5e3);
          }
          _createClass(_class, [{
            key: "requestAd",
            value: function () {
              var _requestAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(e, t) {
                var _e2;
                return _regeneratorRuntime().wrap(function _callee$(_context) {
                  while (1) switch (_context.prev = _context.next) {
                    case 0:
                      this.logger.log("Requesting ".concat(e, " ad"));
                      _context.next = 3;
                      return this.sdk.ensureInit();
                    case 3:
                      this.adCallbacks = {
                        adFinished: (null == t ? void 0 : t.adFinished) || s.adFinished,
                        adError: (null == t ? void 0 : t.adError) || (null == t ? void 0 : t.adFinished) || s.adFinished,
                        adStarted: (null == t ? void 0 : t.adStarted) || s.adStarted
                      };
                      if (!this.requestInProgress) {
                        _context.next = 8;
                        break;
                      }
                      this.logger.log("Ad already requested");
                      _e2 = "An ad request is already in progress";
                      return _context.abrupt("return", (0, i.wrapUserFn)(this.adCallbacks.adError)(_e2, {
                        reason: "other",
                        message: _e2
                      }));
                    case 8:
                      this.requestInProgress = !0, this.sdk.postMessage("requestAd", {
                        adType: e
                      });
                    case 9:
                    case "end":
                      return _context.stop();
                  }
                }, _callee, this);
              }));
              function requestAd(_x, _x2) {
                return _requestAd.apply(this, arguments);
              }
              return requestAd;
            }()
          }, {
            key: "hasAdblock",
            value: function hasAdblock(e) {
              var _this2 = this;
              return (0, i.callbackWrapper)(function () {
                return void 0 !== _this2.adblockDetectionResult ? Promise.resolve(_this2.adblockDetectionResult) : (_this2.sdk.postMessage("hasAdblock", {}), _this2.logger.log("Requesting adblock status"), new Promise(function (e) {
                  _this2.adblockDetectionResolvers.push(e);
                }));
              }, e);
            }
          }, {
            key: "handleEvent",
            value: function handleEvent(e) {
              var t = e.data;
              switch (t.type) {
                case "adblockDetectionExecuted":
                  return this.handleAdBlockDetectionExecutedEvent(t);
                case "adError":
                  return this.requestInProgress = !1, (0, i.wrapUserFn)(this.adCallbacks.adError)(t.error, t.errorData);
                case "adFinished":
                  return this.requestInProgress = !1, (0, i.wrapUserFn)(this.adCallbacks.adFinished)();
                case "adStarted":
                  return (0, i.wrapUserFn)(this.adCallbacks.adStarted)();
              }
            }
          }, {
            key: "handleAdBlockDetectionExecutedEvent",
            value: function handleAdBlockDetectionExecutedEvent(e) {
              var t = e.hasAdblock,
                n = !!t;
              if (void 0 !== this.adblockDetectionResult) return this.logger.log("Received update for adblock state: (".concat(n, ").")), void (this.adblockDetectionResult = n);
              this.setAdblockDetectionResult(n), clearTimeout(this.adblockDetectionTimeout);
            }
          }, {
            key: "setAdblockDetectionResult",
            value: function setAdblockDetectionResult(e) {
              this.adblockDetectionResult = e, this.adblockDetectionResolvers.forEach(function (t) {
                return t(e);
              }), this.adblockDetectionResolvers = [];
            }
          }]);
          return _class;
        }();
      },
      683: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(81),
          a = n(823),
          s = n(414),
          o = n(314),
          u = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class2(e) {
            _classCallCheck(this, _class2);
            this.sdk = e, this.disableBannerCheck = !1, this.useTestAds = !1, this.bannerQueue = {}, this.overlayBanners = {}, this.renderedBannerIds = new Set(), this.logger = new u["default"]("banner");
          }
          _createClass(_class2, [{
            key: "requestBanner",
            value: function requestBanner(e, t) {
              var _this3 = this;
              return (0, a.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
                var t, n;
                return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                  while (1) switch (_context2.prev = _context2.next) {
                    case 0:
                      _this3.logger.log("Requesting banner", e);
                      _context2.next = 3;
                      return _this3.sdk.ensureInit(!0);
                    case 3:
                      _context2.next = 5;
                      return (0, i.getBannerContainer)(e.id, !_this3.disableBannerCheck);
                    case 5:
                      t = _context2.sent;
                      _this3.logger.verbose("Requesting banner from GF", e);
                      n = _objectSpread(_objectSpread({}, e), {}, {
                        id: t.innerContainerId
                      });
                      return _context2.abrupt("return", (_this3.renderedBannerIds.add(e.id), new Promise(function (e, t) {
                        _this3.bannerQueue[n.id] = {
                          banner: n,
                          resolve: e,
                          reject: t
                        }, _this3.sdk.postMessage("requestBanner", [{
                          containerId: n.id,
                          size: (0, i.getBannerSizeAsText)(n)
                        }]);
                      })));
                    case 9:
                    case "end":
                      return _context2.stop();
                  }
                }, _callee2);
              })), t);
            }
          }, {
            key: "requestResponsiveBanner",
            value: function requestResponsiveBanner(e, t) {
              var _this4 = this;
              return (0, a.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
                var t, _t$containerInfo$size, n, r, a;
                return _regeneratorRuntime().wrap(function _callee3$(_context3) {
                  while (1) switch (_context3.prev = _context3.next) {
                    case 0:
                      _this4.logger.log("Requesting responsive banner for container #".concat(e));
                      _context3.next = 3;
                      return _this4.sdk.ensureInit(!0);
                    case 3:
                      _context3.next = 5;
                      return (0, i.getBannerContainer)(e, !_this4.disableBannerCheck);
                    case 5:
                      t = _context3.sent;
                      _t$containerInfo$size = t.containerInfo.size;
                      n = _t$containerInfo$size.width;
                      r = _t$containerInfo$size.height;
                      a = {
                        id: t.innerContainerId,
                        width: n,
                        height: r,
                        isResponsive: !0
                      };
                      return _context3.abrupt("return", (_this4.renderedBannerIds.add(e), _this4.logger.log("Requesting responsive banner from gameframe", a), new Promise(function (e, t) {
                        _this4.bannerQueue[a.id] = {
                          banner: a,
                          resolve: e,
                          reject: t
                        }, _this4.sdk.postMessage("requestResponsiveBanner", [{
                          id: a.id,
                          width: n,
                          height: r
                        }]);
                      })));
                    case 11:
                    case "end":
                      return _context3.stop();
                  }
                }, _callee3);
              })), t);
            }
          }, {
            key: "requestOverlayBanners",
            value: function requestOverlayBanners(e, t) {
              var _this5 = this;
              var n = e.map(function (e) {
                return e.id;
              });
              Object.keys(this.overlayBanners).forEach(function (e) {
                n.includes(e) || (_this5.logger.log("Remove overlay banner " + e), _this5.overlayBanners[e].destroy(), delete _this5.overlayBanners[e]);
              }), e.forEach(function (e) {
                if (_this5.overlayBanners[e.id]) return void _this5.logger.log("Skip overlay banner update " + e.id);
                _this5.logger.log("Create overlay banner " + e.id);
                var n = new s.OverlayBanner(e, _this5.disableBannerCheck, _this5, t);
                _this5.overlayBanners[e.id] = n;
              });
            }
          }, {
            key: "handleEvent",
            value: function handleEvent(e) {
              switch (e.data.type) {
                case "bannerError":
                  return this.handleBannerErrorEvent(e.data);
                case "bannerRendered":
                  return this.handleBannerRenderedEvent(e.data);
                case "requestBanner":
                  return this.handleRequestBannerEvent(e.data);
              }
            }
          }, {
            key: "handleBannerErrorEvent",
            value: function handleBannerErrorEvent(e) {
              var t = e.error,
                n = e.containerId;
              this.logger.log("Banner error happened", {
                error: t,
                containerId: n
              });
              var r = this.popFromBannerQueue(e.containerId);
              if (!r) return;
              var i = r.reject;
              i(t);
            }
          }, {
            key: "handleBannerRenderedEvent",
            value: function handleBannerRenderedEvent(e) {
              var t = this.popFromBannerQueue(e.containerId);
              if (!t) return;
              var n = t.banner,
                r = t.resolve;
              this.logger.log("Banner rendered", n), r();
            }
          }, {
            key: "handleRequestBannerEvent",
            value: function handleRequestBannerEvent(e) {
              var t = e.request;
              this.logger.verbose("Banner request answer from gameframe received", t), this.buildBannerRequestCallback(t), (0, i.requestInGameBanner)(t);
            }
          }, {
            key: "buildBannerRequestCallback",
            value: function buildBannerRequestCallback(e) {
              var _this6 = this;
              e.options.banner = {
                callback: function callback(e) {
                  var t = _this6.popFromBannerQueue(e.code);
                  if (!t) return;
                  var n = t.banner,
                    r = t.resolve,
                    i = t.reject;
                  if (delete _this6.bannerQueue[e.code], !e.empty) return _this6.logger.log("Banner rendered", n), _this6.sdk.postMessage("bannerProcessed", {
                    containerId: n.id,
                    width: n.width,
                    height: n.height,
                    minPrice: e.minPrice,
                    houseAd: e.houseAd,
                    empty: e.empty
                  }), void r();
                  if (_this6.useTestAds) (0, o.renderFakeBanner)(n), _this6.logger.log("Fake banner rendered", n), r();else {
                    _this6.logger.log("No banner available", n);
                    var _t2 = "Sorry, no banner is available for the moment, please retry";
                    _this6.sdk.postMessage("bannerProcessed", {
                      containerId: n.id,
                      width: n.width,
                      height: n.height,
                      error: _t2,
                      minPrice: e.minPrice,
                      houseAd: e.houseAd,
                      empty: e.empty
                    }), i(_t2);
                  }
                }
              };
            }
          }, {
            key: "popFromBannerQueue",
            value: function popFromBannerQueue(e) {
              var t = this.bannerQueue[e];
              return t ? (delete this.bannerQueue[e], t) : (this.logger.log("Cannot retrieve element for id ".concat(e, " from the banner queue")), null);
            }
          }, {
            key: "clearBanner",
            value: function clearBanner(e) {
              this.sdk.postMessage("clearBanner", {});
              var t = document.getElementById((0, i.ContainerIdToInnerId)(e));
              t ? (t.remove(), this.renderedBannerIds["delete"](e), this.logger.log("Cleared the banner from container #".concat(e))) : this.logger.log("There isn't a banner in container #".concat(e, ", not clearing anything."));
            }
          }, {
            key: "clearAllBanners",
            value: function clearAllBanners() {
              var _this7 = this;
              this.sdk.postMessage("clearAllBanners", {});
              var e = Array.from(this.renderedBannerIds.values());
              this.logger.log("Clearing all banners, ids: ", e.map(function (e) {
                return "#".concat(e);
              }).join(", ")), e.forEach(function (e) {
                _this7.clearBanner(e);
              });
            }
          }]);
          return _class2;
        }();
      },
      881: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = n(659),
          s = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class3(e) {
            _classCallCheck(this, _class3);
            this.sdk = e, this.logger = new s["default"]("game");
          }
          _createClass(_class3, [{
            key: "happytime",
            value: function () {
              var _happytime = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(e) {
                var _this8 = this;
                return _regeneratorRuntime().wrap(function _callee5$(_context5) {
                  while (1) switch (_context5.prev = _context5.next) {
                    case 0:
                      return _context5.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
                        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
                          while (1) switch (_context4.prev = _context4.next) {
                            case 0:
                              _this8.logger.log("Requesting happytime");
                              _context4.next = 3;
                              return _this8.sdk.ensureInit();
                            case 3:
                              _this8.sdk.postMessage("happytime", {});
                            case 4:
                            case "end":
                              return _context4.stop();
                          }
                        }, _callee4);
                      })), e));
                    case 1:
                    case "end":
                      return _context5.stop();
                  }
                }, _callee5);
              }));
              function happytime(_x3) {
                return _happytime.apply(this, arguments);
              }
              return happytime;
            }()
          }, {
            key: "gameplayStart",
            value: function () {
              var _gameplayStart = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee7(e) {
                var _this9 = this;
                return _regeneratorRuntime().wrap(function _callee7$(_context7) {
                  while (1) switch (_context7.prev = _context7.next) {
                    case 0:
                      return _context7.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
                        return _regeneratorRuntime().wrap(function _callee6$(_context6) {
                          while (1) switch (_context6.prev = _context6.next) {
                            case 0:
                              _this9.logger.log("Requesting gameplay start");
                              _context6.next = 3;
                              return _this9.sdk.ensureInit();
                            case 3:
                              _this9.sdk.postMessage("gameplayStart", {});
                            case 4:
                            case "end":
                              return _context6.stop();
                          }
                        }, _callee6);
                      })), e));
                    case 1:
                    case "end":
                      return _context7.stop();
                  }
                }, _callee7);
              }));
              function gameplayStart(_x4) {
                return _gameplayStart.apply(this, arguments);
              }
              return gameplayStart;
            }()
          }, {
            key: "gameplayStop",
            value: function () {
              var _gameplayStop = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee9(e) {
                var _this10 = this;
                return _regeneratorRuntime().wrap(function _callee9$(_context9) {
                  while (1) switch (_context9.prev = _context9.next) {
                    case 0:
                      return _context9.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
                        return _regeneratorRuntime().wrap(function _callee8$(_context8) {
                          while (1) switch (_context8.prev = _context8.next) {
                            case 0:
                              _this10.logger.log("Requesting gameplay stop");
                              _context8.next = 3;
                              return _this10.sdk.ensureInit();
                            case 3:
                              _this10.sdk.postMessage("gameplayStop", {});
                            case 4:
                            case "end":
                              return _context8.stop();
                          }
                        }, _callee8);
                      })), e));
                    case 1:
                    case "end":
                      return _context9.stop();
                  }
                }, _callee9);
              }));
              function gameplayStop(_x5) {
                return _gameplayStop.apply(this, arguments);
              }
              return gameplayStop;
            }()
          }, {
            key: "sdkGameLoadingStart",
            value: function () {
              var _sdkGameLoadingStart = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee11(e) {
                var _this11 = this;
                return _regeneratorRuntime().wrap(function _callee11$(_context11) {
                  while (1) switch (_context11.prev = _context11.next) {
                    case 0:
                      return _context11.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee10() {
                        return _regeneratorRuntime().wrap(function _callee10$(_context10) {
                          while (1) switch (_context10.prev = _context10.next) {
                            case 0:
                              _this11.logger.log("Requesting game loading start");
                              _context10.next = 3;
                              return _this11.sdk.ensureInit();
                            case 3:
                              _this11.sdk.postMessage("sdkGameLoadingStart", {});
                            case 4:
                            case "end":
                              return _context10.stop();
                          }
                        }, _callee10);
                      })), e));
                    case 1:
                    case "end":
                      return _context11.stop();
                  }
                }, _callee11);
              }));
              function sdkGameLoadingStart(_x6) {
                return _sdkGameLoadingStart.apply(this, arguments);
              }
              return sdkGameLoadingStart;
            }()
          }, {
            key: "sdkGameLoadingStop",
            value: function () {
              var _sdkGameLoadingStop = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee13(e) {
                var _this12 = this;
                return _regeneratorRuntime().wrap(function _callee13$(_context13) {
                  while (1) switch (_context13.prev = _context13.next) {
                    case 0:
                      return _context13.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee12() {
                        return _regeneratorRuntime().wrap(function _callee12$(_context12) {
                          while (1) switch (_context12.prev = _context12.next) {
                            case 0:
                              _this12.logger.log("Requesting game loading stop");
                              _context12.next = 3;
                              return _this12.sdk.ensureInit();
                            case 3:
                              _this12.sdk.postMessage("sdkGameLoadingStop", {});
                            case 4:
                            case "end":
                              return _context12.stop();
                          }
                        }, _callee12);
                      })), e));
                    case 1:
                    case "end":
                      return _context13.stop();
                  }
                }, _callee13);
              }));
              function sdkGameLoadingStop(_x7) {
                return _sdkGameLoadingStop.apply(this, arguments);
              }
              return sdkGameLoadingStop;
            }()
          }, {
            key: "inviteLink",
            value: function () {
              var _inviteLink = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee15(e, t) {
                var _this13 = this;
                return _regeneratorRuntime().wrap(function _callee15$(_context15) {
                  while (1) switch (_context15.prev = _context15.next) {
                    case 0:
                      return _context15.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee14() {
                        var t;
                        return _regeneratorRuntime().wrap(function _callee14$(_context14) {
                          while (1) switch (_context14.prev = _context14.next) {
                            case 0:
                              _this13.logger.log("Requesting invite link");
                              _context14.next = 3;
                              return _this13.sdk.ensureInit();
                            case 3:
                              t = (0, a.generateInviteLink)(e, _this13.gameLink);
                              return _context14.abrupt("return", (_this13.logger.log("Invite link is ".concat(t)), _this13.sdk.postMessage("inviteUrl", {
                                inviteUrl: t
                              }), t));
                            case 5:
                            case "end":
                              return _context14.stop();
                          }
                        }, _callee14);
                      })), t));
                    case 1:
                    case "end":
                      return _context15.stop();
                  }
                }, _callee15);
              }));
              function inviteLink(_x8, _x9) {
                return _inviteLink.apply(this, arguments);
              }
              return inviteLink;
            }()
          }, {
            key: "showInviteButton",
            value: function showInviteButton(e, t) {
              var _this14 = this;
              return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee16() {
                var t;
                return _regeneratorRuntime().wrap(function _callee16$(_context16) {
                  while (1) switch (_context16.prev = _context16.next) {
                    case 0:
                      _this14.logger.log("Show invite button");
                      _context16.next = 3;
                      return _this14.sdk.ensureInit();
                    case 3:
                      t = (0, a.generateInviteLink)(e, _this14.gameLink);
                      return _context16.abrupt("return", (_this14.logger.log("Invite button link ".concat(t)), _this14.sdk.postMessage("showInviteButton", {
                        inviteUrl: t
                      }), t));
                    case 5:
                    case "end":
                      return _context16.stop();
                  }
                }, _callee16);
              })), t);
            }
          }, {
            key: "hideInviteButton",
            value: function () {
              var _hideInviteButton = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee17() {
                return _regeneratorRuntime().wrap(function _callee17$(_context17) {
                  while (1) switch (_context17.prev = _context17.next) {
                    case 0:
                      this.logger.log("Hide invite button");
                      _context17.next = 3;
                      return this.sdk.ensureInit();
                    case 3:
                      this.sdk.postMessage("hideInviteButton", {});
                    case 4:
                    case "end":
                      return _context17.stop();
                  }
                }, _callee17, this);
              }));
              function hideInviteButton() {
                return _hideInviteButton.apply(this, arguments);
              }
              return hideInviteButton;
            }()
          }, {
            key: "getInviteParam",
            value: function () {
              var _getInviteParam = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee19(e, t) {
                return _regeneratorRuntime().wrap(function _callee19$(_context19) {
                  while (1) switch (_context19.prev = _context19.next) {
                    case 0:
                      return _context19.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee18() {
                        return _regeneratorRuntime().wrap(function _callee18$(_context18) {
                          while (1) switch (_context18.prev = _context18.next) {
                            case 0:
                              return _context18.abrupt("return", new URLSearchParams(window.location.search).get(e));
                            case 1:
                            case "end":
                              return _context18.stop();
                          }
                        }, _callee18);
                      })), t));
                    case 1:
                    case "end":
                      return _context19.stop();
                  }
                }, _callee19);
              }));
              function getInviteParam(_x10, _x11) {
                return _getInviteParam.apply(this, arguments);
              }
              return getInviteParam;
            }()
          }, {
            key: "setScreenshotHandlerAsync",
            value: function () {
              var _setScreenshotHandlerAsync = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee20(e) {
                return _regeneratorRuntime().wrap(function _callee20$(_context20) {
                  while (1) switch (_context20.prev = _context20.next) {
                    case 0:
                      return _context20.abrupt("return", function () {});
                    case 1:
                    case "end":
                      return _context20.stop();
                  }
                }, _callee20);
              }));
              function setScreenshotHandlerAsync(_x12) {
                return _setScreenshotHandlerAsync.apply(this, arguments);
              }
              return setScreenshotHandlerAsync;
            }()
          }, {
            key: "setScreenshotHandler",
            value: function setScreenshotHandler(e) {
              return function () {};
            }
          }, {
            key: "handleEvent",
            value: function handleEvent(e) {
              "focusStealAttempt" === e.data.type && this.restoreCanvasFocus();
            }
          }, {
            key: "restoreCanvasFocus",
            value: function restoreCanvasFocus() {
              try {
                var _e3 = document.getElementsByTagName("canvas");
                1 !== _e3.length ? this.logger.log("There are ".concat(_e3.length, " canvases, don't restore focus")) : (this.logger.log("Restore focus to canvas"), _e3[0].tabIndex = 1, _e3[0].focus());
              } catch (_unused) {
                this.logger.error("Failed to restore canvas focus");
              }
            }
          }]);
          return _class3;
        }();
      },
      273: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = r(n(683)),
          a = r(n(881)),
          s = r(n(236)),
          o = r(n(320)),
          u = n(871),
          l = n(951),
          c = n(823),
          h = n(412),
          d = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class4() {
            var _this15 = this;
            _classCallCheck(this, _class4);
            this.initResolvers = [], this.rafvertizingUrl = "", this.initState = u.INIT_STATE.UNINITIALIZED, this._banner = new i["default"](this), this._game = new a["default"](this), this._ad = new s["default"](this), this._user = new o["default"](this), this.logger = new d["default"]("none"), this.receiveMessage = /*#__PURE__*/function () {
              var _ref11 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee21(e) {
                var t, n;
                return _regeneratorRuntime().wrap(function _callee21$(_context21) {
                  while (1) switch (_context21.prev = _context21.next) {
                    case 0:
                      t = e.data;
                      if (!("sdk" !== t.messageTarget)) {
                        _context21.next = 3;
                        break;
                      }
                      return _context21.abrupt("return");
                    case 3:
                      n = t.type;
                      if (!(n && _this15.isValidCrazyEvent(n))) {
                        _context21.next = 8;
                        break;
                      }
                      if (!(_this15.logger.verbose("Received message from GF", t), "initialized" === n)) {
                        _context21.next = 7;
                        break;
                      }
                      return _context21.abrupt("return", (_this15.gfWindow = e.source, _this15.initializeReply(t.data)));
                    case 7:
                      _this15._banner.handleEvent(e), _this15._ad.handleEvent(e), _this15._user.handleEvent(e), _this15._game.handleEvent(e);
                    case 8:
                    case "end":
                      return _context21.stop();
                  }
                }, _callee21);
              }));
              return function (_x13) {
                return _ref11.apply(this, arguments);
              };
            }();
          }
          _createClass(_class4, [{
            key: "init",
            value: function init(e) {
              this.initState === u.INIT_STATE.UNINITIALIZED && (this.logger.log('Initializing v2 SDK (enable "Verbose" for full logs)'), e && this.logger.log("Init options", e), this.registerMessageListener(), this.sendInit(e), this.initState = u.INIT_STATE.REQUESTED);
            }
          }, {
            key: "addInitCallback",
            value: function () {
              var _addInitCallback = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee22(e) {
                return _regeneratorRuntime().wrap(function _callee22$(_context22) {
                  while (1) switch (_context22.prev = _context22.next) {
                    case 0:
                      _context22.next = 2;
                      return this.ensureInit();
                    case 2:
                      e(this._initInfo);
                    case 3:
                    case "end":
                      return _context22.stop();
                  }
                }, _callee22, this);
              }));
              function addInitCallback(_x14) {
                return _addInitCallback.apply(this, arguments);
              }
              return addInitCallback;
            }()
          }, {
            key: "isQaTool",
            value: function () {
              var _isQaTool = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee24(e) {
                var _this16 = this;
                return _regeneratorRuntime().wrap(function _callee24$(_context24) {
                  while (1) switch (_context24.prev = _context24.next) {
                    case 0:
                      _context24.next = 2;
                      return this.ensureInit();
                    case 2:
                      this.postMessage("isQATool", {});
                      return _context24.abrupt("return", (0, c.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee23() {
                        return _regeneratorRuntime().wrap(function _callee23$(_context23) {
                          while (1) switch (_context23.prev = _context23.next) {
                            case 0:
                              return _context23.abrupt("return", !!_this16._isQaTool);
                            case 1:
                            case "end":
                              return _context23.stop();
                          }
                        }, _callee23);
                      })), e));
                    case 4:
                    case "end":
                      return _context24.stop();
                  }
                }, _callee24, this);
              }));
              function isQaTool(_x15) {
                return _isQaTool.apply(this, arguments);
              }
              return isQaTool;
            }()
          }, {
            key: "getEnvironment",
            value: function () {
              var _getEnvironment = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee26(e) {
                return _regeneratorRuntime().wrap(function _callee26$(_context26) {
                  while (1) switch (_context26.prev = _context26.next) {
                    case 0:
                      return _context26.abrupt("return", (this.gfWindow && this.postMessage("getEnvironment", {}), (0, c.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee25() {
                        return _regeneratorRuntime().wrap(function _callee25$(_context25) {
                          while (1) switch (_context25.prev = _context25.next) {
                            case 0:
                              return _context25.abrupt("return", "crazygames");
                            case 1:
                            case "end":
                              return _context25.stop();
                          }
                        }, _callee25);
                      })), e)));
                    case 1:
                    case "end":
                      return _context26.stop();
                  }
                }, _callee26, this);
              }));
              function getEnvironment(_x16) {
                return _getEnvironment.apply(this, arguments);
              }
              return getEnvironment;
            }()
          }, {
            key: "banner",
            get: function get() {
              return this._banner;
            }
          }, {
            key: "game",
            get: function get() {
              return this._game;
            }
          }, {
            key: "user",
            get: function get() {
              return this._user;
            }
          }, {
            key: "ad",
            get: function get() {
              return this._ad;
            }
          }, {
            key: "syncUnityGameData",
            value: function () {
              var _syncUnityGameData = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee28(e) {
                var _this17 = this;
                return _regeneratorRuntime().wrap(function _callee28$(_context28) {
                  while (1) switch (_context28.prev = _context28.next) {
                    case 0:
                      _context28.next = 2;
                      return this.ensureInit();
                    case 2:
                      return _context28.abrupt("return", (0, c.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee27() {
                        return _regeneratorRuntime().wrap(function _callee27$(_context27) {
                          while (1) switch (_context27.prev = _context27.next) {
                            case 0:
                              _this17.logger.log("Requesting to sync Unity gameData"), _this17.postMessage("syncUnityGameData", {});
                            case 1:
                            case "end":
                              return _context27.stop();
                          }
                        }, _callee27);
                      })), e));
                    case 3:
                    case "end":
                      return _context28.stop();
                  }
                }, _callee28, this);
              }));
              function syncUnityGameData(_x17) {
                return _syncUnityGameData.apply(this, arguments);
              }
              return syncUnityGameData;
            }()
          }, {
            key: "postMessage",
            value: function postMessage(e, t) {
              var n = {
                type: e,
                data: t
              };
              this.logger.verbose("Message to GF", n), this.gfWindow ? this.gfWindow.postMessage(n, "*") : this.logger.log("CrazyGames gameframe hasn't been detected");
            }
          }, {
            key: "ensureInit",
            value: function () {
              var _ensureInit = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee30() {
                var _this18 = this;
                var e,
                  _args30 = arguments;
                return _regeneratorRuntime().wrap(function _callee30$(_context30) {
                  while (1) switch (_context30.prev = _context30.next) {
                    case 0:
                      e = _args30.length > 0 && _args30[0] !== undefined ? _args30[0] : !1;
                      return _context30.abrupt("return", this.initState === u.INIT_STATE.INITIALIZED ? e ? (0, l.loadAdsIfNeeded)(this.rafvertizingUrl) : Promise.resolve() : (this.init(), new Promise(function (t) {
                        _this18.initResolvers.push( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee29() {
                          return _regeneratorRuntime().wrap(function _callee29$(_context29) {
                            while (1) switch (_context29.prev = _context29.next) {
                              case 0:
                                if (!e) {
                                  _context29.next = 6;
                                  break;
                                }
                                _context29.next = 3;
                                return (0, l.loadAdsIfNeeded)(_this18.rafvertizingUrl);
                              case 3:
                                t();
                                _context29.next = 7;
                                break;
                              case 6:
                                t();
                              case 7:
                              case "end":
                                return _context29.stop();
                            }
                          }, _callee29);
                        })));
                      })));
                    case 2:
                    case "end":
                      return _context30.stop();
                  }
                }, _callee30, this);
              }));
              function ensureInit() {
                return _ensureInit.apply(this, arguments);
              }
              return ensureInit;
            }()
          }, {
            key: "sendInit",
            value: function sendInit(e) {
              var t = {
                type: "init-js-sdk",
                data: _objectSpread({
                  version: h.SDK_VERSION,
                  sdkType: "js"
                }, e)
              };
              window.postMessage(t, "*"), window.parent.postMessage(t, "*"), window.parent.parent.postMessage(t, "*"), window.parent.parent.parent.postMessage(t, "*");
            }
          }, {
            key: "registerMessageListener",
            value: function registerMessageListener() {
              window.addEventListener("message", this.receiveMessage, !1);
            }
          }, {
            key: "initializeReply",
            value: function () {
              var _initializeReply = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee31(e) {
                return _regeneratorRuntime().wrap(function _callee31$(_context31) {
                  while (1) switch (_context31.prev = _context31.next) {
                    case 0:
                      e && !0 === e.debug && (d["default"].forceEnable = !0), this.logger.log("Initialize reply received from gameframe", e), this.initState !== u.INIT_STATE.INITIALIZED && (e && (this.rafvertizingUrl = e.rafvertizingUrl, this.gameId = e.gameId, this._game.gameLink = e.gameLink, this._banner.useTestAds = e.useTestAds, this._banner.disableBannerCheck = e.disableBannerCheck || !1, this._user.systemInfo = e.systemInfo, this._user.userAccountAvailable = !!e.userAccountAvailable, this._isQaTool = !!e.isQaTool), this.initState = u.INIT_STATE.INITIALIZED, this._initInfo = e, this.initResolvers.length > 0 && (this.logger.log("Calling init callbacks"), this.initResolvers.forEach(function (e) {
                        return e();
                      }), this.initResolvers = []));
                    case 1:
                    case "end":
                      return _context31.stop();
                  }
                }, _callee31, this);
              }));
              function initializeReply(_x18) {
                return _initializeReply.apply(this, arguments);
              }
              return initializeReply;
            }()
          }, {
            key: "isValidCrazyEvent",
            value: function isValidCrazyEvent(e) {
              switch (e) {
                case "adStarted":
                case "adFinished":
                case "adError":
                case "adblockDetectionExecuted":
                case "bannerRendered":
                case "bannerError":
                case "requestBanner":
                case "initialized":
                case "requestGameDataResponse":
                case "userLoggedIn":
                case "showAuthPromptResponse":
                case "requestUserTokenResponse":
                case "requestXsollaUserTokenResponse":
                case "linkAccountResponse":
                case "initialUserSet":
                case "focusStealAttempt":
                  return !0;
                default:
                  return !1;
              }
            }
          }]);
          return _class4;
        }();
      },
      320: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class5(e) {
            var _this19 = this;
            _classCallCheck(this, _class5);
            this.sdk = e, this.authDeferredPromise = null, this.accountLinkDeferredPromise = null, this.authListeners = [], this.userSetResolvers = [], this.isUserInitialized = !1, this.userTokenResolvers = [], this.userTokenRequestInProgress = !1, this.xsollaUserTokenRequestInProgress = !1, this.xsollaUserTokenResolvers = [], this.logger = new a["default"]("user"), setTimeout(function () {
              _this19.isUserInitialized || _this19.initializeUser(void 0);
            }, 5e3);
          }
          _createClass(_class5, [{
            key: "showAuthPrompt",
            value: function showAuthPrompt(e) {
              var _this20 = this;
              return this.logger.log("Requesting auth prompt"), this.authDeferredPromise ? (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee32() {
                return _regeneratorRuntime().wrap(function _callee32$(_context32) {
                  while (1) switch (_context32.prev = _context32.next) {
                    case 0:
                      throw new Error("showAuthPromptInProgress");
                    case 1:
                    case "end":
                      return _context32.stop();
                  }
                }, _callee32);
              })), e) : this.user ? (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee33() {
                return _regeneratorRuntime().wrap(function _callee33$(_context33) {
                  while (1) switch (_context33.prev = _context33.next) {
                    case 0:
                      throw new Error("userAlreadySignedIn");
                    case 1:
                    case "end":
                      return _context33.stop();
                  }
                }, _callee33);
              })), e) : (0, i.callbackWrapper)(function () {
                return new Promise( /*#__PURE__*/function () {
                  var _ref18 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee34(e, t) {
                    return _regeneratorRuntime().wrap(function _callee34$(_context34) {
                      while (1) switch (_context34.prev = _context34.next) {
                        case 0:
                          _this20.authDeferredPromise = {
                            resolve: e,
                            reject: t
                          };
                          _context34.next = 3;
                          return _this20.sdk.ensureInit();
                        case 3:
                          _this20.sdk.postMessage("showAuthPrompt", {});
                        case 4:
                        case "end":
                          return _context34.stop();
                      }
                    }, _callee34);
                  }));
                  return function (_x19, _x20) {
                    return _ref18.apply(this, arguments);
                  };
                }());
              }, e);
            }
          }, {
            key: "handleAuthPromptResponse",
            value: function handleAuthPromptResponse(e) {
              this.logger.log("Received auth prompt response", e);
              var t = e.error,
                n = e.user;
              t ? this.authDeferredPromise && this.authDeferredPromise.reject(t.code) : (this.user = n, this.authDeferredPromise && this.authDeferredPromise.resolve(this.user)), this.authDeferredPromise = null;
            }
          }, {
            key: "showAccountLinkPrompt",
            value: function showAccountLinkPrompt(e) {
              var _this21 = this;
              return this.logger.log("Requesting link account prompt"), this.accountLinkDeferredPromise ? (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee35() {
                return _regeneratorRuntime().wrap(function _callee35$(_context35) {
                  while (1) switch (_context35.prev = _context35.next) {
                    case 0:
                      throw new Error("showAccountLinkPromptInProgress");
                    case 1:
                    case "end":
                      return _context35.stop();
                  }
                }, _callee35);
              })), e) : this.user ? (0, i.callbackWrapper)(function () {
                return new Promise( /*#__PURE__*/function () {
                  var _ref20 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee36(e, t) {
                    return _regeneratorRuntime().wrap(function _callee36$(_context36) {
                      while (1) switch (_context36.prev = _context36.next) {
                        case 0:
                          _this21.accountLinkDeferredPromise = {
                            resolve: e,
                            reject: t
                          };
                          _context36.next = 3;
                          return _this21.sdk.ensureInit();
                        case 3:
                          _this21.sdk.postMessage("showAccountLinkPrompt", {});
                        case 4:
                        case "end":
                          return _context36.stop();
                      }
                    }, _callee36);
                  }));
                  return function (_x21, _x22) {
                    return _ref20.apply(this, arguments);
                  };
                }());
              }, e) : (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee37() {
                return _regeneratorRuntime().wrap(function _callee37$(_context37) {
                  while (1) switch (_context37.prev = _context37.next) {
                    case 0:
                      throw new Error("userNotAuthenticated");
                    case 1:
                    case "end":
                      return _context37.stop();
                  }
                }, _callee37);
              })), e);
            }
          }, {
            key: "handleAccountLinkPromptResponse",
            value: function handleAccountLinkPromptResponse(e) {
              this.logger.log("Received account link prompt response", e);
              var t = e.response;
              this.accountLinkDeferredPromise && this.accountLinkDeferredPromise.resolve({
                response: t
              }), this.accountLinkDeferredPromise = null;
            }
          }, {
            key: "getUser",
            value: function getUser(e) {
              var _this22 = this;
              return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee38() {
                return _regeneratorRuntime().wrap(function _callee38$(_context38) {
                  while (1) switch (_context38.prev = _context38.next) {
                    case 0:
                      _this22.logger.log("Requesting user object");
                      _context38.next = 3;
                      return _this22.sdk.ensureInit();
                    case 3:
                      _this22.sdk.postMessage("getUser", {});
                      _context38.t0 = _this22.isUserInitialized;
                      if (_context38.t0) {
                        _context38.next = 9;
                        break;
                      }
                      _this22.logger.log("Waiting for the user init message...");
                      _context38.next = 9;
                      return _this22.ensureUserInitialized();
                    case 9:
                      return _context38.abrupt("return", _this22.user);
                    case 10:
                    case "end":
                      return _context38.stop();
                  }
                }, _callee38);
              })), e);
            }
          }, {
            key: "ensureUserInitialized",
            value: function () {
              var _ensureUserInitialized = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee39() {
                var _this23 = this;
                return _regeneratorRuntime().wrap(function _callee39$(_context39) {
                  while (1) switch (_context39.prev = _context39.next) {
                    case 0:
                      return _context39.abrupt("return", new Promise(function (e) {
                        _this23.userSetResolvers.push(function () {
                          e();
                        });
                      }));
                    case 1:
                    case "end":
                      return _context39.stop();
                  }
                }, _callee39);
              }));
              function ensureUserInitialized() {
                return _ensureUserInitialized.apply(this, arguments);
              }
              return ensureUserInitialized;
            }()
          }, {
            key: "getSystemInfo",
            value: function getSystemInfo(e) {
              var _this24 = this;
              return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee40() {
                return _regeneratorRuntime().wrap(function _callee40$(_context40) {
                  while (1) switch (_context40.prev = _context40.next) {
                    case 0:
                      _this24.logger.log("Requesting system info");
                      _context40.next = 3;
                      return _this24.sdk.ensureInit();
                    case 3:
                      _this24.sdk.postMessage("getSystemInfo", {});
                      return _context40.abrupt("return", _this24.systemInfo);
                    case 5:
                    case "end":
                      return _context40.stop();
                  }
                }, _callee40);
              })), e);
            }
          }, {
            key: "isUserAccountAvailable",
            value: function isUserAccountAvailable(e) {
              var _this25 = this;
              return this.sdk.postMessage("isUserAccountAvailable", {}), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee41() {
                return _regeneratorRuntime().wrap(function _callee41$(_context41) {
                  while (1) switch (_context41.prev = _context41.next) {
                    case 0:
                      _this25.logger.log("Requesting user account available");
                      _context41.next = 3;
                      return _this25.sdk.ensureInit();
                    case 3:
                      return _context41.abrupt("return", !!_this25.userAccountAvailable);
                    case 4:
                    case "end":
                      return _context41.stop();
                  }
                }, _callee41);
              })), e);
            }
          }, {
            key: "getUserToken",
            value: function () {
              var _getUserToken = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee45(e) {
                var _this26 = this;
                var t;
                return _regeneratorRuntime().wrap(function _callee45$(_context45) {
                  while (1) switch (_context45.prev = _context45.next) {
                    case 0:
                      this.logger.log("Requesting user token");
                      _context45.next = 3;
                      return this.sdk.ensureInit();
                    case 3:
                      this.tokenExpiresAtMs && this.tokenExpiresAtMs < Date.now() && (this.logger.log("User token expired, clean it so it is requested again"), this.userToken = null, this.tokenExpiresAtMs = null);
                      this.tokenExpiresAtMs && !this.userTokenRequestInProgress && this.tokenExpiresAtMs - 3e4 < Date.now() && (this.logger.log("User token expires soon, request new one in background"), this.requestNewUserToken());
                      return _context45.abrupt("return", (null === (t = this.userToken) || void 0 === t ? void 0 : t.token) ? (this.logger.log("Returning cached user token"), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee42() {
                        return _regeneratorRuntime().wrap(function _callee42$(_context42) {
                          while (1) switch (_context42.prev = _context42.next) {
                            case 0:
                              return _context42.abrupt("return", _this26.userToken.token);
                            case 1:
                            case "end":
                              return _context42.stop();
                          }
                        }, _callee42);
                      })), e)) : (this.userTokenRequestInProgress ? this.logger.log("User token request to portal in progress") : (this.logger.log("No user token present in the SDK, request one"), this.requestNewUserToken()), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee44() {
                        return _regeneratorRuntime().wrap(function _callee44$(_context44) {
                          while (1) switch (_context44.prev = _context44.next) {
                            case 0:
                              _context44.next = 2;
                              return new Promise(function (e) {
                                _this26.userTokenResolvers.push( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee43() {
                                  return _regeneratorRuntime().wrap(function _callee43$(_context43) {
                                    while (1) switch (_context43.prev = _context43.next) {
                                      case 0:
                                        e();
                                      case 1:
                                      case "end":
                                        return _context43.stop();
                                    }
                                  }, _callee43);
                                })));
                              });
                            case 2:
                              if (_this26.userToken) {
                                _context44.next = 4;
                                break;
                              }
                              throw _this26.logger.error("User token missing after portal request finished"), new Error("unexpectedError");
                            case 4:
                              if (!_this26.userToken.error) {
                                _context44.next = 6;
                                break;
                              }
                              throw new Error(_this26.userToken.error.code);
                            case 6:
                              if (_this26.userToken.token) {
                                _context44.next = 8;
                                break;
                              }
                              throw _this26.logger.error("User token missing, even though there isn't any error"), new Error("unexpectedError");
                            case 8:
                              return _context44.abrupt("return", _this26.userToken.token);
                            case 9:
                            case "end":
                              return _context44.stop();
                          }
                        }, _callee44);
                      })), e)));
                    case 6:
                    case "end":
                      return _context45.stop();
                  }
                }, _callee45, this);
              }));
              function getUserToken(_x23) {
                return _getUserToken.apply(this, arguments);
              }
              return getUserToken;
            }()
          }, {
            key: "handleUserTokenResponse",
            value: function handleUserTokenResponse(e) {
              this.logger.log("Received token response from portal", e), this.userToken = e, this.userTokenRequestInProgress = !1, e.expiresIn && (this.tokenExpiresAtMs = Date.now() + 1e3 * e.expiresIn), this.userTokenResolvers.forEach(function (e) {
                return e();
              }), this.userTokenResolvers = [];
            }
          }, {
            key: "requestNewUserToken",
            value: function requestNewUserToken() {
              this.logger.log("Requesting user token from portal"), this.sdk.postMessage("requestUserToken", {}), this.userTokenRequestInProgress = !0;
            }
          }, {
            key: "getXsollaUserToken",
            value: function () {
              var _getXsollaUserToken = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee49(e) {
                var _this27 = this;
                var t;
                return _regeneratorRuntime().wrap(function _callee49$(_context49) {
                  while (1) switch (_context49.prev = _context49.next) {
                    case 0:
                      this.logger.log("Requesting Xsolla user token");
                      _context49.next = 3;
                      return this.sdk.ensureInit();
                    case 3:
                      this.xsollaUserTokenExpiresAtMs && this.xsollaUserTokenExpiresAtMs < Date.now() && (this.logger.log("Xsolla user token expired, clean it so it is requested again"), this.xsollaUserToken = null, this.xsollaUserTokenExpiresAtMs = null);
                      this.xsollaUserTokenExpiresAtMs && !this.xsollaUserTokenRequestInProgress && this.xsollaUserTokenExpiresAtMs - 3e4 < Date.now() && (this.logger.log("Xsolla user token expires soon, request new one in background"), this.requestNewXsollaUserToken());
                      return _context49.abrupt("return", (null === (t = this.xsollaUserToken) || void 0 === t ? void 0 : t.token) ? (this.logger.log("Returning cached Xsolla user token"), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee46() {
                        return _regeneratorRuntime().wrap(function _callee46$(_context46) {
                          while (1) switch (_context46.prev = _context46.next) {
                            case 0:
                              return _context46.abrupt("return", _this27.xsollaUserToken.token);
                            case 1:
                            case "end":
                              return _context46.stop();
                          }
                        }, _callee46);
                      })), e)) : (this.xsollaUserTokenRequestInProgress ? this.logger.log("Xsolla user token request to portal in progress") : (this.logger.log("No Xsolla user token present in the SDK, request one"), this.requestNewXsollaUserToken()), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee48() {
                        return _regeneratorRuntime().wrap(function _callee48$(_context48) {
                          while (1) switch (_context48.prev = _context48.next) {
                            case 0:
                              _context48.next = 2;
                              return new Promise(function (e) {
                                _this27.xsollaUserTokenResolvers.push( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee47() {
                                  return _regeneratorRuntime().wrap(function _callee47$(_context47) {
                                    while (1) switch (_context47.prev = _context47.next) {
                                      case 0:
                                        e();
                                      case 1:
                                      case "end":
                                        return _context47.stop();
                                    }
                                  }, _callee47);
                                })));
                              });
                            case 2:
                              if (_this27.xsollaUserToken) {
                                _context48.next = 4;
                                break;
                              }
                              throw _this27.logger.error("Xsolla user token missing after portal request finished"), new Error("unexpectedError");
                            case 4:
                              if (!_this27.xsollaUserToken.error) {
                                _context48.next = 6;
                                break;
                              }
                              throw new Error(_this27.xsollaUserToken.error.code);
                            case 6:
                              if (_this27.xsollaUserToken.token) {
                                _context48.next = 8;
                                break;
                              }
                              throw _this27.logger.error("Xsolla user token missing, even though there isn't any error"), new Error("unexpectedError");
                            case 8:
                              return _context48.abrupt("return", _this27.xsollaUserToken.token);
                            case 9:
                            case "end":
                              return _context48.stop();
                          }
                        }, _callee48);
                      })), e)));
                    case 6:
                    case "end":
                      return _context49.stop();
                  }
                }, _callee49, this);
              }));
              function getXsollaUserToken(_x24) {
                return _getXsollaUserToken.apply(this, arguments);
              }
              return getXsollaUserToken;
            }()
          }, {
            key: "handleXsollaUserTokenResponse",
            value: function handleXsollaUserTokenResponse(e) {
              this.logger.log("Received Xsolla user token response from portal", e), this.xsollaUserToken = e, this.xsollaUserTokenRequestInProgress = !1, e.expiresIn && (this.xsollaUserTokenExpiresAtMs = Date.now() + 1e3 * e.expiresIn), this.xsollaUserTokenResolvers.forEach(function (e) {
                return e();
              }), this.xsollaUserTokenResolvers = [];
            }
          }, {
            key: "requestNewXsollaUserToken",
            value: function requestNewXsollaUserToken() {
              this.logger.log("Requesting Xsolla user token from portal"), this.sdk.postMessage("requestXsollaUserToken", {}), this.xsollaUserTokenRequestInProgress = !0;
            }
          }, {
            key: "addScore",
            value: function addScore(e, t) {
              return this.logger.log("Requesting to add score", e), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee50() {
                return _regeneratorRuntime().wrap(function _callee50$(_context50) {
                  while (1) switch (_context50.prev = _context50.next) {
                    case 0:
                    case "end":
                      return _context50.stop();
                  }
                }, _callee50);
              })), t);
            }
          }, {
            key: "addScoreEncrypted",
            value: function addScoreEncrypted(e, t, n) {
              var _this28 = this;
              return this.logger.log("Requesting to add score encrypted. Score: ", e, "Encrypted: ", t), "number" != typeof e || isNaN(e) ? (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee51() {
                return _regeneratorRuntime().wrap(function _callee51$(_context51) {
                  while (1) switch (_context51.prev = _context51.next) {
                    case 0:
                      throw _this28.logger.error("Score input must be a number"), new Error("unexpectedError");
                    case 1:
                    case "end":
                      return _context51.stop();
                  }
                }, _callee51);
              })), n) : "https:" !== window.location.protocol ? (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee52() {
                return _regeneratorRuntime().wrap(function _callee52$(_context52) {
                  while (1) switch (_context52.prev = _context52.next) {
                    case 0:
                      throw _this28.logger.error("AddScore is only supported on https"), new Error("unexpectedError");
                    case 1:
                    case "end":
                      return _context52.stop();
                  }
                }, _callee52);
              })), n) : (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee53() {
                return _regeneratorRuntime().wrap(function _callee53$(_context53) {
                  while (1) switch (_context53.prev = _context53.next) {
                    case 0:
                      _context53.next = 2;
                      return _this28.sdk.ensureInit();
                    case 2:
                      _this28.sdk.postMessage("addScore", {
                        score: e,
                        encryptedScore: t
                      });
                    case 3:
                    case "end":
                      return _context53.stop();
                  }
                }, _callee53);
              })), n);
            }
          }, {
            key: "handleEvent",
            value: function handleEvent(e) {
              var t = e.data;
              switch (t.type) {
                case "showAuthPromptResponse":
                  this.handleAuthPromptResponse(t);
                  break;
                case "linkAccountResponse":
                  this.handleAccountLinkPromptResponse(t.data);
                  break;
                case "userLoggedIn":
                  this.handleUserLoggedIn(t.data);
                  break;
                case "requestUserTokenResponse":
                  this.handleUserTokenResponse(t);
                  break;
                case "requestXsollaUserTokenResponse":
                  this.handleXsollaUserTokenResponse(t);
                  break;
                case "initialUserSet":
                  this.initializeUser(t.data.user);
              }
            }
          }, {
            key: "addAuthListener",
            value: function addAuthListener(e) {
              this.authListeners.push(e), this.sdk.postMessage("addAuthListener", {}), this.callAuthChangeListener(e);
            }
          }, {
            key: "removeAuthListener",
            value: function removeAuthListener(e) {
              this.sdk.postMessage("removeAuthListener", {}), this.authListeners = this.authListeners.filter(function (t) {
                return t !== e;
              });
            }
          }, {
            key: "handleUserLoggedIn",
            value: function handleUserLoggedIn(e) {
              this.user = e.user, this.initializeUser(e.user), this.callAuthChangeListeners();
            }
          }, {
            key: "initializeUser",
            value: function initializeUser(e) {
              this.isUserInitialized || (this.user = e, this.userSetResolvers.forEach(function (e) {
                return e();
              }), this.userSetResolvers = [], this.isUserInitialized = !0);
            }
          }, {
            key: "callAuthChangeListeners",
            value: function callAuthChangeListeners() {
              var _this29 = this;
              this.authListeners.forEach(function (e) {
                return _this29.callAuthChangeListener(e);
              });
            }
          }, {
            key: "callAuthChangeListener",
            value: function callAuthChangeListener(e) {
              try {
                e(this.user);
              } catch (e) {}
            }
          }]);
          return _class5;
        }();
      },
      176: function _(e, t, n) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var r = n(823);
        t["default"] = /*#__PURE__*/function () {
          function _class6() {
            var _this30 = this;
            _classCallCheck(this, _class6);
            this.errorMessage = 'CrazySDK is disabled on this domain. Please check if window.CrazyGames.SDK.environment is not "disabled" before calling the SDK.', this.errorData = {
              reason: "other",
              message: this.errorMessage
            }, this.errorFunction = /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee54() {
              return _regeneratorRuntime().wrap(function _callee54$(_context54) {
                while (1) switch (_context54.prev = _context54.next) {
                  case 0:
                    throw new Error(_this30.errorMessage);
                  case 1:
                  case "end":
                    return _context54.stop();
                }
              }, _callee54);
            }));
          }
          _createClass(_class6, [{
            key: "init",
            value: function init() {}
          }, {
            key: "addInitCallback",
            value: function addInitCallback() {}
          }, {
            key: "isQaTool",
            value: function () {
              var _isQaTool2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee56(e) {
                return _regeneratorRuntime().wrap(function _callee56$(_context56) {
                  while (1) switch (_context56.prev = _context56.next) {
                    case 0:
                      return _context56.abrupt("return", (0, r.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee55() {
                        return _regeneratorRuntime().wrap(function _callee55$(_context55) {
                          while (1) switch (_context55.prev = _context55.next) {
                            case 0:
                              return _context55.abrupt("return", !1);
                            case 1:
                            case "end":
                              return _context55.stop();
                          }
                        }, _callee55);
                      })), e));
                    case 1:
                    case "end":
                      return _context56.stop();
                  }
                }, _callee56);
              }));
              function isQaTool(_x25) {
                return _isQaTool2.apply(this, arguments);
              }
              return isQaTool;
            }()
          }, {
            key: "getEnvironment",
            value: function () {
              var _getEnvironment2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee58(e) {
                return _regeneratorRuntime().wrap(function _callee58$(_context58) {
                  while (1) switch (_context58.prev = _context58.next) {
                    case 0:
                      return _context58.abrupt("return", (0, r.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee57() {
                        return _regeneratorRuntime().wrap(function _callee57$(_context57) {
                          while (1) switch (_context57.prev = _context57.next) {
                            case 0:
                              return _context57.abrupt("return", "disabled");
                            case 1:
                            case "end":
                              return _context57.stop();
                          }
                        }, _callee57);
                      })), e));
                    case 1:
                    case "end":
                      return _context58.stop();
                  }
                }, _callee58);
              }));
              function getEnvironment(_x26) {
                return _getEnvironment2.apply(this, arguments);
              }
              return getEnvironment;
            }()
          }, {
            key: "syncUnityGameData",
            value: function () {
              var _syncUnityGameData2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee59(e) {
                return _regeneratorRuntime().wrap(function _callee59$(_context59) {
                  while (1) switch (_context59.prev = _context59.next) {
                    case 0:
                      return _context59.abrupt("return", this.errorFunction());
                    case 1:
                    case "end":
                      return _context59.stop();
                  }
                }, _callee59, this);
              }));
              function syncUnityGameData(_x27) {
                return _syncUnityGameData2.apply(this, arguments);
              }
              return syncUnityGameData;
            }()
          }, {
            key: "ad",
            get: function get() {
              var _this31 = this;
              return {
                requestAd: function () {
                  var _requestAd2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee60(e, t) {
                    return _regeneratorRuntime().wrap(function _callee60$(_context60) {
                      while (1) switch (_context60.prev = _context60.next) {
                        case 0:
                          return _context60.abrupt("return", null == t ? void 0 : t.adError(_this31.errorMessage, _this31.errorData));
                        case 1:
                        case "end":
                          return _context60.stop();
                      }
                    }, _callee60);
                  }));
                  function requestAd(_x28, _x29) {
                    return _requestAd2.apply(this, arguments);
                  }
                  return requestAd;
                }(),
                hasAdblock: function hasAdblock(e) {
                  return (0, r.callbackWrapper)(_this31.errorFunction, e);
                }
              };
            }
          }, {
            key: "banner",
            get: function get() {
              var _this32 = this;
              return {
                requestBanner: function requestBanner(e, t) {
                  return (0, r.callbackWrapper)(_this32.errorFunction, t);
                },
                requestResponsiveBanner: function requestResponsiveBanner(e, t) {
                  return (0, r.callbackWrapper)(_this32.errorFunction, t);
                },
                requestOverlayBanners: function requestOverlayBanners(e, t) {
                  return _this32.errorFunction();
                },
                clearBanner: function clearBanner(e) {
                  return _this32.errorFunction();
                },
                clearAllBanners: function clearAllBanners() {
                  return _this32.errorFunction();
                }
              };
            }
          }, {
            key: "game",
            get: function get() {
              var _this33 = this;
              return {
                happytime: function happytime(e) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, e);
                },
                gameplayStart: function gameplayStart(e) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, e);
                },
                gameplayStop: function gameplayStop(e) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, e);
                },
                sdkGameLoadingStart: function sdkGameLoadingStart(e) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, e);
                },
                sdkGameLoadingStop: function sdkGameLoadingStop(e) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, e);
                },
                inviteLink: function inviteLink(e, t) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, t);
                },
                hideInviteButton: function hideInviteButton() {
                  return _this33.errorFunction();
                },
                showInviteButton: function showInviteButton(e, t) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, t);
                },
                getInviteParam: function getInviteParam(e, t) {
                  return (0, r.callbackWrapper)(_this33.errorFunction, t);
                },
                setScreenshotHandlerAsync: function () {
                  var _setScreenshotHandlerAsync2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee61(e) {
                    return _regeneratorRuntime().wrap(function _callee61$(_context61) {
                      while (1) switch (_context61.prev = _context61.next) {
                        case 0:
                          return _context61.abrupt("return", function () {});
                        case 1:
                        case "end":
                          return _context61.stop();
                      }
                    }, _callee61);
                  }));
                  function setScreenshotHandlerAsync(_x30) {
                    return _setScreenshotHandlerAsync2.apply(this, arguments);
                  }
                  return setScreenshotHandlerAsync;
                }(),
                setScreenshotHandler: function setScreenshotHandler(e) {
                  return function () {};
                }
              };
            }
          }, {
            key: "user",
            get: function get() {
              var _this34 = this;
              return {
                getUser: function getUser(e) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, e);
                },
                getSystemInfo: function getSystemInfo(e) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, e);
                },
                showAuthPrompt: function showAuthPrompt(e) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, e);
                },
                showAccountLinkPrompt: function showAccountLinkPrompt(e) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, e);
                },
                addAuthListener: function addAuthListener(e) {},
                removeAuthListener: function removeAuthListener(e) {},
                getUserToken: function getUserToken(e) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, e);
                },
                getXsollaUserToken: function getXsollaUserToken(e) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, e);
                },
                addScore: function addScore(e, t) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, t);
                },
                addScoreEncrypted: function addScoreEncrypted(e, t, n) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, n);
                },
                isUserAccountAvailable: function isUserAccountAvailable(e) {
                  return (0, r.callbackWrapper)(_this34.errorFunction, e);
                }
              };
            }
          }]);
          return _class6;
        }();
      },
      223: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = n(871),
          s = r(n(767)),
          o = 3e4;
        t["default"] = /*#__PURE__*/function () {
          function _class7(e) {
            _classCallCheck(this, _class7);
            this.sdk = e, this.requestInProgress = !1, this.throttleInterstitial = !1, this.throttleRewarded = !1, this.logger = new s["default"]("ad");
          }
          _createClass(_class7, [{
            key: "init",
            value: function init(e) {
              var t, n, r, i;
              null === (t = null == e ? void 0 : e.fb) || void 0 === t || t.interstitialId, null === (n = null == e ? void 0 : e.fb) || void 0 === n || n.rewardedId, this.interstitialAdId = null === (r = null == e ? void 0 : e.fb) || void 0 === r ? void 0 : r.interstitialId, this.rewardedAdId = null === (i = null == e ? void 0 : e.fb) || void 0 === i ? void 0 : i.rewardedId, this.preloadAds();
            }
          }, {
            key: "preloadAds",
            value: function () {
              var _preloadAds = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee62() {
                return _regeneratorRuntime().wrap(function _callee62$(_context62) {
                  while (1) switch (_context62.prev = _context62.next) {
                    case 0:
                      this.preloadInterstitialAd(0), this.preloadRewardedAd(0);
                    case 1:
                    case "end":
                      return _context62.stop();
                  }
                }, _callee62, this);
              }));
              function preloadAds() {
                return _preloadAds.apply(this, arguments);
              }
              return preloadAds;
            }()
          }, {
            key: "requestAd",
            value: function () {
              var _requestAd3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee63(e, t) {
                var _e4;
                return _regeneratorRuntime().wrap(function _callee63$(_context63) {
                  while (1) switch (_context63.prev = _context63.next) {
                    case 0:
                      if (this.logger.log("Requesting ".concat(e, " ad")), this.requestInProgress && (null == t ? void 0 : t.adError)) {
                        _e4 = "An ad request is already in progress";
                        (0, i.wrapUserFn)(t.adError)(_e4, {
                          reason: "other",
                          message: _e4
                        });
                      }
                      return _context63.abrupt("return", (this.requestInProgress = !0, "rewarded" === e ? this.displayRewardedAd(t) : this.displayMidrollAd(t)));
                    case 2:
                    case "end":
                      return _context63.stop();
                  }
                }, _callee63, this);
              }));
              function requestAd(_x31, _x32) {
                return _requestAd3.apply(this, arguments);
              }
              return requestAd;
            }()
          }, {
            key: "hasAdblock",
            value: function hasAdblock(e) {
              return (0, i.callbackWrapper)(function () {
                return Promise.resolve(!1);
              }, e);
            }
          }, {
            key: "handleAdError",
            value: function handleAdError(e, t) {
              this.requestInProgress = !1, (null == t ? void 0 : t.adError) ? (0, i.wrapUserFn)(t.adError)(e.toString(), {
                reason: "other",
                message: e.toString()
              }) : (null == t ? void 0 : t.adFinished) && (0, i.wrapUserFn)(t.adFinished)();
            }
          }, {
            key: "handleAdFinished",
            value: function handleAdFinished(e) {
              this.requestInProgress = !1, (null == e ? void 0 : e.adFinished) && (0, i.wrapUserFn)(e.adFinished)();
            }
          }, {
            key: "handleAdStarted",
            value: function handleAdStarted(e) {
              (null == e ? void 0 : e.adStarted) && (0, i.wrapUserFn)(null == e ? void 0 : e.adStarted)();
            }
          }, {
            key: "displayMidrollAd",
            value: function () {
              var _displayMidrollAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee64(e) {
                var _this35 = this;
                var _n2;
                return _regeneratorRuntime().wrap(function _callee64$(_context64) {
                  while (1) switch (_context64.prev = _context64.next) {
                    case 0:
                      if (!this.preloadedInterstitialAd) {
                        _context64.next = 21;
                        break;
                      }
                      if (!this.throttleInterstitial) {
                        _context64.next = 5;
                        break;
                      }
                      this.handleAdError("Please wait ".concat(a.DEFAULT_MIN_TIME_BETWEEN_MIDROLL_MS / 1e3, " seconds between two midroll ads"), e);
                      _context64.next = 19;
                      break;
                    case 5:
                      _context64.prev = 5;
                      this.handleAdStarted(e);
                      this.throttleInterstitial = !0;
                      setTimeout(function () {
                        return _this35.throttleInterstitial = !1;
                      }, a.DEFAULT_MIN_TIME_BETWEEN_MIDROLL_MS);
                      _context64.next = 11;
                      return this.preloadedInterstitialAd.showAsync();
                    case 11:
                      this.handleAdFinished(e);
                      _context64.next = 18;
                      break;
                    case 14:
                      _context64.prev = 14;
                      _context64.t0 = _context64["catch"](5);
                      _n2 = _context64.t0;
                      this.handleAdError("".concat(_n2.code, " ").concat(_n2.message), e);
                    case 18:
                      this.preloadedInterstitialAd = void 0, this.preloadInterstitialAd(0);
                    case 19:
                      _context64.next = 22;
                      break;
                    case 21:
                      this.handleAdError("Missing preloaded interstitial ad", e);
                    case 22:
                    case "end":
                      return _context64.stop();
                  }
                }, _callee64, this, [[5, 14]]);
              }));
              function displayMidrollAd(_x33) {
                return _displayMidrollAd.apply(this, arguments);
              }
              return displayMidrollAd;
            }()
          }, {
            key: "displayRewardedAd",
            value: function () {
              var _displayRewardedAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee65(e) {
                var _this36 = this;
                var _n3;
                return _regeneratorRuntime().wrap(function _callee65$(_context65) {
                  while (1) switch (_context65.prev = _context65.next) {
                    case 0:
                      if (!this.preloadedRewardedAd) {
                        _context65.next = 21;
                        break;
                      }
                      if (!this.throttleRewarded) {
                        _context65.next = 5;
                        break;
                      }
                      this.handleAdError("Please wait ".concat(a.DEFAULT_MIN_TIME_BETWEEN_REWARDED_MS / 1e3, " seconds between two rewarded ads"), e);
                      _context65.next = 19;
                      break;
                    case 5:
                      _context65.prev = 5;
                      this.handleAdStarted(e);
                      this.throttleRewarded = !0;
                      setTimeout(function () {
                        return _this36.throttleRewarded = !1;
                      }, a.DEFAULT_MIN_TIME_BETWEEN_REWARDED_MS);
                      _context65.next = 11;
                      return this.preloadedRewardedAd.showAsync();
                    case 11:
                      this.handleAdFinished(e);
                      _context65.next = 18;
                      break;
                    case 14:
                      _context65.prev = 14;
                      _context65.t0 = _context65["catch"](5);
                      _n3 = _context65.t0;
                      this.handleAdError("".concat(_n3.code, " ").concat(_n3.message), e);
                    case 18:
                      this.preloadedRewardedAd = void 0, this.preloadRewardedAd(0);
                    case 19:
                      _context65.next = 22;
                      break;
                    case 21:
                      this.handleAdError("Missing preloaded rewarded ad", e);
                    case 22:
                    case "end":
                      return _context65.stop();
                  }
                }, _callee65, this, [[5, 14]]);
              }));
              function displayRewardedAd(_x34) {
                return _displayRewardedAd.apply(this, arguments);
              }
              return displayRewardedAd;
            }()
          }, {
            key: "preloadInterstitialAd",
            value: function () {
              var _preloadInterstitialAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee66(e) {
                var _this37 = this;
                var t, n;
                return _regeneratorRuntime().wrap(function _callee66$(_context66) {
                  while (1) switch (_context66.prev = _context66.next) {
                    case 0:
                      if (!(!this.interstitialAdId || this.preloadedInterstitialAd)) {
                        _context66.next = 2;
                        break;
                      }
                      return _context66.abrupt("return");
                    case 2:
                      if (!(e >= 3)) {
                        _context66.next = 4;
                        break;
                      }
                      return _context66.abrupt("return");
                    case 4:
                      _context66.next = 6;
                      return this.sdk.ensureInit();
                    case 6:
                      t = _context66.sent;
                      _context66.prev = 7;
                      _context66.next = 10;
                      return t.getInterstitialAdAsync(this.interstitialAdId);
                    case 10:
                      n = _context66.sent;
                      _context66.next = 16;
                      break;
                    case 13:
                      _context66.prev = 13;
                      _context66.t0 = _context66["catch"](7);
                      return _context66.abrupt("return", void setTimeout(function () {
                        return _this37.preloadInterstitialAd(e + 1);
                      }, o));
                    case 16:
                      _context66.prev = 16;
                      _context66.next = 19;
                      return n.loadAsync();
                    case 19:
                      _context66.next = 24;
                      break;
                    case 21:
                      _context66.prev = 21;
                      _context66.t1 = _context66["catch"](16);
                      return _context66.abrupt("return", void setTimeout(function () {
                        return _this37.preloadInterstitialAd(e + 1);
                      }, o));
                    case 24:
                      this.preloadedInterstitialAd = n, this.logger.log("Interstitial (midgame) ad preloaded");
                    case 25:
                    case "end":
                      return _context66.stop();
                  }
                }, _callee66, this, [[7, 13], [16, 21]]);
              }));
              function preloadInterstitialAd(_x35) {
                return _preloadInterstitialAd.apply(this, arguments);
              }
              return preloadInterstitialAd;
            }()
          }, {
            key: "preloadRewardedAd",
            value: function () {
              var _preloadRewardedAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee67(e) {
                var _this38 = this;
                var t, n;
                return _regeneratorRuntime().wrap(function _callee67$(_context67) {
                  while (1) switch (_context67.prev = _context67.next) {
                    case 0:
                      if (!(!this.rewardedAdId || this.preloadedRewardedAd)) {
                        _context67.next = 2;
                        break;
                      }
                      return _context67.abrupt("return");
                    case 2:
                      if (!(e >= 3)) {
                        _context67.next = 4;
                        break;
                      }
                      return _context67.abrupt("return");
                    case 4:
                      _context67.next = 6;
                      return this.sdk.ensureInit();
                    case 6:
                      t = _context67.sent;
                      _context67.prev = 7;
                      _context67.next = 10;
                      return t.getRewardedVideoAsync(this.rewardedAdId);
                    case 10:
                      n = _context67.sent;
                      _context67.next = 16;
                      break;
                    case 13:
                      _context67.prev = 13;
                      _context67.t0 = _context67["catch"](7);
                      return _context67.abrupt("return", void setTimeout(function () {
                        return _this38.preloadRewardedAd(e + 1);
                      }, o));
                    case 16:
                      _context67.prev = 16;
                      _context67.next = 19;
                      return n.loadAsync();
                    case 19:
                      _context67.next = 24;
                      break;
                    case 21:
                      _context67.prev = 21;
                      _context67.t1 = _context67["catch"](16);
                      return _context67.abrupt("return", void setTimeout(function () {
                        return _this38.preloadRewardedAd(e + 1);
                      }, o));
                    case 24:
                      this.preloadedRewardedAd = n, this.logger.log("Rewarded ad preloaded");
                    case 25:
                    case "end":
                      return _context67.stop();
                  }
                }, _callee67, this, [[7, 13], [16, 21]]);
              }));
              function preloadRewardedAd(_x36) {
                return _preloadRewardedAd.apply(this, arguments);
              }
              return preloadRewardedAd;
            }()
          }]);
          return _class7;
        }();
      },
      983: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = n(871),
          s = r(n(223)),
          o = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class8() {
            _classCallCheck(this, _class8);
            this.initState = a.INIT_STATE.UNINITIALIZED, this.initResolvers = [], this._ad = new s["default"](this), this.bannerLogger = new o["default"]("banner"), this.mainLogger = new o["default"]("none");
          }
          _createClass(_class8, [{
            key: "init",
            value: function init(e) {
              this.loadFbSdk(), this._ad.init(e);
            }
          }, {
            key: "addInitCallback",
            value: function () {
              var _addInitCallback2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee68(e) {
                return _regeneratorRuntime().wrap(function _callee68$(_context68) {
                  while (1) switch (_context68.prev = _context68.next) {
                    case 0:
                      _context68.next = 2;
                      return this.ensureInit();
                    case 2:
                      e({
                        gameLink: "",
                        rafvertizingUrl: "",
                        useTestAds: !1,
                        systemInfo: {
                          countryCode: "",
                          browser: {
                            name: "",
                            version: ""
                          },
                          os: {
                            name: "",
                            version: ""
                          },
                          device: "desktop",
                          applicationType: "web"
                        },
                        gameId: "",
                        locale: "en-US",
                        userAccountAvailable: !1,
                        isQaTool: !1
                      });
                    case 3:
                    case "end":
                      return _context68.stop();
                  }
                }, _callee68, this);
              }));
              function addInitCallback(_x37) {
                return _addInitCallback2.apply(this, arguments);
              }
              return addInitCallback;
            }()
          }, {
            key: "isQaTool",
            value: function () {
              var _isQaTool3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee70(e) {
                return _regeneratorRuntime().wrap(function _callee70$(_context70) {
                  while (1) switch (_context70.prev = _context70.next) {
                    case 0:
                      return _context70.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee69() {
                        return _regeneratorRuntime().wrap(function _callee69$(_context69) {
                          while (1) switch (_context69.prev = _context69.next) {
                            case 0:
                              return _context69.abrupt("return", !1);
                            case 1:
                            case "end":
                              return _context69.stop();
                          }
                        }, _callee69);
                      })), e));
                    case 1:
                    case "end":
                      return _context70.stop();
                  }
                }, _callee70);
              }));
              function isQaTool(_x38) {
                return _isQaTool3.apply(this, arguments);
              }
              return isQaTool;
            }()
          }, {
            key: "getEnvironment",
            value: function () {
              var _getEnvironment3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee72(e) {
                return _regeneratorRuntime().wrap(function _callee72$(_context72) {
                  while (1) switch (_context72.prev = _context72.next) {
                    case 0:
                      return _context72.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee71() {
                        return _regeneratorRuntime().wrap(function _callee71$(_context71) {
                          while (1) switch (_context71.prev = _context71.next) {
                            case 0:
                              return _context71.abrupt("return", "facebook");
                            case 1:
                            case "end":
                              return _context71.stop();
                          }
                        }, _callee71);
                      })), e));
                    case 1:
                    case "end":
                      return _context72.stop();
                  }
                }, _callee72);
              }));
              function getEnvironment(_x39) {
                return _getEnvironment3.apply(this, arguments);
              }
              return getEnvironment;
            }()
          }, {
            key: "ad",
            get: function get() {
              return this._ad;
            }
          }, {
            key: "banner",
            get: function get() {
              var _this39 = this;
              return {
                requestBanner: function requestBanner(e, t) {
                  var n = "Responsive banner not supported with FacebookSDK";
                  return _this39.bannerLogger.error(n), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee73() {
                    return _regeneratorRuntime().wrap(function _callee73$(_context73) {
                      while (1) switch (_context73.prev = _context73.next) {
                        case 0:
                          throw new Error(n);
                        case 1:
                        case "end":
                          return _context73.stop();
                      }
                    }, _callee73);
                  })), t);
                },
                requestResponsiveBanner: function requestResponsiveBanner(e, t) {
                  var n = "Responsive banner not supported with FacebookSDK";
                  return _this39.bannerLogger.error(n), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee74() {
                    return _regeneratorRuntime().wrap(function _callee74$(_context74) {
                      while (1) switch (_context74.prev = _context74.next) {
                        case 0:
                          throw new Error(n);
                        case 1:
                        case "end":
                          return _context74.stop();
                      }
                    }, _callee74);
                  })), t);
                },
                requestOverlayBanners: function requestOverlayBanners(e, t) {
                  throw new Error("Overlay banners not supported with FacebookSDK");
                },
                clearBanner: function clearBanner(e) {
                  throw new Error("Clearing banners is supported with Yandex");
                },
                clearAllBanners: function clearAllBanners() {
                  throw new Error("Clearing banners is supported with Yandex");
                }
              };
            }
          }, {
            key: "game",
            get: function get() {
              return {
                happytime: function happytime(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Happytime is not supported with FacebookSDK");
                  }, e);
                },
                gameplayStart: function gameplayStart(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Gameplay start is not supported with FacebookSDK");
                  }, e);
                },
                gameplayStop: function gameplayStop(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Gameplay stop is not supported with FacebookSDK");
                  }, e);
                },
                sdkGameLoadingStart: function sdkGameLoadingStart(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Game load start from SDK is not supported with FacebookSDK");
                  }, e);
                },
                sdkGameLoadingStop: function sdkGameLoadingStop(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Game load stop from SDK is not supported with FacebookSDK");
                  }, e);
                },
                inviteLink: function inviteLink(e, t) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Invite link is not supported with FacebookSDK");
                  }, t);
                },
                showInviteButton: function showInviteButton(e, t) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Invite link is not supported with FacebookSDK");
                  }, t);
                },
                hideInviteButton: function hideInviteButton() {
                  throw new a.SDKError("Invite button is not supported with FacebookSDK");
                },
                setScreenshotHandlerAsync: function () {
                  var _setScreenshotHandlerAsync3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee75(e) {
                    return _regeneratorRuntime().wrap(function _callee75$(_context75) {
                      while (1) switch (_context75.prev = _context75.next) {
                        case 0:
                          return _context75.abrupt("return", function () {});
                        case 1:
                        case "end":
                          return _context75.stop();
                      }
                    }, _callee75);
                  }));
                  function setScreenshotHandlerAsync(_x40) {
                    return _setScreenshotHandlerAsync3.apply(this, arguments);
                  }
                  return setScreenshotHandlerAsync;
                }(),
                setScreenshotHandler: function setScreenshotHandler(e) {
                  return function () {};
                },
                getInviteParam: function getInviteParam(e, t) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Invite link is not supported with FacebookSDK");
                  }, t);
                }
              };
            }
          }, {
            key: "user",
            get: function get() {
              return {
                getUser: function getUser(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No user available with FacebookSDK");
                  }, e);
                },
                getSystemInfo: function getSystemInfo(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No system info available with FacebookSDK");
                  }, e);
                },
                showAuthPrompt: function showAuthPrompt(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No user available with FacebookSDK");
                  }, e);
                },
                showAccountLinkPrompt: function showAccountLinkPrompt(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No account linking available with FacebookSDK");
                  }, e);
                },
                getUserToken: function getUserToken(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No user token available with FacebookSDK.");
                  }, e);
                },
                getXsollaUserToken: function getXsollaUserToken(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No Xsolla user token available with FacebookSDK.");
                  }, e);
                },
                addScore: function addScore(e, t) {
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee76() {
                    return _regeneratorRuntime().wrap(function _callee76$(_context76) {
                      while (1) switch (_context76.prev = _context76.next) {
                        case 0:
                          throw new a.SDKError("Game score is not supported with FacebookSDK");
                        case 1:
                        case "end":
                          return _context76.stop();
                      }
                    }, _callee76);
                  })), t);
                },
                addScoreEncrypted: function addScoreEncrypted(e, t, n) {
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee77() {
                    return _regeneratorRuntime().wrap(function _callee77$(_context77) {
                      while (1) switch (_context77.prev = _context77.next) {
                        case 0:
                          throw new a.SDKError("Game score is not supported with FacebookSDK");
                        case 1:
                        case "end":
                          return _context77.stop();
                      }
                    }, _callee77);
                  })), n);
                },
                addAuthListener: function addAuthListener(e) {},
                removeAuthListener: function removeAuthListener(e) {},
                isUserAccountAvailable: function isUserAccountAvailable(e) {
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee78() {
                    return _regeneratorRuntime().wrap(function _callee78$(_context78) {
                      while (1) switch (_context78.prev = _context78.next) {
                        case 0:
                          return _context78.abrupt("return", !1);
                        case 1:
                        case "end":
                          return _context78.stop();
                      }
                    }, _callee78);
                  })), e);
                }
              };
            }
          }, {
            key: "syncUnityGameData",
            value: function syncUnityGameData(e) {
              throw new a.SDKError("syncUnityGameData is not supported with FacebookSDK");
            }
          }, {
            key: "ensureInit",
            value: function () {
              var _ensureInit2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee80() {
                var _this40 = this;
                return _regeneratorRuntime().wrap(function _callee80$(_context80) {
                  while (1) switch (_context80.prev = _context80.next) {
                    case 0:
                      return _context80.abrupt("return", this.initState === a.INIT_STATE.INITIALIZED ? Promise.resolve(this.fbSdk) : (this.loadFbSdk(), new Promise(function (e) {
                        _this40.initResolvers.push( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee79() {
                          return _regeneratorRuntime().wrap(function _callee79$(_context79) {
                            while (1) switch (_context79.prev = _context79.next) {
                              case 0:
                                e(_this40.fbSdk);
                              case 1:
                              case "end":
                                return _context79.stop();
                            }
                          }, _callee79);
                        })));
                      })));
                    case 1:
                    case "end":
                      return _context80.stop();
                  }
                }, _callee80, this);
              }));
              function ensureInit() {
                return _ensureInit2.apply(this, arguments);
              }
              return ensureInit;
            }()
          }, {
            key: "loadFbSdk",
            value: function () {
              var _loadFbSdk = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee81() {
                var e, t, n;
                return _regeneratorRuntime().wrap(function _callee81$(_context81) {
                  while (1) switch (_context81.prev = _context81.next) {
                    case 0:
                      _context81.t0 = this.initState === a.INIT_STATE.UNINITIALIZED;
                      if (!_context81.t0) {
                        _context81.next = 14;
                        break;
                      }
                      this.mainLogger.log("Loading FBInstant SDK");
                      this.initState = a.INIT_STATE.REQUESTED;
                      _context81.next = 6;
                      return (0, i.loadScript)("https://connect.facebook.net/en_US/fbinstant.7.1.js");
                    case 6:
                      this.fbSdk = window.FBInstant;
                      _context81.next = 9;
                      return null === (e = this.fbSdk) || void 0 === e ? void 0 : e.initializeAsync();
                    case 9:
                      null === (t = this.fbSdk) || void 0 === t || t.setLoadingProgress(100);
                      _context81.next = 12;
                      return null === (n = this.fbSdk) || void 0 === n ? void 0 : n.startGameAsync();
                    case 12:
                      this.initState = a.INIT_STATE.INITIALIZED;
                      this.initResolvers.length > 0 && (this.mainLogger.log("Calling init callbacks"), this.initResolvers.forEach(function (e) {
                        return e();
                      }), this.initResolvers = []);
                    case 14:
                    case "end":
                      return _context81.stop();
                  }
                }, _callee81, this);
              }));
              function loadFbSdk() {
                return _loadFbSdk.apply(this, arguments);
              }
              return loadFbSdk;
            }()
          }]);
          return _class8;
        }();
      },
      608: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class9() {
            _classCallCheck(this, _class9);
            this.requestInProgress = !1, this.overlay = null, this.logger = new a["default"]("ad");
          }
          _createClass(_class9, [{
            key: "init",
            value: function init() {
              this.overlay = document.createElement("div"), this.overlay.id = "local-overlay", this.createOverlayStyle(), document.body.appendChild(this.overlay);
            }
          }, {
            key: "requestAd",
            value: function () {
              var _requestAd4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee82(e, t) {
                var _e5;
                return _regeneratorRuntime().wrap(function _callee82$(_context82) {
                  while (1) switch (_context82.prev = _context82.next) {
                    case 0:
                      if (!this.requestInProgress) {
                        _context82.next = 4;
                        break;
                      }
                      if (null == t ? void 0 : t.adError) {
                        _e5 = "An ad request is already in progress";
                        (0, i.wrapUserFn)(t.adError)(_e5, {
                          reason: "other",
                          message: _e5
                        });
                      } else (null == t ? void 0 : t.adFinished) && (0, i.wrapUserFn)(t.adFinished)();
                      _context82.next = 8;
                      break;
                    case 4:
                      (null == t ? void 0 : t.adStarted) && (0, i.wrapUserFn)(t.adStarted)();
                      _context82.next = 7;
                      return this.renderFakeAd(e);
                    case 7:
                      (null == t ? void 0 : t.adFinished) && (0, i.wrapUserFn)(t.adFinished)();
                    case 8:
                    case "end":
                      return _context82.stop();
                  }
                }, _callee82, this);
              }));
              function requestAd(_x41, _x42) {
                return _requestAd4.apply(this, arguments);
              }
              return requestAd;
            }()
          }, {
            key: "hasAdblock",
            value: function hasAdblock(e) {
              return this.logger.log("Requesting adblock status (always false) (local)"), (0, i.callbackWrapper)(function () {
                return Promise.resolve(!1);
              }, e);
            }
          }, {
            key: "renderFakeAd",
            value: function () {
              var _renderFakeAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee83(e) {
                var _this41 = this;
                return _regeneratorRuntime().wrap(function _callee83$(_context83) {
                  while (1) switch (_context83.prev = _context83.next) {
                    case 0:
                      return _context83.abrupt("return", (this.logger.log("Requesting ".concat(e, " ad")), this.requestInProgress = !0, this.showOverlay(), this.overlay.innerHTML = "<h1>A ".concat(e, " ad would appear here</h1>"), new Promise(function (e) {
                        window.setTimeout(function () {
                          _this41.requestInProgress = !1, _this41.hideOverlay(), e();
                        }, 5e3);
                      })));
                    case 1:
                    case "end":
                      return _context83.stop();
                  }
                }, _callee83, this);
              }));
              function renderFakeAd(_x43) {
                return _renderFakeAd.apply(this, arguments);
              }
              return renderFakeAd;
            }()
          }, {
            key: "showOverlay",
            value: function showOverlay() {
              this.overlay.style.display = "flex";
            }
          }, {
            key: "hideOverlay",
            value: function hideOverlay() {
              this.overlay.style.display = "none", this.overlay.innerHTML = "";
            }
          }, {
            key: "createOverlayStyle",
            value: function createOverlayStyle() {
              var e = {
                position: "fixed",
                display: "none",
                inset: 0,
                "font-family": "Arial, Helvetica, sans-serif",
                color: "white",
                "align-items": "center",
                "justify-content": "center",
                "background-color": "rgba(0,0,0,0.75)",
                "z-index": "10000"
              };
              for (var _t3 in e) this.overlay.style[_t3] = e[_t3];
            }
          }]);
          return _class9;
        }();
      },
      216: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(81),
          a = n(823),
          s = n(414),
          o = n(314),
          u = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class10() {
            _classCallCheck(this, _class10);
            this.disableBannerCheck = !1, this.overlayBanners = {}, this.renderedBannerIds = new Set(), this.logger = new u["default"]("banner");
          }
          _createClass(_class10, [{
            key: "requestBanner",
            value: function requestBanner(e, t) {
              var _this42 = this;
              return (0, a.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee84() {
                var t, n;
                return _regeneratorRuntime().wrap(function _callee84$(_context84) {
                  while (1) switch (_context84.prev = _context84.next) {
                    case 0:
                      _this42.logger.log("Requesting banner", e);
                      _context84.next = 3;
                      return (0, i.getBannerContainer)(e.id, !_this42.disableBannerCheck);
                    case 3:
                      t = _context84.sent;
                      n = _objectSpread(_objectSpread({}, e), {}, {
                        id: t.innerContainerId
                      });
                      _this42.renderedBannerIds.add(e.id), (0, o.renderFakeBanner)(n);
                    case 6:
                    case "end":
                      return _context84.stop();
                  }
                }, _callee84);
              })), t);
            }
          }, {
            key: "requestResponsiveBanner",
            value: function requestResponsiveBanner(e, t) {
              var _this43 = this;
              return (0, a.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee85() {
                var t, n;
                return _regeneratorRuntime().wrap(function _callee85$(_context85) {
                  while (1) switch (_context85.prev = _context85.next) {
                    case 0:
                      _this43.logger.log("Requesting responsive banner", e);
                      _context85.next = 3;
                      return (0, i.getBannerContainer)(e, !_this43.disableBannerCheck);
                    case 3:
                      t = _context85.sent;
                      n = {
                        id: t.innerContainerId,
                        width: t.containerInfo.size.width,
                        height: t.containerInfo.size.height,
                        isResponsive: !0
                      };
                      _this43.renderedBannerIds.add(e), (0, o.renderFakeBanner)(n);
                    case 6:
                    case "end":
                      return _context85.stop();
                  }
                }, _callee85);
              })), t);
            }
          }, {
            key: "requestOverlayBanners",
            value: function requestOverlayBanners(e, t) {
              var _this44 = this;
              var n = e.map(function (e) {
                return e.id;
              });
              Object.keys(this.overlayBanners).forEach(function (e) {
                n.includes(e) || (_this44.logger.log("Remove overlay banner " + e), _this44.overlayBanners[e].destroy(), delete _this44.overlayBanners[e]);
              }), e.forEach(function (e) {
                if (_this44.overlayBanners[e.id]) return void _this44.logger.log("Skip overlay banner update " + e.id);
                _this44.logger.log("Create overlay banner " + e.id);
                var n = new s.OverlayBanner(e, _this44.disableBannerCheck, _this44, t);
                _this44.overlayBanners[e.id] = n;
              });
            }
          }, {
            key: "clearBanner",
            value: function clearBanner(e) {
              var t = document.getElementById((0, i.ContainerIdToInnerId)(e));
              t ? (t.remove(), this.renderedBannerIds["delete"](e), this.logger.log("Cleared the banner from container #".concat(e))) : this.logger.log("There isn't a banner in container #".concat(e, ", not clearing anything."));
            }
          }, {
            key: "clearAllBanners",
            value: function clearAllBanners() {
              var _this45 = this;
              var e = Array.from(this.renderedBannerIds.values());
              this.logger.log("Clearing all banners, ids: ", e.map(function (e) {
                return "#".concat(e);
              }).join(", ")), e.forEach(function (e) {
                _this45.clearBanner(e);
              });
            }
          }]);
          return _class10;
        }();
      },
      942: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(871),
          a = r(n(608)),
          s = r(n(216)),
          o = r(n(338)),
          u = n(823),
          l = n(659),
          c = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class11() {
            var _this46 = this;
            _classCallCheck(this, _class11);
            this.initState = i.INIT_STATE.UNINITIALIZED, this._ad = new a["default"](), this._banner = new s["default"](), this._user = new o["default"](), this.gameLink = "https://www.crazygames.com/game/your-game-will-appear-here", this.mainLogger = new c["default"]("none"), this.gameLogger = new c["default"]("game"), this.showInviteButton = function (e, t) {
              return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee86() {
                var t;
                return _regeneratorRuntime().wrap(function _callee86$(_context86) {
                  while (1) switch (_context86.prev = _context86.next) {
                    case 0:
                      _this46.gameLogger.log("Show invite button (local)");
                      t = (0, l.generateInviteLink)(e, _this46.gameLink);
                      return _context86.abrupt("return", (_this46.gameLogger.log("Invite button link ".concat(t)), t));
                    case 3:
                    case "end":
                      return _context86.stop();
                  }
                }, _callee86);
              })), t);
            }, this.inviteLink = function (e, t) {
              return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee87() {
                var t;
                return _regeneratorRuntime().wrap(function _callee87$(_context87) {
                  while (1) switch (_context87.prev = _context87.next) {
                    case 0:
                      _this46.gameLogger.log("Requesting invite link (local)");
                      t = (0, l.generateInviteLink)(e, _this46.gameLink);
                      return _context87.abrupt("return", (_this46.gameLogger.log("Invite link is ".concat(t)), t));
                    case 3:
                    case "end":
                      return _context87.stop();
                  }
                }, _callee87);
              })), t);
            };
          }
          _createClass(_class11, [{
            key: "init",
            value: function init(e) {
              this.mainLogger.log("Initializing local sdk"), e && this.mainLogger.log("Init options", e), this.initState !== i.INIT_STATE.INITIALIZED && (this.initState = i.INIT_STATE.INITIALIZED, this._ad.init(), this._banner.disableBannerCheck = "true" === (0, u.getQueryStringValue)("disable_banner_check"));
            }
          }, {
            key: "addInitCallback",
            value: function addInitCallback(e) {
              var t = !0;
              "false" === (0, u.getQueryStringValue)("user_account_available") && (t = !1), e({
                gameLink: "https://www.crazygames.com/game/yourFabulousGameHere",
                rafvertizingUrl: "demo",
                useTestAds: !1,
                systemInfo: {
                  countryCode: "demo",
                  browser: {
                    name: "demo",
                    version: "demo"
                  },
                  os: {
                    name: "demo",
                    version: "demo"
                  },
                  device: "desktop",
                  applicationType: "web"
                },
                gameId: "",
                locale: "en-US",
                userAccountAvailable: t,
                isQaTool: !1
              });
            }
          }, {
            key: "isQaTool",
            value: function () {
              var _isQaTool4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee89(e) {
                return _regeneratorRuntime().wrap(function _callee89$(_context89) {
                  while (1) switch (_context89.prev = _context89.next) {
                    case 0:
                      return _context89.abrupt("return", (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee88() {
                        return _regeneratorRuntime().wrap(function _callee88$(_context88) {
                          while (1) switch (_context88.prev = _context88.next) {
                            case 0:
                              return _context88.abrupt("return", !1);
                            case 1:
                            case "end":
                              return _context88.stop();
                          }
                        }, _callee88);
                      })), e));
                    case 1:
                    case "end":
                      return _context89.stop();
                  }
                }, _callee89);
              }));
              function isQaTool(_x44) {
                return _isQaTool4.apply(this, arguments);
              }
              return isQaTool;
            }()
          }, {
            key: "getEnvironment",
            value: function () {
              var _getEnvironment4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee91(e) {
                return _regeneratorRuntime().wrap(function _callee91$(_context91) {
                  while (1) switch (_context91.prev = _context91.next) {
                    case 0:
                      return _context91.abrupt("return", (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee90() {
                        return _regeneratorRuntime().wrap(function _callee90$(_context90) {
                          while (1) switch (_context90.prev = _context90.next) {
                            case 0:
                              return _context90.abrupt("return", "local");
                            case 1:
                            case "end":
                              return _context90.stop();
                          }
                        }, _callee90);
                      })), e));
                    case 1:
                    case "end":
                      return _context91.stop();
                  }
                }, _callee91);
              }));
              function getEnvironment(_x45) {
                return _getEnvironment4.apply(this, arguments);
              }
              return getEnvironment;
            }()
          }, {
            key: "ad",
            get: function get() {
              return this._ad;
            }
          }, {
            key: "banner",
            get: function get() {
              return this._banner;
            }
          }, {
            key: "user",
            get: function get() {
              return this._user;
            }
          }, {
            key: "game",
            get: function get() {
              var _this47 = this;
              return {
                happytime: function happytime(e) {
                  return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee92() {
                    return _regeneratorRuntime().wrap(function _callee92$(_context92) {
                      while (1) switch (_context92.prev = _context92.next) {
                        case 0:
                          _this47.gameLogger.log("Requesting happytime (local)");
                        case 1:
                        case "end":
                          return _context92.stop();
                      }
                    }, _callee92);
                  })), e);
                },
                gameplayStart: function gameplayStart(e) {
                  return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee93() {
                    return _regeneratorRuntime().wrap(function _callee93$(_context93) {
                      while (1) switch (_context93.prev = _context93.next) {
                        case 0:
                          _this47.gameLogger.log("Requesting gameplay start (local)");
                        case 1:
                        case "end":
                          return _context93.stop();
                      }
                    }, _callee93);
                  })), e);
                },
                gameplayStop: function gameplayStop(e) {
                  return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee94() {
                    return _regeneratorRuntime().wrap(function _callee94$(_context94) {
                      while (1) switch (_context94.prev = _context94.next) {
                        case 0:
                          _this47.gameLogger.log("Requesting gameplay stop (local)");
                        case 1:
                        case "end":
                          return _context94.stop();
                      }
                    }, _callee94);
                  })), e);
                },
                sdkGameLoadingStart: function sdkGameLoadingStart(e) {
                  return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee95() {
                    return _regeneratorRuntime().wrap(function _callee95$(_context95) {
                      while (1) switch (_context95.prev = _context95.next) {
                        case 0:
                          _this47.gameLogger.log("Requesting game loading start (local)");
                        case 1:
                        case "end":
                          return _context95.stop();
                      }
                    }, _callee95);
                  })), e);
                },
                sdkGameLoadingStop: function sdkGameLoadingStop(e) {
                  return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee96() {
                    return _regeneratorRuntime().wrap(function _callee96$(_context96) {
                      while (1) switch (_context96.prev = _context96.next) {
                        case 0:
                          _this47.gameLogger.log("Requesting game loading stop (local)");
                        case 1:
                        case "end":
                          return _context96.stop();
                      }
                    }, _callee96);
                  })), e);
                },
                inviteLink: this.inviteLink,
                showInviteButton: this.showInviteButton,
                hideInviteButton: function hideInviteButton() {
                  _this47.gameLogger.log("Hide invite button (local)");
                },
                setScreenshotHandlerAsync: function () {
                  var _setScreenshotHandlerAsync4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee97(e) {
                    return _regeneratorRuntime().wrap(function _callee97$(_context97) {
                      while (1) switch (_context97.prev = _context97.next) {
                        case 0:
                          return _context97.abrupt("return", function () {});
                        case 1:
                        case "end":
                          return _context97.stop();
                      }
                    }, _callee97);
                  }));
                  function setScreenshotHandlerAsync(_x46) {
                    return _setScreenshotHandlerAsync4.apply(this, arguments);
                  }
                  return setScreenshotHandlerAsync;
                }(),
                setScreenshotHandler: function setScreenshotHandler(e) {
                  return function () {};
                },
                getInviteParam: function getInviteParam(e, t) {
                  return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee98() {
                    return _regeneratorRuntime().wrap(function _callee98$(_context98) {
                      while (1) switch (_context98.prev = _context98.next) {
                        case 0:
                          return _context98.abrupt("return", new URLSearchParams(window.location.search).get(e));
                        case 1:
                        case "end":
                          return _context98.stop();
                      }
                    }, _callee98);
                  })), t);
                }
              };
            }
          }, {
            key: "syncUnityGameData",
            value: function syncUnityGameData(e) {
              var _this48 = this;
              return (0, u.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee99() {
                return _regeneratorRuntime().wrap(function _callee99$(_context99) {
                  while (1) switch (_context99.prev = _context99.next) {
                    case 0:
                      _this48.mainLogger.log("Requesting to sync UnityGameData (local)");
                    case 1:
                    case "end":
                      return _context99.stop();
                  }
                }, _callee99);
              })), e);
            }
          }]);
          return _class11;
        }();
      },
      338: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class12() {
            _classCallCheck(this, _class12);
            this.systemInfo = {
              browser: {
                name: "Chrome",
                version: "89.0.0.0"
              },
              countryCode: "FR",
              os: {
                name: "Windows",
                version: "10"
              },
              device: "desktop",
              applicationType: "web"
            }, this.demoUser1 = {
              username: "User1",
              profilePictureUrl: "https://images.crazygames.com/userportal/avatars/1.png"
            }, this.demoUser2 = {
              username: "User2",
              profilePictureUrl: "https://images.crazygames.com/userportal/avatars/2.png"
            }, this.user1Token = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJpZFVzZXIxIiwidXNlcm5hbWUiOiJVc2VyMSIsImdhbWVJZCI6InlvdXJHYW1lSWQiLCJwcm9maWxlUGljdHVyZVVybCI6Imh0dHBzOi8vaW1hZ2VzLmNyYXp5Z2FtZXMuY29tL3VzZXJwb3J0YWwvYXZhdGFycy8xLnBuZyIsImlhdCI6MTY2ODU5MzMxNCwiZXhwIjo0ODI0Mjg4NTE0fQ.u4N2DzCC6Vmo6Gys-XSl8rHQR0NUJAcWQWr29eLd54qMDPbCopPG0kye8TAidOU6dWAqNWO_kERbl75nTxNcJjbW4yqBS_bIPingIhuCCJsjvnQPkalfmVotmoZGQP21Q9MyZPfpjZNogioA3a0vm6APXAqzudTA9lTioztnT4YvgndISngOMQVNoDCJ_DgCbKy8GFQDcCN-AHFFb0WIVWiTYszv-9JZohUzULt-ueYL31pXVGHQ5C4rHESEg7LYzx1IaLKw1zcoYGxul0RxR35nm3yD_bGa6fQVzCfnKnhEBRifUZsIN1LfIHfNB23ZOh1llG7PEOdvtCSfIxP9ZK6t4gRkGn1VsqZFAMhq1LgJebO8hcm_Iqx0wF3WkdMysoQuWThTNKnwmphv9pguuALILYJluUP8UQll3qiF6gzoLPy1MfD_9l4TPZeP9Bv50B-Tm6Lk3OW248jyuFRKP_VgwZutTb5pJ7LggFcqWFXsBv5ZG3V2zsfVwpAPDhpmb4ykjoB2xLSuxjrvs1dzMhl02QAQjqTUgHj4fstgX-2jYowDyyPjj6JbT2ZC7vrrdmPvc8AcNvyCszamfRYjexElGaeJDDt6vtRuJw_JVwsCLaYHGif4UaKCoe6BECg3mRVUkH08Nm-qQPQw9slpYZmxckFEQQPCGkkPhgOBFkE", this.user2Token = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJpZFVzZXIyIiwidXNlcm5hbWUiOiJVc2VyMiIsImdhbWVJZCI6InlvdXJHYW1lSWQiLCJwcm9maWxlUGljdHVyZVVybCI6Imh0dHBzOi8vaW1hZ2VzLmNyYXp5Z2FtZXMuY29tL3VzZXJwb3J0YWwvYXZhdGFycy8yLnBuZyIsImlhdCI6MTY2ODU5MzMxNCwiZXhwIjo0ODI0Mjg4NTE0fQ.kh60HYKR8txKvLoCB6dQ9hQG8Mu1UgtneTGs3Y15HvBWrZoLKp3x3pTf_Vhq8xzs7fQYJKr94zYAxxFRztHey7Tv7PBBmPESUFo8Le-_s2xDy982sFhpM6XDt84ohhvEuJEsOW8wIcCaCK6wzm6UWY6n1bpw1cO1KNASyZRSkDRhfyzDVJ5e167OLgGe3euodTHgClJPDv0ZYhle9KH86PepWamCm0429VrzyOu6QdbtFcRlRNZVnTtgNrCpyvss4AyDhnY5qV9yng7xHVt4zlocP_Z7btBL_kxrzYskhJi6KYuQAYmqLxqHSDnehlIvgO4cdEpJA_FOTeACTohhEu8zjXRrfdAFvEe0W6qqUo5HNFoElRoxYWf11WGSdrJCjpF4Qei9BPgprFaVH2Xi-ITAjKyElQxeKs5p6VmvaMAGwdqZgM4fm7OSex8QQGK0HFJ7wFoCTV5PLl-MBVvTSTfemJMWEwc8od124gwT_uGdDKrASovT2pijgBsAi3jxwgfEr1RPq8uCgZtksrTqaAM9TMv9Z6Zv35pdgTrWzTrOn-G-uc4EPZq7iQaEnglWEFj8Qsm_nMQMgtIM7MYG8KwPC4if3-Yc8KwaAL_taVvkqyMaV3W5j4MX9b1bbf_fw3jrGt74MACb7FtgzKudxoz2CXKZqTppadxS_IOnlMk", this.expiredToken = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJpZFVzZXIxIiwidXNlcm5hbWUiOiJVc2VyMSIsImdhbWVJZCI6InlvdXJHYW1lSWQiLCJwcm9maWxlUGljdHVyZVVybCI6Imh0dHBzOi8vaW1hZ2VzLmNyYXp5Z2FtZXMuY29tL3VzZXJwb3J0YWwvYXZhdGFycy8xLnBuZyIsImlhdCI6MTY2ODU5MzQ5MSwiZXhwIjoxNjY4NTkzNDkyfQ.l_0cyeD-suEM7n9l-Vb2nP5vTJi-e3HwZQWLUESJMdVTX1zPDuQhwnSgHhcGVGFnhG5Wvtni-ElpM8HnVNvY7hRthbeP23n2ScAJBvAX10vrzPuLJRn_Nj_5GcRQpK4fH813Ij8ZWuOaS2hD4gKaEUessZs5n5hNBTQN9T5j4wkNvfhuw9vqtVOha2aPveqeVy1eA5XAWI7IirHi31-Dw60MSVgsp3r4tpYEHTlUPktzLsQvO9Sk9IE7iybg9ycoFoS6L1eAvxGWVF1BMHRerPwdOV9CN0rtrqrTM3pyb1fpmFfgQpoA8AgPuVrU58mwyeTpUQ4WSrPrltGjxxfiGQOATBDBrJk5V173BfUgBEgAEP0TifWAQt02iijJa9G6q-V8p0GWto1EYSdvEDmG0YhoRBVxnOQH3U1Fu0yxMWGMm9VmZVVhVN8PpLjitEhP4Gn33IafpS05d1-Q0NFMb9-FvQCdtXjTaGbaBVIeBN-aO0r4ERvoBE9R0AUrywd9Z2zK_qKRvp35NyryLjnedsYt5Xrc9TA2uDMR77TjByyqsdQ_qv4zhLfhuiMiweXyPfYzltAiNJmEUohxlP7OvH33B6xpT7Qz2ZyEeMHBrQRQGGlT6MowcMYx_2LFNSK8PwZJNlMs0Uw_uCIu-4TvqleVleIg7sLhWiijw1cxtmM", this.logger = new a["default"]("user");
          }
          _createClass(_class12, [{
            key: "showAuthPrompt",
            value: function showAuthPrompt(e) {
              var _this49 = this;
              switch (this.logger.log("Requesting auth prompt (local)"), (0, i.getQueryStringValue)("show_auth_prompt_response")) {
                case "user1":
                default:
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee100() {
                    return _regeneratorRuntime().wrap(function _callee100$(_context100) {
                      while (1) switch (_context100.prev = _context100.next) {
                        case 0:
                          return _context100.abrupt("return", _this49.demoUser1);
                        case 1:
                        case "end":
                          return _context100.stop();
                      }
                    }, _callee100);
                  })), e);
                case "user2":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee101() {
                    return _regeneratorRuntime().wrap(function _callee101$(_context101) {
                      while (1) switch (_context101.prev = _context101.next) {
                        case 0:
                          return _context101.abrupt("return", _this49.demoUser2);
                        case 1:
                        case "end":
                          return _context101.stop();
                      }
                    }, _callee101);
                  })), e);
                case "user_cancelled":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee102() {
                    return _regeneratorRuntime().wrap(function _callee102$(_context102) {
                      while (1) switch (_context102.prev = _context102.next) {
                        case 0:
                          throw new Error("userCancelled");
                        case 1:
                        case "end":
                          return _context102.stop();
                      }
                    }, _callee102);
                  })), e);
              }
            }
          }, {
            key: "showAccountLinkPrompt",
            value: function showAccountLinkPrompt(e) {
              switch (this.logger.log("Requesting link account prompt (local)"), (0, i.getQueryStringValue)("link_account_response")) {
                case "yes":
                default:
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee103() {
                    return _regeneratorRuntime().wrap(function _callee103$(_context103) {
                      while (1) switch (_context103.prev = _context103.next) {
                        case 0:
                          return _context103.abrupt("return", {
                            response: "yes"
                          });
                        case 1:
                        case "end":
                          return _context103.stop();
                      }
                    }, _callee103);
                  })), e);
                case "no":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee104() {
                    return _regeneratorRuntime().wrap(function _callee104$(_context104) {
                      while (1) switch (_context104.prev = _context104.next) {
                        case 0:
                          return _context104.abrupt("return", {
                            response: "no"
                          });
                        case 1:
                        case "end":
                          return _context104.stop();
                      }
                    }, _callee104);
                  })), e);
                case "logged_out":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee105() {
                    return _regeneratorRuntime().wrap(function _callee105$(_context105) {
                      while (1) switch (_context105.prev = _context105.next) {
                        case 0:
                          throw new Error("userNotAuthenticated");
                        case 1:
                        case "end":
                          return _context105.stop();
                      }
                    }, _callee105);
                  })), e);
              }
            }
          }, {
            key: "getUser",
            value: function getUser(e) {
              var _this50 = this;
              switch (this.logger.log("Requesting user object (local)"), (0, i.getQueryStringValue)("user_response")) {
                case "user1":
                default:
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee106() {
                    return _regeneratorRuntime().wrap(function _callee106$(_context106) {
                      while (1) switch (_context106.prev = _context106.next) {
                        case 0:
                          return _context106.abrupt("return", _this50.demoUser1);
                        case 1:
                        case "end":
                          return _context106.stop();
                      }
                    }, _callee106);
                  })), e);
                case "user2":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee107() {
                    return _regeneratorRuntime().wrap(function _callee107$(_context107) {
                      while (1) switch (_context107.prev = _context107.next) {
                        case 0:
                          return _context107.abrupt("return", _this50.demoUser2);
                        case 1:
                        case "end":
                          return _context107.stop();
                      }
                    }, _callee107);
                  })), e);
                case "logged_out":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee108() {
                    return _regeneratorRuntime().wrap(function _callee108$(_context108) {
                      while (1) switch (_context108.prev = _context108.next) {
                        case 0:
                          return _context108.abrupt("return", null);
                        case 1:
                        case "end":
                          return _context108.stop();
                      }
                    }, _callee108);
                  })), e);
              }
            }
          }, {
            key: "getSystemInfo",
            value: function getSystemInfo(e) {
              var _this51 = this;
              return this.logger.log("Requesting system info (local)"), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee109() {
                return _regeneratorRuntime().wrap(function _callee109$(_context109) {
                  while (1) switch (_context109.prev = _context109.next) {
                    case 0:
                      return _context109.abrupt("return", _this51.systemInfo);
                    case 1:
                    case "end":
                      return _context109.stop();
                  }
                }, _callee109);
              })), e);
            }
          }, {
            key: "getUserToken",
            value: function getUserToken(e) {
              var _this52 = this;
              switch (this.logger.log("Requesting user token (local)"), (0, i.getQueryStringValue)("token_response")) {
                case "user1":
                default:
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee110() {
                    return _regeneratorRuntime().wrap(function _callee110$(_context110) {
                      while (1) switch (_context110.prev = _context110.next) {
                        case 0:
                          return _context110.abrupt("return", _this52.user1Token);
                        case 1:
                        case "end":
                          return _context110.stop();
                      }
                    }, _callee110);
                  })), e);
                case "user2":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee111() {
                    return _regeneratorRuntime().wrap(function _callee111$(_context111) {
                      while (1) switch (_context111.prev = _context111.next) {
                        case 0:
                          return _context111.abrupt("return", _this52.user2Token);
                        case 1:
                        case "end":
                          return _context111.stop();
                      }
                    }, _callee111);
                  })), e);
                case "expired_token":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee112() {
                    return _regeneratorRuntime().wrap(function _callee112$(_context112) {
                      while (1) switch (_context112.prev = _context112.next) {
                        case 0:
                          return _context112.abrupt("return", _this52.expiredToken);
                        case 1:
                        case "end":
                          return _context112.stop();
                      }
                    }, _callee112);
                  })), e);
                case "logged_out":
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee113() {
                    return _regeneratorRuntime().wrap(function _callee113$(_context113) {
                      while (1) switch (_context113.prev = _context113.next) {
                        case 0:
                          throw new Error("userNotAuthenticated");
                        case 1:
                        case "end":
                          return _context113.stop();
                      }
                    }, _callee113);
                  })), e);
              }
            }
          }, {
            key: "getXsollaUserToken",
            value: function getXsollaUserToken(e) {
              return this.logger.log("Requesting Xsolla user token (local)"), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee114() {
                return _regeneratorRuntime().wrap(function _callee114$(_context114) {
                  while (1) switch (_context114.prev = _context114.next) {
                    case 0:
                      return _context114.abrupt("return", "Demo local Xsolla token");
                    case 1:
                    case "end":
                      return _context114.stop();
                  }
                }, _callee114);
              })), e);
            }
          }, {
            key: "addScore",
            value: function addScore(e, t) {
              return this.logger.log("Requesting to add score (local)", e), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee115() {
                return _regeneratorRuntime().wrap(function _callee115$(_context115) {
                  while (1) switch (_context115.prev = _context115.next) {
                    case 0:
                    case "end":
                      return _context115.stop();
                  }
                }, _callee115);
              })), t);
            }
          }, {
            key: "addScoreEncrypted",
            value: function addScoreEncrypted(e, t, n) {
              return this.logger.log("Requesting to add score (local). Score: ", e, "Encrypted score: ", t), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee116() {
                return _regeneratorRuntime().wrap(function _callee116$(_context116) {
                  while (1) switch (_context116.prev = _context116.next) {
                    case 0:
                    case "end":
                      return _context116.stop();
                  }
                }, _callee116);
              })), n);
            }
          }, {
            key: "addAuthListener",
            value: function addAuthListener(e) {}
          }, {
            key: "removeAuthListener",
            value: function removeAuthListener(e) {}
          }, {
            key: "isUserAccountAvailable",
            value: function isUserAccountAvailable(e) {
              return this.logger.log("Requesting user account available (local)"), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee117() {
                return _regeneratorRuntime().wrap(function _callee117$(_context117) {
                  while (1) switch (_context117.prev = _context117.next) {
                    case 0:
                      return _context117.abrupt("return", !0);
                    case 1:
                    case "end":
                      return _context117.stop();
                  }
                }, _callee117);
              })), e);
            }
          }]);
          return _class12;
        }();
      },
      245: function _(e, t, n) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var r = n(514),
          i = n(286);
        t["default"] = /*#__PURE__*/function () {
          function _class13(e) {
            var _this53 = this;
            _classCallCheck(this, _class13);
            this.sdkInitializer = e, this.initCallbacks = [], this.throttledHappyTime = (0, r.throttledMethod)( /*#__PURE__*/function () {
              var _ref77 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee118(e) {
                return _regeneratorRuntime().wrap(function _callee118$(_context118) {
                  while (1) switch (_context118.prev = _context118.next) {
                    case 0:
                      _context118.next = 2;
                      return _this53.sdkInitializer.ensureInit();
                    case 2:
                      return _context118.abrupt("return", _this53.sdkInitializer.getInstance().game.happytime(e));
                    case 3:
                    case "end":
                      return _context118.stop();
                  }
                }, _callee118);
              }));
              return function (_x47) {
                return _ref77.apply(this, arguments);
              };
            }(), 1e3), this.throttledGameplayStart = (0, r.throttledMethod)( /*#__PURE__*/function () {
              var _ref78 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee119(e) {
                return _regeneratorRuntime().wrap(function _callee119$(_context119) {
                  while (1) switch (_context119.prev = _context119.next) {
                    case 0:
                      _context119.next = 2;
                      return _this53.sdkInitializer.ensureInit();
                    case 2:
                      return _context119.abrupt("return", _this53.sdkInitializer.getInstance().game.gameplayStart(e));
                    case 3:
                    case "end":
                      return _context119.stop();
                  }
                }, _callee119);
              }));
              return function (_x48) {
                return _ref78.apply(this, arguments);
              };
            }(), 1e3), this.throttledGameplayStop = (0, r.throttledMethod)( /*#__PURE__*/function () {
              var _ref79 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee120(e) {
                return _regeneratorRuntime().wrap(function _callee120$(_context120) {
                  while (1) switch (_context120.prev = _context120.next) {
                    case 0:
                      _context120.next = 2;
                      return _this53.sdkInitializer.ensureInit();
                    case 2:
                      return _context120.abrupt("return", _this53.sdkInitializer.getInstance().game.gameplayStop(e));
                    case 3:
                    case "end":
                      return _context120.stop();
                  }
                }, _callee120);
              }));
              return function (_x49) {
                return _ref79.apply(this, arguments);
              };
            }(), 1e3);
          }
          _createClass(_class13, [{
            key: "getEnvironment",
            value: function () {
              var _getEnvironment5 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee121(e) {
                return _regeneratorRuntime().wrap(function _callee121$(_context121) {
                  while (1) switch (_context121.prev = _context121.next) {
                    case 0:
                      _context121.next = 2;
                      return this.sdkInitializer.ensureInit();
                    case 2:
                      return _context121.abrupt("return", this.sdkInitializer.getInstance().getEnvironment(e));
                    case 3:
                    case "end":
                      return _context121.stop();
                  }
                }, _callee121, this);
              }));
              function getEnvironment(_x50) {
                return _getEnvironment5.apply(this, arguments);
              }
              return getEnvironment;
            }()
          }, {
            key: "isQaTool",
            value: function () {
              var _isQaTool5 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee122(e) {
                return _regeneratorRuntime().wrap(function _callee122$(_context122) {
                  while (1) switch (_context122.prev = _context122.next) {
                    case 0:
                      _context122.next = 2;
                      return this.sdkInitializer.ensureInit();
                    case 2:
                      return _context122.abrupt("return", this.sdkInitializer.getInstance().isQaTool(e));
                    case 3:
                    case "end":
                      return _context122.stop();
                  }
                }, _callee122, this);
              }));
              function isQaTool(_x51) {
                return _isQaTool5.apply(this, arguments);
              }
              return isQaTool;
            }()
          }, {
            key: "init",
            value: function init() {}
          }, {
            key: "addInitCallback",
            value: function addInitCallback(e) {
              this.initCallbacks.push(e);
            }
          }, {
            key: "forwardInitCallbacks",
            value: function forwardInitCallbacks(e) {
              this.initCallbacks.forEach(function (t) {
                return e.addInitCallback(t);
              }), this.initCallbacks = [];
            }
          }, {
            key: "syncUnityGameData",
            value: function () {
              var _syncUnityGameData3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee123(e) {
                return _regeneratorRuntime().wrap(function _callee123$(_context123) {
                  while (1) switch (_context123.prev = _context123.next) {
                    case 0:
                      _context123.next = 2;
                      return this.sdkInitializer.ensureInit();
                    case 2:
                      return _context123.abrupt("return", this.sdkInitializer.getInstance().syncUnityGameData(e));
                    case 3:
                    case "end":
                      return _context123.stop();
                  }
                }, _callee123, this);
              }));
              function syncUnityGameData(_x52) {
                return _syncUnityGameData3.apply(this, arguments);
              }
              return syncUnityGameData;
            }()
          }, {
            key: "ad",
            get: function get() {
              var _this54 = this;
              return {
                requestAd: function () {
                  var _requestAd5 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee124(e, t) {
                    return _regeneratorRuntime().wrap(function _callee124$(_context124) {
                      while (1) switch (_context124.prev = _context124.next) {
                        case 0:
                          _context124.next = 2;
                          return _this54.sdkInitializer.ensureInit();
                        case 2:
                          return _context124.abrupt("return", _this54.sdkInitializer.getInstance().ad.requestAd(e, t));
                        case 3:
                        case "end":
                          return _context124.stop();
                      }
                    }, _callee124);
                  }));
                  function requestAd(_x53, _x54) {
                    return _requestAd5.apply(this, arguments);
                  }
                  return requestAd;
                }(),
                hasAdblock: function () {
                  var _hasAdblock = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee125(e) {
                    return _regeneratorRuntime().wrap(function _callee125$(_context125) {
                      while (1) switch (_context125.prev = _context125.next) {
                        case 0:
                          _context125.next = 2;
                          return _this54.sdkInitializer.ensureInit();
                        case 2:
                          return _context125.abrupt("return", _this54.sdkInitializer.getInstance().ad.hasAdblock(e));
                        case 3:
                        case "end":
                          return _context125.stop();
                      }
                    }, _callee125);
                  }));
                  function hasAdblock(_x55) {
                    return _hasAdblock.apply(this, arguments);
                  }
                  return hasAdblock;
                }()
              };
            }
          }, {
            key: "banner",
            get: function get() {
              var _this55 = this;
              return {
                requestBanner: function () {
                  var _requestBanner = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee126(e, t) {
                    return _regeneratorRuntime().wrap(function _callee126$(_context126) {
                      while (1) switch (_context126.prev = _context126.next) {
                        case 0:
                          _context126.next = 2;
                          return _this55.sdkInitializer.ensureInit();
                        case 2:
                          return _context126.abrupt("return", _this55.sdkInitializer.getInstance().banner.requestBanner(e, t));
                        case 3:
                        case "end":
                          return _context126.stop();
                      }
                    }, _callee126);
                  }));
                  function requestBanner(_x56, _x57) {
                    return _requestBanner.apply(this, arguments);
                  }
                  return requestBanner;
                }(),
                requestResponsiveBanner: function () {
                  var _requestResponsiveBanner = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee127(e, t) {
                    return _regeneratorRuntime().wrap(function _callee127$(_context127) {
                      while (1) switch (_context127.prev = _context127.next) {
                        case 0:
                          _context127.next = 2;
                          return _this55.sdkInitializer.ensureInit();
                        case 2:
                          return _context127.abrupt("return", _this55.sdkInitializer.getInstance().banner.requestResponsiveBanner(e, t));
                        case 3:
                        case "end":
                          return _context127.stop();
                      }
                    }, _callee127);
                  }));
                  function requestResponsiveBanner(_x58, _x59) {
                    return _requestResponsiveBanner.apply(this, arguments);
                  }
                  return requestResponsiveBanner;
                }(),
                requestOverlayBanners: function () {
                  var _requestOverlayBanners = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee128(e, t) {
                    return _regeneratorRuntime().wrap(function _callee128$(_context128) {
                      while (1) switch (_context128.prev = _context128.next) {
                        case 0:
                          _context128.next = 2;
                          return _this55.sdkInitializer.ensureInit();
                        case 2:
                          return _context128.abrupt("return", _this55.sdkInitializer.getInstance().banner.requestOverlayBanners(e, t));
                        case 3:
                        case "end":
                          return _context128.stop();
                      }
                    }, _callee128);
                  }));
                  function requestOverlayBanners(_x60, _x61) {
                    return _requestOverlayBanners.apply(this, arguments);
                  }
                  return requestOverlayBanners;
                }(),
                clearBanner: function () {
                  var _clearBanner = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee129(e) {
                    return _regeneratorRuntime().wrap(function _callee129$(_context129) {
                      while (1) switch (_context129.prev = _context129.next) {
                        case 0:
                          _context129.next = 2;
                          return _this55.sdkInitializer.ensureInit();
                        case 2:
                          return _context129.abrupt("return", _this55.sdkInitializer.getInstance().banner.clearBanner(e));
                        case 3:
                        case "end":
                          return _context129.stop();
                      }
                    }, _callee129);
                  }));
                  function clearBanner(_x62) {
                    return _clearBanner.apply(this, arguments);
                  }
                  return clearBanner;
                }(),
                clearAllBanners: function () {
                  var _clearAllBanners = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee130() {
                    return _regeneratorRuntime().wrap(function _callee130$(_context130) {
                      while (1) switch (_context130.prev = _context130.next) {
                        case 0:
                          _context130.next = 2;
                          return _this55.sdkInitializer.ensureInit();
                        case 2:
                          return _context130.abrupt("return", _this55.sdkInitializer.getInstance().banner.clearAllBanners());
                        case 3:
                        case "end":
                          return _context130.stop();
                      }
                    }, _callee130);
                  }));
                  function clearAllBanners() {
                    return _clearAllBanners.apply(this, arguments);
                  }
                  return clearAllBanners;
                }()
              };
            }
          }, {
            key: "game",
            get: function get() {
              var _this56 = this;
              return {
                happytime: this.throttledHappyTime,
                gameplayStart: this.throttledGameplayStart,
                gameplayStop: this.throttledGameplayStop,
                sdkGameLoadingStart: function () {
                  var _sdkGameLoadingStart2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee131(e) {
                    return _regeneratorRuntime().wrap(function _callee131$(_context131) {
                      while (1) switch (_context131.prev = _context131.next) {
                        case 0:
                          _context131.next = 2;
                          return _this56.sdkInitializer.ensureInit();
                        case 2:
                          return _context131.abrupt("return", _this56.sdkInitializer.getInstance().game.sdkGameLoadingStart(e));
                        case 3:
                        case "end":
                          return _context131.stop();
                      }
                    }, _callee131);
                  }));
                  function sdkGameLoadingStart(_x63) {
                    return _sdkGameLoadingStart2.apply(this, arguments);
                  }
                  return sdkGameLoadingStart;
                }(),
                sdkGameLoadingStop: function () {
                  var _sdkGameLoadingStop2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee132(e) {
                    return _regeneratorRuntime().wrap(function _callee132$(_context132) {
                      while (1) switch (_context132.prev = _context132.next) {
                        case 0:
                          _context132.next = 2;
                          return _this56.sdkInitializer.ensureInit();
                        case 2:
                          return _context132.abrupt("return", _this56.sdkInitializer.getInstance().game.sdkGameLoadingStop(e));
                        case 3:
                        case "end":
                          return _context132.stop();
                      }
                    }, _callee132);
                  }));
                  function sdkGameLoadingStop(_x64) {
                    return _sdkGameLoadingStop2.apply(this, arguments);
                  }
                  return sdkGameLoadingStop;
                }(),
                inviteLink: function () {
                  var _inviteLink2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee133(e, t) {
                    return _regeneratorRuntime().wrap(function _callee133$(_context133) {
                      while (1) switch (_context133.prev = _context133.next) {
                        case 0:
                          _context133.next = 2;
                          return _this56.sdkInitializer.ensureInit();
                        case 2:
                          return _context133.abrupt("return", _this56.sdkInitializer.getInstance().game.inviteLink(e, t));
                        case 3:
                        case "end":
                          return _context133.stop();
                      }
                    }, _callee133);
                  }));
                  function inviteLink(_x65, _x66) {
                    return _inviteLink2.apply(this, arguments);
                  }
                  return inviteLink;
                }(),
                showInviteButton: function () {
                  var _showInviteButton = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee134(e, t) {
                    return _regeneratorRuntime().wrap(function _callee134$(_context134) {
                      while (1) switch (_context134.prev = _context134.next) {
                        case 0:
                          _context134.next = 2;
                          return _this56.sdkInitializer.ensureInit();
                        case 2:
                          return _context134.abrupt("return", _this56.sdkInitializer.getInstance().game.showInviteButton(e, t));
                        case 3:
                        case "end":
                          return _context134.stop();
                      }
                    }, _callee134);
                  }));
                  function showInviteButton(_x67, _x68) {
                    return _showInviteButton.apply(this, arguments);
                  }
                  return showInviteButton;
                }(),
                hideInviteButton: function () {
                  var _hideInviteButton2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee135() {
                    return _regeneratorRuntime().wrap(function _callee135$(_context135) {
                      while (1) switch (_context135.prev = _context135.next) {
                        case 0:
                          _context135.next = 2;
                          return _this56.sdkInitializer.ensureInit();
                        case 2:
                          return _context135.abrupt("return", _this56.sdkInitializer.getInstance().game.hideInviteButton());
                        case 3:
                        case "end":
                          return _context135.stop();
                      }
                    }, _callee135);
                  }));
                  function hideInviteButton() {
                    return _hideInviteButton2.apply(this, arguments);
                  }
                  return hideInviteButton;
                }(),
                setScreenshotHandlerAsync: function () {
                  var _setScreenshotHandlerAsync5 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee136(e) {
                    return _regeneratorRuntime().wrap(function _callee136$(_context136) {
                      while (1) switch (_context136.prev = _context136.next) {
                        case 0:
                          _context136.next = 2;
                          return _this56.sdkInitializer.ensureInit();
                        case 2:
                          return _context136.abrupt("return", function () {});
                        case 3:
                        case "end":
                          return _context136.stop();
                      }
                    }, _callee136);
                  }));
                  function setScreenshotHandlerAsync(_x69) {
                    return _setScreenshotHandlerAsync5.apply(this, arguments);
                  }
                  return setScreenshotHandlerAsync;
                }(),
                setScreenshotHandler: function setScreenshotHandler(e) {
                  return function () {};
                },
                getInviteParam: function () {
                  var _getInviteParam2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee137(e, t) {
                    return _regeneratorRuntime().wrap(function _callee137$(_context137) {
                      while (1) switch (_context137.prev = _context137.next) {
                        case 0:
                          _context137.next = 2;
                          return _this56.sdkInitializer.ensureInit();
                        case 2:
                          return _context137.abrupt("return", _this56.sdkInitializer.getInstance().game.getInviteParam(e, t));
                        case 3:
                        case "end":
                          return _context137.stop();
                      }
                    }, _callee137);
                  }));
                  function getInviteParam(_x70, _x71) {
                    return _getInviteParam2.apply(this, arguments);
                  }
                  return getInviteParam;
                }()
              };
            }
          }, {
            key: "user",
            get: function get() {
              var _this57 = this;
              return {
                getUser: function () {
                  var _getUser = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee138(e) {
                    return _regeneratorRuntime().wrap(function _callee138$(_context138) {
                      while (1) switch (_context138.prev = _context138.next) {
                        case 0:
                          (0, i.showBetaWarning)("getUser");
                          _context138.next = 3;
                          return _this57.sdkInitializer.ensureInit();
                        case 3:
                          _context138.next = 5;
                          return _this57.sdkInitializer.getInstance().user.getUser(e);
                        case 5:
                          return _context138.abrupt("return", _context138.sent);
                        case 6:
                        case "end":
                          return _context138.stop();
                      }
                    }, _callee138);
                  }));
                  function getUser(_x72) {
                    return _getUser.apply(this, arguments);
                  }
                  return getUser;
                }(),
                getSystemInfo: function () {
                  var _getSystemInfo = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee139(e) {
                    return _regeneratorRuntime().wrap(function _callee139$(_context139) {
                      while (1) switch (_context139.prev = _context139.next) {
                        case 0:
                          _context139.next = 2;
                          return _this57.sdkInitializer.ensureInit();
                        case 2:
                          _context139.next = 4;
                          return _this57.sdkInitializer.getInstance().user.getSystemInfo(e);
                        case 4:
                          return _context139.abrupt("return", _context139.sent);
                        case 5:
                        case "end":
                          return _context139.stop();
                      }
                    }, _callee139);
                  }));
                  function getSystemInfo(_x73) {
                    return _getSystemInfo.apply(this, arguments);
                  }
                  return getSystemInfo;
                }(),
                showAuthPrompt: function () {
                  var _showAuthPrompt = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee140(e) {
                    return _regeneratorRuntime().wrap(function _callee140$(_context140) {
                      while (1) switch (_context140.prev = _context140.next) {
                        case 0:
                          (0, i.showBetaWarning)("showAuthPrompt");
                          _context140.next = 3;
                          return _this57.sdkInitializer.ensureInit();
                        case 3:
                          _context140.next = 5;
                          return _this57.sdkInitializer.getInstance().user.showAuthPrompt(e);
                        case 5:
                          return _context140.abrupt("return", _context140.sent);
                        case 6:
                        case "end":
                          return _context140.stop();
                      }
                    }, _callee140);
                  }));
                  function showAuthPrompt(_x74) {
                    return _showAuthPrompt.apply(this, arguments);
                  }
                  return showAuthPrompt;
                }(),
                showAccountLinkPrompt: function () {
                  var _showAccountLinkPrompt = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee141(e) {
                    return _regeneratorRuntime().wrap(function _callee141$(_context141) {
                      while (1) switch (_context141.prev = _context141.next) {
                        case 0:
                          (0, i.showBetaWarning)("showAccountLinkPrompt");
                          _context141.next = 3;
                          return _this57.sdkInitializer.ensureInit();
                        case 3:
                          _context141.next = 5;
                          return _this57.sdkInitializer.getInstance().user.showAccountLinkPrompt(e);
                        case 5:
                          return _context141.abrupt("return", _context141.sent);
                        case 6:
                        case "end":
                          return _context141.stop();
                      }
                    }, _callee141);
                  }));
                  function showAccountLinkPrompt(_x75) {
                    return _showAccountLinkPrompt.apply(this, arguments);
                  }
                  return showAccountLinkPrompt;
                }(),
                addAuthListener: function () {
                  var _addAuthListener = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee142(e) {
                    return _regeneratorRuntime().wrap(function _callee142$(_context142) {
                      while (1) switch (_context142.prev = _context142.next) {
                        case 0:
                          _context142.next = 2;
                          return _this57.sdkInitializer.ensureInit();
                        case 2:
                          _this57.sdkInitializer.getInstance().user.addAuthListener(e);
                        case 3:
                        case "end":
                          return _context142.stop();
                      }
                    }, _callee142);
                  }));
                  function addAuthListener(_x76) {
                    return _addAuthListener.apply(this, arguments);
                  }
                  return addAuthListener;
                }(),
                removeAuthListener: function () {
                  var _removeAuthListener = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee143(e) {
                    return _regeneratorRuntime().wrap(function _callee143$(_context143) {
                      while (1) switch (_context143.prev = _context143.next) {
                        case 0:
                          _context143.next = 2;
                          return _this57.sdkInitializer.ensureInit();
                        case 2:
                          _this57.sdkInitializer.getInstance().user.removeAuthListener(e);
                        case 3:
                        case "end":
                          return _context143.stop();
                      }
                    }, _callee143);
                  }));
                  function removeAuthListener(_x77) {
                    return _removeAuthListener.apply(this, arguments);
                  }
                  return removeAuthListener;
                }(),
                getUserToken: function () {
                  var _getUserToken2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee144(e) {
                    return _regeneratorRuntime().wrap(function _callee144$(_context144) {
                      while (1) switch (_context144.prev = _context144.next) {
                        case 0:
                          (0, i.showBetaWarning)("getUserToken");
                          _context144.next = 3;
                          return _this57.sdkInitializer.ensureInit();
                        case 3:
                          return _context144.abrupt("return", _this57.sdkInitializer.getInstance().user.getUserToken(e));
                        case 4:
                        case "end":
                          return _context144.stop();
                      }
                    }, _callee144);
                  }));
                  function getUserToken(_x78) {
                    return _getUserToken2.apply(this, arguments);
                  }
                  return getUserToken;
                }(),
                getXsollaUserToken: function () {
                  var _getXsollaUserToken2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee145(e) {
                    return _regeneratorRuntime().wrap(function _callee145$(_context145) {
                      while (1) switch (_context145.prev = _context145.next) {
                        case 0:
                          (0, i.showBetaWarning)("getXsollaUserToken");
                          _context145.next = 3;
                          return _this57.sdkInitializer.ensureInit();
                        case 3:
                          return _context145.abrupt("return", _this57.sdkInitializer.getInstance().user.getXsollaUserToken(e));
                        case 4:
                        case "end":
                          return _context145.stop();
                      }
                    }, _callee145);
                  }));
                  function getXsollaUserToken(_x79) {
                    return _getXsollaUserToken2.apply(this, arguments);
                  }
                  return getXsollaUserToken;
                }(),
                addScore: function () {
                  var _addScore = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee146(e, t) {
                    return _regeneratorRuntime().wrap(function _callee146$(_context146) {
                      while (1) switch (_context146.prev = _context146.next) {
                        case 0:
                          (0, i.showBetaWarning)("addScore");
                          _context146.next = 3;
                          return _this57.sdkInitializer.ensureInit();
                        case 3:
                          return _context146.abrupt("return", _this57.sdkInitializer.getInstance().user.addScore(e, t));
                        case 4:
                        case "end":
                          return _context146.stop();
                      }
                    }, _callee146);
                  }));
                  function addScore(_x80, _x81) {
                    return _addScore.apply(this, arguments);
                  }
                  return addScore;
                }(),
                addScoreEncrypted: function () {
                  var _addScoreEncrypted = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee147(e, t, n) {
                    return _regeneratorRuntime().wrap(function _callee147$(_context147) {
                      while (1) switch (_context147.prev = _context147.next) {
                        case 0:
                          (0, i.showBetaWarning)("addScoreEncrypted");
                          _context147.next = 3;
                          return _this57.sdkInitializer.ensureInit();
                        case 3:
                          return _context147.abrupt("return", _this57.sdkInitializer.getInstance().user.addScoreEncrypted(e, t, n));
                        case 4:
                        case "end":
                          return _context147.stop();
                      }
                    }, _callee147);
                  }));
                  function addScoreEncrypted(_x82, _x83, _x84) {
                    return _addScoreEncrypted.apply(this, arguments);
                  }
                  return addScoreEncrypted;
                }(),
                isUserAccountAvailable: function () {
                  var _isUserAccountAvailable = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee148(e) {
                    return _regeneratorRuntime().wrap(function _callee148$(_context148) {
                      while (1) switch (_context148.prev = _context148.next) {
                        case 0:
                          _context148.next = 2;
                          return _this57.sdkInitializer.ensureInit();
                        case 2:
                          return _context148.abrupt("return", _this57.sdkInitializer.getInstance().user.isUserAccountAvailable(e));
                        case 3:
                        case "end":
                          return _context148.stop();
                      }
                    }, _callee148);
                  }));
                  function isUserAccountAvailable(_x85) {
                    return _isUserAccountAvailable.apply(this, arguments);
                  }
                  return isUserAccountAvailable;
                }()
              };
            }
          }]);
          return _class13;
        }();
      },
      724: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.SDKInitializer = void 0;
        var i = r(n(273)),
          a = r(n(942)),
          s = r(n(799)),
          o = n(823),
          u = r(n(176)),
          l = r(n(983)),
          c = r(n(245)),
          h = n(719),
          d = n(412),
          f = r(n(767));
        t.SDKInitializer = /*#__PURE__*/function () {
          function _class14() {
            _classCallCheck(this, _class14);
            this.proxyInstance = new c["default"](this), this.initResolvers = [], this.crazyGamesCheckResolver = function () {}, this.isOnCrazyGames = !1, this.logger = new f["default"]("none"), this.initializeSDK();
          }
          _createClass(_class14, [{
            key: "isYandex",
            value: function () {
              var _isYandex = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee149() {
                return _regeneratorRuntime().wrap(function _callee149$(_context149) {
                  while (1) switch (_context149.prev = _context149.next) {
                    case 0:
                      _context149.prev = 0;
                      return _context149.abrupt("return", window.location.origin.endsWith("yandex.net") || "true" === (0, o.getQueryStringValue)("useYandexSdk"));
                    case 4:
                      _context149.prev = 4;
                      _context149.t0 = _context149["catch"](0);
                      return _context149.abrupt("return", !1);
                    case 7:
                    case "end":
                      return _context149.stop();
                  }
                }, _callee149, null, [[0, 4]]);
              }));
              function isYandex() {
                return _isYandex.apply(this, arguments);
              }
              return isYandex;
            }()
          }, {
            key: "isFacebook",
            value: function () {
              var _isFacebook = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee150() {
                return _regeneratorRuntime().wrap(function _callee150$(_context150) {
                  while (1) switch (_context150.prev = _context150.next) {
                    case 0:
                      _context150.prev = 0;
                      return _context150.abrupt("return", window.location.origin.endsWith("apps.fbsbx.com") || "true" === (0, o.getQueryStringValue)("useFacebookSdk"));
                    case 4:
                      _context150.prev = 4;
                      _context150.t0 = _context150["catch"](0);
                      return _context150.abrupt("return", !1);
                    case 7:
                    case "end":
                      return _context150.stop();
                  }
                }, _callee150, null, [[0, 4]]);
              }));
              function isFacebook() {
                return _isFacebook.apply(this, arguments);
              }
              return isFacebook;
            }()
          }, {
            key: "isLocalhost",
            value: function () {
              var _isLocalhost = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee151() {
                var e;
                return _regeneratorRuntime().wrap(function _callee151$(_context151) {
                  while (1) switch (_context151.prev = _context151.next) {
                    case 0:
                      if (!["http://localhost:4000/gameframe-unity56-standalone/", "http://localhost:4000/gameframe-unity56/", "http://localhost:4000/gameframe-standalone/", "http://localhost:4000/gameframe/"].some(function (e) {
                        return window.location.href.startsWith(e);
                      })) {
                        _context151.next = 2;
                        break;
                      }
                      return _context151.abrupt("return", !1);
                    case 2:
                      e = ["localhost", "127.0.0.1", "preview.construct.net"].includes(window.location.hostname) || "true" === (0, o.getQueryStringValue)("useLocalSdk");
                      _context151.t0 = e;
                      if (!_context151.t0) {
                        _context151.next = 7;
                        break;
                      }
                      _context151.next = 7;
                      return (0, h.wait)(500);
                    case 7:
                      return _context151.abrupt("return", e);
                    case 8:
                    case "end":
                      return _context151.stop();
                  }
                }, _callee151);
              }));
              function isLocalhost() {
                return _isLocalhost.apply(this, arguments);
              }
              return isLocalhost;
            }()
          }, {
            key: "isCrazyGames",
            value: function () {
              var _isCrazyGames = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee152() {
                var _this58 = this;
                var e, t;
                return _regeneratorRuntime().wrap(function _callee152$(_context152) {
                  while (1) switch (_context152.prev = _context152.next) {
                    case 0:
                      window.addEventListener("message", function (e) {
                        return _this58.crazyGamesGfCheckListener(e);
                      }, !1);
                      e = {
                        type: "checkCrazyGamesGF"
                      };
                      window.postMessage(e, "*"), window.parent.postMessage(e, "*"), window.parent.parent.postMessage(e, "*"), window.parent.parent.parent.postMessage(e, "*");
                      t = new Promise(function (e) {
                        _this58.crazyGamesCheckResolver = e;
                      });
                      _context152.next = 6;
                      return Promise.race([t, (0, h.wait)(3e3)]);
                    case 6:
                      window.removeEventListener("message", this.crazyGamesGfCheckListener);
                      return _context152.abrupt("return", this.isOnCrazyGames);
                    case 8:
                    case "end":
                      return _context152.stop();
                  }
                }, _callee152, this);
              }));
              function isCrazyGames() {
                return _isCrazyGames.apply(this, arguments);
              }
              return isCrazyGames;
            }()
          }, {
            key: "crazyGamesGfCheckListener",
            value: function crazyGamesGfCheckListener(e) {
              "crazyGamesGFConfirmation" === e.data.type && (this.isOnCrazyGames = !0, this.crazyGamesCheckResolver());
            }
          }, {
            key: "getProxy",
            value: function getProxy() {
              return this.proxyInstance;
            }
          }, {
            key: "getInstance",
            value: function getInstance() {
              return this.realInstance;
            }
          }, {
            key: "initializeSDK",
            value: function () {
              var _initializeSDK = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee153() {
                var _yield$Promise$all, _yield$Promise$all2, e, t, n, r, o;
                return _regeneratorRuntime().wrap(function _callee153$(_context153) {
                  while (1) switch (_context153.prev = _context153.next) {
                    case 0:
                      _context153.next = 2;
                      return Promise.all([this.isCrazyGames(), this.isLocalhost(), this.isFacebook(), this.isYandex()]);
                    case 2:
                      _yield$Promise$all = _context153.sent;
                      _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 4);
                      e = _yield$Promise$all2[0];
                      t = _yield$Promise$all2[1];
                      n = _yield$Promise$all2[2];
                      r = _yield$Promise$all2[3];
                      t ? (f["default"].forceEnable = !0, this.realInstance = new a["default"]()) : this.realInstance = e ? new i["default"]() : r ? new s["default"]() : n ? new l["default"]() : new u["default"]();
                      o = window.crazySdkInitOptions;
                      _context153.next = 12;
                      return this.realInstance.getEnvironment();
                    case 12:
                      d.SDK_VERSION;
                      this.proxyInstance.forwardInitCallbacks(this.realInstance), this.realInstance.init(o), this.onInitialized();
                    case 14:
                    case "end":
                      return _context153.stop();
                  }
                }, _callee153, this);
              }));
              function initializeSDK() {
                return _initializeSDK.apply(this, arguments);
              }
              return initializeSDK;
            }()
          }, {
            key: "onInitialized",
            value: function onInitialized() {
              this.logger.log("SDK initialized, forwarding ".concat(this.initResolvers.length, " cached calls")), this.initResolvers.length > 0 && (this.initResolvers.forEach(function (e) {
                return e();
              }), this.initResolvers = []);
            }
          }, {
            key: "ensureInit",
            value: function () {
              var _ensureInit3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee155() {
                var _this59 = this;
                return _regeneratorRuntime().wrap(function _callee155$(_context155) {
                  while (1) switch (_context155.prev = _context155.next) {
                    case 0:
                      return _context155.abrupt("return", this.realInstance ? Promise.resolve() : new Promise(function (e) {
                        _this59.initResolvers.push( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee154() {
                          return _regeneratorRuntime().wrap(function _callee154$(_context154) {
                            while (1) switch (_context154.prev = _context154.next) {
                              case 0:
                                e();
                              case 1:
                              case "end":
                                return _context154.stop();
                            }
                          }, _callee154);
                        })));
                      }));
                    case 1:
                    case "end":
                      return _context155.stop();
                  }
                }, _callee155, this);
              }));
              function ensureInit() {
                return _ensureInit3.apply(this, arguments);
              }
              return ensureInit;
            }()
          }]);
          return _class14;
        }();
      },
      769: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = n(871),
          s = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class15(e) {
            _classCallCheck(this, _class15);
            this.sdk = e, this.requestInProgress = !1, this.throttleMidroll = !1, this.throttleRewarded = !1, this.logger = new s["default"]("ad"), this._onRewardedCalled = !1;
          }
          _createClass(_class15, [{
            key: "requestAd",
            value: function () {
              var _requestAd6 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee156(e, t) {
                var _e6;
                return _regeneratorRuntime().wrap(function _callee156$(_context156) {
                  while (1) switch (_context156.prev = _context156.next) {
                    case 0:
                      if (this.logger.log("Requesting ".concat(e, " ad")), this.requestInProgress && (null == t ? void 0 : t.adError)) {
                        _e6 = "An ad request is already in progress";
                        (0, i.wrapUserFn)(t.adError)(_e6, {
                          reason: "other",
                          message: _e6
                        });
                      }
                      return _context156.abrupt("return", (this.requestInProgress = !0, "rewarded" === e ? this.requestRewardedAd(t) : this.requestMidrollAd(t)));
                    case 2:
                    case "end":
                      return _context156.stop();
                  }
                }, _callee156, this);
              }));
              function requestAd(_x86, _x87) {
                return _requestAd6.apply(this, arguments);
              }
              return requestAd;
            }()
          }, {
            key: "hasAdblock",
            value: function hasAdblock(e) {
              return (0, i.callbackWrapper)(function () {
                return Promise.resolve(!1);
              }, e);
            }
          }, {
            key: "handleAdError",
            value: function handleAdError(e, t) {
              this.requestInProgress = !1, (null == t ? void 0 : t.adError) ? (0, i.wrapUserFn)(t.adError)(e.toString(), {
                reason: "other",
                message: e.toString()
              }) : (null == t ? void 0 : t.adFinished) && (0, i.wrapUserFn)(t.adFinished)();
            }
          }, {
            key: "handleAdFinished",
            value: function handleAdFinished(e) {
              this.requestInProgress = !1, (null == e ? void 0 : e.adFinished) && (0, i.wrapUserFn)(e.adFinished)();
            }
          }, {
            key: "handleAdStarted",
            value: function handleAdStarted(e) {
              (null == e ? void 0 : e.adStarted) && (0, i.wrapUserFn)(null == e ? void 0 : e.adStarted)();
            }
          }, {
            key: "requestMidrollAd",
            value: function () {
              var _requestMidrollAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee157(e) {
                var _this60 = this;
                var t;
                return _regeneratorRuntime().wrap(function _callee157$(_context157) {
                  while (1) switch (_context157.prev = _context157.next) {
                    case 0:
                      _context157.next = 2;
                      return this.sdk.ensureInit();
                    case 2:
                      t = _context157.sent;
                      this.throttleMidroll ? this.handleAdError("Please wait ".concat(a.DEFAULT_MIN_TIME_BETWEEN_MIDROLL_MS / 1e3, " seconds between two midroll ads"), e) : t.adv.showFullscreenAdv({
                        callbacks: {
                          onOpen: function onOpen() {
                            _this60.throttleMidroll = !0, setTimeout(function () {
                              return _this60.throttleMidroll = !1;
                            }, a.DEFAULT_MIN_TIME_BETWEEN_MIDROLL_MS), _this60.handleAdStarted(e);
                          },
                          onClose: function onClose() {
                            _this60.handleAdFinished(e);
                          },
                          onError: function onError(t) {
                            _this60.handleAdError(t, e);
                          }
                        }
                      });
                    case 4:
                    case "end":
                      return _context157.stop();
                  }
                }, _callee157, this);
              }));
              function requestMidrollAd(_x88) {
                return _requestMidrollAd.apply(this, arguments);
              }
              return requestMidrollAd;
            }()
          }, {
            key: "requestRewardedAd",
            value: function () {
              var _requestRewardedAd = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee158(e) {
                var _this61 = this;
                var t;
                return _regeneratorRuntime().wrap(function _callee158$(_context158) {
                  while (1) switch (_context158.prev = _context158.next) {
                    case 0:
                      _context158.next = 2;
                      return this.sdk.ensureInit();
                    case 2:
                      t = _context158.sent;
                      this.throttleRewarded ? this.handleAdError("Please wait ".concat(a.DEFAULT_MIN_TIME_BETWEEN_REWARDED_MS / 1e3, " seconds between two rewarded ads"), e) : (this._onRewardedCalled = !1, t.adv.showRewardedVideo({
                        callbacks: {
                          onOpen: function onOpen() {
                            _this61.throttleRewarded = !0, setTimeout(function () {
                              return _this61.throttleRewarded = !1;
                            }, a.DEFAULT_MIN_TIME_BETWEEN_REWARDED_MS), _this61.handleAdStarted(e);
                          },
                          onRewarded: function onRewarded() {
                            _this61._onRewardedCalled || (_this61._onRewardedCalled = !0, _this61.handleAdFinished(e));
                          },
                          onClose: function onClose() {
                            _this61._onRewardedCalled || (_this61._onRewardedCalled = !0, _this61.handleAdFinished(e));
                          },
                          onError: function onError(t) {
                            _this61.handleAdError(t, e);
                          }
                        }
                      }));
                    case 4:
                    case "end":
                      return _context158.stop();
                  }
                }, _callee158, this);
              }));
              function requestRewardedAd(_x89) {
                return _requestRewardedAd.apply(this, arguments);
              }
              return requestRewardedAd;
            }()
          }]);
          return _class15;
        }();
      },
      799: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var i = n(823),
          a = n(871),
          s = r(n(769)),
          o = r(n(767));
        t["default"] = /*#__PURE__*/function () {
          function _class16() {
            _classCallCheck(this, _class16);
            this.initState = a.INIT_STATE.UNINITIALIZED, this.yandexPromise = null, this._ad = new s["default"](this), this.bannerLogger = new o["default"]("banner"), this.mainLogger = new o["default"]("none");
          }
          _createClass(_class16, [{
            key: "init",
            value: function init() {
              this.initState === a.INIT_STATE.UNINITIALIZED && this.installYandex();
            }
          }, {
            key: "addInitCallback",
            value: function () {
              var _addInitCallback3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee159(e) {
                var t;
                return _regeneratorRuntime().wrap(function _callee159$(_context159) {
                  while (1) switch (_context159.prev = _context159.next) {
                    case 0:
                      _context159.next = 2;
                      return this.ensureInit();
                    case 2:
                      e({
                        gameLink: "",
                        rafvertizingUrl: "",
                        useTestAds: !1,
                        systemInfo: {
                          countryCode: "",
                          browser: {
                            name: "",
                            version: ""
                          },
                          os: {
                            name: "",
                            version: ""
                          },
                          device: "desktop",
                          applicationType: "web"
                        },
                        gameId: "",
                        locale: (null === (t = this.yandexSDKObj) || void 0 === t ? void 0 : t.environment.i18n.lang) || "en-US",
                        userAccountAvailable: !1,
                        isQaTool: !1
                      });
                    case 3:
                    case "end":
                      return _context159.stop();
                  }
                }, _callee159, this);
              }));
              function addInitCallback(_x90) {
                return _addInitCallback3.apply(this, arguments);
              }
              return addInitCallback;
            }()
          }, {
            key: "isQaTool",
            value: function () {
              var _isQaTool6 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee161(e) {
                return _regeneratorRuntime().wrap(function _callee161$(_context161) {
                  while (1) switch (_context161.prev = _context161.next) {
                    case 0:
                      return _context161.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee160() {
                        return _regeneratorRuntime().wrap(function _callee160$(_context160) {
                          while (1) switch (_context160.prev = _context160.next) {
                            case 0:
                              return _context160.abrupt("return", !1);
                            case 1:
                            case "end":
                              return _context160.stop();
                          }
                        }, _callee160);
                      })), e));
                    case 1:
                    case "end":
                      return _context161.stop();
                  }
                }, _callee161);
              }));
              function isQaTool(_x91) {
                return _isQaTool6.apply(this, arguments);
              }
              return isQaTool;
            }()
          }, {
            key: "getEnvironment",
            value: function () {
              var _getEnvironment6 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee163(e) {
                return _regeneratorRuntime().wrap(function _callee163$(_context163) {
                  while (1) switch (_context163.prev = _context163.next) {
                    case 0:
                      return _context163.abrupt("return", (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee162() {
                        return _regeneratorRuntime().wrap(function _callee162$(_context162) {
                          while (1) switch (_context162.prev = _context162.next) {
                            case 0:
                              return _context162.abrupt("return", "yandex");
                            case 1:
                            case "end":
                              return _context162.stop();
                          }
                        }, _callee162);
                      })), e));
                    case 1:
                    case "end":
                      return _context163.stop();
                  }
                }, _callee163);
              }));
              function getEnvironment(_x92) {
                return _getEnvironment6.apply(this, arguments);
              }
              return getEnvironment;
            }()
          }, {
            key: "ad",
            get: function get() {
              return this._ad;
            }
          }, {
            key: "banner",
            get: function get() {
              var _this62 = this;
              return {
                requestBanner: function requestBanner(e, t) {
                  var n = "Responsive banner not supported with YandexSDK";
                  return _this62.bannerLogger.error(n), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee164() {
                    return _regeneratorRuntime().wrap(function _callee164$(_context164) {
                      while (1) switch (_context164.prev = _context164.next) {
                        case 0:
                          throw new Error(n);
                        case 1:
                        case "end":
                          return _context164.stop();
                      }
                    }, _callee164);
                  })), t);
                },
                requestResponsiveBanner: function requestResponsiveBanner(e, t) {
                  var n = "Responsive banner not supported with YandexSDK";
                  return _this62.bannerLogger.error(n), (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee165() {
                    return _regeneratorRuntime().wrap(function _callee165$(_context165) {
                      while (1) switch (_context165.prev = _context165.next) {
                        case 0:
                          throw new Error(n);
                        case 1:
                        case "end":
                          return _context165.stop();
                      }
                    }, _callee165);
                  })), t);
                },
                requestOverlayBanners: function requestOverlayBanners(e, t) {
                  throw new Error("Overlay banners not supported with Yandex");
                },
                clearBanner: function clearBanner(e) {
                  throw new Error("Clearing banners is supported with Yandex");
                },
                clearAllBanners: function clearAllBanners() {
                  throw new Error("Clearing banners is supported with Yandex");
                }
              };
            }
          }, {
            key: "game",
            get: function get() {
              return {
                happytime: function happytime(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Happytime is not supported with YandexSDK");
                  }, e);
                },
                gameplayStart: function gameplayStart(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Gameplay start is not supported with YandexSDK");
                  }, e);
                },
                gameplayStop: function gameplayStop(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Gameplay stop is not supported with YandexSDK");
                  }, e);
                },
                sdkGameLoadingStart: function sdkGameLoadingStart(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Game load start from SDK is not supported with YandexSDK");
                  }, e);
                },
                sdkGameLoadingStop: function sdkGameLoadingStop(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Game load stop from SDK is not supported with YandexSDK");
                  }, e);
                },
                inviteLink: function inviteLink(e, t) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Invite link is not supported with YandexSDK");
                  }, t);
                },
                showInviteButton: function showInviteButton(e, t) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Invite link is not supported with YandexSDK");
                  }, t);
                },
                hideInviteButton: function hideInviteButton() {
                  throw new a.SDKError("Invite button is not supported with YandexSDK");
                },
                setScreenshotHandlerAsync: function () {
                  var _setScreenshotHandlerAsync6 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee166(e) {
                    return _regeneratorRuntime().wrap(function _callee166$(_context166) {
                      while (1) switch (_context166.prev = _context166.next) {
                        case 0:
                          return _context166.abrupt("return", function () {});
                        case 1:
                        case "end":
                          return _context166.stop();
                      }
                    }, _callee166);
                  }));
                  function setScreenshotHandlerAsync(_x93) {
                    return _setScreenshotHandlerAsync6.apply(this, arguments);
                  }
                  return setScreenshotHandlerAsync;
                }(),
                setScreenshotHandler: function setScreenshotHandler(e) {
                  return function () {};
                },
                getInviteParam: function getInviteParam(e, t) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("Invite link is not supported with YandexSDK");
                  }, t);
                }
              };
            }
          }, {
            key: "user",
            get: function get() {
              return {
                getUser: function getUser(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No user available with Yandex");
                  }, e);
                },
                getSystemInfo: function getSystemInfo(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No system info available with Yandex");
                  }, e);
                },
                showAuthPrompt: function showAuthPrompt(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No user available with Yandex");
                  }, e);
                },
                showAccountLinkPrompt: function showAccountLinkPrompt(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No account linking available with Yandex");
                  }, e);
                },
                getUserToken: function getUserToken(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No user token available with Yandex.");
                  }, e);
                },
                getXsollaUserToken: function getXsollaUserToken(e) {
                  return (0, i.callbackWrapper)(function () {
                    throw new a.SDKError("No Xsolla user token available with Yandex.");
                  }, e);
                },
                addScore: function addScore(e, t) {
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee167() {
                    return _regeneratorRuntime().wrap(function _callee167$(_context167) {
                      while (1) switch (_context167.prev = _context167.next) {
                        case 0:
                          throw new a.SDKError("Game score is not supported with Yandex");
                        case 1:
                        case "end":
                          return _context167.stop();
                      }
                    }, _callee167);
                  })), t);
                },
                addScoreEncrypted: function addScoreEncrypted(e, t, n) {
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee168() {
                    return _regeneratorRuntime().wrap(function _callee168$(_context168) {
                      while (1) switch (_context168.prev = _context168.next) {
                        case 0:
                          throw new a.SDKError("Game score is not supported with Yandex");
                        case 1:
                        case "end":
                          return _context168.stop();
                      }
                    }, _callee168);
                  })), n);
                },
                addAuthListener: function addAuthListener(e) {},
                removeAuthListener: function removeAuthListener(e) {},
                isUserAccountAvailable: function isUserAccountAvailable(e) {
                  return (0, i.callbackWrapper)( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee169() {
                    return _regeneratorRuntime().wrap(function _callee169$(_context169) {
                      while (1) switch (_context169.prev = _context169.next) {
                        case 0:
                          return _context169.abrupt("return", !1);
                        case 1:
                        case "end":
                          return _context169.stop();
                      }
                    }, _callee169);
                  })), e);
                }
              };
            }
          }, {
            key: "syncUnityGameData",
            value: function syncUnityGameData(e) {
              return (0, i.callbackWrapper)(function () {
                throw new a.SDKError("syncUnityGameData is not supported with YandexSDK");
              }, e);
            }
          }, {
            key: "ensureInit",
            value: function () {
              var _ensureInit4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee170() {
                return _regeneratorRuntime().wrap(function _callee170$(_context170) {
                  while (1) switch (_context170.prev = _context170.next) {
                    case 0:
                      if (!this.yandexSDKObj) {
                        _context170.next = 4;
                        break;
                      }
                      _context170.t0 = this.yandexSDKObj;
                      _context170.next = 13;
                      break;
                    case 4:
                      if (!(this.initState !== a.INIT_STATE.UNINITIALIZED && this.yandexPromise)) {
                        _context170.next = 11;
                        break;
                      }
                      _context170.next = 7;
                      return this.yandexPromise;
                    case 7:
                      this.yandexSDKObj = _context170.sent;
                      _context170.t1 = this.yandexSDKObj;
                      _context170.next = 12;
                      break;
                    case 11:
                      _context170.t1 = this.installYandex();
                    case 12:
                      _context170.t0 = _context170.t1;
                    case 13:
                      return _context170.abrupt("return", _context170.t0);
                    case 14:
                    case "end":
                      return _context170.stop();
                  }
                }, _callee170, this);
              }));
              function ensureInit() {
                return _ensureInit4.apply(this, arguments);
              }
              return ensureInit;
            }()
          }, {
            key: "installYandex",
            value: function () {
              var _installYandex = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee171() {
                var e, t;
                return _regeneratorRuntime().wrap(function _callee171$(_context171) {
                  while (1) switch (_context171.prev = _context171.next) {
                    case 0:
                      this.mainLogger.log("Initializing");
                      this.initState = a.INIT_STATE.REQUESTED;
                      _context171.next = 4;
                      return (0, i.loadScript)("https://yandex.ru/games/sdk/v2");
                    case 4:
                      e = window.YaGames.init();
                      this.yandexPromise = e;
                      _context171.next = 8;
                      return Promise.race([e, new Promise(function (e, t) {
                        setTimeout(function () {
                          t("Yandex SDK was unable to init within the timeout");
                        }, 5e3);
                      })]);
                    case 8:
                      t = _context171.sent;
                      return _context171.abrupt("return", (this.yandexSDKObj = t, this.mainLogger.log("Yandex SDK initialized"), this.initState = a.INIT_STATE.INITIALIZED, t));
                    case 10:
                    case "end":
                      return _context171.stop();
                  }
                }, _callee171, this);
              }));
              function installYandex() {
                return _installYandex.apply(this, arguments);
              }
              return installYandex;
            }()
          }]);
          return _class16;
        }();
      },
      871: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.DEFAULT_MIN_TIME_BETWEEN_REWARDED_MS = t.DEFAULT_MIN_TIME_BETWEEN_MIDROLL_MS = t.INIT_STATE = t.SDKError = void 0;
        var n = /*#__PURE__*/function (_Error) {
          _inherits(n, _Error);
          var _super = _createSuper(n);
          function n() {
            _classCallCheck(this, n);
            return _super.apply(this, arguments);
          }
          return _createClass(n);
        }( /*#__PURE__*/_wrapNativeSuper(Error));
        var r;
        t.SDKError = n, function (e) {
          e[e.UNINITIALIZED = 0] = "UNINITIALIZED", e[e.REQUESTED = 1] = "REQUESTED", e[e.INITIALIZED = 2] = "INITIALIZED";
        }(r || (t.INIT_STATE = r = {})), t.DEFAULT_MIN_TIME_BETWEEN_MIDROLL_MS = 18e4, t.DEFAULT_MIN_TIME_BETWEEN_REWARDED_MS = 5e3;
      },
      81: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.ContainerIdToInnerId = t.BannerError = void 0, t.getBannerContainer = /*#__PURE__*/function () {
          var _ref88 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee172(e, n) {
            var r, i, s, u, _t4;
            return _regeneratorRuntime().wrap(function _callee172$(_context172) {
              while (1) switch (_context172.prev = _context172.next) {
                case 0:
                  if (e) {
                    _context172.next = 2;
                    break;
                  }
                  throw new o("Container id not specified");
                case 2:
                  _context172.next = 4;
                  return (0, a.getContainerInfo)(e);
                case 4:
                  i = _context172.sent;
                  s = i.visibleState;
                  if (!n) {
                    _context172.next = 11;
                    break;
                  }
                  if (!("notCreated" === s)) {
                    _context172.next = 9;
                    break;
                  }
                  throw new o("Container is not present on the page");
                case 9:
                  if (!("notVisible" === s)) {
                    _context172.next = 11;
                    break;
                  }
                  throw new o("Container is not entirely visible on the page");
                case 11:
                  u = (0, t.ContainerIdToInnerId)(e);
                  if (!document.getElementById(u)) {
                    _t4 = document.createElement("div");
                    _t4.id = u, _t4.classList.add("crazygames-banner-container"), null === (r = document.getElementById(e)) || void 0 === r || r.append(_t4);
                  }
                  return _context172.abrupt("return", {
                    mainContainerId: e,
                    innerContainerId: u,
                    containerInfo: i
                  });
                case 14:
                case "end":
                  return _context172.stop();
              }
            }, _callee172);
          }));
          return function (_x94, _x95) {
            return _ref88.apply(this, arguments);
          };
        }(), t.requestInGameBanner = /*#__PURE__*/function () {
          var _ref89 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee173(e) {
            var _window, t, _e7;
            return _regeneratorRuntime().wrap(function _callee173$(_context173) {
              while (1) switch (_context173.prev = _context173.next) {
                case 0:
                  _window = window, t = _window.CrazygamesAds;
                  if (!(s.verbose("Requesting banner to CrazyAds", e), !t)) {
                    _context173.next = 4;
                    break;
                  }
                  _e7 = "CrazygamesAds not found, maybe using an adblocker.";
                  throw s.verbose(_e7), new Error(_e7);
                case 4:
                  return _context173.abrupt("return", t.requestAds(e.request, e.options));
                case 5:
                case "end":
                  return _context173.stop();
              }
            }, _callee173);
          }));
          return function (_x96) {
            return _ref89.apply(this, arguments);
          };
        }(), t.getBannerSizeAsText = function (e) {
          return "".concat(e.width, "x").concat(e.height);
        };
        var i = r(n(767)),
          a = n(492),
          s = new i["default"]("banner");
        var o = /*#__PURE__*/function (_Error2) {
          _inherits(o, _Error2);
          var _super2 = _createSuper(o);
          function o() {
            _classCallCheck(this, o);
            return _super2.apply(this, arguments);
          }
          return _createClass(o);
        }( /*#__PURE__*/_wrapNativeSuper(Error));
        t.BannerError = o, t.ContainerIdToInnerId = function (e) {
          return "".concat(e, "-crazygames-inner");
        };
      },
      951: function _(e, t, n) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.loadAdsIfNeeded = function (e) {
          return window.CrazygamesAds ? Promise.resolve() : function (e) {
            return i || (i = (0, r.loadScript)(e).then(function () {
              window.CrazygamesAds.initAds({
                analyticsEventHandler: function analyticsEventHandler() {}
              });
            }), i);
          }(e);
        };
        var r = n(823);
        var i;
      },
      314: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.renderFakeBanner = function (e) {
          s.log("Rendering fake banner", e);
          var t = document.getElementById(e.id);
          if (!t) return;
          var n = e.width,
            r = e.height;
          if (e.isResponsive) {
            var _e8 = (0, i["default"])(u).find(function (e) {
              return n >= e.width && r >= e.height;
            });
            if (!_e8) throw new a.BannerError("No available banner size has been found for container ".concat(t.id));
            n = _e8.width, r = _e8.height;
          }
          t.innerHTML = "";
          var l = document.createElement("img");
          l.setAttribute("src", "".concat(o).concat(n, "x").concat(r, ".png")), l.setAttribute("width", "".concat(n, "px")), l.setAttribute("height", "".concat(r, "px")), t.appendChild(l), t.style.backgroundColor = "rgb(191, 173, 255, 0.25)";
        };
        var i = r(n(198)),
          a = n(81),
          s = new (r(n(767))["default"])("banner"),
          o = "https://images.crazygames.com/crazygames-sdk/",
          u = [{
            width: 970,
            height: 90
          }, {
            width: 320,
            height: 50
          }, {
            width: 160,
            height: 600
          }, {
            width: 336,
            height: 280
          }, {
            width: 728,
            height: 90
          }, {
            width: 300,
            height: 600
          }, {
            width: 468,
            height: 60
          }, {
            width: 970,
            height: 250
          }, {
            width: 300,
            height: 250
          }, {
            width: 250,
            height: 250
          }, {
            width: 120,
            height: 600
          }];
      },
      414: function _(e, t, n) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.OverlayBanner = void 0;
        var r = n(486);
        t.OverlayBanner = /*#__PURE__*/function () {
          function _class17(e, t, n, i) {
            var _this63 = this;
            _classCallCheck(this, _class17);
            this.onWindowResize = function () {
              _this63.setContainerPosition();
            }, this.containerElement = document.createElement("div"), this.containerId = "overlay-banner-" + e.id, this.containerElement.id = this.containerId, this.bannerRequest = e, this.containerElement.style.position = "absolute", this.containerElement.style.transformOrigin = "top left", this.containerElement.style.userSelect = "none";
            var a = document.getElementById("gfMainContainer");
            a ? a.appendChild(this.containerElement) : document.body.appendChild(this.containerElement);
            var s = e.size.split("x");
            this.onScreenSize = {
              width: parseInt(s[0]),
              height: parseInt(s[1])
            }, this.bannerModule = n, this.callback = i, this.disableBannerCheck = t, this.debouncedWindowResize = (0, r.debounce)(this.onWindowResize, 200), window.addEventListener("resize", this.debouncedWindowResize), this.renderBanner();
          }
          _createClass(_class17, [{
            key: "isVisible",
            value: function isVisible() {
              var e = this.computeOverlay();
              if (this.disableBannerCheck) return !0;
              var t = e.left + e.width * e.scale,
                n = e.top + e.height * e.scale,
                r = this.getGameContainerDimensions();
              return !(e.top < -4 || e.left < -4 || t > window.innerWidth + 4 || n > r.height + 4);
            }
          }, {
            key: "computeOverlay",
            value: function computeOverlay() {
              var e = this.getScale(),
                t = this.getOnScreenPosition();
              return {
                width: this.onScreenSize.width,
                height: this.onScreenSize.height,
                top: t.y,
                left: t.x,
                scale: e
              };
            }
          }, {
            key: "getGameContainerDimensions",
            value: function getGameContainerDimensions() {
              var e = document.getElementById("game-container");
              return e ? {
                width: e.clientWidth,
                height: e.clientHeight
              } : {
                width: window.innerWidth,
                height: window.innerHeight
              };
            }
          }, {
            key: "getScale",
            value: function getScale() {
              return this.getGameContainerDimensions().width / 922;
            }
          }, {
            key: "getOnScreenPosition",
            value: function getOnScreenPosition() {
              var e = this.getGameContainerDimensions(),
                t = this.bannerRequest.anchor.x * e.width,
                n = (1 - this.bannerRequest.anchor.y) * e.height,
                r = this.getScale(),
                i = this.onScreenSize,
                a = i.width * r,
                s = i.height * r,
                o = this.bannerRequest.pivot || {
                  x: .5,
                  y: .5
                };
              return {
                x: t + this.bannerRequest.position.x * r - a * o.x,
                y: n - this.bannerRequest.position.y * r - s * (1 - o.y)
              };
            }
          }, {
            key: "setContainerPosition",
            value: function setContainerPosition() {
              var e = this.computeOverlay();
              this.containerElement.style.width = "".concat(e.width, "px"), this.containerElement.style.height = "".concat(e.height, "px"), this.containerElement.style.top = "".concat(e.top, "px"), this.containerElement.style.left = "".concat(e.left, "px"), this.containerElement.style.transform = "scale(".concat(e.scale, ")"), this.containerElement.style.display = "block";
            }
          }, {
            key: "renderBanner",
            value: function renderBanner() {
              var _this64 = this;
              if (this.setContainerPosition(), !this.isVisible()) return this.callback(this.bannerRequest.id, "bannerError", "bannerNotEntirelyVisible"), void (this.containerElement.style.display = "none");
              this.bannerModule.requestBanner(_objectSpread({
                id: this.containerId
              }, this.onScreenSize), function (e, t) {
                e ? _this64.callback(_this64.bannerRequest.id, "bannerError", e) : _this64.callback(_this64.bannerRequest.id, "bannerRendered");
              });
            }
          }, {
            key: "destroy",
            value: function destroy() {
              this.containerElement && this.containerElement.remove(), window.removeEventListener("resize", this.debouncedWindowResize);
            }
          }]);
          return _class17;
        }();
      },
      767: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        });
        var n = "border-radius: 3px; padding: 0px 4px; color: white;";
        var r = /*#__PURE__*/function () {
          function r(e) {
            _classCallCheck(this, r);
            this.badge = e, this.debugFlagPresent = window.location.href.includes("sdk_debug=true");
          }
          _createClass(r, [{
            key: "isEnabled",
            value: function isEnabled() {
              return this.debugFlagPresent || r.forceEnable;
            }
          }, {
            key: "log",
            value: function log(e) {
              if (!this.isEnabled()) return;
              if (!this.isEnabled()) return;
              if ("none" === this.badge) return;
              var _r2 = [];
              switch (this.badge) {
                case "game":
                  _r2 = ["%cGAME", "background-color: #d48f06; ".concat(n)];
                  break;
                case "user":
                  _r2 = ["%cUSER", "background-color: #3498DB; ".concat(n)];
                  break;
                case "ad":
                  _r2 = ["%cAD", "background-color: #008A00; ".concat(n)];
                  break;
                case "banner":
                  _r2 = ["%cBANNER", "background-color: #00ABA9; ".concat(n)];
              }
            }
          }, {
            key: "verbose",
            value: function verbose(e) {}
          }, {
            key: "error",
            value: function error(e) {}
          }]);
          return r;
        }();
        r.forceEnable = !1, t["default"] = r;
      },
      492: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.getContainerInfo = /*#__PURE__*/function () {
          var _ref90 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee175(e) {
            var t;
            return _regeneratorRuntime().wrap(function _callee175$(_context175) {
              while (1) switch (_context175.prev = _context175.next) {
                case 0:
                  t = document.getElementById(e);
                  return _context175.abrupt("return", t ? function () {
                    var _ref91 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee174(e) {
                      return _regeneratorRuntime().wrap(function _callee174$(_context174) {
                        while (1) switch (_context174.prev = _context174.next) {
                          case 0:
                            return _context174.abrupt("return", new Promise(function (t) {
                              var r = new IntersectionObserver(function (_ref92) {
                                var _ref93 = _slicedToArray(_ref92, 1),
                                  e = _ref93[0];
                                var i = e.intersectionRatio > n;
                                t({
                                  visibleState: i ? "visible" : "notVisible",
                                  size: {
                                    width: Math.ceil(e.boundingClientRect.width),
                                    height: Math.ceil(e.boundingClientRect.height)
                                  }
                                }), r.disconnect();
                              });
                              r.observe(e);
                            }));
                          case 1:
                          case "end":
                            return _context174.stop();
                        }
                      }, _callee174);
                    }));
                    return function (_x98) {
                      return _ref91.apply(this, arguments);
                    };
                  }()(t) : {
                    visibleState: "notCreated",
                    size: {
                      width: 0,
                      height: 0
                    }
                  });
                case 2:
                case "end":
                  return _context175.stop();
              }
            }, _callee175);
          }));
          return function (_x97) {
            return _ref90.apply(this, arguments);
          };
        }();
        var n = .95;
      },
      823: function _(e, t, n) {
        "use strict";

        var r = this && this.__importDefault || function (e) {
          return e && e.__esModule ? e : {
            "default": e
          };
        };
        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.getQueryStringValue = function (e) {
          return decodeURIComponent(window.location.search.replace(new RegExp("^(?:.*[&\\?]" + encodeURIComponent(e).replace(/[\.\+\*]/g, "\\$&") + "(?:\\=([^&]*))?)?.*$", "i"), "$1"));
        }, t.addStyle = function (e) {
          var t = document.createElement("style");
          t.textContent = e, document.head.append(t);
        }, t.loadScript = function (e) {
          return new Promise(function (t, n) {
            var r = document.createElement("script");
            r.onload = function () {
              return t();
            }, r.onerror = function (e) {
              return n(e);
            }, r.src = e, r.async = !0, document.head.appendChild(r);
          });
        }, t.callbackWrapper = /*#__PURE__*/function () {
          var _ref94 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee177(e, t) {
            return _regeneratorRuntime().wrap(function _callee177$(_context177) {
              while (1) switch (_context177.prev = _context177.next) {
                case 0:
                  return _context177.abrupt("return", new Promise( /*#__PURE__*/function () {
                    var _ref95 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee176(n, r) {
                      var _r3;
                      return _regeneratorRuntime().wrap(function _callee176$(_context176) {
                        while (1) switch (_context176.prev = _context176.next) {
                          case 0:
                            _context176.prev = 0;
                            _context176.next = 3;
                            return e();
                          case 3:
                            _r3 = _context176.sent;
                            t && a(t)(void 0, _r3), n(_r3);
                            _context176.next = 10;
                            break;
                          case 7:
                            _context176.prev = 7;
                            _context176.t0 = _context176["catch"](0);
                            i.error(_context176.t0), t ? (a(t)(_context176.t0.message || _context176.t0.toString(), void 0), n()) : r(_context176.t0.message || _context176.t0.toString());
                          case 10:
                          case "end":
                            return _context176.stop();
                        }
                      }, _callee176, null, [[0, 7]]);
                    }));
                    return function (_x101, _x102) {
                      return _ref95.apply(this, arguments);
                    };
                  }()));
                case 1:
                case "end":
                  return _context177.stop();
              }
            }, _callee177);
          }));
          return function (_x99, _x100) {
            return _ref94.apply(this, arguments);
          };
        }(), t.wrapUserFn = a;
        var i = new (r(n(767))["default"])("none");
        function a(e) {
          return function () {
            try {
              e.apply(void 0, arguments);
            } catch (e) {}
          };
        }
      },
      659: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.generateInviteLink = function (e, t) {
          if (!t) return "An error happened when generating invite link";
          var n = new URL(t),
            r = n.searchParams;
          return r.set("czy_invite", "true"), r.set("utm_source", "invite"), Object.keys(e).forEach(function (t) {
            r.set(t, e[t]);
          }), n.toString();
        };
      },
      514: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.throttledMethod = void 0, t.throttledMethod = function (e, t) {
          var n = 0;
          return function () {
            var i = new Date().getTime();
            return i - n > t ? (n = i, e.apply(void 0, arguments)) : void 0;
          };
        };
      },
      719: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.wait = function (e) {
          return new Promise(function (t) {
            return setTimeout(t, e);
          });
        };
      },
      286: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.showBetaWarning = function (e) {
          n.includes(e) || (n.push(e), ["getUser", "showAuthPrompt"].includes(e));
        };
        var n = [];
      },
      412: function _(e, t) {
        "use strict";

        Object.defineProperty(t, "__esModule", {
          value: !0
        }), t.SDK_VERSION = void 0, t.SDK_VERSION = "2.9.0";
      }
    },
    t = {};
  function n(r) {
    var i = t[r];
    if (void 0 !== i) return i.exports;
    var a = t[r] = {
      id: r,
      loaded: !1,
      exports: {}
    };
    return e[r].call(a.exports, a, a.exports, n), a.loaded = !0, a.exports;
  }
  n.g = function () {
    if ("object" == (typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis))) return globalThis;
    try {
      return this || new Function("return this")();
    } catch (e) {
      if ("object" == (typeof window === "undefined" ? "undefined" : _typeof(window))) return window;
    }
  }(), n.nmd = function (e) {
    return e.paths = [], e.children || (e.children = []), e;
  }, function () {
    "use strict";

    var e = n(823),
      t = new (n(724).SDKInitializer)().getProxy();
    t.init(window.crazySdkInitOptions), window.CrazyGames = {
      SDK: t
    }, (0, e.addStyle)("\n.crazygames-banner-container {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n}\n");
  }();
})();