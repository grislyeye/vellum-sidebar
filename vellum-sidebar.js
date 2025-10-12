"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __decorateClass = (decorators, target, key, kind) => {
    var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
    for (var i6 = decorators.length - 1, decorator; i6 >= 0; i6--)
      if (decorator = decorators[i6])
        result = (kind ? decorator(target, key, result) : decorator(result)) || result;
    if (kind && result) __defProp(target, key, result);
    return result;
  };

  // node_modules/@lit/reactive-element/css-tag.js
  var t = globalThis;
  var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
  var s = Symbol();
  var o = /* @__PURE__ */ new WeakMap();
  var n = class {
    constructor(t6, e7, o7) {
      if (this._$cssResult$ = true, o7 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
      this.cssText = t6, this.t = e7;
    }
    get styleSheet() {
      let t6 = this.o;
      const s4 = this.t;
      if (e && void 0 === t6) {
        const e7 = void 0 !== s4 && 1 === s4.length;
        e7 && (t6 = o.get(s4)), void 0 === t6 && ((this.o = t6 = new CSSStyleSheet()).replaceSync(this.cssText), e7 && o.set(s4, t6));
      }
      return t6;
    }
    toString() {
      return this.cssText;
    }
  };
  var r = (t6) => new n("string" == typeof t6 ? t6 : t6 + "", void 0, s);
  var i = (t6, ...e7) => {
    const o7 = 1 === t6.length ? t6[0] : e7.reduce(((e8, s4, o8) => e8 + ((t7) => {
      if (true === t7._$cssResult$) return t7.cssText;
      if ("number" == typeof t7) return t7;
      throw Error("Value passed to 'css' function must be a 'css' function result: " + t7 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
    })(s4) + t6[o8 + 1]), t6[0]);
    return new n(o7, t6, s);
  };
  var S = (s4, o7) => {
    if (e) s4.adoptedStyleSheets = o7.map(((t6) => t6 instanceof CSSStyleSheet ? t6 : t6.styleSheet));
    else for (const e7 of o7) {
      const o8 = document.createElement("style"), n5 = t.litNonce;
      void 0 !== n5 && o8.setAttribute("nonce", n5), o8.textContent = e7.cssText, s4.appendChild(o8);
    }
  };
  var c = e ? (t6) => t6 : (t6) => t6 instanceof CSSStyleSheet ? ((t7) => {
    let e7 = "";
    for (const s4 of t7.cssRules) e7 += s4.cssText;
    return r(e7);
  })(t6) : t6;

  // node_modules/@lit/reactive-element/reactive-element.js
  var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
  var a = globalThis;
  var c2 = a.trustedTypes;
  var l = c2 ? c2.emptyScript : "";
  var p = a.reactiveElementPolyfillSupport;
  var d = (t6, s4) => t6;
  var u = { toAttribute(t6, s4) {
    switch (s4) {
      case Boolean:
        t6 = t6 ? l : null;
        break;
      case Object:
      case Array:
        t6 = null == t6 ? t6 : JSON.stringify(t6);
    }
    return t6;
  }, fromAttribute(t6, s4) {
    let i6 = t6;
    switch (s4) {
      case Boolean:
        i6 = null !== t6;
        break;
      case Number:
        i6 = null === t6 ? null : Number(t6);
        break;
      case Object:
      case Array:
        try {
          i6 = JSON.parse(t6);
        } catch (t7) {
          i6 = null;
        }
    }
    return i6;
  } };
  var f = (t6, s4) => !i2(t6, s4);
  var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
  Symbol.metadata ??= Symbol("metadata"), a.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
  var y = class extends HTMLElement {
    static addInitializer(t6) {
      this._$Ei(), (this.l ??= []).push(t6);
    }
    static get observedAttributes() {
      return this.finalize(), this._$Eh && [...this._$Eh.keys()];
    }
    static createProperty(t6, s4 = b) {
      if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t6) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t6, s4), !s4.noAccessor) {
        const i6 = Symbol(), h3 = this.getPropertyDescriptor(t6, i6, s4);
        void 0 !== h3 && e2(this.prototype, t6, h3);
      }
    }
    static getPropertyDescriptor(t6, s4, i6) {
      const { get: e7, set: r4 } = h(this.prototype, t6) ?? { get() {
        return this[s4];
      }, set(t7) {
        this[s4] = t7;
      } };
      return { get: e7, set(s5) {
        const h3 = e7?.call(this);
        r4?.call(this, s5), this.requestUpdate(t6, h3, i6);
      }, configurable: true, enumerable: true };
    }
    static getPropertyOptions(t6) {
      return this.elementProperties.get(t6) ?? b;
    }
    static _$Ei() {
      if (this.hasOwnProperty(d("elementProperties"))) return;
      const t6 = n2(this);
      t6.finalize(), void 0 !== t6.l && (this.l = [...t6.l]), this.elementProperties = new Map(t6.elementProperties);
    }
    static finalize() {
      if (this.hasOwnProperty(d("finalized"))) return;
      if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
        const t7 = this.properties, s4 = [...r2(t7), ...o2(t7)];
        for (const i6 of s4) this.createProperty(i6, t7[i6]);
      }
      const t6 = this[Symbol.metadata];
      if (null !== t6) {
        const s4 = litPropertyMetadata.get(t6);
        if (void 0 !== s4) for (const [t7, i6] of s4) this.elementProperties.set(t7, i6);
      }
      this._$Eh = /* @__PURE__ */ new Map();
      for (const [t7, s4] of this.elementProperties) {
        const i6 = this._$Eu(t7, s4);
        void 0 !== i6 && this._$Eh.set(i6, t7);
      }
      this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(s4) {
      const i6 = [];
      if (Array.isArray(s4)) {
        const e7 = new Set(s4.flat(1 / 0).reverse());
        for (const s5 of e7) i6.unshift(c(s5));
      } else void 0 !== s4 && i6.push(c(s4));
      return i6;
    }
    static _$Eu(t6, s4) {
      const i6 = s4.attribute;
      return false === i6 ? void 0 : "string" == typeof i6 ? i6 : "string" == typeof t6 ? t6.toLowerCase() : void 0;
    }
    constructor() {
      super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
    }
    _$Ev() {
      this._$ES = new Promise(((t6) => this.enableUpdating = t6)), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach(((t6) => t6(this)));
    }
    addController(t6) {
      (this._$EO ??= /* @__PURE__ */ new Set()).add(t6), void 0 !== this.renderRoot && this.isConnected && t6.hostConnected?.();
    }
    removeController(t6) {
      this._$EO?.delete(t6);
    }
    _$E_() {
      const t6 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
      for (const i6 of s4.keys()) this.hasOwnProperty(i6) && (t6.set(i6, this[i6]), delete this[i6]);
      t6.size > 0 && (this._$Ep = t6);
    }
    createRenderRoot() {
      const t6 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
      return S(t6, this.constructor.elementStyles), t6;
    }
    connectedCallback() {
      this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach(((t6) => t6.hostConnected?.()));
    }
    enableUpdating(t6) {
    }
    disconnectedCallback() {
      this._$EO?.forEach(((t6) => t6.hostDisconnected?.()));
    }
    attributeChangedCallback(t6, s4, i6) {
      this._$AK(t6, i6);
    }
    _$ET(t6, s4) {
      const i6 = this.constructor.elementProperties.get(t6), e7 = this.constructor._$Eu(t6, i6);
      if (void 0 !== e7 && true === i6.reflect) {
        const h3 = (void 0 !== i6.converter?.toAttribute ? i6.converter : u).toAttribute(s4, i6.type);
        this._$Em = t6, null == h3 ? this.removeAttribute(e7) : this.setAttribute(e7, h3), this._$Em = null;
      }
    }
    _$AK(t6, s4) {
      const i6 = this.constructor, e7 = i6._$Eh.get(t6);
      if (void 0 !== e7 && this._$Em !== e7) {
        const t7 = i6.getPropertyOptions(e7), h3 = "function" == typeof t7.converter ? { fromAttribute: t7.converter } : void 0 !== t7.converter?.fromAttribute ? t7.converter : u;
        this._$Em = e7;
        const r4 = h3.fromAttribute(s4, t7.type);
        this[e7] = r4 ?? this._$Ej?.get(e7) ?? r4, this._$Em = null;
      }
    }
    requestUpdate(t6, s4, i6) {
      if (void 0 !== t6) {
        const e7 = this.constructor, h3 = this[t6];
        if (i6 ??= e7.getPropertyOptions(t6), !((i6.hasChanged ?? f)(h3, s4) || i6.useDefault && i6.reflect && h3 === this._$Ej?.get(t6) && !this.hasAttribute(e7._$Eu(t6, i6)))) return;
        this.C(t6, s4, i6);
      }
      false === this.isUpdatePending && (this._$ES = this._$EP());
    }
    C(t6, s4, { useDefault: i6, reflect: e7, wrapped: h3 }, r4) {
      i6 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t6) && (this._$Ej.set(t6, r4 ?? s4 ?? this[t6]), true !== h3 || void 0 !== r4) || (this._$AL.has(t6) || (this.hasUpdated || i6 || (s4 = void 0), this._$AL.set(t6, s4)), true === e7 && this._$Em !== t6 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t6));
    }
    async _$EP() {
      this.isUpdatePending = true;
      try {
        await this._$ES;
      } catch (t7) {
        Promise.reject(t7);
      }
      const t6 = this.scheduleUpdate();
      return null != t6 && await t6, !this.isUpdatePending;
    }
    scheduleUpdate() {
      return this.performUpdate();
    }
    performUpdate() {
      if (!this.isUpdatePending) return;
      if (!this.hasUpdated) {
        if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
          for (const [t8, s5] of this._$Ep) this[t8] = s5;
          this._$Ep = void 0;
        }
        const t7 = this.constructor.elementProperties;
        if (t7.size > 0) for (const [s5, i6] of t7) {
          const { wrapped: t8 } = i6, e7 = this[s5];
          true !== t8 || this._$AL.has(s5) || void 0 === e7 || this.C(s5, void 0, i6, e7);
        }
      }
      let t6 = false;
      const s4 = this._$AL;
      try {
        t6 = this.shouldUpdate(s4), t6 ? (this.willUpdate(s4), this._$EO?.forEach(((t7) => t7.hostUpdate?.())), this.update(s4)) : this._$EM();
      } catch (s5) {
        throw t6 = false, this._$EM(), s5;
      }
      t6 && this._$AE(s4);
    }
    willUpdate(t6) {
    }
    _$AE(t6) {
      this._$EO?.forEach(((t7) => t7.hostUpdated?.())), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t6)), this.updated(t6);
    }
    _$EM() {
      this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
    }
    get updateComplete() {
      return this.getUpdateComplete();
    }
    getUpdateComplete() {
      return this._$ES;
    }
    shouldUpdate(t6) {
      return true;
    }
    update(t6) {
      this._$Eq &&= this._$Eq.forEach(((t7) => this._$ET(t7, this[t7]))), this._$EM();
    }
    updated(t6) {
    }
    firstUpdated(t6) {
    }
  };
  y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ??= []).push("2.1.1");

  // node_modules/lit-html/lit-html.js
  var t2 = globalThis;
  var i3 = t2.trustedTypes;
  var s2 = i3 ? i3.createPolicy("lit-html", { createHTML: (t6) => t6 }) : void 0;
  var e3 = "$lit$";
  var h2 = `lit$${Math.random().toFixed(9).slice(2)}$`;
  var o3 = "?" + h2;
  var n3 = `<${o3}>`;
  var r3 = document;
  var l2 = () => r3.createComment("");
  var c3 = (t6) => null === t6 || "object" != typeof t6 && "function" != typeof t6;
  var a2 = Array.isArray;
  var u2 = (t6) => a2(t6) || "function" == typeof t6?.[Symbol.iterator];
  var d2 = "[ 	\n\f\r]";
  var f2 = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
  var v = /-->/g;
  var _ = />/g;
  var m = RegExp(`>|${d2}(?:([^\\s"'>=/]+)(${d2}*=${d2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
  var p2 = /'/g;
  var g = /"/g;
  var $ = /^(?:script|style|textarea|title)$/i;
  var y2 = (t6) => (i6, ...s4) => ({ _$litType$: t6, strings: i6, values: s4 });
  var x = y2(1);
  var b2 = y2(2);
  var w = y2(3);
  var T = Symbol.for("lit-noChange");
  var E = Symbol.for("lit-nothing");
  var A = /* @__PURE__ */ new WeakMap();
  var C = r3.createTreeWalker(r3, 129);
  function P(t6, i6) {
    if (!a2(t6) || !t6.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== s2 ? s2.createHTML(i6) : i6;
  }
  var V = (t6, i6) => {
    const s4 = t6.length - 1, o7 = [];
    let r4, l3 = 2 === i6 ? "<svg>" : 3 === i6 ? "<math>" : "", c4 = f2;
    for (let i7 = 0; i7 < s4; i7++) {
      const s5 = t6[i7];
      let a3, u3, d3 = -1, y3 = 0;
      for (; y3 < s5.length && (c4.lastIndex = y3, u3 = c4.exec(s5), null !== u3); ) y3 = c4.lastIndex, c4 === f2 ? "!--" === u3[1] ? c4 = v : void 0 !== u3[1] ? c4 = _ : void 0 !== u3[2] ? ($.test(u3[2]) && (r4 = RegExp("</" + u3[2], "g")), c4 = m) : void 0 !== u3[3] && (c4 = m) : c4 === m ? ">" === u3[0] ? (c4 = r4 ?? f2, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? m : '"' === u3[3] ? g : p2) : c4 === g || c4 === p2 ? c4 = m : c4 === v || c4 === _ ? c4 = f2 : (c4 = m, r4 = void 0);
      const x2 = c4 === m && t6[i7 + 1].startsWith("/>") ? " " : "";
      l3 += c4 === f2 ? s5 + n3 : d3 >= 0 ? (o7.push(a3), s5.slice(0, d3) + e3 + s5.slice(d3) + h2 + x2) : s5 + h2 + (-2 === d3 ? i7 : x2);
    }
    return [P(t6, l3 + (t6[s4] || "<?>") + (2 === i6 ? "</svg>" : 3 === i6 ? "</math>" : "")), o7];
  };
  var N = class _N {
    constructor({ strings: t6, _$litType$: s4 }, n5) {
      let r4;
      this.parts = [];
      let c4 = 0, a3 = 0;
      const u3 = t6.length - 1, d3 = this.parts, [f3, v2] = V(t6, s4);
      if (this.el = _N.createElement(f3, n5), C.currentNode = this.el.content, 2 === s4 || 3 === s4) {
        const t7 = this.el.content.firstChild;
        t7.replaceWith(...t7.childNodes);
      }
      for (; null !== (r4 = C.nextNode()) && d3.length < u3; ) {
        if (1 === r4.nodeType) {
          if (r4.hasAttributes()) for (const t7 of r4.getAttributeNames()) if (t7.endsWith(e3)) {
            const i6 = v2[a3++], s5 = r4.getAttribute(t7).split(h2), e7 = /([.?@])?(.*)/.exec(i6);
            d3.push({ type: 1, index: c4, name: e7[2], strings: s5, ctor: "." === e7[1] ? H : "?" === e7[1] ? I : "@" === e7[1] ? L : k }), r4.removeAttribute(t7);
          } else t7.startsWith(h2) && (d3.push({ type: 6, index: c4 }), r4.removeAttribute(t7));
          if ($.test(r4.tagName)) {
            const t7 = r4.textContent.split(h2), s5 = t7.length - 1;
            if (s5 > 0) {
              r4.textContent = i3 ? i3.emptyScript : "";
              for (let i6 = 0; i6 < s5; i6++) r4.append(t7[i6], l2()), C.nextNode(), d3.push({ type: 2, index: ++c4 });
              r4.append(t7[s5], l2());
            }
          }
        } else if (8 === r4.nodeType) if (r4.data === o3) d3.push({ type: 2, index: c4 });
        else {
          let t7 = -1;
          for (; -1 !== (t7 = r4.data.indexOf(h2, t7 + 1)); ) d3.push({ type: 7, index: c4 }), t7 += h2.length - 1;
        }
        c4++;
      }
    }
    static createElement(t6, i6) {
      const s4 = r3.createElement("template");
      return s4.innerHTML = t6, s4;
    }
  };
  function S2(t6, i6, s4 = t6, e7) {
    if (i6 === T) return i6;
    let h3 = void 0 !== e7 ? s4._$Co?.[e7] : s4._$Cl;
    const o7 = c3(i6) ? void 0 : i6._$litDirective$;
    return h3?.constructor !== o7 && (h3?._$AO?.(false), void 0 === o7 ? h3 = void 0 : (h3 = new o7(t6), h3._$AT(t6, s4, e7)), void 0 !== e7 ? (s4._$Co ??= [])[e7] = h3 : s4._$Cl = h3), void 0 !== h3 && (i6 = S2(t6, h3._$AS(t6, i6.values), h3, e7)), i6;
  }
  var M = class {
    constructor(t6, i6) {
      this._$AV = [], this._$AN = void 0, this._$AD = t6, this._$AM = i6;
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(t6) {
      const { el: { content: i6 }, parts: s4 } = this._$AD, e7 = (t6?.creationScope ?? r3).importNode(i6, true);
      C.currentNode = e7;
      let h3 = C.nextNode(), o7 = 0, n5 = 0, l3 = s4[0];
      for (; void 0 !== l3; ) {
        if (o7 === l3.index) {
          let i7;
          2 === l3.type ? i7 = new R(h3, h3.nextSibling, this, t6) : 1 === l3.type ? i7 = new l3.ctor(h3, l3.name, l3.strings, this, t6) : 6 === l3.type && (i7 = new z(h3, this, t6)), this._$AV.push(i7), l3 = s4[++n5];
        }
        o7 !== l3?.index && (h3 = C.nextNode(), o7++);
      }
      return C.currentNode = r3, e7;
    }
    p(t6) {
      let i6 = 0;
      for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t6, s4, i6), i6 += s4.strings.length - 2) : s4._$AI(t6[i6])), i6++;
    }
  };
  var R = class _R {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t6, i6, s4, e7) {
      this.type = 2, this._$AH = E, this._$AN = void 0, this._$AA = t6, this._$AB = i6, this._$AM = s4, this.options = e7, this._$Cv = e7?.isConnected ?? true;
    }
    get parentNode() {
      let t6 = this._$AA.parentNode;
      const i6 = this._$AM;
      return void 0 !== i6 && 11 === t6?.nodeType && (t6 = i6.parentNode), t6;
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(t6, i6 = this) {
      t6 = S2(this, t6, i6), c3(t6) ? t6 === E || null == t6 || "" === t6 ? (this._$AH !== E && this._$AR(), this._$AH = E) : t6 !== this._$AH && t6 !== T && this._(t6) : void 0 !== t6._$litType$ ? this.$(t6) : void 0 !== t6.nodeType ? this.T(t6) : u2(t6) ? this.k(t6) : this._(t6);
    }
    O(t6) {
      return this._$AA.parentNode.insertBefore(t6, this._$AB);
    }
    T(t6) {
      this._$AH !== t6 && (this._$AR(), this._$AH = this.O(t6));
    }
    _(t6) {
      this._$AH !== E && c3(this._$AH) ? this._$AA.nextSibling.data = t6 : this.T(r3.createTextNode(t6)), this._$AH = t6;
    }
    $(t6) {
      const { values: i6, _$litType$: s4 } = t6, e7 = "number" == typeof s4 ? this._$AC(t6) : (void 0 === s4.el && (s4.el = N.createElement(P(s4.h, s4.h[0]), this.options)), s4);
      if (this._$AH?._$AD === e7) this._$AH.p(i6);
      else {
        const t7 = new M(e7, this), s5 = t7.u(this.options);
        t7.p(i6), this.T(s5), this._$AH = t7;
      }
    }
    _$AC(t6) {
      let i6 = A.get(t6.strings);
      return void 0 === i6 && A.set(t6.strings, i6 = new N(t6)), i6;
    }
    k(t6) {
      a2(this._$AH) || (this._$AH = [], this._$AR());
      const i6 = this._$AH;
      let s4, e7 = 0;
      for (const h3 of t6) e7 === i6.length ? i6.push(s4 = new _R(this.O(l2()), this.O(l2()), this, this.options)) : s4 = i6[e7], s4._$AI(h3), e7++;
      e7 < i6.length && (this._$AR(s4 && s4._$AB.nextSibling, e7), i6.length = e7);
    }
    _$AR(t6 = this._$AA.nextSibling, i6) {
      for (this._$AP?.(false, true, i6); t6 !== this._$AB; ) {
        const i7 = t6.nextSibling;
        t6.remove(), t6 = i7;
      }
    }
    setConnected(t6) {
      void 0 === this._$AM && (this._$Cv = t6, this._$AP?.(t6));
    }
  };
  var k = class {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t6, i6, s4, e7, h3) {
      this.type = 1, this._$AH = E, this._$AN = void 0, this.element = t6, this.name = i6, this._$AM = e7, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = E;
    }
    _$AI(t6, i6 = this, s4, e7) {
      const h3 = this.strings;
      let o7 = false;
      if (void 0 === h3) t6 = S2(this, t6, i6, 0), o7 = !c3(t6) || t6 !== this._$AH && t6 !== T, o7 && (this._$AH = t6);
      else {
        const e8 = t6;
        let n5, r4;
        for (t6 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r4 = S2(this, e8[s4 + n5], i6, n5), r4 === T && (r4 = this._$AH[n5]), o7 ||= !c3(r4) || r4 !== this._$AH[n5], r4 === E ? t6 = E : t6 !== E && (t6 += (r4 ?? "") + h3[n5 + 1]), this._$AH[n5] = r4;
      }
      o7 && !e7 && this.j(t6);
    }
    j(t6) {
      t6 === E ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t6 ?? "");
    }
  };
  var H = class extends k {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t6) {
      this.element[this.name] = t6 === E ? void 0 : t6;
    }
  };
  var I = class extends k {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t6) {
      this.element.toggleAttribute(this.name, !!t6 && t6 !== E);
    }
  };
  var L = class extends k {
    constructor(t6, i6, s4, e7, h3) {
      super(t6, i6, s4, e7, h3), this.type = 5;
    }
    _$AI(t6, i6 = this) {
      if ((t6 = S2(this, t6, i6, 0) ?? E) === T) return;
      const s4 = this._$AH, e7 = t6 === E && s4 !== E || t6.capture !== s4.capture || t6.once !== s4.once || t6.passive !== s4.passive, h3 = t6 !== E && (s4 === E || e7);
      e7 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t6), this._$AH = t6;
    }
    handleEvent(t6) {
      "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t6) : this._$AH.handleEvent(t6);
    }
  };
  var z = class {
    constructor(t6, i6, s4) {
      this.element = t6, this.type = 6, this._$AN = void 0, this._$AM = i6, this.options = s4;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(t6) {
      S2(this, t6);
    }
  };
  var j = t2.litHtmlPolyfillSupport;
  j?.(N, R), (t2.litHtmlVersions ??= []).push("3.3.1");
  var B = (t6, i6, s4) => {
    const e7 = s4?.renderBefore ?? i6;
    let h3 = e7._$litPart$;
    if (void 0 === h3) {
      const t7 = s4?.renderBefore ?? null;
      e7._$litPart$ = h3 = new R(i6.insertBefore(l2(), t7), t7, void 0, s4 ?? {});
    }
    return h3._$AI(t6), h3;
  };

  // node_modules/lit-element/lit-element.js
  var s3 = globalThis;
  var i4 = class extends y {
    constructor() {
      super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
    }
    createRenderRoot() {
      const t6 = super.createRenderRoot();
      return this.renderOptions.renderBefore ??= t6.firstChild, t6;
    }
    update(t6) {
      const r4 = this.render();
      this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t6), this._$Do = B(r4, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
      super.connectedCallback(), this._$Do?.setConnected(true);
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._$Do?.setConnected(false);
    }
    render() {
      return T;
    }
  };
  i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
  var o4 = s3.litElementPolyfillSupport;
  o4?.({ LitElement: i4 });
  (s3.litElementVersions ??= []).push("4.2.1");

  // node_modules/@lit/reactive-element/decorators/custom-element.js
  var t3 = (t6) => (e7, o7) => {
    void 0 !== o7 ? o7.addInitializer((() => {
      customElements.define(t6, e7);
    })) : customElements.define(t6, e7);
  };

  // node_modules/lit-html/directive.js
  var t4 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
  var e5 = (t6) => (...e7) => ({ _$litDirective$: t6, values: e7 });
  var i5 = class {
    constructor(t6) {
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AT(t6, e7, i6) {
      this._$Ct = t6, this._$AM = e7, this._$Ci = i6;
    }
    _$AS(t6, e7) {
      return this.update(t6, e7);
    }
    update(t6, e7) {
      return this.render(...e7);
    }
  };

  // node_modules/lit-html/directives/unsafe-html.js
  var e6 = class extends i5 {
    constructor(i6) {
      if (super(i6), this.it = E, i6.type !== t4.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
    }
    render(r4) {
      if (r4 === E || null == r4) return this._t = void 0, this.it = r4;
      if (r4 === T) return r4;
      if ("string" != typeof r4) throw Error(this.constructor.directiveName + "() called with a non-string value");
      if (r4 === this.it) return this._t;
      this.it = r4;
      const s4 = [r4];
      return s4.raw = s4, this._t = { _$litType$: this.constructor.resultType, strings: s4, values: [] };
    }
  };
  e6.directiveName = "unsafeHTML", e6.resultType = 1;
  var o5 = e5(e6);

  // node_modules/lit-html/directives/unsafe-svg.js
  var t5 = class extends e6 {
  };
  t5.directiveName = "unsafeSVG", t5.resultType = 2;
  var o6 = e5(t5);

  // src/vellum-sidebar.css
  var vellum_sidebar_default = ":host {\n  display: flex;\n  padding: 0;\n  margin: 0;\n\n  --default-sidebar-width: 300px;\n  --floating-sidebar-layer: 10;\n  --toggle-layer: 20;\n}\n\n#drawer {\n  position: sticky;\n  left: 0;\n  top: 0;\n\n  --min-width: 0;\n  --max-width: var(--sidebar-width, var(--default-sidebar-width));\n}\n\n@media (max-width: 700px) {\n  #drawer {\n    position: fixed;\n    left: 0;\n    top: 0;\n    z-index: var(--floating-sidebar-layer);\n  }\n}\n\n#toggle {\n  visibility: hidden;\n  position: fixed;\n  bottom: 1.5em;\n  left: 1.5em;\n  height: 50px;\n  width: 50px;\n  z-index: var(--toggle-layer);\n}\n\n#toggle.show {\n  animation: fade-in 0.5s forwards;\n}\n\n@keyframes fade-in {\n  0% {\n    opacity: 0;\n  }\n\n  100% {\n    opacity: 1;\n  }\n}\n\n#toggle.hide {\n  animation: fade-out 0.5s forwards;\n}\n\n@keyframes fade-out {\n  0% {\n    opacity: 1;\n  }\n\n  100% {\n    opacity: 0;\n  }\n}\n\n#sidebar {\n  border-right: 1px solid;\n  padding-bottom: 1em;\n  background-color: white;\n}\n\n.scrollable {\n  min-height: 100vh;\n  max-height: 100vh;\n  overflow-y: scroll;\n  position: sticky;\n}\n";

  // src/hamburger-circle.svg
  var hamburger_circle_default = '<svg\n  class="icon"\n  viewBox="0 0 64 64"\n  xml:space="preserve"\n  style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">\n  <g>\n    <g transform="matrix(1.56894,0,0,1.46939,-3.65277,-8.41383)">\n      <ellipse\n        cx="22.724"\n        cy="27.504"\n        rx="20.396"\n        ry="21.778"\n        style="fill:rgb(211,211,211);" />\n    </g>\n    <g transform="matrix(0.789127,0,0,0.789127,6.42717,6.64457)">\n      <path\n        d="M46.549,18.679L18.264,18.679C17.159,18.679 16.264,19.575 16.264,20.679C16.264,21.783 17.159,22.679 18.264,22.679L46.549,22.679C47.654,22.679 48.549,21.783 48.549,20.679C48.549,19.575 47.654,18.679 46.549,18.679Z"\n        style="fill:rgb(29,29,27);fill-rule:nonzero;" />\n      <path\n        d="M46.549,30.119L18.264,30.119C17.159,30.119 16.264,31.015 16.264,32.119C16.264,33.223 17.159,34.119 18.264,34.119L46.549,34.119C47.654,34.119 48.549,33.223 48.549,32.119C48.549,31.015 47.654,30.119 46.549,30.119Z"\n        style="fill:rgb(29,29,27);fill-rule:nonzero;" />\n      <path\n        d="M46.549,41.583L18.264,41.583C17.159,41.583 16.264,42.479 16.264,43.583C16.264,44.687 17.159,45.583 18.264,45.583L46.549,45.583C47.654,45.583 48.549,44.687 48.549,43.583C48.549,42.479 47.654,41.583 46.549,41.583Z"\n        style="fill:rgb(29,29,27);fill-rule:nonzero;" />\n    </g>\n  </g>\n</svg>\n';

  // node_modules/@lion/ui/components/core/src/uuid.js
  function uuid(prefix = "") {
    const elementName = prefix.length > 0 ? `${prefix}-` : "";
    return `${elementName}${Math.random().toString(36).substr(2, 10)}`;
  }

  // node_modules/@lion/ui/components/collapsible/src/LionCollapsible.js
  var LionCollapsible = class extends i4 {
    static get styles() {
      return [
        i`
        :host {
          display: block;
        }

        :host ::slotted([slot='content']) {
          overflow: hidden;
        }
      `
      ];
    }
    static get properties() {
      return {
        opened: {
          type: Boolean,
          reflect: true
        }
      };
    }
    render() {
      return x`
      <slot name="invoker"></slot>
      <slot name="content"></slot>
    `;
    }
    constructor() {
      super();
      this.opened = false;
      this.toggle = this.toggle.bind(this);
    }
    connectedCallback() {
      super.connectedCallback();
      const uid = uuid();
      if (this._invokerNode) {
        this._invokerNode.addEventListener("click", this.toggle);
        this._invokerNode.setAttribute("aria-expanded", `${this.opened}`);
        this._invokerNode.setAttribute("id", `collapsible-invoker-${uid}`);
        this._invokerNode.setAttribute("aria-controls", `collapsible-content-${uid}`);
      }
      if (this._contentNode) {
        this._contentNode.setAttribute("aria-labelledby", `collapsible-invoker-${uid}`);
        this._contentNode.setAttribute("id", `collapsible-content-${uid}`);
      }
      this.__setDefaultState();
    }
    /**
     * Update aria labels on state change.
     * @param {import('lit').PropertyValues } changedProperties
     */
    updated(changedProperties) {
      super.updated(changedProperties);
      if (changedProperties.has("opened")) {
        this.__openedChanged();
      }
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      if (this._invokerNode) {
        this._invokerNode.removeEventListener("click", this.toggle);
      }
    }
    /**
     * Show extra content.
     * @public
     */
    show() {
      if (!this.opened) {
        this.opened = true;
      }
    }
    /**
     * Hide extra content.
     * @public
     */
    hide() {
      if (this.opened) {
        this.opened = false;
      }
    }
    /**
     * Toggle the current(opened/closed) state.
     * @public
     */
    toggle() {
      this.opened = !this.opened;
      this.requestUpdate();
    }
    /**
     * Show animation implementation in sub-classer.
     * @param {Object} opts
     * @protected
     */
    // eslint-disable-next-line class-methods-use-this, no-empty-function, no-unused-vars
    async _showAnimation(opts) {
    }
    /**
     * Hide animation implementation in sub-classer.
     * @param {Object} opts
     * @protected
     */
    // eslint-disable-next-line class-methods-use-this, no-empty-function, no-unused-vars
    async _hideAnimation(opts) {
    }
    /**
     * @protected
     */
    get _invokerNode() {
      return (
        /** @type {HTMLElement[]} */
        Array.from(this.children).find(
          (child) => child.slot === "invoker"
        )
      );
    }
    /**
     * @protected
     */
    get _contentNode() {
      return (
        /** @type {HTMLElement[]} */
        Array.from(this.children).find(
          (child) => child.slot === "content"
        )
      );
    }
    /**
     * @protected
     */
    get _contentHeight() {
      const size = this._contentNode?.getBoundingClientRect().height || 0;
      return `${size}px`;
    }
    /**
     * Update content slot size and fire `opened-changed` event
     * @private
     */
    __openedChanged() {
      this.__updateContentSize();
      if (this._invokerNode) {
        this._invokerNode.setAttribute("aria-expanded", `${this.opened}`);
      }
      this.dispatchEvent(new CustomEvent("opened-changed"));
    }
    /**
     * Toggle extra content visibility on state change.
     * @private
     */
    async __updateContentSize() {
      if (this._contentNode) {
        if (this.opened) {
          this._contentNode.style.setProperty("display", "");
          await this._showAnimation({ contentNode: this._contentNode });
        } else {
          await this._hideAnimation({ contentNode: this._contentNode });
          this._contentNode.style.setProperty("display", "none");
        }
      }
    }
    /**
     * Set default state for content based on `opened` attr
     * @private
     */
    __setDefaultState() {
      if (!this.opened && this._contentNode) {
        this._contentNode.style.setProperty("display", "none");
      }
    }
  };

  // node_modules/@lion/ui/components/drawer/src/drawerStyle.js
  var drawerStyle = i`
  :host {
    display: block;
    height: 100%;
    --min-width: 72px;
    --max-width: 320px;
    --min-height: auto;
    --max-height: fit-content;
    --start-width: var(--min-width);
    --start-height: 100%;
    --transition-property: width;
  }

  :host([position='top']) {
    width: 100%;
    --min-width: 0px;
    --max-width: none;
    --min-height: 50px;
    --max-height: 200px;
    --start-width: 100%;
    --start-height: var(--min-height);
    --transition-property: height;
  }

  .container {
    display: flex;
    flex-direction: column;
    width: var(--start-width);
    height: var(--start-height);
    min-width: var(--min-width);
    max-width: var(--max-width);
    min-height: var(--min-height);
    max-height: var(--max-height);
    overflow: hidden;
    box-sizing: border-box;
    transition: var(--transition-property) 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .headline-container {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
  }

  :host([position='right']) .headline-container {
    flex-direction: row-reverse;
  }

  .content-container {
    overflow: hidden;
    flex-grow: 1;
  }

  ::slotted([slot='content']) {
    width: var(--max-width);
  }
`;

  // node_modules/@lion/ui/components/drawer/src/LionDrawer.js
  var EVENT = {
    TRANSITION_END: "transitionend",
    TRANSITION_START: "transitionstart"
  };
  var LionDrawer = class extends LionCollapsible {
    static get properties() {
      return {
        transitioning: {
          type: Boolean,
          reflect: true
        },
        opened: {
          type: Boolean,
          reflect: true
        },
        position: {
          type: String,
          reflect: true
        }
      };
    }
    constructor() {
      super();
      this.__toggle = () => {
        this.opened = !this.opened;
      };
    }
    connectedCallback() {
      super.connectedCallback();
      if (!this.hasAttribute("position")) {
        this.position = "left";
      }
      if (this._contentNode) {
        this._contentNode.style.setProperty("display", "");
      }
      this.__setBoundaries();
    }
    /**
     * Update aria labels on state change.
     * @param {import('lit').PropertyValues } changedProperties
     */
    updated(changedProperties) {
      super.updated(changedProperties);
      if (changedProperties.has("opened")) {
        this._openedChanged();
      }
    }
    static get styles() {
      return [drawerStyle];
    }
    __setBoundaries() {
      const host = this.shadowRoot?.host;
      if (this.position === "top") {
        this.minHeight = host ? getComputedStyle(host).getPropertyValue("--min-height") : "0px";
        this.maxHeight = host ? getComputedStyle(host).getPropertyValue("--max-height") : "0px";
        this.minWidth = "0px";
        this.maxWidth = "none";
      } else {
        this.minWidth = host ? getComputedStyle(host).getPropertyValue("--min-width") : "0px";
        this.maxWidth = host ? getComputedStyle(host).getPropertyValue("--max-width") : "0px";
        this.minHeight = "auto";
        this.maxHeight = "fit-content";
      }
      setTimeout(() => {
        const prop = this.position === "top" ? "width" : "height";
        if (this.__contentNode) {
          this.__contentNode.style.setProperty(prop, "");
        }
      });
    }
    /**
     * Setter for position property, available values are 'top', 'left' and 'right'
     * @param {String} position
     */
    set position(position) {
      const stale = this.position;
      this._position = position;
      this.setAttribute("position", position);
      this.__setBoundaries();
      this.requestUpdate("position", stale);
    }
    get position() {
      return this._position ?? "left";
    }
    /**
     * Trigger show animation and wait for transition to be finished.
     * @param {Object} options - element node and its options
     * @param {HTMLElement} options.contentNode
     * @override
     */
    async _showAnimation({ contentNode }) {
      const min = this.position === "top" ? this.minHeight : this.minWidth;
      const max = this.position === "top" ? this.maxHeight : this.maxWidth;
      const prop = this.position === "top" ? "height" : "width";
      contentNode.style.setProperty(
        prop,
        /** @type {string} */
        min
      );
      await new Promise((resolve) => requestAnimationFrame(() => resolve(true)));
      contentNode.style.setProperty(
        prop,
        /** @type {string} */
        max
      );
      await this._waitForTransition({ contentNode });
    }
    /**
     * Trigger hide animation and wait for transition to be finished.
     * @param {Object} options - element node and its options
     * @param {HTMLElement} options.contentNode
     * @override
     */
    async _hideAnimation({ contentNode }) {
      if ((this.position === "left" || this.position === "right") && this._contentWidth === this.minWidth || this.position === "top" && this._contentHeight === this.minHeight) {
        return;
      }
      const min = this.position === "top" ? this.minHeight : this.minWidth;
      const prop = this.position === "top" ? "height" : "width";
      contentNode.style.setProperty(
        prop,
        /** @type {string} */
        min
      );
      await this._waitForTransition({ contentNode });
    }
    /**
     *  Wait until the transition event is finished.
     * @param {Object} options - element node and its options
     * @param {HTMLElement} options.contentNode
     * @returns {Promise<void>} transition event
     */
    _waitForTransition({ contentNode }) {
      return new Promise((resolve) => {
        const transitionStarted = () => {
          contentNode.removeEventListener(EVENT.TRANSITION_START, transitionStarted);
          this.transitioning = true;
        };
        contentNode.addEventListener(EVENT.TRANSITION_START, transitionStarted);
        const transitionEnded = () => {
          contentNode.removeEventListener(EVENT.TRANSITION_END, transitionEnded);
          this.transitioning = false;
          resolve();
        };
        contentNode.addEventListener(EVENT.TRANSITION_END, transitionEnded);
      });
    }
    /**
     * @protected
     */
    get __contentNode() {
      return (
        /** @type {HTMLElement} */
        this.shadowRoot?.querySelector(".container")
      );
    }
    get _contentWidth() {
      const size = this.__contentNode?.getBoundingClientRect().width || 0;
      return `${size}px`;
    }
    get _contentHeight() {
      const size = this.__contentNode?.getBoundingClientRect().height || 0;
      return `${size}px`;
    }
    _openedChanged() {
      this._updateContentSize();
      if (this._invokerNode) {
        this._invokerNode.setAttribute("aria-expanded", `${this.opened}`);
      }
      this.dispatchEvent(new CustomEvent("opened-changed"));
    }
    async _updateContentSize() {
      if (this.__contentNode) {
        if (this.opened) {
          await this._showAnimation({ contentNode: this.__contentNode });
        } else {
          await this._hideAnimation({ contentNode: this.__contentNode });
        }
      }
    }
    render() {
      return x`
      <div class="container">
        <div class="headline-container">
          <slot name="invoker"></slot>
          <slot name="headline"></slot>
        </div>
        <div class="content-container">
          <slot name="content"></slot>
        </div>
      </div>
    `;
    }
  };

  // node_modules/@lion/ui/exports/define/lion-drawer.js
  customElements.define("lion-drawer", LionDrawer);

  // src/vellum-sidebar.ts
  var VellumSideBar = class extends i4 {
    get drawer() {
      return this.renderRoot.querySelector("#drawer");
    }
    get toggle() {
      return this.renderRoot.querySelector("#toggle");
    }
    connectedCallback() {
      super.connectedCallback();
      this.enableSidebarVisibility();
    }
    firstUpdated() {
      this.checkSidebarVisibility();
    }
    render() {
      return x`
      <lion-drawer
        id="drawer"
        @click="${() => this.checkSidebarVisibility()}"
        opened
        hide>
        <div slot="content">
          <nav id="sidebar" class="scrollable" part="sidebar">
            <slot name="sidebar"></slot>
          </nav>
        </div>
      </lion-drawer>

      <div id="main">
        <div id="toggle" class="hidden" @click="${() => this.toggleSidebar()}">
          ${o6(hamburger_circle_default)}
        </div>
        <div id="content" @click="${() => this.checkSidebarVisibility()}">
          <slot></slot>
        </div>
      </div>
    `;
    }
    enableSidebarVisibility() {
      const sidebarVisibility = this.checkSidebarVisibility.bind(this);
      window.addEventListener("resize", sidebarVisibility);
    }
    toggleSidebar() {
      if (this.drawer) this.drawer.toggle();
    }
    hideToggle() {
      if (this.toggle) {
        this.toggle.classList.remove("show");
        this.toggle.classList.add("hide");
      }
    }
    showToggle() {
      if (this.toggle) {
        this.toggle.classList.remove("hide");
        this.toggle.classList.add("show");
        this.toggle.style.visibility = "visible";
      }
    }
    checkSidebarVisibility() {
      if (window.innerWidth < 700) this.showToggle();
      if (window.innerWidth < 700 && this.drawer && this.drawer.opened) {
        this.toggleSidebar();
      }
      if (window.innerWidth >= 700) this.hideToggle();
      if (window.innerWidth >= 700 && this.drawer && !this.drawer.opened) {
        this.toggleSidebar();
      }
    }
  };
  VellumSideBar.styles = r(vellum_sidebar_default);
  VellumSideBar = __decorateClass([
    t3("vellum-sidebar")
  ], VellumSideBar);
})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
lit-html/directives/unsafe-svg.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
