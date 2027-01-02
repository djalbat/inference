"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // node_modules/reaction/lib/reactClass.js
  var require_reactClass = __commonJS({
    "node_modules/reaction/lib/reactClass.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactClass;
        }
      });
      var ReactClass = class _ReactClass {
        constructor(render, getInitialState, getChildContext, componentDidMount, componentWillUnmount, mixins) {
          this.render = render;
          if (getInitialState) {
            this.getInitialState = getInitialState;
          }
          if (getChildContext) {
            this.getChildContext = getChildContext;
          }
          if (componentDidMount) {
            this.componentDidMount = componentDidMount;
          }
          if (componentWillUnmount) {
            this.componentWillUnmount = componentWillUnmount;
          }
          this.mixins = mixins;
        }
        getInitialState() {
          return {};
        }
        getChildContext(context) {
          return context;
        }
        childContextSet(childContext) {
        }
        componentDidMount() {
        }
        componentWillUnmount() {
        }
        static create(object) {
          const { render, getInitialState, getChildContext, componentDidMount, componentWillUnmount, mixins } = object;
          return new _ReactClass(render, getInitialState, getChildContext, componentDidMount, componentWillUnmount, mixins);
        }
      };
    }
  });

  // node_modules/reaction/lib/utilities/array.js
  var require_array = __commonJS({
    "node_modules/reaction/lib/utilities/array.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get first() {
          return first;
        },
        get flatten() {
          return flatten;
        },
        get guarantee() {
          return guarantee;
        },
        get remaining() {
          return remaining;
        }
      });
      function first(array) {
        return array[0];
      }
      function flatten(array) {
        return array.reduce((array2, element) => {
          array2 = array2.concat(element);
          return array2;
        }, []);
      }
      function guarantee(arrayOrElement) {
        arrayOrElement = arrayOrElement || [];
        return Array.isArray(arrayOrElement) ? arrayOrElement : [
          arrayOrElement
        ];
      }
      function remaining(element, array) {
        if (element === null) {
          return array;
        }
        const index = indexOf(element, array);
        return array.slice(index + 1);
      }
      function indexOf(element, array) {
        let index = null;
        array.some((currentElement, currentElementIndex) => {
          if (currentElement === element) {
            index = currentElementIndex;
            return true;
          }
        });
        return index;
      }
    }
  });

  // node_modules/reaction/lib/virtualDOMElement.js
  var require_virtualDOMElement = __commonJS({
    "node_modules/reaction/lib/virtualDOMElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return VirtualDOMElement;
        }
      });
      var _array = require_array();
      var VirtualDOMElement = class {
        constructor(props) {
          this.props = props;
          this.parent = null;
          this.children = props.children;
        }
        getProps() {
          return this.props;
        }
        getParent() {
          return this.parent;
        }
        getChildren() {
          return this.children;
        }
        getFirstChild() {
          const firstChild = (0, _array.first)(this.children) || null;
          return firstChild;
        }
        mount(parent, children) {
          this.parent = parent;
          this.children = children;
        }
        unmount() {
          this.parent = null;
          this.children = null;
        }
      };
    }
  });

  // node_modules/reaction/lib/mixins/reactElement.js
  var require_reactElement = __commonJS({
    "node_modules/reaction/lib/mixins/reactElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function on(eventType, handler) {
        const firstChild = this.getFirstChild();
        return firstChild.on(eventType, handler);
      }
      function off(eventType, handler) {
        const firstChild = this.getFirstChild();
        return firstChild.off(eventType, handler);
      }
      function setAttribute(name, value) {
        const firstChild = this.getFirstChild();
        return firstChild.setAttribute(name, value);
      }
      function getAttribute(name) {
        const firstChild = this.getFirstChild();
        return firstChild.getAttribute(name);
      }
      function clearAttribute(name) {
        const firstChild = this.getFirstChild();
        firstChild.clearAttribute(name);
      }
      function addAttribute(name, value) {
        const firstChild = this.getFirstChild();
        firstChild.addAttribute(name, value);
      }
      function removeAttribute(name) {
        const firstChild = this.getFirstChild();
        firstChild.removeAttribute(name);
      }
      function hasAttribute(name) {
        const firstChild = this.getFirstChild();
        return firstChild.hasAttribute(name);
      }
      function setClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.setClass(className);
      }
      function addClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.addClass(className);
      }
      function removeClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.removeClass(className);
      }
      function toggleClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.toggleClass(className);
      }
      function hasClass(className) {
        const firstChild = this.getFirstChild();
        return firstChild.hasClass(className);
      }
      function hasClasses(classNames) {
        const firstChild = this.getFirstChild();
        return firstChild.hasClasses(classNames);
      }
      function clearClasses() {
        const firstChild = this.getFirstChild();
        firstChild.clearClasses();
      }
      function getTagName() {
        return null;
      }
      function getStyle(name) {
        const firstChild = this.getFirstChild();
        return firstChild.getStyle(name);
      }
      function setStyle(name, value) {
        const firstChild = this.getFirstChild();
        firstChild.setStyle(name, value);
      }
      var _default = {
        on,
        off,
        setAttribute,
        getAttribute,
        clearAttribute,
        addAttribute,
        removeAttribute,
        hasAttribute,
        setClass,
        addClass,
        removeClass,
        toggleClass,
        hasClass,
        hasClasses,
        clearClasses,
        getTagName,
        getStyle,
        setStyle
      };
    }
  });

  // node_modules/reaction/lib/virtualDOM/react.js
  var require_react = __commonJS({
    "node_modules/reaction/lib/virtualDOM/react.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _virtualDOMElement = /* @__PURE__ */ _interop_require_default(require_virtualDOMElement());
      var _reactElement = /* @__PURE__ */ _interop_require_default(require_reactElement());
      var _array = require_array();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactElement = class extends _virtualDOMElement.default {
        constructor(props) {
          super(props);
          this.state = null;
          this.context = null;
        }
        getState() {
          return this.state;
        }
        getContext() {
          return this.context;
        }
        getDOMElement() {
          return null;
        }
        getChildReference() {
          const parent = this.getParent(), child = this;
          return reference(parent, child);
        }
        setState(state) {
          this.state = state;
          this.redraw();
        }
        updateState(state) {
          const oldState = this.state, newState = state;
          this.state = Object.assign(oldState, newState);
          this.redraw();
        }
        setInitialState(initialState) {
          this.state = initialState;
        }
        forceUpdate(update) {
          this.redraw(update);
        }
        mount(parent, reference2, context) {
          this.context = context;
          const childContext = this.getChildContext(context) || null;
          const update = null, children = (0, _array.guarantee)(this.render(update, this));
          super.mount(parent, children);
          children.forEach((child) => {
            const childParent = this, childReference = reference2;
            child.mount(childParent, childReference, childContext);
          });
          this.childContextSet(childContext);
          this.componentDidMount();
        }
        unmount() {
          this.componentWillUnmount();
          const children = this.getChildren();
          children.forEach((child) => {
            child.unmount();
          });
          super.unmount();
        }
        redraw(update) {
          const childContext = this.getChildContext(this.context) || null;
          this.children.forEach((child) => {
            child.unmount();
          });
          this.children = (0, _array.guarantee)(this.render(update, this));
          this.children.forEach((child) => {
            const childParent = this, childReference = this.getChildReference();
            child.mount(childParent, childReference, childContext);
          });
          this.childContextSet(childContext);
        }
      };
      Object.assign(ReactElement.prototype, _reactElement.default);
      var _default = ReactElement;
      function reference(parent, child) {
        let reference2 = findReference(parent, child), parentDOMElement = parent.getDOMElement();
        while (reference2 === null && parentDOMElement === null) {
          child = parent;
          parent = parent.getParent();
          reference2 = findReference(parent, child);
          parentDOMElement = parent.getDOMElement();
        }
        return reference2;
      }
      function findReference(parent, child) {
        const children = parent.getChildren(), remainingChildren = (0, _array.remaining)(child, children);
        return remainingChildren.reduce((reference2, remainingChild) => {
          if (reference2 === null) {
            const remainingChildDOMElement = remainingChild.getDOMElement();
            if (remainingChildDOMElement !== null) {
              reference2 = remainingChild;
            } else {
              child = null;
              parent = remainingChild;
              reference2 = findReference(parent, child);
            }
          }
          return reference2;
        }, null);
      }
    }
  });

  // node_modules/reaction/lib/reactComponent.js
  var require_reactComponent = __commonJS({
    "node_modules/reaction/lib/reactComponent.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactComponent;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactComponent = class extends _react.default {
        constructor(props) {
          super(props);
          const initialState = this.getInitialState();
          this.setInitialState(initialState);
        }
        getInitialState() {
          return {};
        }
        getChildContext(context) {
          return context;
        }
        childContextSet(childContext) {
        }
        componentDidMount() {
        }
        componentWillUnmount() {
        }
      };
    }
  });

  // node_modules/reaction/lib/virtualDOM/container.js
  var require_container = __commonJS({
    "node_modules/reaction/lib/virtualDOM/container.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ContainerElement;
        }
      });
      var _virtualDOMElement = /* @__PURE__ */ _interop_require_default(require_virtualDOMElement());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ContainerElement = class _ContainerElement extends _virtualDOMElement.default {
        constructor(props, domElement) {
          super(props);
          this.domElement = domElement;
        }
        getDOMElement() {
          return this.domElement;
        }
        mount(parent, reference) {
          const children = this.getChildren();
          super.mount(parent, children);
          parentDOMElement(parent).insertBefore(this.domElement, referenceDOMElement(reference));
          return this.domElement;
        }
        unmount() {
          this.domElement.parentElement.removeChild(this.domElement);
          super.unmount();
        }
        static fromDOMElement(domElement) {
          const children = [], props = {
            children
          }, virtualDOMNode = new _ContainerElement(props, domElement);
          return virtualDOMNode;
        }
      };
      function parentDOMElement(parent) {
        let parentDOMElement2 = parent.getDOMElement();
        while (parentDOMElement2 === null) {
          parent = parent.getParent();
          parentDOMElement2 = parent.getDOMElement();
        }
        return parentDOMElement2;
      }
      function referenceDOMElement(reference) {
        const referenceDOMElement2 = reference !== null ? reference.getDOMElement() : null;
        return referenceDOMElement2;
      }
    }
  });

  // node_modules/reaction/lib/constants.js
  var require_constants = __commonJS({
    "node_modules/reaction/lib/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get BOOLEAN() {
          return BOOLEAN;
        },
        get CLASS() {
          return CLASS;
        },
        get CLASS_NAME() {
          return CLASS_NAME;
        },
        get EMPTY_STRING() {
          return EMPTY_STRING;
        },
        get FOR() {
          return FOR;
        },
        get FUNCTION() {
          return FUNCTION;
        },
        get HTML_FOR() {
          return HTML_FOR;
        },
        get HTTP_WWW_W3_ORG_2000_SVG() {
          return HTTP_WWW_W3_ORG_2000_SVG;
        },
        get OBJECT() {
          return OBJECT;
        },
        get REF() {
          return REF;
        },
        get STRING() {
          return STRING;
        }
      });
      var FOR = "for";
      var REF = "ref";
      var CLASS = "class";
      var STRING = "string";
      var OBJECT = "object";
      var BOOLEAN = "boolean";
      var FUNCTION = "function";
      var HTML_FOR = "htmlFor";
      var CLASS_NAME = "className";
      var EMPTY_STRING = "";
      var HTTP_WWW_W3_ORG_2000_SVG = "http://www.w3.org/2000/svg";
    }
  });

  // node_modules/reaction/lib/mixins/containerElement.js
  var require_containerElement = __commonJS({
    "node_modules/reaction/lib/mixins/containerElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _constants = require_constants();
      function on(eventType, handler) {
        this.domElement.addEventListener(eventType, handler);
      }
      function off(eventType, handler) {
        this.domElement.removeEventListener(eventType, handler);
      }
      function setAttribute(name, value) {
        if (name === _constants.CLASS_NAME) {
          name = _constants.CLASS;
        }
        if (name === _constants.HTML_FOR) {
          name = _constants.FOR;
        }
        if (typeof value === _constants.OBJECT) {
          const keys = Object.keys(value);
          keys.forEach((key) => {
            this.domElement[name][key] = value[key];
          });
        } else if (typeof value === _constants.BOOLEAN) {
          if (value) {
            value = name;
            this.domElement.setAttribute(name, value);
          }
        } else {
          this.domElement.setAttribute(name, value);
        }
      }
      function getAttribute(name) {
        return this.domElement.getAttribute(name);
      }
      function clearAttribute(name) {
        this.domElement.removeAttribute(name);
      }
      function addAttribute(name, value) {
        this.setAttribute(name, value);
      }
      function removeAttribute(name) {
        this.domElement.removeAttribute(name);
      }
      function hasAttribute(name) {
        return this.domElement.hasAttribute(name);
      }
      function setClass(className) {
        this.domElement.className = className;
      }
      function addClass(className) {
        this.domElement.classList.add(className);
      }
      function removeClass(className) {
        this.domElement.classList.remove(className);
      }
      function toggleClass(className) {
        this.domElement.classList.toggle(className);
      }
      function hasClass(className) {
        return this.domElement.classList.contains(className);
      }
      function hasClasses(classNames) {
        return classNames.every((className) => {
          if (this.hasClass(className)) {
            return true;
          }
        });
      }
      function clearClasses() {
        this.domElement.className = _constants.EMPTY_STRING;
      }
      function getTagName() {
        return this.domElement.tagName;
      }
      function getStyle(name) {
        return this.domElement.style[name];
      }
      function setStyle(name, value) {
        this.domElement.style[name] = value;
      }
      var _default = {
        on,
        off,
        setAttribute,
        getAttribute,
        clearAttribute,
        addAttribute,
        removeAttribute,
        hasAttribute,
        setClass,
        addClass,
        removeClass,
        toggleClass,
        hasClass,
        hasClasses,
        clearClasses,
        getTagName,
        getStyle,
        setStyle
      };
    }
  });

  // node_modules/reaction/lib/virtualDOM/container/element.js
  var require_element = __commonJS({
    "node_modules/reaction/lib/virtualDOM/container/element.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _container = /* @__PURE__ */ _interop_require_default(require_container());
      var _containerElement = /* @__PURE__ */ _interop_require_default(require_containerElement());
      var _constants = require_constants();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Element = class extends _container.default {
        mount(parent, reference, context) {
          super.mount(parent, reference);
          const childParent = this, childReference = null, childContext = context, children = this.getChildren();
          children.forEach((child) => {
            child.mount(childParent, childReference, childContext);
          });
          this.applyProps();
        }
        unmount(context) {
          const childContext = context, children = this.getChildren();
          children.forEach((child) => {
            child.unmount(childContext);
          });
          super.unmount();
        }
        applyProps() {
          const names = Object.keys(this.props);
          names.forEach((name) => {
            const value = this.props[name];
            if (false) {
            } else if (this.isHandlerName(name)) {
              this.setHandler(name, value);
            } else if (this.isAttributeName(name)) {
              this.setAttribute(name, value);
            } else if (name === _constants.REF) {
              const callback = value;
              callback(this.domElement);
            }
          });
        }
        setHandler(name, value) {
          const eventType = name.substr(2).toLowerCase(), handler = value;
          this.domElement.addEventListener(eventType, handler);
        }
        isHandlerName(name) {
          return /^on/.test(name);
        }
      };
      Object.assign(Element.prototype, _containerElement.default);
      var _default = Element;
    }
  });

  // node_modules/reaction/lib/utilities/name.js
  var require_name = __commonJS({
    "node_modules/reaction/lib/utilities/name.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get isHTMLAttributeName() {
          return isHTMLAttributeName;
        },
        get isSVGAttributeName() {
          return isSVGAttributeName;
        },
        get isSVGTagName() {
          return isSVGTagName;
        }
      });
      function isSVGTagName(tagName) {
        return svgTagNames.includes(tagName);
      }
      function isSVGAttributeName(attributeName) {
        return svgAttributeNames.includes(attributeName);
      }
      function isHTMLAttributeName(attributeName) {
        return htmlAttributeNames.includes(attributeName);
      }
      var svgTagNames = [
        "altGlyph",
        "animate",
        "animateColor",
        "animateMotion",
        "animateTransform",
        "animation",
        "audio",
        "circle",
        "clipPath",
        "color-profile",
        "cursor",
        "defs",
        "desc",
        "discard",
        "ellipse",
        "feBlend",
        "feColorMatrix",
        "feComponentTransfer",
        "feComposite",
        "feConvolveMatrix",
        "feDiffuseLighting",
        "feDisplacementMap",
        "feDistantLight",
        "feDropShadow",
        "feFlood",
        "feFuncA",
        "feFuncB",
        "feFuncG",
        "feFuncR",
        "feGaussianBlur",
        "feImage",
        "feMerge",
        "feMergeNode",
        "feMorphology",
        "feOffset",
        "fePointLight",
        "feSpecularLighting",
        "feSpotLight",
        "feTile",
        "feTurbulence",
        "filter",
        "font",
        "font-face",
        "font-face-format",
        "font-face-name",
        "font-face-uri",
        "foreignObject",
        "g",
        "glyph",
        "glyphRef",
        "handler",
        "hatch",
        "hatchpath",
        "hkern",
        "image",
        "line",
        "linearGradient",
        "listener",
        "marker",
        "mask",
        "mesh",
        "meshgradient",
        "meshpatch",
        "meshrow",
        "metadata",
        "missing-glyph",
        "mpath",
        "path",
        "pattern",
        "polygon",
        "polyline",
        "prefetch",
        "radialGradient",
        "rect",
        "script",
        "set",
        "solidcolor",
        "stop",
        "style",
        "svg",
        "switch",
        "symbol",
        "tbreak",
        "text",
        "textArea",
        "textPath",
        "title",
        "tref",
        "tspan",
        "unknown",
        "use",
        "video",
        "view",
        "vkern"
      ];
      var svgAttributeNames = [
        "accent-height",
        "accumulate",
        "additive",
        "alignment-baseline",
        "alphabetic",
        "amplitude",
        "arabic-form",
        "ascent",
        "attributeName",
        "attributeType",
        "azimuth",
        "bandwidth",
        "baseFrequency",
        "baseProfile",
        "baseline-shift",
        "bbox",
        "begin",
        "bias",
        "by",
        "calcMode",
        "cap-height",
        "clip",
        "className",
        "clip-path",
        "clip-rule",
        "clipPathUnits",
        "color",
        "color-interpolation",
        "color-interpolation-filters",
        "color-profile",
        "color-rendering",
        "contentScriptType",
        "contentStyleType",
        "crossorigin",
        "cursor",
        "cx",
        "cy",
        "d",
        "defaultAction",
        "descent",
        "diffuseConstant",
        "direction",
        "display",
        "divisor",
        "dominant-baseline",
        "download",
        "dur",
        "dx",
        "dy",
        "edgeMode",
        "editable",
        "elevation",
        "enable-background",
        "end",
        "event",
        "exponent",
        "externalResourcesRequired",
        "fill",
        "fill-opacity",
        "fill-rule",
        "filter",
        "filterRes",
        "filterUnits",
        "flood-color",
        "flood-opacity",
        "focusHighlight",
        "focusable",
        "font-family",
        "font-size",
        "font-size-adjust",
        "font-stretch",
        "font-style",
        "font-variant",
        "font-weight",
        "format",
        "fr",
        "from",
        "fx",
        "fy",
        "g1",
        "g2",
        "glyph-name",
        "glyph-orientation-horizontal",
        "glyph-orientation-vertical",
        "glyphRef",
        "gradientTransform",
        "gradientUnits",
        "handler",
        "hanging",
        "hatchContentUnits",
        "hatchUnits",
        "height",
        "horiz-adv-x",
        "horiz-origin-x",
        "horiz-origin-y",
        "href",
        "hreflang",
        "id",
        "ideographic",
        "image-rendering",
        "in",
        "in2",
        "initialVisibility",
        "intercept",
        "k",
        "k1",
        "k2",
        "k3",
        "k4",
        "kernelMatrix",
        "kernelUnitLength",
        "kerning",
        "keyPoints",
        "keySplines",
        "keyTimes",
        "lengthAdjust",
        "letter-spacing",
        "lighting-color",
        "limitingConeAngle",
        "local",
        "marker-end",
        "marker-mid",
        "marker-start",
        "markerHeight",
        "markerUnits",
        "markerWidth",
        "mask",
        "maskContentUnits",
        "maskUnits",
        "mathematical",
        "max",
        "media",
        "mediaCharacterEncoding",
        "mediaContentEncodings",
        "mediaSize",
        "mediaTime",
        "method",
        "min",
        "mode",
        "name",
        "nav-down",
        "nav-down-left",
        "nav-down-right",
        "nav-left",
        "nav-next",
        "nav-prev",
        "nav-right",
        "nav-up",
        "nav-up-left",
        "nav-up-right",
        "numOctaves",
        "observer",
        "offset",
        "opacity",
        "operator",
        "order",
        "orient",
        "orientation",
        "origin",
        "overflow",
        "overlay",
        "overline-position",
        "overline-thickness",
        "panose-1",
        "path",
        "pathLength",
        "patternContentUnits",
        "patternTransform",
        "patternUnits",
        "phase",
        "pitch",
        "playbackOrder",
        "playbackorder",
        "pointer-events",
        "points",
        "pointsAtX",
        "pointsAtY",
        "pointsAtZ",
        "preserveAlpha",
        "preserveAspectRatio",
        "primitiveUnits",
        "propagate",
        "r",
        "radius",
        "refX",
        "refY",
        "rendering-intent",
        "repeatCount",
        "repeatDur",
        "requiredExtensions",
        "requiredFeatures",
        "requiredFonts",
        "requiredFormats",
        "restart",
        "result",
        "rotate",
        "rx",
        "ry",
        "scale",
        "seed",
        "shape-rendering",
        "side",
        "slope",
        "snapshotTime",
        "spacing",
        "specularConstant",
        "specularExponent",
        "spreadMethod",
        "src",
        "startOffset",
        "stdDeviation",
        "stemh",
        "stemv",
        "stitchTiles",
        "stop-color",
        "stop-opacity",
        "strikethrough-position",
        "strikethrough-thickness",
        "string",
        "stroke",
        "stroke-dasharray",
        "stroke-dashoffset",
        "stroke-linecap",
        "stroke-linejoin",
        "stroke-miterlimit",
        "stroke-opacity",
        "stroke-width",
        "style",
        "surfaceScale",
        "syncBehavior",
        "syncBehaviorDefault",
        "syncMaster",
        "syncTolerance",
        "syncToleranceDefault",
        "systemLanguage",
        "tableValues",
        "target",
        "targetX",
        "targetY",
        "text-anchor",
        "text-decoration",
        "text-rendering",
        "textLength",
        "timelineBegin",
        "timelinebegin",
        "title",
        "to",
        "transform",
        "transformBehavior",
        "type",
        "u1",
        "u2",
        "underline-position",
        "underline-thickness",
        "unicode",
        "unicode-bidi",
        "unicode-range",
        "units-per-em",
        "v-alphabetic",
        "v-hanging",
        "v-ideographic",
        "v-mathematical",
        "values",
        "version",
        "vert-adv-y",
        "vert-origin-x",
        "vert-origin-y",
        "viewBox",
        "viewTarget",
        "visibility",
        "width",
        "widths",
        "word-spacing",
        "writing-mode",
        "x",
        "x-height",
        "x1",
        "x2",
        "xChannelSelector",
        "y",
        "y1",
        "y2",
        "yChannelSelector",
        "z",
        "zoomAndPan"
      ];
      var htmlAttributeNames = [
        "accept",
        "acceptCharset",
        "accessKey",
        "action",
        "allow",
        "allowFullScreen",
        "allowTransparency",
        "alt",
        "async",
        "autoComplete",
        "autoFocus",
        "autoPlay",
        "capture",
        "cellPadding",
        "cellSpacing",
        "challenge",
        "charSet",
        "checked",
        "cite",
        "classID",
        "className",
        "colSpan",
        "cols",
        "content",
        "contentEditable",
        "contextMenu",
        "controls",
        "coords",
        "crossOrigin",
        "data",
        "dateTime",
        "default",
        "defer",
        "dir",
        "disabled",
        "download",
        "draggable",
        "encType",
        "form",
        "formAction",
        "formEncType",
        "formMethod",
        "formNoValidate",
        "formTarget",
        "frameBorder",
        "headers",
        "height",
        "hidden",
        "high",
        "href",
        "hrefLang",
        "htmlFor",
        "httpEquiv",
        "icon",
        "id",
        "inputMode",
        "integrity",
        "is",
        "keyParams",
        "keyType",
        "kind",
        "label",
        "lang",
        "list",
        "loop",
        "low",
        "manifest",
        "marginHeight",
        "marginWidth",
        "max",
        "maxLength",
        "media",
        "mediaGroup",
        "method",
        "min",
        "minLength",
        "multiple",
        "muted",
        "name",
        "noValidate",
        "nonce",
        "open",
        "optimum",
        "pattern",
        "placeholder",
        "poster",
        "preload",
        "profile",
        "radioGroup",
        "readOnly",
        "rel",
        "required",
        "reversed",
        "role",
        "rowSpan",
        "rows",
        "sandbox",
        "scope",
        "scoped",
        "scrolling",
        "seamless",
        "selected",
        "shape",
        "size",
        "sizes",
        "span",
        "spellCheck",
        "src",
        "srcDoc",
        "srcLang",
        "srcSet",
        "start",
        "step",
        "style",
        "summary",
        "tabIndex",
        "target",
        "title",
        "type",
        "useMap",
        "value",
        "width",
        "wmode",
        "wrap"
      ];
    }
  });

  // node_modules/reaction/lib/virtualDOM/container/element/svg.js
  var require_svg = __commonJS({
    "node_modules/reaction/lib/virtualDOM/container/element/svg.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return SVGElement;
        }
      });
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _name = require_name();
      var _constants = require_constants();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var SVGElement = class extends _element.default {
        constructor(tagName, props) {
          const domElement = document.createElementNS(_constants.HTTP_WWW_W3_ORG_2000_SVG, tagName);
          super(props, domElement);
        }
        isAttributeName(name) {
          return (0, _name.isSVGAttributeName)(name);
        }
      };
    }
  });

  // node_modules/reaction/lib/virtualDOM/container/element/html.js
  var require_html = __commonJS({
    "node_modules/reaction/lib/virtualDOM/container/element/html.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return HTMLElement;
        }
      });
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _name = require_name();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var HTMLElement = class extends _element.default {
        constructor(tagName, props) {
          const domElement = document.createElement(tagName);
          super(props, domElement);
        }
        isAttributeName(name) {
          return (0, _name.isHTMLAttributeName)(name);
        }
      };
    }
  });

  // node_modules/reaction/lib/virtualDOM/react/class.js
  var require_class = __commonJS({
    "node_modules/reaction/lib/virtualDOM/react/class.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactClassElement;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactClassElement = class extends _react.default {
        constructor(reactClass, props) {
          super(props);
          this.reactClass = reactClass;
          const initialState = this.getInitialState();
          this.setInitialState(initialState);
        }
        render(update) {
          return this.reactClass.render.call(this, update, this);
        }
        getInitialState() {
          return this.reactClass.getInitialState.call(this);
        }
        getChildContext(context) {
          return this.reactClass.getChildContext.call(this, context);
        }
        childContextSet(childContext) {
          this.reactClass.childContextSet.call(this, childContext);
        }
        componentDidMount() {
          this.reactClass.componentDidMount.call(this);
        }
        componentWillUnmount() {
          this.reactClass.componentWillUnmount.call(this);
        }
      };
    }
  });

  // node_modules/reaction/lib/virtualDOM/react/function.js
  var require_function = __commonJS({
    "node_modules/reaction/lib/virtualDOM/react/function.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactFunctionElement;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactFunctionElement = class extends _react.default {
        constructor(reactFunction, props) {
          super(props);
          this.reactFunction = reactFunction;
        }
        render(update) {
          return this.reactFunction(this.props, this.context, update, this);
        }
        getInitialState() {
        }
        getChildContext(context) {
          return context;
        }
        childContextSet(childContext) {
        }
        componentDidMount() {
        }
        componentWillUnmount() {
        }
      };
    }
  });

  // node_modules/reaction/lib/virtualDOM/container/textElement.js
  var require_textElement = __commonJS({
    "node_modules/reaction/lib/virtualDOM/container/textElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TextElement;
        }
      });
      var _container = /* @__PURE__ */ _interop_require_default(require_container());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TextElement = class extends _container.default {
        constructor(text) {
          const domElement = document.createTextNode(text), children = [], props = {
            children
          };
          super(props, domElement);
        }
        mount(parent, reference, context) {
          super.mount(parent, reference);
        }
        unmount(context) {
          super.unmount();
        }
        getText() {
          const nodeValue = this.domElement.nodeValue, text = nodeValue;
          return text;
        }
        setText(text) {
          const nodeValue = text;
          this.domElement.nodeValue = nodeValue;
        }
      };
    }
  });

  // node_modules/reaction/lib/utilities/sanitiise.js
  var require_sanitiise = __commonJS({
    "node_modules/reaction/lib/utilities/sanitiise.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get removeFalseyChildren() {
          return removeFalseyChildren;
        },
        get replaceStringsWithTextChildren() {
          return replaceStringsWithTextChildren;
        }
      });
      var _textElement = /* @__PURE__ */ _interop_require_default(require_textElement());
      var _constants = require_constants();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function removeFalseyChildren(children) {
        children = children.reduce((children2, child) => {
          if (child) {
            children2.push(child);
          }
          return children2;
        }, []);
        return children;
      }
      function replaceStringsWithTextChildren(children) {
        children = children.map((child) => {
          if (typeof child === _constants.STRING) {
            const text = child, textElement = new _textElement.default(text);
            child = textElement;
          }
          return child;
        });
        return children;
      }
    }
  });

  // node_modules/reaction/lib/react.js
  var require_react2 = __commonJS({
    "node_modules/reaction/lib/react.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reactClass = /* @__PURE__ */ _interop_require_default(require_reactClass());
      var _reactComponent = /* @__PURE__ */ _interop_require_default(require_reactComponent());
      var _svg = /* @__PURE__ */ _interop_require_default(require_svg());
      var _html = /* @__PURE__ */ _interop_require_default(require_html());
      var _class = /* @__PURE__ */ _interop_require_default(require_class());
      var _function = /* @__PURE__ */ _interop_require_default(require_function());
      var _array = require_array();
      var _name = require_name();
      var _constants = require_constants();
      var _sanitiise = require_sanitiise();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function createClass(object) {
        return _reactClass.default.create(object);
      }
      function createElement(firstArgument, properties, ...children) {
        let element = null;
        if (firstArgument) {
          children = sanitiseChildren(children);
          const props = Object.assign({}, properties, {
            children
          });
          if (false) {
          } else if (typeof firstArgument === _constants.STRING) {
            const tagName = firstArgument;
            element = (0, _name.isSVGTagName)(tagName) ? new _svg.default(tagName, props) : new _html.default(tagName, props);
          } else if (_reactClass.default.isPrototypeOf(firstArgument)) {
            const reactClass = firstArgument, reactClassElement = new _class.default(reactClass, props);
            element = reactClassElement;
            const { mixins } = reactClass;
            assignMixins(mixins, element);
          } else if (_reactComponent.default.isPrototypeOf(firstArgument)) {
            const ReactComponentSubClass = firstArgument, reactComponent = new ReactComponentSubClass(props);
            element = reactComponent;
            assignReactComponentMixins(ReactComponentSubClass, element);
          } else if (typeof firstArgument === _constants.FUNCTION) {
            const reactFunction = firstArgument, reactFunctionElement = new _function.default(reactFunction, props);
            element = reactFunctionElement;
          }
        }
        return element;
      }
      var Component = _reactComponent.default;
      var React = {
        Component,
        createClass,
        createElement
      };
      var _default = React;
      function sanitiseChildren(children) {
        children = (0, _array.flatten)(children);
        children = (0, _sanitiise.removeFalseyChildren)(children);
        children = (0, _sanitiise.replaceStringsWithTextChildren)(children);
        return children;
      }
      function assignReactComponentMixins(ReactComponentSubClass, element) {
        const { mixins } = ReactComponentSubClass;
        const ReactComponentSubClassPrototype = Object.getPrototypeOf(ReactComponentSubClass);
        if (ReactComponentSubClassPrototype !== _reactComponent.default) {
          ReactComponentSubClass = ReactComponentSubClassPrototype;
          assignReactComponentMixins(ReactComponentSubClass, element);
        }
        assignMixins(mixins, element);
      }
      function assignMixins(mixins, element) {
        if (mixins) {
          mixins.forEach((mixin) => {
            const { name } = mixin;
            element[name] = mixin.bind(element);
          });
        }
      }
    }
  });

  // node_modules/reaction/lib/reactDOM.js
  var require_reactDOM = __commonJS({
    "node_modules/reaction/lib/reactDOM.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactDOM;
        }
      });
      var _container = /* @__PURE__ */ _interop_require_default(require_container());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactDOM = class {
        static render(element, parentDOMElement) {
          const parent = _container.default.fromDOMElement(parentDOMElement), reference = null, context = {};
          element.mount(parent, reference, context);
        }
      };
    }
  });

  // node_modules/reaction/lib/index.js
  var require_lib = __commonJS({
    "node_modules/reaction/lib/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get React() {
          return _react.default;
        },
        get ReactDOM() {
          return _reactDOM.default;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react2());
      var _reactDOM = /* @__PURE__ */ _interop_require_default(require_reactDOM());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
    }
  });

  // lib/example/reduxApp/redux.js
  var require_redux = __commonJS({
    "lib/example/reduxApp/redux.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get combineReducers() {
          return combineReducers;
        },
        get createStore() {
          return createStore;
        }
      });
      var createStore = (reducer) => {
        let state, listeners = [];
        const getState = () => {
          return state;
        };
        const dispatch = (action) => {
          state = reducer(state, action);
          listeners.forEach((listener) => listener());
        };
        const subscribe = (listener) => {
          listeners.push(listener);
          return () => {
            unsubscribe(listener);
          };
        };
        const unsubscribe = (l) => {
          listeners = listeners.filter((listener) => {
            return listener !== l;
          });
        };
        dispatch();
        return {
          getState,
          dispatch,
          subscribe,
          unsubscribe
        };
      };
      var combineReducers = (reducers) => {
        return (state = {}, action) => {
          const keys = Object.keys(reducers), nextState = keys.reduce((nextState2, key) => {
            const reducer = reducers[key];
            nextState2[key] = reducer(state[key], action);
            return nextState2;
          }, {});
          return nextState;
        };
      };
    }
  });

  // lib/example/reduxApp/constants.js
  var require_constants2 = __commonJS({
    "lib/example/reduxApp/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ADD_TODO() {
          return ADD_TODO;
        },
        get SET_VISIBILITY_FILTER() {
          return SET_VISIBILITY_FILTER;
        },
        get SHOW_ACTIVE() {
          return SHOW_ACTIVE;
        },
        get SHOW_ALL() {
          return SHOW_ALL;
        },
        get SHOW_COMPLETED() {
          return SHOW_COMPLETED;
        },
        get TOGGLE_TODO() {
          return TOGGLE_TODO;
        }
      });
      var ADD_TODO = "ADD_TODO";
      var SHOW_ALL = "SHOW_ALL";
      var SHOW_ACTIVE = "SHOW_ACTIVE";
      var TOGGLE_TODO = "TOGGLE_TODO";
      var SHOW_COMPLETED = "SHOW_COMPLETED";
      var SET_VISIBILITY_FILTER = "SET_VISIBILITY_FILTER";
    }
  });

  // lib/example/reduxApp/reducer/todos.js
  var require_todos = __commonJS({
    "lib/example/reduxApp/reducer/todos.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return todos;
        }
      });
      var _constants = require_constants2();
      function todos(state = [], action = {}) {
        const { type } = action;
        let todos1 = state;
        switch (type) {
          case _constants.ADD_TODO:
            todos1 = addTodoToTodos(todos1, action);
            break;
          case _constants.TOGGLE_TODO:
            todos1 = toggleTodos(todos1, action);
            break;
        }
        state = todos1;
        return state;
      }
      function addTodoToTodos(todos2, action) {
        const { id, text } = action, completed = false, todo = {
          id,
          text,
          completed
        };
        todos2 = [
          ...todos2,
          todo
        ];
        return todos2;
      }
      function toggleTodos(todos2, action) {
        const { id } = action;
        todos2 = todos2.map((todo) => {
          if (todo.id === id) {
            let { completed } = todo;
            completed = !completed;
            todo.completed = completed;
          }
          return todo;
        });
        return todos2;
      }
    }
  });

  // lib/example/reduxApp/reducer/visibilityFilter.js
  var require_visibilityFilter = __commonJS({
    "lib/example/reduxApp/reducer/visibilityFilter.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return visibilityFilter;
        }
      });
      var _constants = require_constants2();
      function visibilityFilter(state = _constants.SHOW_ALL, action = {}) {
        const { type } = action;
        switch (type) {
          case _constants.SET_VISIBILITY_FILTER:
            const { visibilityFilter: visibilityFilter1 } = action;
            state = visibilityFilter1;
            break;
        }
        return state;
      }
    }
  });

  // lib/example/reduxApp/reducer.js
  var require_reducer = __commonJS({
    "lib/example/reduxApp/reducer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _redux = require_redux();
      var _todos = /* @__PURE__ */ _interop_require_default(require_todos());
      var _visibilityFilter = /* @__PURE__ */ _interop_require_default(require_visibilityFilter());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var reducer = (0, _redux.combineReducers)({
        todos: _todos.default,
        visibilityFilter: _visibilityFilter.default
      });
      var _default = reducer;
    }
  });

  // lib/example/reduxApp/component/filterLink.js
  var require_filterLink = __commonJS({
    "lib/example/reduxApp/component/filterLink.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return FilterLink;
        }
      });
      var _reaction = require_lib();
      var _constants = require_constants2();
      var { Component } = _reaction.React;
      var FilterLink = class extends Component {
        componentDidMount() {
          const { store } = this.context;
          this.unsubscribe = store.subscribe(() => this.forceUpdate());
        }
        componentWillUnmount() {
          this.unsubscribe();
        }
        render() {
          const { store } = this.context, state = store.getState(), { visibilityFilter } = state, { children, filter } = this.props, active = filter === visibilityFilter;
          if (active) {
            return /* @__PURE__ */ _reaction.React.createElement("span", null, children);
          }
          return /* @__PURE__ */ _reaction.React.createElement("a", {
            href: "#",
            className: "filter",
            onClick: (event) => {
              event.preventDefault();
              const type = _constants.SET_VISIBILITY_FILTER, visibilityFilter2 = filter, action = {
                type,
                visibilityFilter: visibilityFilter2
              };
              store.dispatch(action);
            }
          }, children);
        }
      };
    }
  });

  // lib/example/reduxApp/component/footer.js
  var require_footer = __commonJS({
    "lib/example/reduxApp/component/footer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _filterLink = /* @__PURE__ */ _interop_require_default(require_filterLink());
      var _constants = require_constants2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Footer = (props, context) => /* @__PURE__ */ _reaction.React.createElement("p", null, "Show: ", /* @__PURE__ */ _reaction.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_ALL
      }, "All"), " - ", /* @__PURE__ */ _reaction.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_ACTIVE
      }, "Active"), " - ", /* @__PURE__ */ _reaction.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_COMPLETED
      }, "Completed"));
      var _default = Footer;
    }
  });

  // lib/example/reduxApp/component/addTodo.js
  var require_addTodo = __commonJS({
    "lib/example/reduxApp/component/addTodo.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _constants = require_constants2();
      var id = 0;
      var inputDOMElement;
      var AddTodo = (props, context) => {
        const { store } = context;
        return /* @__PURE__ */ _reaction.React.createElement("div", null, /* @__PURE__ */ _reaction.React.createElement("input", {
          ref: (domElement) => {
            inputDOMElement = domElement;
          }
        }), /* @__PURE__ */ _reaction.React.createElement("button", {
          onClick: () => {
            const type = _constants.ADD_TODO, text = inputDOMElement.value, action = {
              type,
              text,
              id
            };
            id++;
            store.dispatch(action);
            inputDOMElement.value = "";
          }
        }, "Add todo"));
      };
      var _default = AddTodo;
    }
  });

  // lib/example/reduxApp/component/todoListItem.js
  var require_todoListItem = __commonJS({
    "lib/example/reduxApp/component/todoListItem.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var TodoListItem = (props, context) => {
        const { clickHandler, completed, text } = props, textDecoration = completed ? "line-through" : "none", style = {
          textDecoration
        };
        return /* @__PURE__ */ _reaction.React.createElement("li", {
          style,
          onClick: clickHandler
        }, text);
      };
      var _default = TodoListItem;
    }
  });

  // lib/example/reduxApp/component/todoListItems.js
  var require_todoListItems = __commonJS({
    "lib/example/reduxApp/component/todoListItems.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TodoListItems;
        }
      });
      var _reaction = require_lib();
      var _todoListItem = /* @__PURE__ */ _interop_require_default(require_todoListItem());
      var _constants = require_constants2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var { Component } = _reaction.React;
      var TodoListItems = class extends Component {
        componentDidMount() {
          const { store } = this.context;
          this.unsubscribe = store.subscribe(() => this.forceUpdate());
        }
        componentWillUnmount() {
          this.unsubscribe();
        }
        render() {
          const { store } = this.context, state = store.getState(), { todos, visibilityFilter } = state, visibleTodos = getVisibleTodos(todos, visibilityFilter), items = visibleTodos.map((visibleTodo) => {
            const { id, text, completed } = visibleTodo;
            return /* @__PURE__ */ _reaction.React.createElement(_todoListItem.default, {
              text,
              completed,
              clickHandler: () => {
                const type = _constants.TOGGLE_TODO, action = {
                  type,
                  id
                };
                store.dispatch(action);
              }
            });
          });
          return items;
        }
      };
      var getVisibleTodos = (todos, visibilityFilter) => {
        let visibleTodos;
        switch (visibilityFilter) {
          case _constants.SHOW_ALL:
            visibleTodos = todos;
            break;
          case _constants.SHOW_ACTIVE:
            visibleTodos = todos.filter((todo) => {
              const { completed } = todo, active = !completed;
              return active;
            });
            break;
          case _constants.SHOW_COMPLETED:
            visibleTodos = todos.filter((todo) => {
              const { completed } = todo;
              return completed;
            });
            break;
        }
        return visibleTodos;
      };
    }
  });

  // lib/example/reduxApp/component/todoList.js
  var require_todoList = __commonJS({
    "lib/example/reduxApp/component/todoList.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _todoListItems = /* @__PURE__ */ _interop_require_default(require_todoListItems());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TodoList = (props, context) => /* @__PURE__ */ _reaction.React.createElement("ul", null, /* @__PURE__ */ _reaction.React.createElement(_todoListItems.default, null));
      var _default = TodoList;
    }
  });

  // lib/example/reduxApp/component/todoApp.js
  var require_todoApp = __commonJS({
    "lib/example/reduxApp/component/todoApp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _footer = /* @__PURE__ */ _interop_require_default(require_footer());
      var _addTodo = /* @__PURE__ */ _interop_require_default(require_addTodo());
      var _todoList = /* @__PURE__ */ _interop_require_default(require_todoList());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TodoApp = (props, context) => /* @__PURE__ */ _reaction.React.createElement("div", null, /* @__PURE__ */ _reaction.React.createElement(_addTodo.default, null), /* @__PURE__ */ _reaction.React.createElement(_todoList.default, null), /* @__PURE__ */ _reaction.React.createElement(_footer.default, null));
      var _default = TodoApp;
    }
  });

  // lib/example/reduxApp/component/provider.js
  var require_provider = __commonJS({
    "lib/example/reduxApp/component/provider.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Provider;
        }
      });
      var _reaction = require_lib();
      var { Component } = _reaction.React;
      var Provider = class extends Component {
        getChildContext(context) {
          const { store } = this.props, childContext = {
            store
          };
          return childContext;
        }
        render() {
          const { children } = this.props;
          return children;
        }
      };
    }
  });

  // lib/example/reduxApp.js
  var require_reduxApp = __commonJS({
    "lib/example/reduxApp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return reduxApp;
        }
      });
      var _reaction = require_lib();
      var _redux = require_redux();
      var _reducer = /* @__PURE__ */ _interop_require_default(require_reducer());
      var _todoApp = /* @__PURE__ */ _interop_require_default(require_todoApp());
      var _provider = /* @__PURE__ */ _interop_require_default(require_provider());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function reduxApp() {
        const store = (0, _redux.createStore)(_reducer.default), rootDOMElement = document.getElementById("root");
        _reaction.ReactDOM.render(/* @__PURE__ */ _reaction.React.createElement(_provider.default, {
          store
        }, /* @__PURE__ */ _reaction.React.createElement(_todoApp.default, null)), rootDOMElement);
      }
    }
  });

  // lib/combineRules.js
  var require_combineRules = __commonJS({
    "lib/combineRules.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var combineRules = (rules) => {
        return (action) => {
          const keys = Object.keys(rules), update = keys.reduce((update2, key) => {
            const rule = rules[key];
            update2[key] = rule(action);
            return update2;
          }, {});
          return update;
        };
      };
      var _default = combineRules;
    }
  });

  // lib/createDispatcher.js
  var require_createDispatcher = __commonJS({
    "lib/createDispatcher.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var createDispatcher = (rule) => {
        let listeners = [];
        const dispatch = (action) => {
          const update = rule(action);
          listeners.forEach((listener) => {
            const { ruleNames } = listener;
            if (ruleNames.length === 0 || ruleNames.some((ruleName) => update[ruleName] !== void 0)) {
              listener(update);
            }
          });
        };
        const subscribe = (listener, ...ruleNames) => {
          Object.assign(listener, {
            ruleNames
          });
          listeners.push(listener);
          return () => unsubscribe(listener);
        };
        const unsubscribe = (l) => {
          listeners = listeners.filter((listener) => listener !== l);
        };
        return {
          dispatch,
          subscribe,
          unsubscribe
        };
      };
      var _default = createDispatcher;
    }
  });

  // lib/index.js
  var require_index = __commonJS({
    "lib/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get combineRules() {
          return _combineRules.default;
        },
        get createDispatcher() {
          return _createDispatcher.default;
        }
      });
      var _combineRules = /* @__PURE__ */ _interop_require_default(require_combineRules());
      var _createDispatcher = /* @__PURE__ */ _interop_require_default(require_createDispatcher());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
    }
  });

  // lib/example/inferenceApp/constants.js
  var require_constants3 = __commonJS({
    "lib/example/inferenceApp/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ADD_TODO() {
          return ADD_TODO;
        },
        get SET_VISIBILITY_FILTER() {
          return SET_VISIBILITY_FILTER;
        },
        get SHOW_ACTIVE() {
          return SHOW_ACTIVE;
        },
        get SHOW_ALL() {
          return SHOW_ALL;
        },
        get SHOW_COMPLETED() {
          return SHOW_COMPLETED;
        }
      });
      var ADD_TODO = "ADD_TODO";
      var SHOW_ALL = "show-all";
      var SHOW_ACTIVE = "show-active";
      var SHOW_COMPLETED = "show-completed";
      var SET_VISIBILITY_FILTER = "SET_VISIBILITY_FILTER";
    }
  });

  // lib/example/inferenceApp/rule/addTodo.js
  var require_addTodo2 = __commonJS({
    "lib/example/inferenceApp/rule/addTodo.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return addTodo;
        }
      });
      var _constants = require_constants3();
      function addTodo(action = {}) {
        const { type } = action;
        let update;
        switch (type) {
          case _constants.ADD_TODO:
            const { text } = action;
            update = {
              text
            };
            break;
        }
        return update;
      }
    }
  });

  // lib/example/inferenceApp/rule/setVisibilityFilter.js
  var require_setVisibilityFilter = __commonJS({
    "lib/example/inferenceApp/rule/setVisibilityFilter.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return setVisibilityFilter;
        }
      });
      var _constants = require_constants3();
      function setVisibilityFilter(action = {}) {
        const { type } = action;
        let update;
        switch (type) {
          case _constants.SET_VISIBILITY_FILTER:
            const { visibilityFilter } = action;
            update = {
              visibilityFilter
            };
            break;
        }
        return update;
      }
    }
  });

  // lib/example/inferenceApp/rule.js
  var require_rule = __commonJS({
    "lib/example/inferenceApp/rule.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _addTodo = /* @__PURE__ */ _interop_require_default(require_addTodo2());
      var _setVisibilityFilter = /* @__PURE__ */ _interop_require_default(require_setVisibilityFilter());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var rule = (0, _index.combineRules)({
        addTodo: _addTodo.default,
        setVisibilityFilter: _setVisibilityFilter.default
      });
      var _default = rule;
    }
  });

  // lib/example/inferenceApp/dispatcher.js
  var require_dispatcher = __commonJS({
    "lib/example/inferenceApp/dispatcher.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _rule = /* @__PURE__ */ _interop_require_default(require_rule());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var dispatcher = (0, _index.createDispatcher)(_rule.default);
      var _default = dispatcher;
    }
  });

  // lib/example/inferenceApp/component/filterLink.js
  var require_filterLink2 = __commonJS({
    "lib/example/inferenceApp/component/filterLink.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _dispatcher = /* @__PURE__ */ _interop_require_default(require_dispatcher());
      var _constants = require_constants3();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var FilterLink = (props, context) => {
        const { children, filter } = props, className = `${filter} filter`, firstChild = first(children), text = firstChild.getText();
        return /* @__PURE__ */ _reaction.React.createElement("div", {
          className
        }, /* @__PURE__ */ _reaction.React.createElement("a", {
          href: "#",
          onClick: (event) => {
            event.preventDefault();
            const type = _constants.SET_VISIBILITY_FILTER, visibilityFilter = filter, action = {
              type,
              visibilityFilter
            };
            _dispatcher.default.dispatch(action);
          }
        }, text), /* @__PURE__ */ _reaction.React.createElement("span", null, text));
      };
      var _default = FilterLink;
      function first(array) {
        return array[0];
      }
    }
  });

  // lib/example/inferenceApp/component/footer.js
  var require_footer2 = __commonJS({
    "lib/example/inferenceApp/component/footer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _filterLink = /* @__PURE__ */ _interop_require_default(require_filterLink2());
      var _constants = require_constants3();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Footer = (props, context) => /* @__PURE__ */ _reaction.React.createElement("p", null, "Show: ", /* @__PURE__ */ _reaction.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_ALL
      }, "All"), " - ", /* @__PURE__ */ _reaction.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_ACTIVE
      }, "Active"), " - ", /* @__PURE__ */ _reaction.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_COMPLETED
      }, "Completed"));
      var _default = Footer;
    }
  });

  // lib/example/inferenceApp/component/addTodo.js
  var require_addTodo3 = __commonJS({
    "lib/example/inferenceApp/component/addTodo.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _dispatcher = /* @__PURE__ */ _interop_require_default(require_dispatcher());
      var _constants = require_constants3();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var inputDOMElement;
      var AddTodo = (props, context) => {
        return /* @__PURE__ */ _reaction.React.createElement("div", null, /* @__PURE__ */ _reaction.React.createElement("input", {
          ref: (domElement) => {
            inputDOMElement = domElement;
          }
        }), /* @__PURE__ */ _reaction.React.createElement("button", {
          onClick: () => {
            const type = _constants.ADD_TODO, text = inputDOMElement.value, action = {
              type,
              text
            };
            _dispatcher.default.dispatch(action);
            inputDOMElement.value = "";
          }
        }, "Add todo"));
      };
      var _default = AddTodo;
    }
  });

  // lib/example/inferenceApp/component/todoListItem.js
  var require_todoListItem2 = __commonJS({
    "lib/example/inferenceApp/component/todoListItem.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TodoListItem;
        }
      });
      var _reaction = require_lib();
      var { Component } = _reaction.React;
      var TodoListItem = class extends Component {
        render() {
          const { text } = this.props, className = "";
          return /* @__PURE__ */ _reaction.React.createElement("li", {
            className,
            onClick: () => {
              this.toggleClass("completed");
            }
          }, text);
        }
      };
    }
  });

  // lib/example/inferenceApp/component/todoListItems.js
  var require_todoListItems2 = __commonJS({
    "lib/example/inferenceApp/component/todoListItems.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TodoListItems;
        }
      });
      var _reaction = require_lib();
      var _dispatcher = /* @__PURE__ */ _interop_require_default(require_dispatcher());
      var _todoListItem = /* @__PURE__ */ _interop_require_default(require_todoListItem2());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var { Component } = _reaction.React;
      var TodoListItems = class extends Component {
        updateHandler(update) {
          if (update) {
            const { addTodo } = update;
            if (addTodo) {
              this.forceUpdate(update);
            }
          }
        }
        componentDidMount() {
          this.unsubscribe = _dispatcher.default.subscribe((update) => this.updateHandler(update));
        }
        componentWillUnmount() {
          this.unsubscribe();
        }
        render(update) {
          if (update) {
            let children = this.getChildren();
            const { addTodo } = update, { text } = addTodo;
            children = [
              ...children,
              /* @__PURE__ */ _reaction.React.createElement(_todoListItem.default, {
                text
              })
            ];
            return children;
          }
          return [];
        }
      };
    }
  });

  // lib/example/inferenceApp/component/todoList.js
  var require_todoList2 = __commonJS({
    "lib/example/inferenceApp/component/todoList.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _todoListItems = /* @__PURE__ */ _interop_require_default(require_todoListItems2());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TodoList = (props, context) => /* @__PURE__ */ _reaction.React.createElement("ul", null, /* @__PURE__ */ _reaction.React.createElement(_todoListItems.default, null));
      var _default = TodoList;
    }
  });

  // lib/example/inferenceApp/component/todoApp.js
  var require_todoApp2 = __commonJS({
    "lib/example/inferenceApp/component/todoApp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TodoApp;
        }
      });
      var _reaction = require_lib();
      var _footer = /* @__PURE__ */ _interop_require_default(require_footer2());
      var _addTodo = /* @__PURE__ */ _interop_require_default(require_addTodo3());
      var _todoList = /* @__PURE__ */ _interop_require_default(require_todoList2());
      var _dispatcher = /* @__PURE__ */ _interop_require_default(require_dispatcher());
      var _constants = require_constants3();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var { Component } = _reaction.React;
      var TodoApp = class extends Component {
        componentDidMount() {
          this.unsubscribe = _dispatcher.default.subscribe((update) => this.render(update));
        }
        componentWillUnmount() {
          this.unsubscribe();
        }
        render(update) {
          if (update) {
            const { setVisibilityFilter } = update;
            if (setVisibilityFilter) {
              const { visibilityFilter } = setVisibilityFilter, className = `${visibilityFilter} app`;
              this.setClass(className);
            }
          } else {
            const initialVisibilityFilter = _constants.SHOW_ALL, className = `${initialVisibilityFilter} app`;
            return /* @__PURE__ */ _reaction.React.createElement("div", {
              className
            }, /* @__PURE__ */ _reaction.React.createElement(_addTodo.default, null), /* @__PURE__ */ _reaction.React.createElement(_todoList.default, null), /* @__PURE__ */ _reaction.React.createElement(_footer.default, null));
          }
        }
      };
    }
  });

  // lib/example/inferenceApp.js
  var require_inferenceApp = __commonJS({
    "lib/example/inferenceApp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reaction = require_lib();
      var _todoApp = /* @__PURE__ */ _interop_require_default(require_todoApp2());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var inferenceApp = () => {
        const rootDOMElement = document.getElementById("root");
        _reaction.ReactDOM.render(/* @__PURE__ */ _reaction.React.createElement(_todoApp.default, null), rootDOMElement);
      };
      var _default = inferenceApp;
    }
  });

  // lib/examples.js
  var require_examples = __commonJS({
    "lib/examples.js"(exports) {
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      var _reduxApp = /* @__PURE__ */ _interop_require_default(require_reduxApp());
      var _inferenceApp = /* @__PURE__ */ _interop_require_default(require_inferenceApp());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      Object.assign(window, {
        reduxApp: _reduxApp.default,
        inferenceApp: _inferenceApp.default
      });
    }
  });
  require_examples();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibm9kZV9tb2R1bGVzL3JlYWN0aW9uL3NyYy9yZWFjdENsYXNzLmpzIiwgIm5vZGVfbW9kdWxlcy9yZWFjdGlvbi9zcmMvdXRpbGl0aWVzL2FycmF5LmpzIiwgIm5vZGVfbW9kdWxlcy9yZWFjdGlvbi9zcmMvdmlydHVhbERPTUVsZW1lbnQuanMiLCAibm9kZV9tb2R1bGVzL3JlYWN0aW9uL3NyYy9taXhpbnMvcmVhY3RFbGVtZW50LmpzIiwgIm5vZGVfbW9kdWxlcy9yZWFjdGlvbi9zcmMvdmlydHVhbERPTS9yZWFjdC5qcyIsICJub2RlX21vZHVsZXMvcmVhY3Rpb24vc3JjL3JlYWN0Q29tcG9uZW50LmpzIiwgIm5vZGVfbW9kdWxlcy9yZWFjdGlvbi9zcmMvdmlydHVhbERPTS9jb250YWluZXIuanMiLCAibm9kZV9tb2R1bGVzL3JlYWN0aW9uL3NyYy9jb25zdGFudHMuanMiLCAibm9kZV9tb2R1bGVzL3JlYWN0aW9uL3NyYy9taXhpbnMvY29udGFpbmVyRWxlbWVudC5qcyIsICJub2RlX21vZHVsZXMvcmVhY3Rpb24vc3JjL3ZpcnR1YWxET00vY29udGFpbmVyL2VsZW1lbnQuanMiLCAibm9kZV9tb2R1bGVzL3JlYWN0aW9uL3NyYy91dGlsaXRpZXMvbmFtZS5qcyIsICJub2RlX21vZHVsZXMvcmVhY3Rpb24vc3JjL3ZpcnR1YWxET00vY29udGFpbmVyL2VsZW1lbnQvc3ZnLmpzIiwgIm5vZGVfbW9kdWxlcy9yZWFjdGlvbi9zcmMvdmlydHVhbERPTS9jb250YWluZXIvZWxlbWVudC9odG1sLmpzIiwgIm5vZGVfbW9kdWxlcy9yZWFjdGlvbi9zcmMvdmlydHVhbERPTS9yZWFjdC9jbGFzcy5qcyIsICJub2RlX21vZHVsZXMvcmVhY3Rpb24vc3JjL3ZpcnR1YWxET00vcmVhY3QvZnVuY3Rpb24uanMiLCAibm9kZV9tb2R1bGVzL3JlYWN0aW9uL3NyYy92aXJ0dWFsRE9NL2NvbnRhaW5lci90ZXh0RWxlbWVudC5qcyIsICJub2RlX21vZHVsZXMvcmVhY3Rpb24vc3JjL3V0aWxpdGllcy9zYW5pdGlpc2UuanMiLCAibm9kZV9tb2R1bGVzL3JlYWN0aW9uL3NyYy9yZWFjdC5qcyIsICJub2RlX21vZHVsZXMvcmVhY3Rpb24vc3JjL3JlYWN0RE9NLmpzIiwgIm5vZGVfbW9kdWxlcy9yZWFjdGlvbi9zcmMvaW5kZXguanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvcmVkdXguanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvY29uc3RhbnRzLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL3JlZHVjZXIvdG9kb3MuanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvcmVkdWNlci92aXNpYmlsaXR5RmlsdGVyLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL3JlZHVjZXIuanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvY29tcG9uZW50L2ZpbHRlckxpbmsuanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvY29tcG9uZW50L2Zvb3Rlci5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9jb21wb25lbnQvYWRkVG9kby5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9jb21wb25lbnQvdG9kb0xpc3RJdGVtLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL2NvbXBvbmVudC90b2RvTGlzdEl0ZW1zLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL2NvbXBvbmVudC90b2RvTGlzdC5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9jb21wb25lbnQvdG9kb0FwcC5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9jb21wb25lbnQvcHJvdmlkZXIuanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAuanMiLCAic3JjL2NvbWJpbmVSdWxlcy5qcyIsICJzcmMvY3JlYXRlRGlzcGF0Y2hlci5qcyIsICJzcmMvaW5kZXguanMiLCAic3JjL2V4YW1wbGUvaW5mZXJlbmNlQXBwL2NvbnN0YW50cy5qcyIsICJzcmMvZXhhbXBsZS9pbmZlcmVuY2VBcHAvcnVsZS9hZGRUb2RvLmpzIiwgInNyYy9leGFtcGxlL2luZmVyZW5jZUFwcC9ydWxlL3NldFZpc2liaWxpdHlGaWx0ZXIuanMiLCAic3JjL2V4YW1wbGUvaW5mZXJlbmNlQXBwL3J1bGUuanMiLCAic3JjL2V4YW1wbGUvaW5mZXJlbmNlQXBwL2Rpc3BhdGNoZXIuanMiLCAic3JjL2V4YW1wbGUvaW5mZXJlbmNlQXBwL2NvbXBvbmVudC9maWx0ZXJMaW5rLmpzIiwgInNyYy9leGFtcGxlL2luZmVyZW5jZUFwcC9jb21wb25lbnQvZm9vdGVyLmpzIiwgInNyYy9leGFtcGxlL2luZmVyZW5jZUFwcC9jb21wb25lbnQvYWRkVG9kby5qcyIsICJzcmMvZXhhbXBsZS9pbmZlcmVuY2VBcHAvY29tcG9uZW50L3RvZG9MaXN0SXRlbS5qcyIsICJzcmMvZXhhbXBsZS9pbmZlcmVuY2VBcHAvY29tcG9uZW50L3RvZG9MaXN0SXRlbXMuanMiLCAic3JjL2V4YW1wbGUvaW5mZXJlbmNlQXBwL2NvbXBvbmVudC90b2RvTGlzdC5qcyIsICJzcmMvZXhhbXBsZS9pbmZlcmVuY2VBcHAvY29tcG9uZW50L3RvZG9BcHAuanMiLCAic3JjL2V4YW1wbGUvaW5mZXJlbmNlQXBwLmpzIiwgInNyYy9leGFtcGxlcy5qcyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlYWN0Q2xhc3Mge1xuICBjb25zdHJ1Y3RvcihyZW5kZXIsIGdldEluaXRpYWxTdGF0ZSwgZ2V0Q2hpbGRDb250ZXh0LCBjb21wb25lbnREaWRNb3VudCwgY29tcG9uZW50V2lsbFVubW91bnQsIG1peGlucykge1xuICAgIHRoaXMucmVuZGVyID0gcmVuZGVyO1xuXG4gICAgaWYgKGdldEluaXRpYWxTdGF0ZSkgeyB0aGlzLmdldEluaXRpYWxTdGF0ZSA9IGdldEluaXRpYWxTdGF0ZTsgfVxuICAgIGlmIChnZXRDaGlsZENvbnRleHQpIHsgdGhpcy5nZXRDaGlsZENvbnRleHQgPSBnZXRDaGlsZENvbnRleHQ7IH1cbiAgICBpZiAoY29tcG9uZW50RGlkTW91bnQpIHsgdGhpcy5jb21wb25lbnREaWRNb3VudCA9IGNvbXBvbmVudERpZE1vdW50OyB9XG4gICAgaWYgKGNvbXBvbmVudFdpbGxVbm1vdW50KSB7IHRoaXMuY29tcG9uZW50V2lsbFVubW91bnQgPSBjb21wb25lbnRXaWxsVW5tb3VudDsgfVxuXG4gICAgdGhpcy5taXhpbnMgPSBtaXhpbnM7XG4gIH1cblxuICBnZXRJbml0aWFsU3RhdGUoKSB7XG4gICAgcmV0dXJuIHt9O1xuICB9XG5cbiAgZ2V0Q2hpbGRDb250ZXh0KGNvbnRleHQpIHtcbiAgICByZXR1cm4gY29udGV4dDtcbiAgfVxuXG4gIGNoaWxkQ29udGV4dFNldChjaGlsZENvbnRleHQpIHtcbiAgICAvLy9cbiAgfVxuXG4gIGNvbXBvbmVudERpZE1vdW50KCkge1xuICAgIC8vL1xuICB9XG5cbiAgY29tcG9uZW50V2lsbFVubW91bnQoKSB7XG4gICAgLy8vXG4gIH1cblxuICBzdGF0aWMgY3JlYXRlKG9iamVjdCkge1xuICAgIGNvbnN0IHsgcmVuZGVyLCBnZXRJbml0aWFsU3RhdGUsIGdldENoaWxkQ29udGV4dCwgY29tcG9uZW50RGlkTW91bnQsIGNvbXBvbmVudFdpbGxVbm1vdW50LCBtaXhpbnMgfSA9IG9iamVjdDtcblxuICAgIHJldHVybiBuZXcgUmVhY3RDbGFzcyhyZW5kZXIsIGdldEluaXRpYWxTdGF0ZSwgZ2V0Q2hpbGRDb250ZXh0LCBjb21wb25lbnREaWRNb3VudCwgY29tcG9uZW50V2lsbFVubW91bnQsIG1peGlucyk7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGZpcnN0KGFycmF5KSB7IHJldHVybiBhcnJheVswXTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gZmxhdHRlbihhcnJheSkge1xuICByZXR1cm4gYXJyYXkucmVkdWNlKChhcnJheSwgZWxlbWVudCkgPT4ge1xuICAgIGFycmF5ID0gYXJyYXkuY29uY2F0KGVsZW1lbnQpOyAgLy8vXG4gICAgXG4gICAgcmV0dXJuIGFycmF5O1xuICB9LCBbXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBndWFyYW50ZWUoYXJyYXlPckVsZW1lbnQpIHtcbiAgYXJyYXlPckVsZW1lbnQgPSBhcnJheU9yRWxlbWVudCB8fCBbXTtcblxuICByZXR1cm4gQXJyYXkuaXNBcnJheShhcnJheU9yRWxlbWVudCkgP1xuICAgICAgICAgICBhcnJheU9yRWxlbWVudCA6XG4gICAgICAgICAgICBbYXJyYXlPckVsZW1lbnRdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVtYWluaW5nKGVsZW1lbnQsIGFycmF5KSB7XG4gIGlmIChlbGVtZW50ID09PSBudWxsKSB7XG4gICAgcmV0dXJuIGFycmF5O1xuICB9XG5cbiAgY29uc3QgaW5kZXggPSBpbmRleE9mKGVsZW1lbnQsIGFycmF5KTtcblxuICByZXR1cm4gYXJyYXkuc2xpY2UoaW5kZXggKyAxKTtcbn1cblxuZnVuY3Rpb24gaW5kZXhPZihlbGVtZW50LCBhcnJheSkge1xuICBsZXQgaW5kZXggPSBudWxsO1xuXG4gIGFycmF5LnNvbWUoKGN1cnJlbnRFbGVtZW50LCBjdXJyZW50RWxlbWVudEluZGV4KSA9PiB7XG4gICAgaWYgKGN1cnJlbnRFbGVtZW50ID09PSBlbGVtZW50KSB7XG4gICAgICBpbmRleCA9IGN1cnJlbnRFbGVtZW50SW5kZXg7XG5cbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfSk7XG5cbiAgcmV0dXJuIGluZGV4O1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBmaXJzdCB9IGZyb20gXCIuL3V0aWxpdGllcy9hcnJheVwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBWaXJ0dWFsRE9NRWxlbWVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgdGhpcy5wcm9wcyA9IHByb3BzO1xuICAgIHRoaXMucGFyZW50ID0gbnVsbDtcbiAgICB0aGlzLmNoaWxkcmVuID0gcHJvcHMuY2hpbGRyZW47ICAvLy9cbiAgfVxuXG4gIGdldFByb3BzKCkge1xuICAgIHJldHVybiB0aGlzLnByb3BzO1xuICB9XG5cbiAgZ2V0UGFyZW50KCkge1xuICAgIHJldHVybiB0aGlzLnBhcmVudDtcbiAgfVxuXG4gIGdldENoaWxkcmVuKCkge1xuICAgIHJldHVybiB0aGlzLmNoaWxkcmVuO1xuICB9XG5cbiAgZ2V0Rmlyc3RDaGlsZCgpIHtcbiAgICBjb25zdCBmaXJzdENoaWxkID0gZmlyc3QodGhpcy5jaGlsZHJlbikgfHwgbnVsbDtcblxuICAgIHJldHVybiBmaXJzdENoaWxkO1xuICB9XG5cbiAgbW91bnQocGFyZW50LCBjaGlsZHJlbikge1xuICAgIHRoaXMucGFyZW50ID0gcGFyZW50O1xuICAgIHRoaXMuY2hpbGRyZW4gPSBjaGlsZHJlbjtcbiAgfVxuXG4gIHVubW91bnQoKSB7XG4gICAgdGhpcy5wYXJlbnQgPSBudWxsO1xuICAgIHRoaXMuY2hpbGRyZW4gPSBudWxsO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cblxuXG5mdW5jdGlvbiBvbihldmVudFR5cGUsIGhhbmRsZXIpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIHJldHVybiBmaXJzdENoaWxkLm9uKGV2ZW50VHlwZSwgaGFuZGxlcik7XG59XG5cbmZ1bmN0aW9uIG9mZihldmVudFR5cGUsIGhhbmRsZXIpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIHJldHVybiBmaXJzdENoaWxkLm9mZihldmVudFR5cGUsIGhhbmRsZXIpO1xufVxuXG5mdW5jdGlvbiBzZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIHJldHVybiBmaXJzdENoaWxkLnNldEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSk7XG59XG5cbmZ1bmN0aW9uIGdldEF0dHJpYnV0ZShuYW1lKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICByZXR1cm4gZmlyc3RDaGlsZC5nZXRBdHRyaWJ1dGUobmFtZSk7XG59XG5cbmZ1bmN0aW9uIGNsZWFyQXR0cmlidXRlKG5hbWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIGZpcnN0Q2hpbGQuY2xlYXJBdHRyaWJ1dGUobmFtZSk7XG59XG5cbmZ1bmN0aW9uIGFkZEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgZmlyc3RDaGlsZC5hZGRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpO1xufVxuXG5mdW5jdGlvbiByZW1vdmVBdHRyaWJ1dGUobmFtZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgZmlyc3RDaGlsZC5yZW1vdmVBdHRyaWJ1dGUobmFtZSlcbn1cblxuZnVuY3Rpb24gaGFzQXR0cmlidXRlKG5hbWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIHJldHVybiBmaXJzdENoaWxkLmhhc0F0dHJpYnV0ZShuYW1lKTtcbn1cblxuZnVuY3Rpb24gc2V0Q2xhc3MoY2xhc3NOYW1lKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICBmaXJzdENoaWxkLnNldENsYXNzKGNsYXNzTmFtZSk7XG59XG5cbmZ1bmN0aW9uIGFkZENsYXNzKGNsYXNzTmFtZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgZmlyc3RDaGlsZC5hZGRDbGFzcyhjbGFzc05hbWUpO1xufVxuXG5mdW5jdGlvbiByZW1vdmVDbGFzcyhjbGFzc05hbWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIGZpcnN0Q2hpbGQucmVtb3ZlQ2xhc3MoY2xhc3NOYW1lKTtcbn1cblxuZnVuY3Rpb24gdG9nZ2xlQ2xhc3MoY2xhc3NOYW1lKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICBmaXJzdENoaWxkLnRvZ2dsZUNsYXNzKGNsYXNzTmFtZSk7XG59XG5cbmZ1bmN0aW9uIGhhc0NsYXNzKGNsYXNzTmFtZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgcmV0dXJuIGZpcnN0Q2hpbGQuaGFzQ2xhc3MoY2xhc3NOYW1lKTtcbn1cblxuZnVuY3Rpb24gaGFzQ2xhc3NlcyhjbGFzc05hbWVzKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICByZXR1cm4gZmlyc3RDaGlsZC5oYXNDbGFzc2VzKGNsYXNzTmFtZXMpO1xufVxuXG5mdW5jdGlvbiBjbGVhckNsYXNzZXMoKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICBmaXJzdENoaWxkLmNsZWFyQ2xhc3NlcygpO1xufVxuXG5mdW5jdGlvbiBnZXRUYWdOYW1lKCkge1xuICByZXR1cm4gbnVsbDsgIC8vL1xufVxuXG5mdW5jdGlvbiBnZXRTdHlsZShuYW1lKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICByZXR1cm4gZmlyc3RDaGlsZC5nZXRTdHlsZShuYW1lKTtcbn1cblxuZnVuY3Rpb24gc2V0U3R5bGUobmFtZSwgdmFsdWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIGZpcnN0Q2hpbGQuc2V0U3R5bGUobmFtZSwgdmFsdWUpO1xufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIG9uLFxuICBvZmYsXG4gIHNldEF0dHJpYnV0ZSxcbiAgZ2V0QXR0cmlidXRlLFxuICBjbGVhckF0dHJpYnV0ZSxcbiAgYWRkQXR0cmlidXRlLFxuICByZW1vdmVBdHRyaWJ1dGUsXG4gIGhhc0F0dHJpYnV0ZSxcbiAgc2V0Q2xhc3MsXG4gIGFkZENsYXNzLFxuICByZW1vdmVDbGFzcyxcbiAgdG9nZ2xlQ2xhc3MsXG4gIGhhc0NsYXNzLFxuICBoYXNDbGFzc2VzLFxuICBjbGVhckNsYXNzZXMsXG4gIGdldFRhZ05hbWUsXG4gIGdldFN0eWxlLFxuICBzZXRTdHlsZVxufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFZpcnR1YWxET01FbGVtZW50IGZyb20gXCIuLi92aXJ0dWFsRE9NRWxlbWVudFwiO1xuaW1wb3J0IHJlYWN0RWxlbWVudE1peGlucyBmcm9tIFwiLi4vbWl4aW5zL3JlYWN0RWxlbWVudFwiO1xuXG5pbXBvcnQgeyBndWFyYW50ZWUsIHJlbWFpbmluZyB9IGZyb20gXCIuLi91dGlsaXRpZXMvYXJyYXlcIjtcblxuY2xhc3MgUmVhY3RFbGVtZW50IGV4dGVuZHMgVmlydHVhbERPTUVsZW1lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICBcbiAgICB0aGlzLnN0YXRlID0gbnVsbDtcbiAgICB0aGlzLmNvbnRleHQgPSBudWxsO1xuICB9XG5cbiAgZ2V0U3RhdGUoKSB7XG4gICAgcmV0dXJuIHRoaXMuc3RhdGU7XG4gIH1cblxuICBnZXRDb250ZXh0KCkge1xuICAgIHJldHVybiB0aGlzLmNvbnRleHQ7XG4gIH1cblxuICBnZXRET01FbGVtZW50KCkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgZ2V0Q2hpbGRSZWZlcmVuY2UoKSB7XG4gICAgY29uc3QgcGFyZW50ID0gdGhpcy5nZXRQYXJlbnQoKSxcbiAgICAgICAgICBjaGlsZCA9IHRoaXM7IC8vL1xuXG4gICAgcmV0dXJuIHJlZmVyZW5jZShwYXJlbnQsIGNoaWxkKTtcbiAgfVxuXG4gIHNldFN0YXRlKHN0YXRlKSB7XG4gICAgdGhpcy5zdGF0ZSA9IHN0YXRlO1xuXG4gICAgdGhpcy5yZWRyYXcoKTtcbiAgfVxuXG4gIHVwZGF0ZVN0YXRlKHN0YXRlKSB7XG4gICAgY29uc3Qgb2xkU3RhdGUgPSB0aGlzLnN0YXRlLCAgLy8vXG4gICAgICAgICAgbmV3U3RhdGUgPSBzdGF0ZTsgLy8vXG5cbiAgICB0aGlzLnN0YXRlID0gT2JqZWN0LmFzc2lnbihvbGRTdGF0ZSwgbmV3U3RhdGUpO1xuXG4gICAgdGhpcy5yZWRyYXcoKTtcbiAgfVxuXG4gIHNldEluaXRpYWxTdGF0ZShpbml0aWFsU3RhdGUpIHtcbiAgICB0aGlzLnN0YXRlID0gaW5pdGlhbFN0YXRlOyAgLy8vXG4gIH1cblxuICBmb3JjZVVwZGF0ZSh1cGRhdGUpIHtcbiAgICB0aGlzLnJlZHJhdyh1cGRhdGUpO1xuICB9XG5cbiAgbW91bnQocGFyZW50LCByZWZlcmVuY2UsIGNvbnRleHQpIHtcbiAgICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuXG4gICAgY29uc3QgY2hpbGRDb250ZXh0ID0gdGhpcy5nZXRDaGlsZENvbnRleHQoY29udGV4dCkgfHwgbnVsbDtcblxuICAgIGNvbnN0IHVwZGF0ZSA9IG51bGwsXG4gICAgICAgICAgY2hpbGRyZW4gPSBndWFyYW50ZWUodGhpcy5yZW5kZXIodXBkYXRlLCB0aGlzKSk7XG5cbiAgICBzdXBlci5tb3VudChwYXJlbnQsIGNoaWxkcmVuKTtcblxuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZFBhcmVudCA9IHRoaXMsXG4gICAgICAgICAgICBjaGlsZFJlZmVyZW5jZSA9IHJlZmVyZW5jZTtcblxuICAgICAgY2hpbGQubW91bnQoY2hpbGRQYXJlbnQsIGNoaWxkUmVmZXJlbmNlLCBjaGlsZENvbnRleHQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZENvbnRleHRTZXQoY2hpbGRDb250ZXh0KTtcblxuICAgIHRoaXMuY29tcG9uZW50RGlkTW91bnQoKTtcbiAgfVxuXG4gIHVubW91bnQoKSB7XG4gICAgdGhpcy5jb21wb25lbnRXaWxsVW5tb3VudCgpO1xuXG4gICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzLmdldENoaWxkcmVuKCk7XG5cbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgY2hpbGQudW5tb3VudCgpO1xuICAgIH0pO1xuXG4gICAgc3VwZXIudW5tb3VudCgpO1xuICB9XG5cbiAgcmVkcmF3KHVwZGF0ZSkge1xuICAgIGNvbnN0IGNoaWxkQ29udGV4dCA9IHRoaXMuZ2V0Q2hpbGRDb250ZXh0KHRoaXMuY29udGV4dCkgfHwgbnVsbDtcblxuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGNoaWxkLnVubW91bnQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW4gPSBndWFyYW50ZWUodGhpcy5yZW5kZXIodXBkYXRlLCB0aGlzKSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZFBhcmVudCA9IHRoaXMsXG4gICAgICAgICAgICBjaGlsZFJlZmVyZW5jZSA9IHRoaXMuZ2V0Q2hpbGRSZWZlcmVuY2UoKTtcblxuICAgICAgY2hpbGQubW91bnQoY2hpbGRQYXJlbnQsIGNoaWxkUmVmZXJlbmNlLCBjaGlsZENvbnRleHQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZENvbnRleHRTZXQoY2hpbGRDb250ZXh0KTtcbiAgfVxufVxuXG5PYmplY3QuYXNzaWduKFJlYWN0RWxlbWVudC5wcm90b3R5cGUsIHJlYWN0RWxlbWVudE1peGlucyk7XG5cbmV4cG9ydCBkZWZhdWx0IFJlYWN0RWxlbWVudDtcblxuZnVuY3Rpb24gcmVmZXJlbmNlKHBhcmVudCwgY2hpbGQpIHtcbiAgbGV0IHJlZmVyZW5jZSA9IGZpbmRSZWZlcmVuY2UocGFyZW50LCBjaGlsZCksXG4gICAgICBwYXJlbnRET01FbGVtZW50ID0gcGFyZW50LmdldERPTUVsZW1lbnQoKTtcblxuICB3aGlsZSAoKHJlZmVyZW5jZSA9PT0gbnVsbCkgJiYgKHBhcmVudERPTUVsZW1lbnQgPT09IG51bGwpKSB7XG4gICAgY2hpbGQgPSBwYXJlbnQ7IC8vL1xuXG4gICAgcGFyZW50ID0gcGFyZW50LmdldFBhcmVudCgpO1xuXG4gICAgcmVmZXJlbmNlID0gZmluZFJlZmVyZW5jZShwYXJlbnQsIGNoaWxkKTtcblxuICAgIHBhcmVudERPTUVsZW1lbnQgPSBwYXJlbnQuZ2V0RE9NRWxlbWVudCgpO1xuICB9XG5cbiAgcmV0dXJuIHJlZmVyZW5jZTtcbn1cblxuZnVuY3Rpb24gZmluZFJlZmVyZW5jZShwYXJlbnQsIGNoaWxkKSB7XG4gIGNvbnN0IGNoaWxkcmVuID0gcGFyZW50LmdldENoaWxkcmVuKCksXG4gICAgICAgIHJlbWFpbmluZ0NoaWxkcmVuID0gcmVtYWluaW5nKGNoaWxkLCBjaGlsZHJlbik7XG5cbiAgcmV0dXJuIHJlbWFpbmluZ0NoaWxkcmVuLnJlZHVjZSgocmVmZXJlbmNlLCByZW1haW5pbmdDaGlsZCkgPT4ge1xuICAgIGlmIChyZWZlcmVuY2UgPT09IG51bGwpIHtcbiAgICAgIGNvbnN0IHJlbWFpbmluZ0NoaWxkRE9NRWxlbWVudCA9IHJlbWFpbmluZ0NoaWxkLmdldERPTUVsZW1lbnQoKTtcblxuICAgICAgaWYgKHJlbWFpbmluZ0NoaWxkRE9NRWxlbWVudCAhPT0gbnVsbCkge1xuICAgICAgICByZWZlcmVuY2UgPSByZW1haW5pbmdDaGlsZDsgLy8vXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaGlsZCA9IG51bGw7XG5cbiAgICAgICAgcGFyZW50ID0gcmVtYWluaW5nQ2hpbGQ7ICAvLy9cblxuICAgICAgICByZWZlcmVuY2UgPSBmaW5kUmVmZXJlbmNlKHBhcmVudCwgY2hpbGQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiByZWZlcmVuY2U7XG4gIH0sIG51bGwpO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgUmVhY3RFbGVtZW50IGZyb20gXCIuL3ZpcnR1YWxET00vcmVhY3RcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVhY3RDb21wb25lbnQgZXh0ZW5kcyBSZWFjdEVsZW1lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHByb3BzKTtcblxuICAgIGNvbnN0IGluaXRpYWxTdGF0ZSA9IHRoaXMuZ2V0SW5pdGlhbFN0YXRlKCk7XG5cbiAgICB0aGlzLnNldEluaXRpYWxTdGF0ZShpbml0aWFsU3RhdGUpO1xuICB9XG5cbiAgZ2V0SW5pdGlhbFN0YXRlKCkge1xuICAgIHJldHVybiB7fTtcbiAgfVxuICBcbiAgZ2V0Q2hpbGRDb250ZXh0KGNvbnRleHQpIHtcbiAgICByZXR1cm4gY29udGV4dDtcbiAgfVxuXG4gIGNoaWxkQ29udGV4dFNldChjaGlsZENvbnRleHQpIHtcbiAgICAvLy9cbiAgfVxuXG4gIGNvbXBvbmVudERpZE1vdW50KCkge1xuICAgIC8vL1xuICB9XG4gXG4gIGNvbXBvbmVudFdpbGxVbm1vdW50KCkge1xuICAgIC8vL1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBWaXJ0dWFsRE9NRWxlbWVudCBmcm9tIFwiLi4vdmlydHVhbERPTUVsZW1lbnRcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29udGFpbmVyRWxlbWVudCBleHRlbmRzIFZpcnR1YWxET01FbGVtZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMsIGRvbUVsZW1lbnQpIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gICAgXG4gICAgdGhpcy5kb21FbGVtZW50ID0gZG9tRWxlbWVudDtcbiAgfVxuXG4gIGdldERPTUVsZW1lbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuZG9tRWxlbWVudDtcbiAgfVxuXG4gIG1vdW50KHBhcmVudCwgcmVmZXJlbmNlKSB7XG4gICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzLmdldENoaWxkcmVuKCk7XG4gICAgXG4gICAgc3VwZXIubW91bnQocGFyZW50LCBjaGlsZHJlbik7XG5cbiAgICBwYXJlbnRET01FbGVtZW50KHBhcmVudCkuaW5zZXJ0QmVmb3JlKHRoaXMuZG9tRWxlbWVudCwgcmVmZXJlbmNlRE9NRWxlbWVudChyZWZlcmVuY2UpKTtcblxuICAgIHJldHVybiB0aGlzLmRvbUVsZW1lbnQ7XG4gIH1cblxuICB1bm1vdW50KCkge1xuICAgIHRoaXMuZG9tRWxlbWVudC5wYXJlbnRFbGVtZW50LnJlbW92ZUNoaWxkKHRoaXMuZG9tRWxlbWVudCk7XG5cbiAgICBzdXBlci51bm1vdW50KCk7XG4gIH1cblxuICBzdGF0aWMgZnJvbURPTUVsZW1lbnQoZG9tRWxlbWVudCkge1xuICAgIGNvbnN0IGNoaWxkcmVuID0gW10sXG4gICAgICAgICAgcHJvcHMgPSB7XG4gICAgICAgICAgICBjaGlsZHJlblxuICAgICAgICAgIH0sXG4gICAgICAgICAgdmlydHVhbERPTU5vZGUgPSBuZXcgQ29udGFpbmVyRWxlbWVudChwcm9wcywgZG9tRWxlbWVudCk7XG5cbiAgICByZXR1cm4gdmlydHVhbERPTU5vZGU7XG4gIH1cbn1cblxuZnVuY3Rpb24gcGFyZW50RE9NRWxlbWVudChwYXJlbnQpIHtcbiAgbGV0IHBhcmVudERPTUVsZW1lbnQgPSBwYXJlbnQuZ2V0RE9NRWxlbWVudCgpO1xuXG4gIHdoaWxlIChwYXJlbnRET01FbGVtZW50ID09PSBudWxsKSB7XG4gICAgcGFyZW50ID0gcGFyZW50LmdldFBhcmVudCgpO1xuXG4gICAgcGFyZW50RE9NRWxlbWVudCA9IHBhcmVudC5nZXRET01FbGVtZW50KCk7XG4gIH1cblxuICByZXR1cm4gcGFyZW50RE9NRWxlbWVudDtcbn1cblxuZnVuY3Rpb24gcmVmZXJlbmNlRE9NRWxlbWVudChyZWZlcmVuY2UpIHtcbiAgY29uc3QgcmVmZXJlbmNlRE9NRWxlbWVudCA9IChyZWZlcmVuY2UgIT09IG51bGwpID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVmZXJlbmNlLmdldERPTUVsZW1lbnQoKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbnVsbDtcblxuICByZXR1cm4gcmVmZXJlbmNlRE9NRWxlbWVudDtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGNvbnN0IEZPUiA9IFwiZm9yXCI7XG5leHBvcnQgY29uc3QgUkVGID0gXCJyZWZcIjtcbmV4cG9ydCBjb25zdCBDTEFTUyA9IFwiY2xhc3NcIjtcbmV4cG9ydCBjb25zdCBTVFJJTkcgPSBcInN0cmluZ1wiO1xuZXhwb3J0IGNvbnN0IE9CSkVDVCA9IFwib2JqZWN0XCI7XG5leHBvcnQgY29uc3QgQk9PTEVBTiA9IFwiYm9vbGVhblwiO1xuZXhwb3J0IGNvbnN0IEZVTkNUSU9OID0gXCJmdW5jdGlvblwiO1xuZXhwb3J0IGNvbnN0IEhUTUxfRk9SID0gXCJodG1sRm9yXCI7XG5leHBvcnQgY29uc3QgQ0xBU1NfTkFNRSA9IFwiY2xhc3NOYW1lXCI7XG5leHBvcnQgY29uc3QgRU1QVFlfU1RSSU5HID0gXCJcIjtcbmV4cG9ydCBjb25zdCBIVFRQX1dXV19XM19PUkdfMjAwMF9TVkcgPSBcImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IEZPUiwgQ0xBU1MsIE9CSkVDVCwgQk9PTEVBTiwgQ0xBU1NfTkFNRSwgSFRNTF9GT1IsIEVNUFRZX1NUUklORyB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuZnVuY3Rpb24gb24oZXZlbnRUeXBlLCBoYW5kbGVyKSB7IHRoaXMuZG9tRWxlbWVudC5hZGRFdmVudExpc3RlbmVyKGV2ZW50VHlwZSwgaGFuZGxlcik7IH0gLy8vXG5cbmZ1bmN0aW9uIG9mZihldmVudFR5cGUsIGhhbmRsZXIpIHsgdGhpcy5kb21FbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnRUeXBlLCBoYW5kbGVyKTsgfVxuXG5mdW5jdGlvbiBzZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpIHtcbiAgaWYgKG5hbWUgPT09IENMQVNTX05BTUUpIHtcbiAgICBuYW1lID0gQ0xBU1M7XG4gIH1cblxuICBpZiAobmFtZSA9PT0gSFRNTF9GT1IpIHtcbiAgICBuYW1lID0gRk9SO1xuICB9XG5cbiAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gT0JKRUNUKSB7XG4gICAgY29uc3Qga2V5cyA9IE9iamVjdC5rZXlzKHZhbHVlKTtcblxuICAgIGtleXMuZm9yRWFjaCgoa2V5KSA9PiB7XG4gICAgICB0aGlzLmRvbUVsZW1lbnRbbmFtZV1ba2V5XSA9IHZhbHVlW2tleV07XG4gICAgfSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIHZhbHVlID09PSBCT09MRUFOKSB7XG4gICAgaWYgKHZhbHVlKSB7XG4gICAgICB2YWx1ZSA9IG5hbWU7IC8vL1xuXG4gICAgICB0aGlzLmRvbUVsZW1lbnQuc2V0QXR0cmlidXRlKG5hbWUsIHZhbHVlKTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5kb21FbGVtZW50LnNldEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gZ2V0QXR0cmlidXRlKG5hbWUpIHsgcmV0dXJuIHRoaXMuZG9tRWxlbWVudC5nZXRBdHRyaWJ1dGUobmFtZSk7IH1cblxuZnVuY3Rpb24gY2xlYXJBdHRyaWJ1dGUobmFtZSkgeyB0aGlzLmRvbUVsZW1lbnQucmVtb3ZlQXR0cmlidXRlKG5hbWUpOyB9XG5cbmZ1bmN0aW9uIGFkZEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSkgeyB0aGlzLnNldEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSk7IH1cblxuZnVuY3Rpb24gcmVtb3ZlQXR0cmlidXRlKG5hbWUpIHsgdGhpcy5kb21FbGVtZW50LnJlbW92ZUF0dHJpYnV0ZShuYW1lKTsgfVxuXG5mdW5jdGlvbiBoYXNBdHRyaWJ1dGUobmFtZSkgeyByZXR1cm4gdGhpcy5kb21FbGVtZW50Lmhhc0F0dHJpYnV0ZShuYW1lKTsgfVxuXG5mdW5jdGlvbiBzZXRDbGFzcyhjbGFzc05hbWUpIHsgdGhpcy5kb21FbGVtZW50LmNsYXNzTmFtZSA9IGNsYXNzTmFtZTsgfVxuXG5mdW5jdGlvbiBhZGRDbGFzcyhjbGFzc05hbWUpIHsgdGhpcy5kb21FbGVtZW50LmNsYXNzTGlzdC5hZGQoY2xhc3NOYW1lKTsgfVxuXG5mdW5jdGlvbiByZW1vdmVDbGFzcyhjbGFzc05hbWUpIHsgdGhpcy5kb21FbGVtZW50LmNsYXNzTGlzdC5yZW1vdmUoY2xhc3NOYW1lKTsgfVxuXG5mdW5jdGlvbiB0b2dnbGVDbGFzcyhjbGFzc05hbWUpIHsgdGhpcy5kb21FbGVtZW50LmNsYXNzTGlzdC50b2dnbGUoY2xhc3NOYW1lKTsgfVxuXG5mdW5jdGlvbiBoYXNDbGFzcyhjbGFzc05hbWUpIHsgcmV0dXJuIHRoaXMuZG9tRWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoY2xhc3NOYW1lKTsgfVxuXG5mdW5jdGlvbiBoYXNDbGFzc2VzKGNsYXNzTmFtZXMpIHtcbiAgcmV0dXJuIGNsYXNzTmFtZXMuZXZlcnkoKGNsYXNzTmFtZSkgPT4ge1xuICAgIGlmICh0aGlzLmhhc0NsYXNzKGNsYXNzTmFtZSkpIHtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGNsZWFyQ2xhc3NlcygpIHsgdGhpcy5kb21FbGVtZW50LmNsYXNzTmFtZSA9IEVNUFRZX1NUUklORzsgfVxuXG5mdW5jdGlvbiBnZXRUYWdOYW1lKCkgeyByZXR1cm4gdGhpcy5kb21FbGVtZW50LnRhZ05hbWU7IH1cblxuZnVuY3Rpb24gZ2V0U3R5bGUobmFtZSkgeyByZXR1cm4gdGhpcy5kb21FbGVtZW50LnN0eWxlW25hbWVdOyB9XG5cbmZ1bmN0aW9uIHNldFN0eWxlKG5hbWUsIHZhbHVlKSB7IHRoaXMuZG9tRWxlbWVudC5zdHlsZVtuYW1lXSA9IHZhbHVlOyB9XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgb24sXG4gIG9mZixcbiAgc2V0QXR0cmlidXRlLFxuICBnZXRBdHRyaWJ1dGUsXG4gIGNsZWFyQXR0cmlidXRlLFxuICBhZGRBdHRyaWJ1dGUsXG4gIHJlbW92ZUF0dHJpYnV0ZSxcbiAgaGFzQXR0cmlidXRlLFxuICBzZXRDbGFzcyxcbiAgYWRkQ2xhc3MsXG4gIHJlbW92ZUNsYXNzLFxuICB0b2dnbGVDbGFzcyxcbiAgaGFzQ2xhc3MsXG4gIGhhc0NsYXNzZXMsXG4gIGNsZWFyQ2xhc3NlcyxcbiAgZ2V0VGFnTmFtZSxcbiAgZ2V0U3R5bGUsXG4gIHNldFN0eWxlXG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgQ29udGFpbmVyRWxlbWVudCBmcm9tIFwiLi4vY29udGFpbmVyXCI7XG5pbXBvcnQgY29udGFpbmVyRWxlbWVudE1peGlucyBmcm9tIFwiLi4vLi4vbWl4aW5zL2NvbnRhaW5lckVsZW1lbnRcIjtcblxuaW1wb3J0IHsgUkVGIH0gZnJvbSBcIi4uLy4uL2NvbnN0YW50c1wiO1xuXG5jbGFzcyBFbGVtZW50IGV4dGVuZHMgQ29udGFpbmVyRWxlbWVudCB7XG4gIG1vdW50KHBhcmVudCwgcmVmZXJlbmNlLCBjb250ZXh0KSB7XG4gICAgc3VwZXIubW91bnQocGFyZW50LCByZWZlcmVuY2UpO1xuXG4gICAgY29uc3QgY2hpbGRQYXJlbnQgPSB0aGlzLFxuICAgICAgICAgIGNoaWxkUmVmZXJlbmNlID0gbnVsbCxcbiAgICAgICAgICBjaGlsZENvbnRleHQgPSBjb250ZXh0LFxuICAgICAgICAgIGNoaWxkcmVuID0gdGhpcy5nZXRDaGlsZHJlbigpO1xuXG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGNoaWxkLm1vdW50KGNoaWxkUGFyZW50LCBjaGlsZFJlZmVyZW5jZSwgY2hpbGRDb250ZXh0KTtcbiAgICB9KTtcblxuICAgIHRoaXMuYXBwbHlQcm9wcygpO1xuICB9XG5cbiAgdW5tb3VudChjb250ZXh0KSB7XG4gICAgY29uc3QgY2hpbGRDb250ZXh0ID0gY29udGV4dCxcbiAgICAgICAgICBjaGlsZHJlbiA9IHRoaXMuZ2V0Q2hpbGRyZW4oKTtcblxuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjaGlsZC51bm1vdW50KGNoaWxkQ29udGV4dCk7XG4gICAgfSk7XG5cbiAgICBzdXBlci51bm1vdW50KCk7XG4gIH1cblxuICBhcHBseVByb3BzKCkge1xuICAgIGNvbnN0IG5hbWVzID0gT2JqZWN0LmtleXModGhpcy5wcm9wcyk7XG5cbiAgICBuYW1lcy5mb3JFYWNoKChuYW1lKSA9PiB7XG4gICAgICBjb25zdCB2YWx1ZSA9IHRoaXMucHJvcHNbbmFtZV07XG5cbiAgICAgIGlmIChmYWxzZSkge1xuXG4gICAgICB9IGVsc2UgaWYgKHRoaXMuaXNIYW5kbGVyTmFtZShuYW1lKSkge1xuICAgICAgICB0aGlzLnNldEhhbmRsZXIobmFtZSwgdmFsdWUpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmlzQXR0cmlidXRlTmFtZShuYW1lKSkge1xuICAgICAgICB0aGlzLnNldEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSk7XG4gICAgICB9IGVsc2UgaWYgKG5hbWUgPT09IFJFRikge1xuICAgICAgICBjb25zdCBjYWxsYmFjayA9IHZhbHVlOyAvLy9cbiAgICAgICAgXG4gICAgICAgIGNhbGxiYWNrKHRoaXMuZG9tRWxlbWVudCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBzZXRIYW5kbGVyKG5hbWUsIHZhbHVlKSB7XG4gICAgY29uc3QgZXZlbnRUeXBlID0gbmFtZS5zdWJzdHIoMikudG9Mb3dlckNhc2UoKSwgLy8vXG4gICAgICAgICAgaGFuZGxlciA9IHZhbHVlOyAgLy8vXG5cbiAgICB0aGlzLmRvbUVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihldmVudFR5cGUsICBoYW5kbGVyKTtcbiAgfVxuXG5cdGlzSGFuZGxlck5hbWUobmFtZSkge1xuXHRcdHJldHVybiAvXm9uLy50ZXN0KG5hbWUpO1xuXHR9XG59XG5cbk9iamVjdC5hc3NpZ24oRWxlbWVudC5wcm90b3R5cGUsIGNvbnRhaW5lckVsZW1lbnRNaXhpbnMpO1xuXG5leHBvcnQgZGVmYXVsdCBFbGVtZW50O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gaXNTVkdUYWdOYW1lKHRhZ05hbWUpIHtcbiAgcmV0dXJuIHN2Z1RhZ05hbWVzLmluY2x1ZGVzKHRhZ05hbWUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNTVkdBdHRyaWJ1dGVOYW1lKGF0dHJpYnV0ZU5hbWUpIHtcbiAgcmV0dXJuIHN2Z0F0dHJpYnV0ZU5hbWVzLmluY2x1ZGVzKGF0dHJpYnV0ZU5hbWUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNIVE1MQXR0cmlidXRlTmFtZShhdHRyaWJ1dGVOYW1lKSB7XG4gIHJldHVybiBodG1sQXR0cmlidXRlTmFtZXMuaW5jbHVkZXMoYXR0cmlidXRlTmFtZSk7XG59XG5cbmNvbnN0IHN2Z1RhZ05hbWVzID0gW1xuICAgICAgICBcImFsdEdseXBoXCIsIFwiYW5pbWF0ZVwiLCBcImFuaW1hdGVDb2xvclwiLCBcImFuaW1hdGVNb3Rpb25cIiwgXCJhbmltYXRlVHJhbnNmb3JtXCIsIFwiYW5pbWF0aW9uXCIsIFwiYXVkaW9cIixcbiAgICAgICAgXCJjaXJjbGVcIiwgXCJjbGlwUGF0aFwiLCBcImNvbG9yLXByb2ZpbGVcIiwgXCJjdXJzb3JcIixcbiAgICAgICAgXCJkZWZzXCIsIFwiZGVzY1wiLCBcImRpc2NhcmRcIixcbiAgICAgICAgXCJlbGxpcHNlXCIsXG4gICAgICAgIFwiZmVCbGVuZFwiLCBcImZlQ29sb3JNYXRyaXhcIiwgXCJmZUNvbXBvbmVudFRyYW5zZmVyXCIsIFwiZmVDb21wb3NpdGVcIiwgXCJmZUNvbnZvbHZlTWF0cml4XCIsIFwiZmVEaWZmdXNlTGlnaHRpbmdcIiwgXCJmZURpc3BsYWNlbWVudE1hcFwiLCBcImZlRGlzdGFudExpZ2h0XCIsIFwiZmVEcm9wU2hhZG93XCIsIFwiZmVGbG9vZFwiLCBcImZlRnVuY0FcIiwgXCJmZUZ1bmNCXCIsIFwiZmVGdW5jR1wiLCBcImZlRnVuY1JcIiwgXCJmZUdhdXNzaWFuQmx1clwiLCBcImZlSW1hZ2VcIiwgXCJmZU1lcmdlXCIsIFwiZmVNZXJnZU5vZGVcIiwgXCJmZU1vcnBob2xvZ3lcIiwgXCJmZU9mZnNldFwiLCBcImZlUG9pbnRMaWdodFwiLCBcImZlU3BlY3VsYXJMaWdodGluZ1wiLCBcImZlU3BvdExpZ2h0XCIsIFwiZmVUaWxlXCIsIFwiZmVUdXJidWxlbmNlXCIsIFwiZmlsdGVyXCIsIFwiZm9udFwiLCBcImZvbnQtZmFjZVwiLCBcImZvbnQtZmFjZS1mb3JtYXRcIiwgXCJmb250LWZhY2UtbmFtZVwiLCBcImZvbnQtZmFjZS11cmlcIiwgXCJmb3JlaWduT2JqZWN0XCIsXG4gICAgICAgIFwiZ1wiLCBcImdseXBoXCIsIFwiZ2x5cGhSZWZcIixcbiAgICAgICAgXCJoYW5kbGVyXCIsIFwiaGF0Y2hcIiwgXCJoYXRjaHBhdGhcIiwgXCJoa2VyblwiLFxuICAgICAgICBcImltYWdlXCIsIFwibGluZVwiLCBcImxpbmVhckdyYWRpZW50XCIsXG4gICAgICAgIFwibGlzdGVuZXJcIixcbiAgICAgICAgXCJtYXJrZXJcIiwgXCJtYXNrXCIsIFwibWVzaFwiLCBcIm1lc2hncmFkaWVudFwiLCBcIm1lc2hwYXRjaFwiLCBcIm1lc2hyb3dcIiwgXCJtZXRhZGF0YVwiLCBcIm1pc3NpbmctZ2x5cGhcIiwgXCJtcGF0aFwiLFxuICAgICAgICBcInBhdGhcIiwgXCJwYXR0ZXJuXCIsIFwicG9seWdvblwiLCBcInBvbHlsaW5lXCIsIFwicHJlZmV0Y2hcIixcbiAgICAgICAgXCJyYWRpYWxHcmFkaWVudFwiLCBcInJlY3RcIixcbiAgICAgICAgXCJzY3JpcHRcIiwgXCJzZXRcIiwgXCJzb2xpZGNvbG9yXCIsIFwic3RvcFwiLCBcInN0eWxlXCIsIFwic3ZnXCIsIFwic3dpdGNoXCIsIFwic3ltYm9sXCIsXG4gICAgICAgIFwidGJyZWFrXCIsIFwidGV4dFwiLCBcInRleHRBcmVhXCIsIFwidGV4dFBhdGhcIiwgXCJ0aXRsZVwiLCBcInRyZWZcIiwgXCJ0c3BhblwiLFxuICAgICAgICBcInVua25vd25cIiwgXCJ1c2VcIixcbiAgICAgICAgXCJ2aWRlb1wiLCBcInZpZXdcIiwgXCJ2a2VyblwiXG4gICAgICBdLFxuICAgICAgc3ZnQXR0cmlidXRlTmFtZXMgPSBbXG4gICAgICAgIFwiYWNjZW50LWhlaWdodFwiLCBcImFjY3VtdWxhdGVcIiwgXCJhZGRpdGl2ZVwiLCBcImFsaWdubWVudC1iYXNlbGluZVwiLCBcImFscGhhYmV0aWNcIiwgXCJhbXBsaXR1ZGVcIiwgXCJhcmFiaWMtZm9ybVwiLCBcImFzY2VudFwiLCBcImF0dHJpYnV0ZU5hbWVcIiwgXCJhdHRyaWJ1dGVUeXBlXCIsIFwiYXppbXV0aFwiLFxuICAgICAgICBcImJhbmR3aWR0aFwiLCBcImJhc2VGcmVxdWVuY3lcIiwgXCJiYXNlUHJvZmlsZVwiLCBcImJhc2VsaW5lLXNoaWZ0XCIsIFwiYmJveFwiLCBcImJlZ2luXCIsIFwiYmlhc1wiLCBcImJ5XCIsXG4gICAgICAgIFwiY2FsY01vZGVcIiwgXCJjYXAtaGVpZ2h0XCIsIFwiY2xpcFwiLCBcImNsYXNzTmFtZVwiLCBcImNsaXAtcGF0aFwiLCBcImNsaXAtcnVsZVwiLCBcImNsaXBQYXRoVW5pdHNcIiwgXCJjb2xvclwiLCBcImNvbG9yLWludGVycG9sYXRpb25cIiwgXCJjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnNcIiwgXCJjb2xvci1wcm9maWxlXCIsIFwiY29sb3ItcmVuZGVyaW5nXCIsIFwiY29udGVudFNjcmlwdFR5cGVcIiwgXCJjb250ZW50U3R5bGVUeXBlXCIsIFwiY3Jvc3NvcmlnaW5cIiwgXCJjdXJzb3JcIiwgXCJjeFwiLCBcImN5XCIsXG4gICAgICAgIFwiZFwiLCBcImRlZmF1bHRBY3Rpb25cIiwgXCJkZXNjZW50XCIsIFwiZGlmZnVzZUNvbnN0YW50XCIsIFwiZGlyZWN0aW9uXCIsIFwiZGlzcGxheVwiLCBcImRpdmlzb3JcIiwgXCJkb21pbmFudC1iYXNlbGluZVwiLCBcImRvd25sb2FkXCIsIFwiZHVyXCIsIFwiZHhcIiwgXCJkeVwiLFxuICAgICAgICBcImVkZ2VNb2RlXCIsIFwiZWRpdGFibGVcIiwgXCJlbGV2YXRpb25cIiwgXCJlbmFibGUtYmFja2dyb3VuZFwiLCBcImVuZFwiLCBcImV2ZW50XCIsIFwiZXhwb25lbnRcIiwgXCJleHRlcm5hbFJlc291cmNlc1JlcXVpcmVkXCIsXG4gICAgICAgIFwiZmlsbFwiLCBcImZpbGwtb3BhY2l0eVwiLCBcImZpbGwtcnVsZVwiLCBcImZpbHRlclwiLCBcImZpbHRlclJlc1wiLCBcImZpbHRlclVuaXRzXCIsIFwiZmxvb2QtY29sb3JcIiwgXCJmbG9vZC1vcGFjaXR5XCIsIFwiZm9jdXNIaWdobGlnaHRcIiwgXCJmb2N1c2FibGVcIiwgXCJmb250LWZhbWlseVwiLCBcImZvbnQtc2l6ZVwiLCBcImZvbnQtc2l6ZS1hZGp1c3RcIiwgXCJmb250LXN0cmV0Y2hcIiwgXCJmb250LXN0eWxlXCIsIFwiZm9udC12YXJpYW50XCIsIFwiZm9udC13ZWlnaHRcIiwgXCJmb3JtYXRcIiwgXCJmclwiLCBcImZyb21cIiwgXCJmeFwiLCBcImZ5XCIsXG4gICAgICAgIFwiZzFcIiwgXCJnMlwiLCBcImdseXBoLW5hbWVcIiwgXCJnbHlwaC1vcmllbnRhdGlvbi1ob3Jpem9udGFsXCIsIFwiZ2x5cGgtb3JpZW50YXRpb24tdmVydGljYWxcIiwgXCJnbHlwaFJlZlwiLCBcImdyYWRpZW50VHJhbnNmb3JtXCIsIFwiZ3JhZGllbnRVbml0c1wiLFxuICAgICAgICBcImhhbmRsZXJcIiwgXCJoYW5naW5nXCIsIFwiaGF0Y2hDb250ZW50VW5pdHNcIiwgXCJoYXRjaFVuaXRzXCIsIFwiaGVpZ2h0XCIsIFwiaG9yaXotYWR2LXhcIiwgXCJob3Jpei1vcmlnaW4teFwiLCBcImhvcml6LW9yaWdpbi15XCIsIFwiaHJlZlwiLCBcImhyZWZsYW5nXCIsXG4gICAgICAgIFwiaWRcIiwgXCJpZGVvZ3JhcGhpY1wiLCBcImltYWdlLXJlbmRlcmluZ1wiLCBcImluXCIsIFwiaW4yXCIsIFwiaW5pdGlhbFZpc2liaWxpdHlcIiwgXCJpbnRlcmNlcHRcIixcbiAgICAgICAgXCJrXCIsIFwiazFcIiwgXCJrMlwiLCBcImszXCIsIFwiazRcIiwgXCJrZXJuZWxNYXRyaXhcIiwgXCJrZXJuZWxVbml0TGVuZ3RoXCIsIFwia2VybmluZ1wiLCBcImtleVBvaW50c1wiLCBcImtleVNwbGluZXNcIiwgXCJrZXlUaW1lc1wiLFxuICAgICAgICBcImxlbmd0aEFkanVzdFwiLCBcImxldHRlci1zcGFjaW5nXCIsIFwibGlnaHRpbmctY29sb3JcIiwgXCJsaW1pdGluZ0NvbmVBbmdsZVwiLCBcImxvY2FsXCIsXG4gICAgICAgIFwibWFya2VyLWVuZFwiLCBcIm1hcmtlci1taWRcIiwgXCJtYXJrZXItc3RhcnRcIiwgXCJtYXJrZXJIZWlnaHRcIiwgXCJtYXJrZXJVbml0c1wiLCBcIm1hcmtlcldpZHRoXCIsIFwibWFza1wiLCBcIm1hc2tDb250ZW50VW5pdHNcIiwgXCJtYXNrVW5pdHNcIiwgXCJtYXRoZW1hdGljYWxcIiwgXCJtYXhcIiwgXCJtZWRpYVwiLCBcIm1lZGlhQ2hhcmFjdGVyRW5jb2RpbmdcIiwgXCJtZWRpYUNvbnRlbnRFbmNvZGluZ3NcIiwgXCJtZWRpYVNpemVcIiwgXCJtZWRpYVRpbWVcIiwgXCJtZXRob2RcIiwgXCJtaW5cIiwgXCJtb2RlXCIsXG4gICAgICAgIFwibmFtZVwiLCBcIm5hdi1kb3duXCIsIFwibmF2LWRvd24tbGVmdFwiLCBcIm5hdi1kb3duLXJpZ2h0XCIsIFwibmF2LWxlZnRcIiwgXCJuYXYtbmV4dFwiLCBcIm5hdi1wcmV2XCIsIFwibmF2LXJpZ2h0XCIsIFwibmF2LXVwXCIsIFwibmF2LXVwLWxlZnRcIiwgXCJuYXYtdXAtcmlnaHRcIiwgXCJudW1PY3RhdmVzXCIsXG4gICAgICAgIFwib2JzZXJ2ZXJcIiwgXCJvZmZzZXRcIiwgXCJvcGFjaXR5XCIsIFwib3BlcmF0b3JcIiwgXCJvcmRlclwiLCBcIm9yaWVudFwiLCBcIm9yaWVudGF0aW9uXCIsIFwib3JpZ2luXCIsIFwib3ZlcmZsb3dcIiwgXCJvdmVybGF5XCIsIFwib3ZlcmxpbmUtcG9zaXRpb25cIiwgXCJvdmVybGluZS10aGlja25lc3NcIixcbiAgICAgICAgXCJwYW5vc2UtMVwiLCBcInBhdGhcIiwgXCJwYXRoTGVuZ3RoXCIsIFwicGF0dGVybkNvbnRlbnRVbml0c1wiLCBcInBhdHRlcm5UcmFuc2Zvcm1cIiwgXCJwYXR0ZXJuVW5pdHNcIiwgXCJwaGFzZVwiLCBcInBpdGNoXCIsIFwicGxheWJhY2tPcmRlclwiLCBcInBsYXliYWNrb3JkZXJcIiwgXCJwb2ludGVyLWV2ZW50c1wiLCBcInBvaW50c1wiLCBcInBvaW50c0F0WFwiLCBcInBvaW50c0F0WVwiLCBcInBvaW50c0F0WlwiLCBcInByZXNlcnZlQWxwaGFcIiwgXCJwcmVzZXJ2ZUFzcGVjdFJhdGlvXCIsIFwicHJpbWl0aXZlVW5pdHNcIiwgXCJwcm9wYWdhdGVcIixcbiAgICAgICAgXCJyXCIsIFwicmFkaXVzXCIsIFwicmVmWFwiLCBcInJlZllcIiwgXCJyZW5kZXJpbmctaW50ZW50XCIsIFwicmVwZWF0Q291bnRcIiwgXCJyZXBlYXREdXJcIiwgXCJyZXF1aXJlZEV4dGVuc2lvbnNcIiwgXCJyZXF1aXJlZEZlYXR1cmVzXCIsIFwicmVxdWlyZWRGb250c1wiLCBcInJlcXVpcmVkRm9ybWF0c1wiLCBcInJlc3RhcnRcIiwgXCJyZXN1bHRcIiwgXCJyb3RhdGVcIiwgXCJyeFwiLCBcInJ5XCIsXG4gICAgICAgIFwic2NhbGVcIiwgXCJzZWVkXCIsIFwic2hhcGUtcmVuZGVyaW5nXCIsIFwic2lkZVwiLCBcInNsb3BlXCIsIFwic25hcHNob3RUaW1lXCIsIFwic3BhY2luZ1wiLCBcInNwZWN1bGFyQ29uc3RhbnRcIiwgXCJzcGVjdWxhckV4cG9uZW50XCIsIFwic3ByZWFkTWV0aG9kXCIsIFwic3JjXCIsIFwic3RhcnRPZmZzZXRcIiwgXCJzdGREZXZpYXRpb25cIiwgXCJzdGVtaFwiLCBcInN0ZW12XCIsIFwic3RpdGNoVGlsZXNcIiwgXCJzdG9wLWNvbG9yXCIsIFwic3RvcC1vcGFjaXR5XCIsIFwic3RyaWtldGhyb3VnaC1wb3NpdGlvblwiLCBcInN0cmlrZXRocm91Z2gtdGhpY2tuZXNzXCIsIFwic3RyaW5nXCIsIFwic3Ryb2tlXCIsIFwic3Ryb2tlLWRhc2hhcnJheVwiLCBcInN0cm9rZS1kYXNob2Zmc2V0XCIsIFwic3Ryb2tlLWxpbmVjYXBcIiwgXCJzdHJva2UtbGluZWpvaW5cIiwgXCJzdHJva2UtbWl0ZXJsaW1pdFwiLCBcInN0cm9rZS1vcGFjaXR5XCIsIFwic3Ryb2tlLXdpZHRoXCIsIFwic3R5bGVcIiwgXCJzdXJmYWNlU2NhbGVcIiwgXCJzeW5jQmVoYXZpb3JcIiwgXCJzeW5jQmVoYXZpb3JEZWZhdWx0XCIsIFwic3luY01hc3RlclwiLCBcInN5bmNUb2xlcmFuY2VcIiwgXCJzeW5jVG9sZXJhbmNlRGVmYXVsdFwiLCBcInN5c3RlbUxhbmd1YWdlXCIsXG4gICAgICAgIFwidGFibGVWYWx1ZXNcIiwgXCJ0YXJnZXRcIiwgXCJ0YXJnZXRYXCIsIFwidGFyZ2V0WVwiLCBcInRleHQtYW5jaG9yXCIsIFwidGV4dC1kZWNvcmF0aW9uXCIsIFwidGV4dC1yZW5kZXJpbmdcIiwgXCJ0ZXh0TGVuZ3RoXCIsIFwidGltZWxpbmVCZWdpblwiLCBcInRpbWVsaW5lYmVnaW5cIiwgXCJ0aXRsZVwiLCBcInRvXCIsIFwidHJhbnNmb3JtXCIsIFwidHJhbnNmb3JtQmVoYXZpb3JcIiwgXCJ0eXBlXCIsXG4gICAgICAgIFwidTFcIiwgXCJ1MlwiLCBcInVuZGVybGluZS1wb3NpdGlvblwiLCBcInVuZGVybGluZS10aGlja25lc3NcIiwgXCJ1bmljb2RlXCIsIFwidW5pY29kZS1iaWRpXCIsIFwidW5pY29kZS1yYW5nZVwiLCBcInVuaXRzLXBlci1lbVwiLFxuICAgICAgICBcInYtYWxwaGFiZXRpY1wiLCBcInYtaGFuZ2luZ1wiLCBcInYtaWRlb2dyYXBoaWNcIiwgXCJ2LW1hdGhlbWF0aWNhbFwiLCBcInZhbHVlc1wiLCBcInZlcnNpb25cIiwgXCJ2ZXJ0LWFkdi15XCIsIFwidmVydC1vcmlnaW4teFwiLCBcInZlcnQtb3JpZ2luLXlcIiwgXCJ2aWV3Qm94XCIsIFwidmlld1RhcmdldFwiLCBcInZpc2liaWxpdHlcIixcbiAgICAgICAgXCJ3aWR0aFwiLCBcIndpZHRoc1wiLCBcIndvcmQtc3BhY2luZ1wiLCBcIndyaXRpbmctbW9kZVwiLFxuICAgICAgICBcInhcIiwgXCJ4LWhlaWdodFwiLCBcIngxXCIsIFwieDJcIiwgXCJ4Q2hhbm5lbFNlbGVjdG9yXCIsXG4gICAgICAgIFwieVwiLCBcInkxXCIsIFwieTJcIiwgXCJ5Q2hhbm5lbFNlbGVjdG9yXCIsXG4gICAgICAgIFwielwiLCBcInpvb21BbmRQYW5cIlxuICAgICAgXSxcbiAgICAgIGh0bWxBdHRyaWJ1dGVOYW1lcyA9IFtcbiAgICAgICAgXCJhY2NlcHRcIiwgXCJhY2NlcHRDaGFyc2V0XCIsIFwiYWNjZXNzS2V5XCIsIFwiYWN0aW9uXCIsIFwiYWxsb3dcIiwgXCJhbGxvd0Z1bGxTY3JlZW5cIiwgXCJhbGxvd1RyYW5zcGFyZW5jeVwiLCBcImFsdFwiLCBcImFzeW5jXCIsIFwiYXV0b0NvbXBsZXRlXCIsIFwiYXV0b0ZvY3VzXCIsIFwiYXV0b1BsYXlcIixcbiAgICAgICAgXCJjYXB0dXJlXCIsIFwiY2VsbFBhZGRpbmdcIiwgXCJjZWxsU3BhY2luZ1wiLCBcImNoYWxsZW5nZVwiLCBcImNoYXJTZXRcIiwgXCJjaGVja2VkXCIsIFwiY2l0ZVwiLCBcImNsYXNzSURcIiwgXCJjbGFzc05hbWVcIiwgXCJjb2xTcGFuXCIsIFwiY29sc1wiLCBcImNvbnRlbnRcIiwgXCJjb250ZW50RWRpdGFibGVcIiwgXCJjb250ZXh0TWVudVwiLCBcImNvbnRyb2xzXCIsIFwiY29vcmRzXCIsIFwiY3Jvc3NPcmlnaW5cIixcbiAgICAgICAgXCJkYXRhXCIsIFwiZGF0ZVRpbWVcIiwgXCJkZWZhdWx0XCIsIFwiZGVmZXJcIiwgXCJkaXJcIiwgXCJkaXNhYmxlZFwiLCBcImRvd25sb2FkXCIsIFwiZHJhZ2dhYmxlXCIsXG4gICAgICAgIFwiZW5jVHlwZVwiLFxuICAgICAgICBcImZvcm1cIiwgXCJmb3JtQWN0aW9uXCIsIFwiZm9ybUVuY1R5cGVcIiwgXCJmb3JtTWV0aG9kXCIsIFwiZm9ybU5vVmFsaWRhdGVcIiwgXCJmb3JtVGFyZ2V0XCIsIFwiZnJhbWVCb3JkZXJcIixcbiAgICAgICAgXCJoZWFkZXJzXCIsIFwiaGVpZ2h0XCIsIFwiaGlkZGVuXCIsIFwiaGlnaFwiLCBcImhyZWZcIiwgXCJocmVmTGFuZ1wiLCBcImh0bWxGb3JcIiwgXCJodHRwRXF1aXZcIixcbiAgICAgICAgXCJpY29uXCIsIFwiaWRcIiwgXCJpbnB1dE1vZGVcIiwgXCJpbnRlZ3JpdHlcIiwgXCJpc1wiLFxuICAgICAgICBcImtleVBhcmFtc1wiLCBcImtleVR5cGVcIiwgXCJraW5kXCIsXG4gICAgICAgIFwibGFiZWxcIiwgXCJsYW5nXCIsIFwibGlzdFwiLCBcImxvb3BcIiwgXCJsb3dcIixcbiAgICAgICAgXCJtYW5pZmVzdFwiLCBcIm1hcmdpbkhlaWdodFwiLCBcIm1hcmdpbldpZHRoXCIsIFwibWF4XCIsIFwibWF4TGVuZ3RoXCIsIFwibWVkaWFcIiwgXCJtZWRpYUdyb3VwXCIsIFwibWV0aG9kXCIsIFwibWluXCIsIFwibWluTGVuZ3RoXCIsIFwibXVsdGlwbGVcIiwgXCJtdXRlZFwiLFxuICAgICAgICBcIm5hbWVcIiwgXCJub1ZhbGlkYXRlXCIsIFwibm9uY2VcIixcbiAgICAgICAgXCJvcGVuXCIsIFwib3B0aW11bVwiLFxuICAgICAgICBcInBhdHRlcm5cIiwgXCJwbGFjZWhvbGRlclwiLCBcInBvc3RlclwiLCBcInByZWxvYWRcIiwgXCJwcm9maWxlXCIsXG4gICAgICAgIFwicmFkaW9Hcm91cFwiLCBcInJlYWRPbmx5XCIsIFwicmVsXCIsIFwicmVxdWlyZWRcIiwgXCJyZXZlcnNlZFwiLCBcInJvbGVcIiwgXCJyb3dTcGFuXCIsIFwicm93c1wiLFxuICAgICAgICBcInNhbmRib3hcIiwgXCJzY29wZVwiLCBcInNjb3BlZFwiLCBcInNjcm9sbGluZ1wiLCBcInNlYW1sZXNzXCIsIFwic2VsZWN0ZWRcIiwgXCJzaGFwZVwiLCBcInNpemVcIiwgXCJzaXplc1wiLCBcInNwYW5cIiwgXCJzcGVsbENoZWNrXCIsIFwic3JjXCIsIFwic3JjRG9jXCIsIFwic3JjTGFuZ1wiLCBcInNyY1NldFwiLCBcInN0YXJ0XCIsIFwic3RlcFwiLCBcInN0eWxlXCIsIFwic3VtbWFyeVwiLFxuICAgICAgICBcInRhYkluZGV4XCIsIFwidGFyZ2V0XCIsIFwidGl0bGVcIiwgXCJ0eXBlXCIsXG4gICAgICAgIFwidXNlTWFwXCIsXG4gICAgICAgIFwidmFsdWVcIixcbiAgICAgICAgXCJ3aWR0aFwiLFxuICAgICAgICBcIndtb2RlXCIsXG4gICAgICAgIFwid3JhcFwiXG4gICAgICBdO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgRWxlbWVudCBmcm9tIFwiLi4vZWxlbWVudFwiO1xuXG5pbXBvcnQgeyBpc1NWR0F0dHJpYnV0ZU5hbWUgfSBmcm9tIFwiLi4vLi4vLi4vdXRpbGl0aWVzL25hbWVcIjtcbmltcG9ydCB7IEhUVFBfV1dXX1czX09SR18yMDAwX1NWRyB9IGZyb20gXCIuLi8uLi8uLi9jb25zdGFudHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU1ZHRWxlbWVudCBleHRlbmRzIEVsZW1lbnQge1xuICBjb25zdHJ1Y3Rvcih0YWdOYW1lLCBwcm9wcykge1xuICAgIGNvbnN0IGRvbUVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMoSFRUUF9XV1dfVzNfT1JHXzIwMDBfU1ZHLCB0YWdOYW1lKTtcblxuICAgIHN1cGVyKHByb3BzLCBkb21FbGVtZW50KTtcbiAgfVxuXG4gIGlzQXR0cmlidXRlTmFtZShuYW1lKSB7XG4gICAgcmV0dXJuIGlzU1ZHQXR0cmlidXRlTmFtZShuYW1lKTtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgRWxlbWVudCBmcm9tIFwiLi4vZWxlbWVudFwiO1xuXG5pbXBvcnQgeyBpc0hUTUxBdHRyaWJ1dGVOYW1lIH0gZnJvbSBcIi4uLy4uLy4uL3V0aWxpdGllcy9uYW1lXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhUTUxFbGVtZW50IGV4dGVuZHMgRWxlbWVudCB7XG4gIGNvbnN0cnVjdG9yKHRhZ05hbWUsIHByb3BzKSB7XG4gICAgY29uc3QgZG9tRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQodGFnTmFtZSk7XG5cbiAgICBzdXBlcihwcm9wcywgZG9tRWxlbWVudCk7XG4gIH1cblxuICBpc0F0dHJpYnV0ZU5hbWUobmFtZSkge1xuICAgIHJldHVybiBpc0hUTUxBdHRyaWJ1dGVOYW1lKG5hbWUpO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBSZWFjdEVsZW1lbnQgZnJvbSBcIi4uL3JlYWN0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlYWN0Q2xhc3NFbGVtZW50IGV4dGVuZHMgUmVhY3RFbGVtZW50IHtcbiAgY29uc3RydWN0b3IocmVhY3RDbGFzcywgcHJvcHMpIHtcbiAgICBzdXBlcihwcm9wcyk7XG5cbiAgICB0aGlzLnJlYWN0Q2xhc3MgPSByZWFjdENsYXNzO1xuXG4gICAgY29uc3QgaW5pdGlhbFN0YXRlID0gdGhpcy5nZXRJbml0aWFsU3RhdGUoKTtcblxuICAgIHRoaXMuc2V0SW5pdGlhbFN0YXRlKGluaXRpYWxTdGF0ZSk7XG4gIH1cblxuICByZW5kZXIodXBkYXRlKSB7XG4gICAgcmV0dXJuIHRoaXMucmVhY3RDbGFzcy5yZW5kZXIuY2FsbCh0aGlzLCB1cGRhdGUsIHRoaXMpO1xuICB9XG5cbiAgZ2V0SW5pdGlhbFN0YXRlKCkge1xuICAgIHJldHVybiB0aGlzLnJlYWN0Q2xhc3MuZ2V0SW5pdGlhbFN0YXRlLmNhbGwodGhpcyk7XG4gIH1cblxuICBnZXRDaGlsZENvbnRleHQoY29udGV4dCkge1xuICAgIHJldHVybiB0aGlzLnJlYWN0Q2xhc3MuZ2V0Q2hpbGRDb250ZXh0LmNhbGwodGhpcywgY29udGV4dCk7XG4gIH1cblxuICBjaGlsZENvbnRleHRTZXQoY2hpbGRDb250ZXh0KSB7XG4gICAgdGhpcy5yZWFjdENsYXNzLmNoaWxkQ29udGV4dFNldC5jYWxsKHRoaXMsIGNoaWxkQ29udGV4dCk7XG4gIH1cblxuICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICB0aGlzLnJlYWN0Q2xhc3MuY29tcG9uZW50RGlkTW91bnQuY2FsbCh0aGlzKTtcbiAgfVxuXG4gIGNvbXBvbmVudFdpbGxVbm1vdW50KCkge1xuICAgIHRoaXMucmVhY3RDbGFzcy5jb21wb25lbnRXaWxsVW5tb3VudC5jYWxsKHRoaXMpO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBSZWFjdEVsZW1lbnQgZnJvbSBcIi4uL3JlYWN0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlYWN0RnVuY3Rpb25FbGVtZW50IGV4dGVuZHMgUmVhY3RFbGVtZW50IHtcbiAgY29uc3RydWN0b3IocmVhY3RGdW5jdGlvbiwgcHJvcHMpIHtcbiAgICBzdXBlcihwcm9wcyk7XG5cbiAgICB0aGlzLnJlYWN0RnVuY3Rpb24gPSByZWFjdEZ1bmN0aW9uO1xuICB9XG4gXG4gIHJlbmRlcih1cGRhdGUpIHtcbiAgICByZXR1cm4gdGhpcy5yZWFjdEZ1bmN0aW9uKHRoaXMucHJvcHMsIHRoaXMuY29udGV4dCwgdXBkYXRlLCB0aGlzKTtcbiAgfVxuXG4gIGdldEluaXRpYWxTdGF0ZSgpIHtcbiAgICAvLy9cbiAgfVxuXG4gIGdldENoaWxkQ29udGV4dChjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNvbnRleHQ7XG4gIH1cblxuICBjaGlsZENvbnRleHRTZXQoY2hpbGRDb250ZXh0KSB7XG4gICAgLy8vXG4gIH1cblxuICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICAvLy9cbiAgfVxuIFxuICBjb21wb25lbnRXaWxsVW5tb3VudCgpIHtcbiAgICAvLy9cbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgQ29udGFpbmVyRWxlbWVudCBmcm9tIFwiLi4vY29udGFpbmVyXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHRFbGVtZW50IGV4dGVuZHMgQ29udGFpbmVyRWxlbWVudCB7XG4gIGNvbnN0cnVjdG9yKHRleHQpIHtcbiAgICBjb25zdCBkb21FbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUodGV4dCksXG4gICAgICAgICAgY2hpbGRyZW4gPSBbXSxcbiAgICAgICAgICBwcm9wcyA9IHtcbiAgICAgICAgICAgIGNoaWxkcmVuXG4gICAgICAgICAgfTtcblxuICAgIHN1cGVyKHByb3BzLCBkb21FbGVtZW50KTtcbiAgfVxuXG4gIG1vdW50KHBhcmVudCwgcmVmZXJlbmNlLCBjb250ZXh0KSB7XG4gICAgc3VwZXIubW91bnQocGFyZW50LCByZWZlcmVuY2UpO1xuICB9XG4gIFxuICB1bm1vdW50KGNvbnRleHQpIHtcbiAgICBzdXBlci51bm1vdW50KCk7XG4gIH1cblxuICBnZXRUZXh0KCkge1xuICAgIGNvbnN0IG5vZGVWYWx1ZSA9IHRoaXMuZG9tRWxlbWVudC5ub2RlVmFsdWUsXG4gICAgICAgICAgdGV4dCA9IG5vZGVWYWx1ZTsgLy8vXG5cbiAgICByZXR1cm4gdGV4dDtcbiAgfVxuXG4gIHNldFRleHQodGV4dCkge1xuICAgIGNvbnN0IG5vZGVWYWx1ZSA9IHRleHQ7IC8vL1xuXG4gICAgdGhpcy5kb21FbGVtZW50Lm5vZGVWYWx1ZSA9IG5vZGVWYWx1ZTtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgVGV4dEVsZW1lbnQgZnJvbSBcIi4uL3ZpcnR1YWxET00vY29udGFpbmVyL3RleHRFbGVtZW50XCI7XG5cbmltcG9ydCB7IFNUUklORyB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIHJlbW92ZUZhbHNleUNoaWxkcmVuKGNoaWxkcmVuKSB7XG4gIGNoaWxkcmVuID0gY2hpbGRyZW4ucmVkdWNlKChjaGlsZHJlbiwgY2hpbGQpID0+IHtcbiAgICBpZiAoY2hpbGQpIHtcbiAgICAgIGNoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIH1cblxuICAgIHJldHVybiBjaGlsZHJlbjtcbiAgfSwgW10pO1xuXG4gIHJldHVybiBjaGlsZHJlbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlcGxhY2VTdHJpbmdzV2l0aFRleHRDaGlsZHJlbihjaGlsZHJlbikge1xuICBjaGlsZHJlbiA9IGNoaWxkcmVuLm1hcCgoY2hpbGQpID0+IHsgIC8vL1xuICAgIGlmICh0eXBlb2YgY2hpbGQgPT09IFNUUklORykge1xuICAgICAgY29uc3QgdGV4dCA9IGNoaWxkLCAgLy8vXG4gICAgICAgICAgICB0ZXh0RWxlbWVudCA9IG5ldyBUZXh0RWxlbWVudCh0ZXh0KTtcblxuICAgICAgY2hpbGQgPSB0ZXh0RWxlbWVudDsgLy8vXG4gICAgfVxuXG4gICAgcmV0dXJuIGNoaWxkO1xuICB9KTtcblxuICByZXR1cm4gY2hpbGRyZW47XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBSZWFjdENsYXNzIGZyb20gXCIuL3JlYWN0Q2xhc3NcIjtcbmltcG9ydCBSZWFjdENvbXBvbmVudCBmcm9tIFwiLi9yZWFjdENvbXBvbmVudFwiO1xuXG5pbXBvcnQgU1ZHRWxlbWVudCBmcm9tIFwiLi92aXJ0dWFsRE9NL2NvbnRhaW5lci9lbGVtZW50L3N2Z1wiO1xuaW1wb3J0IEhUTUxFbGVtZW50IGZyb20gXCIuL3ZpcnR1YWxET00vY29udGFpbmVyL2VsZW1lbnQvaHRtbFwiO1xuaW1wb3J0IFJlYWN0Q2xhc3NFbGVtZW50IGZyb20gXCIuL3ZpcnR1YWxET00vcmVhY3QvY2xhc3NcIjtcbmltcG9ydCBSZWFjdEZ1bmN0aW9uRWxlbWVudCBmcm9tIFwiLi92aXJ0dWFsRE9NL3JlYWN0L2Z1bmN0aW9uXCI7XG5cbmltcG9ydCB7IGZsYXR0ZW4gfSBmcm9tIFwiLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7IGlzU1ZHVGFnTmFtZSB9IGZyb20gXCIuL3V0aWxpdGllcy9uYW1lXCI7XG5pbXBvcnQgeyBTVFJJTkcsIEZVTkNUSU9OIH0gZnJvbSBcIi4vY29uc3RhbnRzXCI7XG5pbXBvcnQgeyByZW1vdmVGYWxzZXlDaGlsZHJlbiwgcmVwbGFjZVN0cmluZ3NXaXRoVGV4dENoaWxkcmVuIH0gZnJvbSBcIi4vdXRpbGl0aWVzL3Nhbml0aWlzZVwiO1xuXG5mdW5jdGlvbiBjcmVhdGVDbGFzcyhvYmplY3QpIHtcbiAgcmV0dXJuIFJlYWN0Q2xhc3MuY3JlYXRlKG9iamVjdCk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUVsZW1lbnQoZmlyc3RBcmd1bWVudCwgcHJvcGVydGllcywgLi4uY2hpbGRyZW4pIHtcbiAgbGV0IGVsZW1lbnQgPSBudWxsO1xuXG4gIGlmIChmaXJzdEFyZ3VtZW50KSB7XG4gICAgY2hpbGRyZW4gPSBzYW5pdGlzZUNoaWxkcmVuKGNoaWxkcmVuKTtcblxuICAgIGNvbnN0IHByb3BzID0gT2JqZWN0LmFzc2lnbih7fSwgcHJvcGVydGllcywge1xuICAgICAgY2hpbGRyZW5cbiAgICB9KTtcblxuICAgIGlmIChmYWxzZSkge1xuICAgICAgLy8vXG4gICAgfSBlbHNlIGlmICh0eXBlb2YgZmlyc3RBcmd1bWVudCA9PT0gU1RSSU5HKSB7XG4gICAgICBjb25zdCB0YWdOYW1lID0gZmlyc3RBcmd1bWVudDsgIC8vL1xuXG4gICAgICBlbGVtZW50ID0gaXNTVkdUYWdOYW1lKHRhZ05hbWUpID9cbiAgICAgICAgICAgICAgICAgIG5ldyBTVkdFbGVtZW50KHRhZ05hbWUsIHByb3BzKSA6XG4gICAgICAgICAgICAgICAgICAgIG5ldyBIVE1MRWxlbWVudCh0YWdOYW1lLCBwcm9wcyk7XG4gICAgfSBlbHNlIGlmIChSZWFjdENsYXNzLmlzUHJvdG90eXBlT2YoZmlyc3RBcmd1bWVudCkpIHtcbiAgICAgIGNvbnN0IHJlYWN0Q2xhc3MgPSBmaXJzdEFyZ3VtZW50LCAvLy9cbiAgICAgICAgICAgIHJlYWN0Q2xhc3NFbGVtZW50ID0gbmV3IFJlYWN0Q2xhc3NFbGVtZW50KHJlYWN0Q2xhc3MsIHByb3BzKTtcblxuICAgICAgZWxlbWVudCA9IHJlYWN0Q2xhc3NFbGVtZW50OyAgLy8vXG5cbiAgICAgIGNvbnN0IHsgbWl4aW5zIH0gPSByZWFjdENsYXNzO1xuXG4gICAgICBhc3NpZ25NaXhpbnMobWl4aW5zLCBlbGVtZW50KTtcbiAgICB9IGVsc2UgaWYgKFJlYWN0Q29tcG9uZW50LmlzUHJvdG90eXBlT2YoZmlyc3RBcmd1bWVudCkpIHtcbiAgICAgIGNvbnN0IFJlYWN0Q29tcG9uZW50U3ViQ2xhc3MgPSBmaXJzdEFyZ3VtZW50LCAgLy8vXG4gICAgICAgICAgICByZWFjdENvbXBvbmVudCA9IG5ldyBSZWFjdENvbXBvbmVudFN1YkNsYXNzKHByb3BzKTtcblxuICAgICAgZWxlbWVudCA9IHJlYWN0Q29tcG9uZW50OyAvLy9cblxuICAgICAgYXNzaWduUmVhY3RDb21wb25lbnRNaXhpbnMoUmVhY3RDb21wb25lbnRTdWJDbGFzcywgZWxlbWVudCk7XG4gICAgfSBlbHNlIGlmICh0eXBlb2YgZmlyc3RBcmd1bWVudCA9PT0gRlVOQ1RJT04pIHtcbiAgICAgIGNvbnN0IHJlYWN0RnVuY3Rpb24gPSBmaXJzdEFyZ3VtZW50LCAgLy8vXG4gICAgICAgICAgICByZWFjdEZ1bmN0aW9uRWxlbWVudCA9IG5ldyBSZWFjdEZ1bmN0aW9uRWxlbWVudChyZWFjdEZ1bmN0aW9uLCBwcm9wcyk7XG5cbiAgICAgIGVsZW1lbnQgPSByZWFjdEZ1bmN0aW9uRWxlbWVudDsgLy8vXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGVsZW1lbnQ7XG59XG5cbmNvbnN0IENvbXBvbmVudCA9IFJlYWN0Q29tcG9uZW50LCAvLy9cbiAgICAgIFJlYWN0ID0ge1xuICAgICAgICBDb21wb25lbnQsXG4gICAgICAgIGNyZWF0ZUNsYXNzLFxuICAgICAgICBjcmVhdGVFbGVtZW50XG4gICAgICB9O1xuXG5leHBvcnQgZGVmYXVsdCBSZWFjdDtcblxuZnVuY3Rpb24gc2FuaXRpc2VDaGlsZHJlbihjaGlsZHJlbikge1xuICBjaGlsZHJlbiA9IGZsYXR0ZW4oY2hpbGRyZW4pO1xuXG4gIGNoaWxkcmVuID0gcmVtb3ZlRmFsc2V5Q2hpbGRyZW4oY2hpbGRyZW4pO1xuXG4gIGNoaWxkcmVuID0gcmVwbGFjZVN0cmluZ3NXaXRoVGV4dENoaWxkcmVuKGNoaWxkcmVuKTtcblxuICByZXR1cm4gY2hpbGRyZW47XG59XG5cbmZ1bmN0aW9uIGFzc2lnblJlYWN0Q29tcG9uZW50TWl4aW5zKFJlYWN0Q29tcG9uZW50U3ViQ2xhc3MsIGVsZW1lbnQpIHtcbiAgY29uc3QgeyBtaXhpbnMgfSA9IFJlYWN0Q29tcG9uZW50U3ViQ2xhc3M7XG5cbiAgY29uc3QgUmVhY3RDb21wb25lbnRTdWJDbGFzc1Byb3RvdHlwZSA9IE9iamVjdC5nZXRQcm90b3R5cGVPZihSZWFjdENvbXBvbmVudFN1YkNsYXNzKTsgLy8vXG5cbiAgaWYgKFJlYWN0Q29tcG9uZW50U3ViQ2xhc3NQcm90b3R5cGUgIT09IFJlYWN0Q29tcG9uZW50KSB7XG4gICAgUmVhY3RDb21wb25lbnRTdWJDbGFzcyA9IFJlYWN0Q29tcG9uZW50U3ViQ2xhc3NQcm90b3R5cGU7IC8vL1xuXG4gICAgYXNzaWduUmVhY3RDb21wb25lbnRNaXhpbnMoUmVhY3RDb21wb25lbnRTdWJDbGFzcywgZWxlbWVudCk7XG4gIH1cblxuICBhc3NpZ25NaXhpbnMobWl4aW5zLCBlbGVtZW50KTtcbn1cblxuZnVuY3Rpb24gYXNzaWduTWl4aW5zKG1peGlucywgZWxlbWVudCkge1xuICBpZiAobWl4aW5zKSB7XG4gICAgbWl4aW5zLmZvckVhY2goKG1peGluKSA9PiB7XG4gICAgICBjb25zdCB7IG5hbWUgfSA9IG1peGluO1xuXG4gICAgICBlbGVtZW50W25hbWVdID0gbWl4aW4uYmluZChlbGVtZW50KTtcbiAgICB9KTtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgQ29udGFpbmVyRWxlbWVudCBmcm9tIFwiLi92aXJ0dWFsRE9NL2NvbnRhaW5lclwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZWFjdERPTSB7XG4gIHN0YXRpYyByZW5kZXIoZWxlbWVudCwgcGFyZW50RE9NRWxlbWVudCkge1xuICAgIGNvbnN0IHBhcmVudCA9IENvbnRhaW5lckVsZW1lbnQuZnJvbURPTUVsZW1lbnQocGFyZW50RE9NRWxlbWVudCksXG4gICAgICAgICAgcmVmZXJlbmNlID0gbnVsbCxcbiAgICAgICAgICBjb250ZXh0ID0ge307XG5cbiAgICBlbGVtZW50Lm1vdW50KHBhcmVudCwgcmVmZXJlbmNlLCBjb250ZXh0KTtcbiAgfVxufVxuIiwgIid1c2Ugc3RyaWN0JztcblxuZXhwb3J0IHsgZGVmYXVsdCBhcyBSZWFjdCB9IGZyb20gXCIuL3JlYWN0XCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIFJlYWN0RE9NIH0gZnJvbSBcIi4vcmVhY3RET01cIjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGNvbnN0IGNyZWF0ZVN0b3JlID0gKHJlZHVjZXIpID0+IHtcbiAgbGV0IHN0YXRlLFxuICAgICAgbGlzdGVuZXJzID0gW107XG5cbiAgY29uc3QgZ2V0U3RhdGUgPSAoKSA9PiB7XG4gICAgcmV0dXJuIHN0YXRlO1xuICB9O1xuXG4gIGNvbnN0IGRpc3BhdGNoID0gKGFjdGlvbikgPT4ge1xuICAgIHN0YXRlID0gcmVkdWNlcihzdGF0ZSwgYWN0aW9uKTtcblxuICAgIGxpc3RlbmVycy5mb3JFYWNoKChsaXN0ZW5lcikgPT4gbGlzdGVuZXIoKSk7XG4gIH07XG5cbiAgY29uc3Qgc3Vic2NyaWJlID0gKGxpc3RlbmVyKSA9PiB7XG4gICAgbGlzdGVuZXJzLnB1c2gobGlzdGVuZXIpO1xuXG4gICAgcmV0dXJuICgoKSA9PiB7XG4gICAgICB1bnN1YnNjcmliZShsaXN0ZW5lcik7XG4gICAgfSk7XG4gIH07XG5cbiAgY29uc3QgdW5zdWJzY3JpYmUgPSAobCkgPT4ge1xuICAgIGxpc3RlbmVycyA9IGxpc3RlbmVycy5maWx0ZXIoKGxpc3RlbmVyKSA9PiB7XG4gICAgICByZXR1cm4gKGxpc3RlbmVyICE9PSBsKTtcbiAgICB9KTtcbiAgfTtcblxuICBkaXNwYXRjaCgpO1xuXG4gIHJldHVybiB7IGdldFN0YXRlLCBkaXNwYXRjaCwgc3Vic2NyaWJlLCB1bnN1YnNjcmliZSB9O1xufTtcblxuZXhwb3J0IGNvbnN0IGNvbWJpbmVSZWR1Y2VycyA9IChyZWR1Y2VycykgPT4ge1xuICByZXR1cm4gKHN0YXRlID0ge30sIGFjdGlvbikgPT4ge1xuICAgIGNvbnN0IGtleXMgPSBPYmplY3Qua2V5cyhyZWR1Y2VycyksXG4gICAgICAgICAgbmV4dFN0YXRlID0ga2V5cy5yZWR1Y2UoKG5leHRTdGF0ZSwga2V5KSA9PiB7XG4gICAgICAgICAgICBjb25zdCByZWR1Y2VyID0gcmVkdWNlcnNba2V5XTtcblxuICAgICAgICAgICAgbmV4dFN0YXRlW2tleV0gPSByZWR1Y2VyKHN0YXRlW2tleV0sIGFjdGlvbik7XG5cbiAgICAgICAgICAgIHJldHVybiBuZXh0U3RhdGU7XG4gICAgICAgICAgfSwge30pO1xuXG4gICAgcmV0dXJuIG5leHRTdGF0ZTtcbiAgfTtcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBBRERfVE9ETyA9IFwiQUREX1RPRE9cIjtcbmV4cG9ydCBjb25zdCBTSE9XX0FMTCA9IFwiU0hPV19BTExcIjtcbmV4cG9ydCBjb25zdCBTSE9XX0FDVElWRSA9IFwiU0hPV19BQ1RJVkVcIjtcbmV4cG9ydCBjb25zdCBUT0dHTEVfVE9ETyA9IFwiVE9HR0xFX1RPRE9cIjtcbmV4cG9ydCBjb25zdCBTSE9XX0NPTVBMRVRFRCA9IFwiU0hPV19DT01QTEVURURcIjtcbmV4cG9ydCBjb25zdCBTRVRfVklTSUJJTElUWV9GSUxURVIgPSBcIlNFVF9WSVNJQklMSVRZX0ZJTFRFUlwiO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBBRERfVE9ETywgVE9HR0xFX1RPRE8gfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHRvZG9zKHN0YXRlID0gW10sIGFjdGlvbiA9IHt9KSB7XG4gIGNvbnN0IHsgdHlwZSB9ID0gYWN0aW9uO1xuXG4gIGxldCB0b2RvcyA9IHN0YXRlO1xuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIGNhc2UgQUREX1RPRE8gOlxuICAgICAgdG9kb3MgPSBhZGRUb2RvVG9Ub2Rvcyh0b2RvcywgYWN0aW9uKTtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSBUT0dHTEVfVE9ETyA6XG4gICAgICB0b2RvcyA9IHRvZ2dsZVRvZG9zKHRvZG9zLCBhY3Rpb24pO1xuICAgICAgYnJlYWs7XG4gIH1cblxuICBzdGF0ZSA9IHRvZG9zO1xuXG4gIHJldHVybiBzdGF0ZTtcbn1cblxuZnVuY3Rpb24gYWRkVG9kb1RvVG9kb3ModG9kb3MsIGFjdGlvbikge1xuICBjb25zdCB7IGlkLCB0ZXh0IH0gPSBhY3Rpb24sXG4gICAgICAgIGNvbXBsZXRlZCA9IGZhbHNlLFxuICAgICAgICB0b2RvID0ge1xuICAgICAgICAgIGlkLFxuICAgICAgICAgIHRleHQsXG4gICAgICAgICAgY29tcGxldGVkXG4gICAgICAgIH07XG5cbiAgdG9kb3MgPSBbXG4gICAgLi4udG9kb3MsXG4gICAgdG9kb1xuICBdO1xuXG4gIHJldHVybiB0b2Rvcztcbn1cblxuZnVuY3Rpb24gdG9nZ2xlVG9kb3ModG9kb3MsIGFjdGlvbikge1xuICBjb25zdCB7IGlkIH0gPSBhY3Rpb247XG5cbiAgdG9kb3MgPSB0b2Rvcy5tYXAoKHRvZG8pID0+IHtcbiAgICBpZiAodG9kby5pZCA9PT0gaWQpIHtcbiAgICAgIGxldCB7IGNvbXBsZXRlZCB9ID0gdG9kbztcblxuICAgICAgY29tcGxldGVkID0gIWNvbXBsZXRlZDtcblxuICAgICAgdG9kby5jb21wbGV0ZWQgPSBjb21wbGV0ZWQ7XG4gICAgfVxuXG4gICAgcmV0dXJuIHRvZG87XG4gIH0pO1xuXG4gIHJldHVybiB0b2Rvcztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgU0hPV19BTEwsIFNFVF9WSVNJQklMSVRZX0ZJTFRFUiB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdmlzaWJpbGl0eUZpbHRlcihzdGF0ZSA9IFNIT1dfQUxMLCBhY3Rpb24gPSB7fSkge1xuICBjb25zdCB7IHR5cGUgfSA9IGFjdGlvbjtcblxuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICBjYXNlIFNFVF9WSVNJQklMSVRZX0ZJTFRFUiA6XG4gICAgICBjb25zdCB7IHZpc2liaWxpdHlGaWx0ZXIgfSA9IGFjdGlvbjtcblxuICAgICAgc3RhdGUgPSB2aXNpYmlsaXR5RmlsdGVyO1xuICAgICAgYnJlYWs7XG4gIH1cblxuICByZXR1cm4gc3RhdGU7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGNvbWJpbmVSZWR1Y2VycyB9IGZyb20gXCIuL3JlZHV4XCI7XG5cbmltcG9ydCB0b2RvcyBmcm9tIFwiLi9yZWR1Y2VyL3RvZG9zXCI7XG5pbXBvcnQgdmlzaWJpbGl0eUZpbHRlciBmcm9tIFwiLi9yZWR1Y2VyL3Zpc2liaWxpdHlGaWx0ZXJcIjtcblxuY29uc3QgcmVkdWNlciA9IGNvbWJpbmVSZWR1Y2Vycyh7XG4gIHRvZG9zLFxuICB2aXNpYmlsaXR5RmlsdGVyXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgcmVkdWNlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IHsgU0VUX1ZJU0lCSUxJVFlfRklMVEVSIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5jb25zdCB7IENvbXBvbmVudCB9ID0gUmVhY3Q7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEZpbHRlckxpbmsgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICBjb25zdCB7IHN0b3JlIH0gPSB0aGlzLmNvbnRleHQ7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlID0gc3RvcmUuc3Vic2NyaWJlKCgpID0+IHRoaXMuZm9yY2VVcGRhdGUoKSk7XG4gIH1cblxuICBjb21wb25lbnRXaWxsVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgeyBzdG9yZSB9ID0gdGhpcy5jb250ZXh0LFxuICAgICAgICAgIHN0YXRlID0gc3RvcmUuZ2V0U3RhdGUoKSxcbiAgICAgICAgICB7IHZpc2liaWxpdHlGaWx0ZXIgfSA9IHN0YXRlLFxuICAgICAgICAgIHsgY2hpbGRyZW4sIGZpbHRlciB9ID0gdGhpcy5wcm9wcyxcbiAgICAgICAgICBhY3RpdmUgPSAoZmlsdGVyID09PSB2aXNpYmlsaXR5RmlsdGVyKTtcblxuICAgIGlmIChhY3RpdmUpIHtcbiAgICAgIHJldHVybiAoXG5cbiAgICAgICAgPHNwYW4+e2NoaWxkcmVufTwvc3Bhbj5cblxuICAgICAgKTtcbiAgICB9XG5cbiAgICByZXR1cm4gKFxuXG4gICAgICA8YSBocmVmPVwiI1wiXG4gICAgICAgICBjbGFzc05hbWU9XCJmaWx0ZXJcIlxuICAgICAgICAgb25DbGljaz17KGV2ZW50KSA9PiB7XG5cbiAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAgICBjb25zdCB0eXBlID0gU0VUX1ZJU0lCSUxJVFlfRklMVEVSLFxuICAgICAgICAgICAgICAgICB2aXNpYmlsaXR5RmlsdGVyID0gZmlsdGVyLFxuICAgICAgICAgICAgICAgICBhY3Rpb24gPSB7XG4gICAgICAgICAgICAgICAgICAgdHlwZSxcbiAgICAgICAgICAgICAgICAgICB2aXNpYmlsaXR5RmlsdGVyXG4gICAgICAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgc3RvcmUuZGlzcGF0Y2goYWN0aW9uKTtcblxuICAgICAgICAgfX1cbiAgICAgID5cbiAgICAgICAge2NoaWxkcmVufVxuICAgICAgPC9hPlxuICAgICk7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IEZpbHRlckxpbmsgZnJvbSBcIi4vZmlsdGVyTGlua1wiO1xuXG5pbXBvcnQgeyBTSE9XX0FMTCwgU0hPV19BQ1RJVkUsIFNIT1dfQ09NUExFVEVEIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5jb25zdCBGb290ZXIgPSAocHJvcHMsIGNvbnRleHQpID0+XG5cbiAgPHA+XG4gICAge1wiU2hvdzogXCJ9XG4gICAgPEZpbHRlckxpbmsgZmlsdGVyPXtTSE9XX0FMTH0+QWxsPC9GaWx0ZXJMaW5rPlxuICAgIHtcIiAtIFwifVxuICAgIDxGaWx0ZXJMaW5rIGZpbHRlcj17U0hPV19BQ1RJVkV9PkFjdGl2ZTwvRmlsdGVyTGluaz5cbiAgICB7XCIgLSBcIn1cbiAgICA8RmlsdGVyTGluayBmaWx0ZXI9e1NIT1dfQ09NUExFVEVEfT5Db21wbGV0ZWQ8L0ZpbHRlckxpbms+XG4gIDwvcD5cblxuO1xuXG5leHBvcnQgZGVmYXVsdCBGb290ZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcInJlYWN0aW9uXCI7XG5cbmltcG9ydCB7IEFERF9UT0RPIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5sZXQgaWQgPSAwLFxuICAgIGlucHV0RE9NRWxlbWVudDtcblxuY29uc3QgQWRkVG9kbyA9IChwcm9wcywgY29udGV4dCkgPT4ge1xuICBjb25zdCB7IHN0b3JlIH0gPSBjb250ZXh0O1xuXG4gIHJldHVybiAoXG5cbiAgICA8ZGl2PlxuICAgICAgPGlucHV0IHJlZj17KGRvbUVsZW1lbnQpID0+IHtcblxuICAgICAgICAgICAgICAgaW5wdXRET01FbGVtZW50ID0gZG9tRWxlbWVudDtcblxuICAgICAgICAgICAgIH19XG4gICAgICAvPlxuICAgICAgPGJ1dHRvbiBvbkNsaWNrPXsoKSA9PiB7XG5cbiAgICAgICAgICAgICAgICBjb25zdCB0eXBlID0gQUREX1RPRE8sXG4gICAgICAgICAgICAgICAgICAgICAgdGV4dCA9IGlucHV0RE9NRWxlbWVudC52YWx1ZSwgIC8vL1xuICAgICAgICAgICAgICAgICAgICAgIGFjdGlvbiA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGUsXG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0LFxuICAgICAgICAgICAgICAgICAgICAgICAgaWRcbiAgICAgICAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgaWQrKztcblxuICAgICAgICAgICAgICAgIHN0b3JlLmRpc3BhdGNoKGFjdGlvbik7XG5cbiAgICAgICAgICAgICAgICBpbnB1dERPTUVsZW1lbnQudmFsdWUgPSBcIlwiO1xuXG4gICAgICAgICAgICAgIH19XG4gICAgICA+XG4gICAgICAgIEFkZCB0b2RvXG4gICAgICA8L2J1dHRvbj5cbiAgICA8L2Rpdj5cblxuICApO1xufTtcblxuZXhwb3J0IGRlZmF1bHQgQWRkVG9kbztcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuY29uc3QgVG9kb0xpc3RJdGVtID0gKHByb3BzLCBjb250ZXh0KSA9PiB7XG4gIGNvbnN0IHsgY2xpY2tIYW5kbGVyLCBjb21wbGV0ZWQsIHRleHQgfSA9IHByb3BzLFxuICAgICAgICB0ZXh0RGVjb3JhdGlvbiA9IGNvbXBsZXRlZCA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwibGluZS10aHJvdWdoXCIgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwibm9uZVwiLFxuICAgICAgICBzdHlsZSA9IHtcbiAgICAgICAgICB0ZXh0RGVjb3JhdGlvblxuICAgICAgICB9O1xuXG4gIHJldHVybiAoXG5cbiAgICA8bGkgc3R5bGU9e3N0eWxlfSBvbkNsaWNrPXtjbGlja0hhbmRsZXJ9PlxuICAgICAge3RleHR9XG4gICAgPC9saT5cbiAgKTtcblxufTtcblxuZXhwb3J0IGRlZmF1bHQgVG9kb0xpc3RJdGVtO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBSZWFjdCB9IGZyb20gXCJyZWFjdGlvblwiO1xuXG5pbXBvcnQgVG9kb0xpc3RJdGVtIGZyb20gXCIuL3RvZG9MaXN0SXRlbVwiO1xuXG5pbXBvcnQgeyBTSE9XX0FMTCwgU0hPV19BQ1RJVkUsIFNIT1dfQ09NUExFVEVELCBUT0dHTEVfVE9ETyB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuY29uc3QgeyBDb21wb25lbnQgfSA9IFJlYWN0O1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUb2RvTGlzdEl0ZW1zIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgY29uc3QgeyBzdG9yZSB9ID0gdGhpcy5jb250ZXh0O1xuXG4gICAgdGhpcy51bnN1YnNjcmliZSA9IHN0b3JlLnN1YnNjcmliZSgoKSA9PiB0aGlzLmZvcmNlVXBkYXRlKCkpO1xuICB9XG5cbiAgY29tcG9uZW50V2lsbFVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZSgpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IHsgc3RvcmUgfSA9IHRoaXMuY29udGV4dCxcbiAgICAgICAgICBzdGF0ZSA9IHN0b3JlLmdldFN0YXRlKCksXG4gICAgICAgICAgeyB0b2RvcywgdmlzaWJpbGl0eUZpbHRlciB9ID0gc3RhdGUsXG4gICAgICAgICAgdmlzaWJsZVRvZG9zID0gZ2V0VmlzaWJsZVRvZG9zKHRvZG9zLCB2aXNpYmlsaXR5RmlsdGVyKSxcbiAgICAgICAgICBpdGVtcyA9IHZpc2libGVUb2Rvcy5tYXAoKHZpc2libGVUb2RvKSA9PiB7XG4gICAgICAgICAgICBjb25zdCB7IGlkLCB0ZXh0LCBjb21wbGV0ZWQgfSA9IHZpc2libGVUb2RvO1xuXG4gICAgICAgICAgICByZXR1cm4gKFxuXG4gICAgICAgICAgICAgIDxUb2RvTGlzdEl0ZW0gdGV4dD17dGV4dH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZWQ9e2NvbXBsZXRlZH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGlja0hhbmRsZXI9eygpID0+IHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdHlwZSA9IFRPR0dMRV9UT0RPLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWN0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RvcmUuZGlzcGF0Y2goYWN0aW9uKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgIC8+XG5cbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfSk7XG5cbiAgICByZXR1cm4gaXRlbXM7XG4gIH1cbn1cblxuY29uc3QgZ2V0VmlzaWJsZVRvZG9zID0gKHRvZG9zLCB2aXNpYmlsaXR5RmlsdGVyKSA9PiB7XG4gIGxldCB2aXNpYmxlVG9kb3M7XG5cbiAgc3dpdGNoICh2aXNpYmlsaXR5RmlsdGVyKSB7XG4gICAgY2FzZSBTSE9XX0FMTDpcbiAgICAgIHZpc2libGVUb2RvcyA9IHRvZG9zO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlIFNIT1dfQUNUSVZFOlxuICAgICAgdmlzaWJsZVRvZG9zID0gdG9kb3MuZmlsdGVyKCh0b2RvKSA9PiB7XG4gICAgICAgIGNvbnN0IHsgY29tcGxldGVkIH0gPSB0b2RvLFxuICAgICAgICAgICAgYWN0aXZlID0gIWNvbXBsZXRlZDtcblxuICAgICAgICByZXR1cm4gYWN0aXZlO1xuICAgICAgfSk7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgU0hPV19DT01QTEVURUQ6XG4gICAgICB2aXNpYmxlVG9kb3MgPSB0b2Rvcy5maWx0ZXIoKHRvZG8pID0+IHtcbiAgICAgICAgY29uc3QgeyBjb21wbGV0ZWQgfSA9IHRvZG87XG5cbiAgICAgICAgcmV0dXJuIGNvbXBsZXRlZDtcbiAgICAgIH0pO1xuICAgICAgYnJlYWs7XG4gIH1cblxuICByZXR1cm4gdmlzaWJsZVRvZG9zO1xufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IFRvZG9MaXN0SXRlbXMgZnJvbSBcIi4vdG9kb0xpc3RJdGVtc1wiO1xuXG5jb25zdCBUb2RvTGlzdCA9IChwcm9wcywgY29udGV4dCkgPT5cblxuICA8dWw+XG4gICAgPFRvZG9MaXN0SXRlbXMgLz5cbiAgPC91bD5cblxuO1xuXG5leHBvcnQgZGVmYXVsdCBUb2RvTGlzdDtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IEZvb3RlciBmcm9tIFwiLi9mb290ZXJcIjtcbmltcG9ydCBBZGRUb2RvIGZyb20gXCIuL2FkZFRvZG9cIjtcbmltcG9ydCBUb2RvTGlzdCBmcm9tIFwiLi90b2RvTGlzdFwiO1xuXG5jb25zdCBUb2RvQXBwID0gKHByb3BzLCBjb250ZXh0KSA9PlxuXG4gIDxkaXY+XG4gICAgPEFkZFRvZG8gLz5cbiAgICA8VG9kb0xpc3QgLz5cbiAgICA8Rm9vdGVyIC8+XG4gIDwvZGl2PlxuXG47XG5cbmV4cG9ydCBkZWZhdWx0IFRvZG9BcHA7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcInJlYWN0aW9uXCI7XG5cbmNvbnN0IHsgQ29tcG9uZW50IH0gPSBSZWFjdDtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUHJvdmlkZXIgZXh0ZW5kcyBDb21wb25lbnQge1xuICBnZXRDaGlsZENvbnRleHQoY29udGV4dCkge1xuICAgIGNvbnN0IHsgc3RvcmUgfSA9IHRoaXMucHJvcHMsXG4gICAgICAgICAgY2hpbGRDb250ZXh0ID0ge1xuICAgICAgICAgICAgc3RvcmVcbiAgICAgICAgICB9O1xuXG4gICAgcmV0dXJuIGNoaWxkQ29udGV4dDtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICBjb25zdCB7IGNoaWxkcmVuIH0gPSB0aGlzLnByb3BzO1xuXG4gICAgcmV0dXJuIGNoaWxkcmVuO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0LCBSZWFjdERPTSB9IGZyb20gXCJyZWFjdGlvblwiO1xuXG5pbXBvcnQgeyBjcmVhdGVTdG9yZSB9IGZyb20gXCIuL3JlZHV4QXBwL3JlZHV4XCI7XG5cbmltcG9ydCByZWR1Y2VyIGZyb20gXCIuL3JlZHV4QXBwL3JlZHVjZXJcIjtcbmltcG9ydCBUb2RvQXBwIGZyb20gXCIuL3JlZHV4QXBwL2NvbXBvbmVudC90b2RvQXBwXCI7XG5pbXBvcnQgUHJvdmlkZXIgZnJvbSBcIi4vcmVkdXhBcHAvY29tcG9uZW50L3Byb3ZpZGVyXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHJlZHV4QXBwKCkge1xuICBjb25zdCBzdG9yZSA9IGNyZWF0ZVN0b3JlKHJlZHVjZXIpLFxuICAgICAgICByb290RE9NRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicm9vdFwiKTtcblxuICBSZWFjdERPTS5yZW5kZXIoXG5cbiAgICAgIDxQcm92aWRlciBzdG9yZT17c3RvcmV9PlxuICAgICAgICA8VG9kb0FwcCAvPlxuICAgICAgPC9Qcm92aWRlcj5cblxuICAgICxcbiAgICByb290RE9NRWxlbWVudFxuXG4gICk7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmNvbnN0IGNvbWJpbmVSdWxlcyA9IChydWxlcykgPT4ge1xuICByZXR1cm4gKGFjdGlvbikgPT4ge1xuICAgIGNvbnN0IGtleXMgPSBPYmplY3Qua2V5cyhydWxlcyksXG4gICAgICAgICAgdXBkYXRlID0ga2V5cy5yZWR1Y2UoKHVwZGF0ZSwga2V5KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBydWxlID0gcnVsZXNba2V5XTtcblxuICAgICAgICAgICAgdXBkYXRlW2tleV0gPSBydWxlKGFjdGlvbik7XG5cbiAgICAgICAgICAgIHJldHVybiB1cGRhdGU7XG4gICAgICAgICAgfSwge30pO1xuXG4gICAgcmV0dXJuIHVwZGF0ZTtcbiAgfTtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IGNvbWJpbmVSdWxlcztcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuY29uc3QgY3JlYXRlRGlzcGF0Y2hlciA9IChydWxlKSA9PiB7XG4gIGxldCBsaXN0ZW5lcnMgPSBbXTtcblxuICBjb25zdCBkaXNwYXRjaCA9IChhY3Rpb24pID0+IHtcbiAgICBjb25zdCB1cGRhdGUgPSBydWxlKGFjdGlvbik7XG5cbiAgICBsaXN0ZW5lcnMuZm9yRWFjaCgobGlzdGVuZXIpID0+IHtcbiAgICAgIGNvbnN0IHsgcnVsZU5hbWVzIH0gPSBsaXN0ZW5lcjtcblxuICAgICAgaWYgKChydWxlTmFtZXMubGVuZ3RoID09PSAwKSB8fCBydWxlTmFtZXMuc29tZSgocnVsZU5hbWUpID0+ICh1cGRhdGVbcnVsZU5hbWVdICE9PSB1bmRlZmluZWQpKSkge1xuICAgICAgICBsaXN0ZW5lcih1cGRhdGUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIGNvbnN0IHN1YnNjcmliZSA9IChsaXN0ZW5lciwgLi4ucnVsZU5hbWVzKSA9PiB7XG4gICAgT2JqZWN0LmFzc2lnbihsaXN0ZW5lciwge1xuICAgICAgcnVsZU5hbWVzXG4gICAgfSk7XG5cbiAgICBsaXN0ZW5lcnMucHVzaChsaXN0ZW5lcik7XG5cbiAgICByZXR1cm4gKCgpID0+IHVuc3Vic2NyaWJlKGxpc3RlbmVyKSk7XG4gIH07XG5cbiAgY29uc3QgdW5zdWJzY3JpYmUgPSAobCkgPT4ge1xuICAgIGxpc3RlbmVycyA9IGxpc3RlbmVycy5maWx0ZXIoKGxpc3RlbmVyKSA9PiAobGlzdGVuZXIgIT09IGwpKTtcbiAgfTtcblxuICByZXR1cm4geyBkaXNwYXRjaCwgc3Vic2NyaWJlLCB1bnN1YnNjcmliZSB9O1xufTtcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlRGlzcGF0Y2hlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IHsgZGVmYXVsdCBhcyBjb21iaW5lUnVsZXMgfSBmcm9tIFwiLi9jb21iaW5lUnVsZXNcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgY3JlYXRlRGlzcGF0Y2hlciB9IGZyb20gXCIuL2NyZWF0ZURpc3BhdGNoZXJcIjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGNvbnN0IEFERF9UT0RPID0gXCJBRERfVE9ET1wiO1xuZXhwb3J0IGNvbnN0IFNIT1dfQUxMID0gXCJzaG93LWFsbFwiO1xuZXhwb3J0IGNvbnN0IFNIT1dfQUNUSVZFID0gXCJzaG93LWFjdGl2ZVwiO1xuZXhwb3J0IGNvbnN0IFNIT1dfQ09NUExFVEVEID0gXCJzaG93LWNvbXBsZXRlZFwiO1xuZXhwb3J0IGNvbnN0IFNFVF9WSVNJQklMSVRZX0ZJTFRFUiA9IFwiU0VUX1ZJU0lCSUxJVFlfRklMVEVSXCI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IEFERF9UT0RPIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBhZGRUb2RvKGFjdGlvbiA9IHt9KSB7XG4gIGNvbnN0IHsgdHlwZSB9ID0gYWN0aW9uO1xuXG4gIGxldCB1cGRhdGU7XG5cbiAgc3dpdGNoICh0eXBlKSB7XG4gICAgY2FzZSBBRERfVE9ETyA6XG4gICAgICBjb25zdCB7IHRleHQgfSA9IGFjdGlvbjtcblxuICAgICAgdXBkYXRlID0ge1xuICAgICAgICB0ZXh0XG4gICAgICB9O1xuICAgICAgYnJlYWs7XG4gIH1cblxuICByZXR1cm4gdXBkYXRlO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBTRVRfVklTSUJJTElUWV9GSUxURVIgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHNldFZpc2liaWxpdHlGaWx0ZXIoYWN0aW9uID0ge30pIHtcbiAgY29uc3QgeyB0eXBlIH0gPSBhY3Rpb247XG5cbiAgbGV0IHVwZGF0ZTtcblxuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICBjYXNlIFNFVF9WSVNJQklMSVRZX0ZJTFRFUiA6XG4gICAgICBjb25zdCB7IHZpc2liaWxpdHlGaWx0ZXIgfSA9IGFjdGlvbjtcblxuICAgICAgdXBkYXRlID0ge1xuICAgICAgICB2aXNpYmlsaXR5RmlsdGVyXG4gICAgICB9O1xuICAgICAgYnJlYWs7XG4gIH1cblxuICByZXR1cm4gdXBkYXRlO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBjb21iaW5lUnVsZXMgfSBmcm9tIFwiLi4vLi4vaW5kZXhcIjsgLy8vXG5cbmltcG9ydCBhZGRUb2RvIGZyb20gXCIuL3J1bGUvYWRkVG9kb1wiO1xuaW1wb3J0IHNldFZpc2liaWxpdHlGaWx0ZXIgZnJvbSBcIi4vcnVsZS9zZXRWaXNpYmlsaXR5RmlsdGVyXCI7XG5cbmNvbnN0IHJ1bGUgPSBjb21iaW5lUnVsZXMoe1xuICBhZGRUb2RvLFxuICBzZXRWaXNpYmlsaXR5RmlsdGVyXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgcnVsZTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgY3JlYXRlRGlzcGF0Y2hlciB9IGZyb20gXCIuLi8uLi9pbmRleFwiOyAvLy9cblxuaW1wb3J0IHJ1bGUgZnJvbSBcIi4vcnVsZVwiO1xuXG5jb25zdCBkaXNwYXRjaGVyID0gY3JlYXRlRGlzcGF0Y2hlcihydWxlKTtcblxuZXhwb3J0IGRlZmF1bHQgZGlzcGF0Y2hlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IGRpc3BhdGNoZXIgZnJvbSBcIi4uL2Rpc3BhdGNoZXJcIjtcblxuaW1wb3J0IHsgU0VUX1ZJU0lCSUxJVFlfRklMVEVSIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5jb25zdCBGaWx0ZXJMaW5rID0gKHByb3BzLCBjb250ZXh0KSA9PiB7XG4gIGNvbnN0IHsgY2hpbGRyZW4sIGZpbHRlciB9ID0gcHJvcHMsXG4gICAgICAgIGNsYXNzTmFtZSA9IGAke2ZpbHRlcn0gZmlsdGVyYCxcbiAgICAgICAgZmlyc3RDaGlsZCA9IGZpcnN0KGNoaWxkcmVuKSxcbiAgICAgICAgdGV4dCA9IGZpcnN0Q2hpbGQuZ2V0VGV4dCgpO1xuXG4gIHJldHVybiAoXG5cbiAgICA8ZGl2IGNsYXNzTmFtZT17Y2xhc3NOYW1lfT5cbiAgICAgIDxhIGhyZWY9XCIjXCJcbiAgICAgICAgIG9uQ2xpY2s9eyhldmVudCkgPT4ge1xuXG4gICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgICAgY29uc3QgdHlwZSA9IFNFVF9WSVNJQklMSVRZX0ZJTFRFUixcbiAgICAgICAgICAgICAgICAgdmlzaWJpbGl0eUZpbHRlciA9IGZpbHRlcixcbiAgICAgICAgICAgICAgICAgYWN0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgIHR5cGUsXG4gICAgICAgICAgICAgICAgICAgdmlzaWJpbGl0eUZpbHRlclxuICAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgIGRpc3BhdGNoZXIuZGlzcGF0Y2goYWN0aW9uKTtcblxuICAgICAgICAgfX1cbiAgICAgID5cbiAgICAgICAge3RleHR9XG4gICAgICA8L2E+XG4gICAgICA8c3Bhbj5cbiAgICAgICAge3RleHR9XG4gICAgICA8L3NwYW4+XG4gICAgPC9kaXY+XG4gICk7XG59O1xuXG5leHBvcnQgZGVmYXVsdCBGaWx0ZXJMaW5rO1xuXG5mdW5jdGlvbiBmaXJzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbMF07fVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBSZWFjdCB9IGZyb20gXCJyZWFjdGlvblwiO1xuXG5pbXBvcnQgRmlsdGVyTGluayBmcm9tIFwiLi9maWx0ZXJMaW5rXCI7XG5cbmltcG9ydCB7IFNIT1dfQUxMLCBTSE9XX0FDVElWRSwgU0hPV19DT01QTEVURUQgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmNvbnN0IEZvb3RlciA9IChwcm9wcywgY29udGV4dCkgPT5cblxuICA8cD5cbiAgICB7XCJTaG93OiBcIn1cbiAgICA8RmlsdGVyTGluayBmaWx0ZXI9e1NIT1dfQUxMfT5BbGw8L0ZpbHRlckxpbms+XG4gICAge1wiIC0gXCJ9XG4gICAgPEZpbHRlckxpbmsgZmlsdGVyPXtTSE9XX0FDVElWRX0+QWN0aXZlPC9GaWx0ZXJMaW5rPlxuICAgIHtcIiAtIFwifVxuICAgIDxGaWx0ZXJMaW5rIGZpbHRlcj17U0hPV19DT01QTEVURUR9PkNvbXBsZXRlZDwvRmlsdGVyTGluaz5cbiAgPC9wPlxuXG47XG5cbmV4cG9ydCBkZWZhdWx0IEZvb3RlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IGRpc3BhdGNoZXIgZnJvbSBcIi4uL2Rpc3BhdGNoZXJcIjtcblxuaW1wb3J0IHsgQUREX1RPRE8gfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmxldCBpbnB1dERPTUVsZW1lbnQ7XG5cbmNvbnN0IEFkZFRvZG8gPSAocHJvcHMsIGNvbnRleHQpID0+IHtcbiAgcmV0dXJuIChcblxuICAgICAgPGRpdj5cbiAgICAgICAgPGlucHV0IHJlZj17KGRvbUVsZW1lbnQpID0+IHtcblxuICAgICAgICAgICAgICAgICBpbnB1dERPTUVsZW1lbnQgPSBkb21FbGVtZW50O1xuXG4gICAgICAgICAgICAgICB9fVxuICAgICAgICAvPlxuICAgICAgICA8YnV0dG9uIG9uQ2xpY2s9eygpID0+IHtcblxuICAgICAgICAgICAgICAgICAgY29uc3QgdHlwZSA9IEFERF9UT0RPLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dCA9IGlucHV0RE9NRWxlbWVudC52YWx1ZSwgIC8vL1xuICAgICAgICAgICAgICAgICAgICAgICAgYWN0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICB0ZXh0XG4gICAgICAgICAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgICBkaXNwYXRjaGVyLmRpc3BhdGNoKGFjdGlvbik7XG5cbiAgICAgICAgICAgICAgICAgIGlucHV0RE9NRWxlbWVudC52YWx1ZSA9IFwiXCI7XG5cbiAgICAgICAgICAgICAgICB9fVxuICAgICAgICA+XG4gICAgICAgICAgQWRkIHRvZG9cbiAgICAgICAgPC9idXR0b24+XG4gICAgICA8L2Rpdj5cblxuICApO1xufTtcblxuZXhwb3J0IGRlZmF1bHQgQWRkVG9kbztcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuY29uc3QgeyBDb21wb25lbnQgfSA9IFJlYWN0O1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUb2RvTGlzdEl0ZW0gZXh0ZW5kcyBDb21wb25lbnQge1xuICByZW5kZXIgKCkge1xuICAgIGNvbnN0IHsgdGV4dCB9ID0gdGhpcy5wcm9wcyxcbiAgICAgICAgICBjbGFzc05hbWUgPSBcIlwiO1xuXG4gICAgcmV0dXJuIChcblxuICAgICAgPGxpIGNsYXNzTmFtZT17Y2xhc3NOYW1lfVxuICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHtcblxuICAgICAgICAgICAgdGhpcy50b2dnbGVDbGFzcyhcImNvbXBsZXRlZFwiKTtcblxuICAgICAgICAgIH19XG4gICAgICA+XG4gICAgICAgIHt0ZXh0fVxuICAgICAgPC9saT5cbiAgICApO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcInJlYWN0aW9uXCI7XG5cbmltcG9ydCBkaXNwYXRjaGVyIGZyb20gXCIuLi9kaXNwYXRjaGVyXCI7XG5pbXBvcnQgVG9kb0xpc3RJdGVtIGZyb20gXCIuL3RvZG9MaXN0SXRlbVwiO1xuXG5jb25zdCB7IENvbXBvbmVudCB9ID0gUmVhY3Q7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRvZG9MaXN0SXRlbXMgZXh0ZW5kcyBDb21wb25lbnQge1xuICB1cGRhdGVIYW5kbGVyKHVwZGF0ZSkge1xuICAgIGlmICh1cGRhdGUpIHtcbiAgICAgIGNvbnN0IHsgYWRkVG9kbyB9ID0gdXBkYXRlO1xuXG4gICAgICBpZiAoYWRkVG9kbykge1xuICAgICAgICB0aGlzLmZvcmNlVXBkYXRlKHVwZGF0ZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZSA9IGRpc3BhdGNoZXIuc3Vic2NyaWJlKCh1cGRhdGUpID0+IHRoaXMudXBkYXRlSGFuZGxlcih1cGRhdGUpKTtcbiAgfVxuXG4gIGNvbXBvbmVudFdpbGxVbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmUoKTtcbiAgfVxuXG4gIHJlbmRlcih1cGRhdGUpIHtcbiAgICBpZiAodXBkYXRlKSB7XG4gICAgICBsZXQgY2hpbGRyZW4gPSB0aGlzLmdldENoaWxkcmVuKCk7XG5cbiAgICAgIGNvbnN0IHsgYWRkVG9kbyB9ID0gdXBkYXRlLFxuICAgICAgICAgICAgeyB0ZXh0IH0gPSBhZGRUb2RvO1xuXG4gICAgICBjaGlsZHJlbiA9IFtcbiAgICAgICAgLi4uY2hpbGRyZW4sXG5cbiAgICAgICAgICA8VG9kb0xpc3RJdGVtIHRleHQ9e3RleHR9IC8+XG5cbiAgICAgIF07XG5cbiAgICAgIHJldHVybiBjaGlsZHJlbjtcbiAgICB9XG5cbiAgICByZXR1cm4gW107XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IFRvZG9MaXN0SXRlbXMgZnJvbSBcIi4vdG9kb0xpc3RJdGVtc1wiO1xuXG5jb25zdCBUb2RvTGlzdCA9IChwcm9wcywgY29udGV4dCkgPT5cblxuICA8dWw+XG4gICAgPFRvZG9MaXN0SXRlbXMgLz5cbiAgPC91bD5cblxuO1xuXG5leHBvcnQgZGVmYXVsdCBUb2RvTGlzdDtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IEZvb3RlciBmcm9tIFwiLi9mb290ZXJcIjtcbmltcG9ydCBBZGRUb2RvIGZyb20gXCIuL2FkZFRvZG9cIjtcbmltcG9ydCBUb2RvTGlzdCBmcm9tIFwiLi90b2RvTGlzdFwiO1xuaW1wb3J0IGRpc3BhdGNoZXIgZnJvbSBcIi4uL2Rpc3BhdGNoZXJcIjtcblxuaW1wb3J0IHsgU0hPV19BTEwgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmNvbnN0IHsgQ29tcG9uZW50IH0gPSBSZWFjdDtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVG9kb0FwcCBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbXBvbmVudERpZE1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmUgPSBkaXNwYXRjaGVyLnN1YnNjcmliZSgodXBkYXRlKSA9PiB0aGlzLnJlbmRlcih1cGRhdGUpKTtcbiAgfVxuXG4gIGNvbXBvbmVudFdpbGxVbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmUoKTtcbiAgfVxuXG4gIHJlbmRlcih1cGRhdGUpIHtcbiAgICBpZiAodXBkYXRlKSB7XG4gICAgICBjb25zdCB7IHNldFZpc2liaWxpdHlGaWx0ZXIgfSA9IHVwZGF0ZTtcblxuICAgICAgaWYgKHNldFZpc2liaWxpdHlGaWx0ZXIpIHtcbiAgICAgICAgY29uc3QgeyB2aXNpYmlsaXR5RmlsdGVyIH0gPSBzZXRWaXNpYmlsaXR5RmlsdGVyLFxuICAgICAgICAgICAgICBjbGFzc05hbWUgPSBgJHt2aXNpYmlsaXR5RmlsdGVyfSBhcHBgO1xuXG4gICAgICAgIHRoaXMuc2V0Q2xhc3MoY2xhc3NOYW1lKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgaW5pdGlhbFZpc2liaWxpdHlGaWx0ZXIgPSBTSE9XX0FMTCxcbiAgICAgICAgICAgIGNsYXNzTmFtZSA9IGAke2luaXRpYWxWaXNpYmlsaXR5RmlsdGVyfSBhcHBgO1xuXG4gICAgICByZXR1cm4gKFxuXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPXtjbGFzc05hbWV9PlxuICAgICAgICAgIDxBZGRUb2RvIC8+XG4gICAgICAgICAgPFRvZG9MaXN0IC8+XG4gICAgICAgICAgPEZvb3RlciAvPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgKTtcbiAgICB9XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QsIFJlYWN0RE9NIH0gZnJvbSBcInJlYWN0aW9uXCI7XG5cbmltcG9ydCBUb2RvQXBwIGZyb20gXCIuL2luZmVyZW5jZUFwcC9jb21wb25lbnQvdG9kb0FwcFwiO1xuXG5jb25zdCBpbmZlcmVuY2VBcHAgPSAoKSA9PiB7XG4gIGNvbnN0IHJvb3RET01FbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJyb290XCIpO1xuXG4gIFJlYWN0RE9NLnJlbmRlcihcblxuICAgICAgPFRvZG9BcHAgLz5cblxuICAgICxcbiAgICByb290RE9NRWxlbWVudFxuXG4gICk7XG59O1xuXG5leHBvcnQgZGVmYXVsdCBpbmZlcmVuY2VBcHA7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCByZWR1eEFwcCBmcm9tIFwiLi9leGFtcGxlL3JlZHV4QXBwXCI7XG5pbXBvcnQgaW5mZXJlbmNlQXBwIGZyb20gXCIuL2V4YW1wbGUvaW5mZXJlbmNlQXBwXCI7XG5cbk9iamVjdC5hc3NpZ24od2luZG93LCB7XG4gIHJlZHV4QXBwLFxuICBpbmZlcmVuY2VBcHBcbn0pO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7QUFBQTs7Ozs7O3FDQUVBLFdBQUE7OztpQkFBcUJBOzs7QUFBTixVQUFNQSxhQUFOLE1BQU1BLFlBQUFBO1FBQ25CLFlBQVlDLFFBQVFDLGlCQUFpQkMsaUJBQWlCQyxtQkFBbUJDLHNCQUFzQkMsUUFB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QUFBO2NBQUlKO2VBQ0gsMEJBQUEsTUFBQSxjQUFDSyxTQUFBQSxTQUFPLElBQUEsR0FDUiwwQkFBQSxNQUFBLGNBQUNDLFVBQUFBLFNBQVEsSUFBQSxHQUNULDBCQUFBLE1BQUEsY0FBQ0MsUUFBQUEsU0FBTSxJQUFBLENBQUE7VUFJYjtRQUNGO01BQ0Y7Ozs7O0FDL0NBOzs7Ozs7cUNBbUJBLFdBQUE7OztpQkFBQTs7OztnRkFmb0I7Ozs7OztBQUVwQixVQUFNQyxlQUFlLE1BQUE7QUFDbkIsY0FBTUMsaUJBQWlCQyxTQUFTQyxlQUFlLE1BQUE7QUFFL0NDLGtCQUFBQSxTQUFTQyxPQUVMLDBCQUFBLE1BQUEsY0FBQ0MsU0FBQUEsU0FBTyxJQUFBLEdBR1ZMLGNBQUFBO01BR0o7VUFFQSxXQUFlRDs7Ozs7QUNuQmY7Ozs7O2lGQUVxQjt5RkFDSTs7Ozs7O0FBRXpCTyxhQUFPQyxPQUFPQyxRQUFRO1FBQ3BCQyxVQUFBQSxVQUFBQTtRQUNBQyxjQUFBQSxjQUFBQTtNQUNGLENBQUE7OzsiLAogICJuYW1lcyI6IFsiUmVhY3RDbGFzcyIsICJyZW5kZXIiLCAiZ2V0SW5pdGlhbFN0YXRlIiwgImdldENoaWxkQ29udGV4dCIsICJjb21wb25lbnREaWRNb3VudCIsICJjb21wb25lbnRXaWxsVW5tb3VudCIsICJtaXhpbnMiLCAiY29udGV4dCIsICJjaGlsZENvbnRleHRTZXQiLCAiY2hpbGRDb250ZXh0IiwgImNyZWF0ZSIsICJvYmplY3QiLCAiZmlyc3QiLCAiZmxhdHRlbiIsICJndWFyYW50ZWUiLCAicmVtYWluaW5nIiwgImFycmF5IiwgInJlZHVjZSIsICJlbGVtZW50IiwgImNvbmNhdCIsICJhcnJheU9yRWxlbWVudCIsICJBcnJheSIsICJpc0FycmF5IiwgImluZGV4IiwgImluZGV4T2YiLCAic2xpY2UiLCAic29tZSIsICJjdXJyZW50RWxlbWVudCIsICJjdXJyZW50RWxlbWVudEluZGV4IiwgIlZpcnR1YWxET01FbGVtZW50IiwgInByb3BzIiwgInBhcmVudCIsICJjaGlsZHJlbiIsICJnZXRQcm9wcyIsICJnZXRQYXJlbnQiLCAiZ2V0Q2hpbGRyZW4iLCAiZ2V0Rmlyc3RDaGlsZCIsICJmaXJzdENoaWxkIiwgImZpcnN0IiwgIm1vdW50IiwgInVubW91bnQiLCAib24iLCAiZXZlbnRUeXBlIiwgImhhbmRsZXIiLCAiZmlyc3RDaGlsZCIsICJnZXRGaXJzdENoaWxkIiwgIm9mZiIsICJzZXRBdHRyaWJ1dGUiLCAibmFtZSIsICJ2YWx1ZSIsICJnZXRBdHRyaWJ1dGUiLCAiY2xlYXJBdHRyaWJ1dGUiLCAiYWRkQXR0cmlidXRlIiwgInJlbW92ZUF0dHJpYnV0ZSIsICJoYXNBdHRyaWJ1dGUiLCAic2V0Q2xhc3MiLCAiY2xhc3NOYW1lIiwgImFkZENsYXNzIiwgInJlbW92ZUNsYXNzIiwgInRvZ2dsZUNsYXNzIiwgImhhc0NsYXNzIiwgImhhc0NsYXNzZXMiLCAiY2xhc3NOYW1lcyIsICJjbGVhckNsYXNzZXMiLCAiZ2V0VGFnTmFtZSIsICJnZXRTdHlsZSIsICJzZXRTdHlsZSIsICJSZWFjdEVsZW1lbnQiLCAiVmlydHVhbERPTUVsZW1lbnQiLCAicHJvcHMiLCAic3RhdGUiLCAiY29udGV4dCIsICJnZXRTdGF0ZSIsICJnZXRDb250ZXh0IiwgImdldERPTUVsZW1lbnQiLCAiZ2V0Q2hpbGRSZWZlcmVuY2UiLCAicGFyZW50IiwgImdldFBhcmVudCIsICJjaGlsZCIsICJyZWZlcmVuY2UiLCAic2V0U3RhdGUiLCAicmVkcmF3IiwgInVwZGF0ZVN0YXRlIiwgIm9sZFN0YXRlIiwgIm5ld1N0YXRlIiwgIk9iamVjdCIsICJhc3NpZ24iLCAic2V0SW5pdGlhbFN0YXRlIiwgImluaXRpYWxTdGF0ZSIsICJmb3JjZVVwZGF0ZSIsICJ1cGRhdGUiLCAibW91bnQiLCAiY2hpbGRDb250ZXh0IiwgImdldENoaWxkQ29udGV4dCIsICJjaGlsZHJlbiIsICJndWFyYW50ZWUiLCAicmVuZGVyIiwgImZvckVhY2giLCAiY2hpbGRQYXJlbnQiLCAiY2hpbGRSZWZlcmVuY2UiLCAiY2hpbGRDb250ZXh0U2V0IiwgImNvbXBvbmVudERpZE1vdW50IiwgInVubW91bnQiLCAiY29tcG9uZW50V2lsbFVubW91bnQiLCAiZ2V0Q2hpbGRyZW4iLCAicHJvdG90eXBlIiwgInJlYWN0RWxlbWVudE1peGlucyIsICJmaW5kUmVmZXJlbmNlIiwgInBhcmVudERPTUVsZW1lbnQiLCAicmVtYWluaW5nQ2hpbGRyZW4iLCAicmVtYWluaW5nIiwgInJlZHVjZSIsICJyZW1haW5pbmdDaGlsZCIsICJyZW1haW5pbmdDaGlsZERPTUVsZW1lbnQiLCAiUmVhY3RDb21wb25lbnQiLCAiUmVhY3RFbGVtZW50IiwgInByb3BzIiwgImluaXRpYWxTdGF0ZSIsICJnZXRJbml0aWFsU3RhdGUiLCAic2V0SW5pdGlhbFN0YXRlIiwgImdldENoaWxkQ29udGV4dCIsICJjb250ZXh0IiwgImNoaWxkQ29udGV4dFNldCIsICJjaGlsZENvbnRleHQiLCAiY29tcG9uZW50RGlkTW91bnQiLCAiY29tcG9uZW50V2lsbFVubW91bnQiLCAiQ29udGFpbmVyRWxlbWVudCIsICJWaXJ0dWFsRE9NRWxlbWVudCIsICJwcm9wcyIsICJkb21FbGVtZW50IiwgImdldERPTUVsZW1lbnQiLCAibW91bnQiLCAicGFyZW50IiwgInJlZmVyZW5jZSIsICJjaGlsZHJlbiIsICJnZXRDaGlsZHJlbiIsICJwYXJlbnRET01FbGVtZW50IiwgImluc2VydEJlZm9yZSIsICJyZWZlcmVuY2VET01FbGVtZW50IiwgInVubW91bnQiLCAicGFyZW50RWxlbWVudCIsICJyZW1vdmVDaGlsZCIsICJmcm9tRE9NRWxlbWVudCIsICJ2aXJ0dWFsRE9NTm9kZSIsICJnZXRQYXJlbnQiLCAiQk9PTEVBTiIsICJDTEFTUyIsICJDTEFTU19OQU1FIiwgIkVNUFRZX1NUUklORyIsICJGT1IiLCAiRlVOQ1RJT04iLCAiSFRNTF9GT1IiLCAiSFRUUF9XV1dfVzNfT1JHXzIwMDBfU1ZHIiwgIk9CSkVDVCIsICJSRUYiLCAiU1RSSU5HIiwgIm9uIiwgImV2ZW50VHlwZSIsICJoYW5kbGVyIiwgImRvbUVsZW1lbnQiLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJvZmYiLCAicmVtb3ZlRXZlbnRMaXN0ZW5lciIsICJzZXRBdHRyaWJ1dGUiLCAibmFtZSIsICJ2YWx1ZSIsICJDTEFTU19OQU1FIiwgIkNMQVNTIiwgIkhUTUxfRk9SIiwgIkZPUiIsICJPQkpFQ1QiLCAia2V5cyIsICJPYmplY3QiLCAiZm9yRWFjaCIsICJrZXkiLCAiQk9PTEVBTiIsICJnZXRBdHRyaWJ1dGUiLCAiY2xlYXJBdHRyaWJ1dGUiLCAicmVtb3ZlQXR0cmlidXRlIiwgImFkZEF0dHJpYnV0ZSIsICJoYXNBdHRyaWJ1dGUiLCAic2V0Q2xhc3MiLCAiY2xhc3NOYW1lIiwgImFkZENsYXNzIiwgImNsYXNzTGlzdCIsICJhZGQiLCAicmVtb3ZlQ2xhc3MiLCAicmVtb3ZlIiwgInRvZ2dsZUNsYXNzIiwgInRvZ2dsZSIsICJoYXNDbGFzcyIsICJjb250YWlucyIsICJoYXNDbGFzc2VzIiwgImNsYXNzTmFtZXMiLCAiZXZlcnkiLCAiY2xlYXJDbGFzc2VzIiwgIkVNUFRZX1NUUklORyIsICJnZXRUYWdOYW1lIiwgInRhZ05hbWUiLCAiZ2V0U3R5bGUiLCAic3R5bGUiLCAic2V0U3R5bGUiLCAiRWxlbWVudCIsICJDb250YWluZXJFbGVtZW50IiwgIm1vdW50IiwgInBhcmVudCIsICJyZWZlcmVuY2UiLCAiY29udGV4dCIsICJjaGlsZFBhcmVudCIsICJjaGlsZFJlZmVyZW5jZSIsICJjaGlsZENvbnRleHQiLCAiY2hpbGRyZW4iLCAiZ2V0Q2hpbGRyZW4iLCAiZm9yRWFjaCIsICJjaGlsZCIsICJhcHBseVByb3BzIiwgInVubW91bnQiLCAibmFtZXMiLCAiT2JqZWN0IiwgImtleXMiLCAicHJvcHMiLCAibmFtZSIsICJ2YWx1ZSIsICJpc0hhbmRsZXJOYW1lIiwgInNldEhhbmRsZXIiLCAiaXNBdHRyaWJ1dGVOYW1lIiwgInNldEF0dHJpYnV0ZSIsICJSRUYiLCAiY2FsbGJhY2siLCAiZG9tRWxlbWVudCIsICJldmVudFR5cGUiLCAic3Vic3RyIiwgInRvTG93ZXJDYXNlIiwgImhhbmRsZXIiLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJ0ZXN0IiwgImFzc2lnbiIsICJwcm90b3R5cGUiLCAiY29udGFpbmVyRWxlbWVudE1peGlucyIsICJpc0hUTUxBdHRyaWJ1dGVOYW1lIiwgImlzU1ZHQXR0cmlidXRlTmFtZSIsICJpc1NWR1RhZ05hbWUiLCAidGFnTmFtZSIsICJzdmdUYWdOYW1lcyIsICJpbmNsdWRlcyIsICJhdHRyaWJ1dGVOYW1lIiwgInN2Z0F0dHJpYnV0ZU5hbWVzIiwgImh0bWxBdHRyaWJ1dGVOYW1lcyIsICJTVkdFbGVtZW50IiwgIkVsZW1lbnQiLCAidGFnTmFtZSIsICJwcm9wcyIsICJkb21FbGVtZW50IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnROUyIsICJIVFRQX1dXV19XM19PUkdfMjAwMF9TVkciLCAiaXNBdHRyaWJ1dGVOYW1lIiwgIm5hbWUiLCAiaXNTVkdBdHRyaWJ1dGVOYW1lIiwgIkhUTUxFbGVtZW50IiwgIkVsZW1lbnQiLCAidGFnTmFtZSIsICJwcm9wcyIsICJkb21FbGVtZW50IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiaXNBdHRyaWJ1dGVOYW1lIiwgIm5hbWUiLCAiaXNIVE1MQXR0cmlidXRlTmFtZSIsICJSZWFjdENsYXNzRWxlbWVudCIsICJSZWFjdEVsZW1lbnQiLCAicmVhY3RDbGFzcyIsICJwcm9wcyIsICJpbml0aWFsU3RhdGUiLCAiZ2V0SW5pdGlhbFN0YXRlIiwgInNldEluaXRpYWxTdGF0ZSIsICJyZW5kZXIiLCAidXBkYXRlIiwgImNhbGwiLCAiZ2V0Q2hpbGRDb250ZXh0IiwgImNvbnRleHQiLCAiY2hpbGRDb250ZXh0U2V0IiwgImNoaWxkQ29udGV4dCIsICJjb21wb25lbnREaWRNb3VudCIsICJjb21wb25lbnRXaWxsVW5tb3VudCIsICJSZWFjdEZ1bmN0aW9uRWxlbWVudCIsICJSZWFjdEVsZW1lbnQiLCAicmVhY3RGdW5jdGlvbiIsICJwcm9wcyIsICJyZW5kZXIiLCAidXBkYXRlIiwgImNvbnRleHQiLCAiZ2V0SW5pdGlhbFN0YXRlIiwgImdldENoaWxkQ29udGV4dCIsICJjaGlsZENvbnRleHRTZXQiLCAiY2hpbGRDb250ZXh0IiwgImNvbXBvbmVudERpZE1vdW50IiwgImNvbXBvbmVudFdpbGxVbm1vdW50IiwgIlRleHRFbGVtZW50IiwgIkNvbnRhaW5lckVsZW1lbnQiLCAidGV4dCIsICJkb21FbGVtZW50IiwgImRvY3VtZW50IiwgImNyZWF0ZVRleHROb2RlIiwgImNoaWxkcmVuIiwgInByb3BzIiwgIm1vdW50IiwgInBhcmVudCIsICJyZWZlcmVuY2UiLCAiY29udGV4dCIsICJ1bm1vdW50IiwgImdldFRleHQiLCAibm9kZVZhbHVlIiwgInNldFRleHQiLCAicmVtb3ZlRmFsc2V5Q2hpbGRyZW4iLCAicmVwbGFjZVN0cmluZ3NXaXRoVGV4dENoaWxkcmVuIiwgImNoaWxkcmVuIiwgInJlZHVjZSIsICJjaGlsZCIsICJwdXNoIiwgIm1hcCIsICJTVFJJTkciLCAidGV4dCIsICJ0ZXh0RWxlbWVudCIsICJUZXh0RWxlbWVudCIsICJyZXF1aXJlX3JlYWN0IiwgImNyZWF0ZUNsYXNzIiwgIm9iamVjdCIsICJSZWFjdENsYXNzIiwgImNyZWF0ZSIsICJjcmVhdGVFbGVtZW50IiwgImZpcnN0QXJndW1lbnQiLCAicHJvcGVydGllcyIsICJjaGlsZHJlbiIsICJlbGVtZW50IiwgInNhbml0aXNlQ2hpbGRyZW4iLCAicHJvcHMiLCAiT2JqZWN0IiwgImFzc2lnbiIsICJTVFJJTkciLCAidGFnTmFtZSIsICJpc1NWR1RhZ05hbWUiLCAiU1ZHRWxlbWVudCIsICJIVE1MRWxlbWVudCIsICJpc1Byb3RvdHlwZU9mIiwgInJlYWN0Q2xhc3MiLCAicmVhY3RDbGFzc0VsZW1lbnQiLCAiUmVhY3RDbGFzc0VsZW1lbnQiLCAibWl4aW5zIiwgImFzc2lnbk1peGlucyIsICJSZWFjdENvbXBvbmVudCIsICJSZWFjdENvbXBvbmVudFN1YkNsYXNzIiwgInJlYWN0Q29tcG9uZW50IiwgImFzc2lnblJlYWN0Q29tcG9uZW50TWl4aW5zIiwgIkZVTkNUSU9OIiwgInJlYWN0RnVuY3Rpb24iLCAicmVhY3RGdW5jdGlvbkVsZW1lbnQiLCAiUmVhY3RGdW5jdGlvbkVsZW1lbnQiLCAiQ29tcG9uZW50IiwgIlJlYWN0IiwgImZsYXR0ZW4iLCAicmVtb3ZlRmFsc2V5Q2hpbGRyZW4iLCAicmVwbGFjZVN0cmluZ3NXaXRoVGV4dENoaWxkcmVuIiwgIlJlYWN0Q29tcG9uZW50U3ViQ2xhc3NQcm90b3R5cGUiLCAiZ2V0UHJvdG90eXBlT2YiLCAiZm9yRWFjaCIsICJtaXhpbiIsICJuYW1lIiwgImJpbmQiLCAiUmVhY3RET00iLCAicmVuZGVyIiwgImVsZW1lbnQiLCAicGFyZW50RE9NRWxlbWVudCIsICJwYXJlbnQiLCAiQ29udGFpbmVyRWxlbWVudCIsICJmcm9tRE9NRWxlbWVudCIsICJyZWZlcmVuY2UiLCAiY29udGV4dCIsICJtb3VudCIsICJSZWFjdCIsICJSZWFjdERPTSIsICJjb21iaW5lUmVkdWNlcnMiLCAiY3JlYXRlU3RvcmUiLCAicmVkdWNlciIsICJzdGF0ZSIsICJsaXN0ZW5lcnMiLCAiZ2V0U3RhdGUiLCAiZGlzcGF0Y2giLCAiYWN0aW9uIiwgImZvckVhY2giLCAibGlzdGVuZXIiLCAic3Vic2NyaWJlIiwgInB1c2giLCAidW5zdWJzY3JpYmUiLCAibCIsICJmaWx0ZXIiLCAicmVkdWNlcnMiLCAia2V5cyIsICJPYmplY3QiLCAibmV4dFN0YXRlIiwgInJlZHVjZSIsICJrZXkiLCAicmVxdWlyZV9jb25zdGFudHMiLCAiQUREX1RPRE8iLCAiU0VUX1ZJU0lCSUxJVFlfRklMVEVSIiwgIlNIT1dfQUNUSVZFIiwgIlNIT1dfQUxMIiwgIlNIT1dfQ09NUExFVEVEIiwgIlRPR0dMRV9UT0RPIiwgInRvZG9zIiwgInN0YXRlIiwgImFjdGlvbiIsICJ0eXBlIiwgIkFERF9UT0RPIiwgImFkZFRvZG9Ub1RvZG9zIiwgIlRPR0dMRV9UT0RPIiwgInRvZ2dsZVRvZG9zIiwgImlkIiwgInRleHQiLCAiY29tcGxldGVkIiwgInRvZG8iLCAibWFwIiwgInZpc2liaWxpdHlGaWx0ZXIiLCAic3RhdGUiLCAiU0hPV19BTEwiLCAiYWN0aW9uIiwgInR5cGUiLCAiU0VUX1ZJU0lCSUxJVFlfRklMVEVSIiwgInJlZHVjZXIiLCAiY29tYmluZVJlZHVjZXJzIiwgInRvZG9zIiwgInZpc2liaWxpdHlGaWx0ZXIiLCAiRmlsdGVyTGluayIsICJDb21wb25lbnQiLCAiUmVhY3QiLCAiY29tcG9uZW50RGlkTW91bnQiLCAic3RvcmUiLCAiY29udGV4dCIsICJ1bnN1YnNjcmliZSIsICJzdWJzY3JpYmUiLCAiZm9yY2VVcGRhdGUiLCAiY29tcG9uZW50V2lsbFVubW91bnQiLCAicmVuZGVyIiwgInN0YXRlIiwgImdldFN0YXRlIiwgInZpc2liaWxpdHlGaWx0ZXIiLCAiY2hpbGRyZW4iLCAiZmlsdGVyIiwgInByb3BzIiwgImFjdGl2ZSIsICJzcGFuIiwgImEiLCAiaHJlZiIsICJjbGFzc05hbWUiLCAib25DbGljayIsICJldmVudCIsICJwcmV2ZW50RGVmYXVsdCIsICJ0eXBlIiwgIlNFVF9WSVNJQklMSVRZX0ZJTFRFUiIsICJhY3Rpb24iLCAiZGlzcGF0Y2giLCAiRm9vdGVyIiwgInByb3BzIiwgImNvbnRleHQiLCAicCIsICJGaWx0ZXJMaW5rIiwgImZpbHRlciIsICJTSE9XX0FMTCIsICJTSE9XX0FDVElWRSIsICJTSE9XX0NPTVBMRVRFRCIsICJpZCIsICJpbnB1dERPTUVsZW1lbnQiLCAiQWRkVG9kbyIsICJwcm9wcyIsICJjb250ZXh0IiwgInN0b3JlIiwgImRpdiIsICJpbnB1dCIsICJyZWYiLCAiZG9tRWxlbWVudCIsICJidXR0b24iLCAib25DbGljayIsICJ0eXBlIiwgIkFERF9UT0RPIiwgInRleHQiLCAidmFsdWUiLCAiYWN0aW9uIiwgImRpc3BhdGNoIiwgIlRvZG9MaXN0SXRlbSIsICJwcm9wcyIsICJjb250ZXh0IiwgImNsaWNrSGFuZGxlciIsICJjb21wbGV0ZWQiLCAidGV4dCIsICJ0ZXh0RGVjb3JhdGlvbiIsICJzdHlsZSIsICJsaSIsICJvbkNsaWNrIiwgIlRvZG9MaXN0SXRlbXMiLCAiQ29tcG9uZW50IiwgIlJlYWN0IiwgImNvbXBvbmVudERpZE1vdW50IiwgInN0b3JlIiwgImNvbnRleHQiLCAidW5zdWJzY3JpYmUiLCAic3Vic2NyaWJlIiwgImZvcmNlVXBkYXRlIiwgImNvbXBvbmVudFdpbGxVbm1vdW50IiwgInJlbmRlciIsICJzdGF0ZSIsICJnZXRTdGF0ZSIsICJ0b2RvcyIsICJ2aXNpYmlsaXR5RmlsdGVyIiwgInZpc2libGVUb2RvcyIsICJnZXRWaXNpYmxlVG9kb3MiLCAiaXRlbXMiLCAibWFwIiwgInZpc2libGVUb2RvIiwgImlkIiwgInRleHQiLCAiY29tcGxldGVkIiwgIlRvZG9MaXN0SXRlbSIsICJjbGlja0hhbmRsZXIiLCAidHlwZSIsICJUT0dHTEVfVE9ETyIsICJhY3Rpb24iLCAiZGlzcGF0Y2giLCAiU0hPV19BTEwiLCAiU0hPV19BQ1RJVkUiLCAiZmlsdGVyIiwgInRvZG8iLCAiYWN0aXZlIiwgIlNIT1dfQ09NUExFVEVEIiwgIlRvZG9MaXN0IiwgInByb3BzIiwgImNvbnRleHQiLCAidWwiLCAiVG9kb0xpc3RJdGVtcyIsICJUb2RvQXBwIiwgInByb3BzIiwgImNvbnRleHQiLCAiZGl2IiwgIkFkZFRvZG8iLCAiVG9kb0xpc3QiLCAiRm9vdGVyIiwgIlByb3ZpZGVyIiwgIkNvbXBvbmVudCIsICJSZWFjdCIsICJnZXRDaGlsZENvbnRleHQiLCAiY29udGV4dCIsICJzdG9yZSIsICJwcm9wcyIsICJjaGlsZENvbnRleHQiLCAicmVuZGVyIiwgImNoaWxkcmVuIiwgInJlZHV4QXBwIiwgInN0b3JlIiwgImNyZWF0ZVN0b3JlIiwgInJlZHVjZXIiLCAicm9vdERPTUVsZW1lbnQiLCAiZG9jdW1lbnQiLCAiZ2V0RWxlbWVudEJ5SWQiLCAiUmVhY3RET00iLCAicmVuZGVyIiwgIlByb3ZpZGVyIiwgIlRvZG9BcHAiLCAiY29tYmluZVJ1bGVzIiwgInJ1bGVzIiwgImFjdGlvbiIsICJrZXlzIiwgIk9iamVjdCIsICJ1cGRhdGUiLCAicmVkdWNlIiwgImtleSIsICJydWxlIiwgImNyZWF0ZURpc3BhdGNoZXIiLCAicnVsZSIsICJsaXN0ZW5lcnMiLCAiZGlzcGF0Y2giLCAiYWN0aW9uIiwgInVwZGF0ZSIsICJmb3JFYWNoIiwgImxpc3RlbmVyIiwgInJ1bGVOYW1lcyIsICJsZW5ndGgiLCAic29tZSIsICJydWxlTmFtZSIsICJ1bmRlZmluZWQiLCAic3Vic2NyaWJlIiwgIk9iamVjdCIsICJhc3NpZ24iLCAicHVzaCIsICJ1bnN1YnNjcmliZSIsICJsIiwgImZpbHRlciIsICJjb21iaW5lUnVsZXMiLCAiY3JlYXRlRGlzcGF0Y2hlciIsICJyZXF1aXJlX2NvbnN0YW50cyIsICJBRERfVE9ETyIsICJTRVRfVklTSUJJTElUWV9GSUxURVIiLCAiU0hPV19BQ1RJVkUiLCAiU0hPV19BTEwiLCAiU0hPV19DT01QTEVURUQiLCAicmVxdWlyZV9hZGRUb2RvIiwgImFkZFRvZG8iLCAiYWN0aW9uIiwgInR5cGUiLCAidXBkYXRlIiwgIkFERF9UT0RPIiwgInRleHQiLCAic2V0VmlzaWJpbGl0eUZpbHRlciIsICJhY3Rpb24iLCAidHlwZSIsICJ1cGRhdGUiLCAiU0VUX1ZJU0lCSUxJVFlfRklMVEVSIiwgInZpc2liaWxpdHlGaWx0ZXIiLCAicnVsZSIsICJjb21iaW5lUnVsZXMiLCAiYWRkVG9kbyIsICJzZXRWaXNpYmlsaXR5RmlsdGVyIiwgImRpc3BhdGNoZXIiLCAiY3JlYXRlRGlzcGF0Y2hlciIsICJydWxlIiwgInJlcXVpcmVfZmlsdGVyTGluayIsICJGaWx0ZXJMaW5rIiwgInByb3BzIiwgImNvbnRleHQiLCAiY2hpbGRyZW4iLCAiZmlsdGVyIiwgImNsYXNzTmFtZSIsICJmaXJzdENoaWxkIiwgImZpcnN0IiwgInRleHQiLCAiZ2V0VGV4dCIsICJkaXYiLCAiYSIsICJocmVmIiwgIm9uQ2xpY2siLCAiZXZlbnQiLCAicHJldmVudERlZmF1bHQiLCAidHlwZSIsICJTRVRfVklTSUJJTElUWV9GSUxURVIiLCAidmlzaWJpbGl0eUZpbHRlciIsICJhY3Rpb24iLCAiZGlzcGF0Y2hlciIsICJkaXNwYXRjaCIsICJzcGFuIiwgImFycmF5IiwgInJlcXVpcmVfZm9vdGVyIiwgIkZvb3RlciIsICJwcm9wcyIsICJjb250ZXh0IiwgInAiLCAiRmlsdGVyTGluayIsICJmaWx0ZXIiLCAiU0hPV19BTEwiLCAiU0hPV19BQ1RJVkUiLCAiU0hPV19DT01QTEVURUQiLCAicmVxdWlyZV9hZGRUb2RvIiwgImlucHV0RE9NRWxlbWVudCIsICJBZGRUb2RvIiwgInByb3BzIiwgImNvbnRleHQiLCAiZGl2IiwgImlucHV0IiwgInJlZiIsICJkb21FbGVtZW50IiwgImJ1dHRvbiIsICJvbkNsaWNrIiwgInR5cGUiLCAiQUREX1RPRE8iLCAidGV4dCIsICJ2YWx1ZSIsICJhY3Rpb24iLCAiZGlzcGF0Y2hlciIsICJkaXNwYXRjaCIsICJyZXF1aXJlX3RvZG9MaXN0SXRlbSIsICJUb2RvTGlzdEl0ZW0iLCAiQ29tcG9uZW50IiwgIlJlYWN0IiwgInJlbmRlciIsICJ0ZXh0IiwgInByb3BzIiwgImNsYXNzTmFtZSIsICJsaSIsICJvbkNsaWNrIiwgInRvZ2dsZUNsYXNzIiwgInJlcXVpcmVfdG9kb0xpc3RJdGVtcyIsICJUb2RvTGlzdEl0ZW1zIiwgIkNvbXBvbmVudCIsICJSZWFjdCIsICJ1cGRhdGVIYW5kbGVyIiwgInVwZGF0ZSIsICJhZGRUb2RvIiwgImZvcmNlVXBkYXRlIiwgImNvbXBvbmVudERpZE1vdW50IiwgInVuc3Vic2NyaWJlIiwgImRpc3BhdGNoZXIiLCAic3Vic2NyaWJlIiwgImNvbXBvbmVudFdpbGxVbm1vdW50IiwgInJlbmRlciIsICJjaGlsZHJlbiIsICJnZXRDaGlsZHJlbiIsICJ0ZXh0IiwgIlRvZG9MaXN0SXRlbSIsICJyZXF1aXJlX3RvZG9MaXN0IiwgIlRvZG9MaXN0IiwgInByb3BzIiwgImNvbnRleHQiLCAidWwiLCAiVG9kb0xpc3RJdGVtcyIsICJyZXF1aXJlX3RvZG9BcHAiLCAiVG9kb0FwcCIsICJDb21wb25lbnQiLCAiUmVhY3QiLCAiY29tcG9uZW50RGlkTW91bnQiLCAidW5zdWJzY3JpYmUiLCAiZGlzcGF0Y2hlciIsICJzdWJzY3JpYmUiLCAidXBkYXRlIiwgInJlbmRlciIsICJjb21wb25lbnRXaWxsVW5tb3VudCIsICJzZXRWaXNpYmlsaXR5RmlsdGVyIiwgInZpc2liaWxpdHlGaWx0ZXIiLCAiY2xhc3NOYW1lIiwgInNldENsYXNzIiwgImluaXRpYWxWaXNpYmlsaXR5RmlsdGVyIiwgIlNIT1dfQUxMIiwgImRpdiIsICJBZGRUb2RvIiwgIlRvZG9MaXN0IiwgIkZvb3RlciIsICJpbmZlcmVuY2VBcHAiLCAicm9vdERPTUVsZW1lbnQiLCAiZG9jdW1lbnQiLCAiZ2V0RWxlbWVudEJ5SWQiLCAiUmVhY3RET00iLCAicmVuZGVyIiwgIlRvZG9BcHAiLCAiT2JqZWN0IiwgImFzc2lnbiIsICJ3aW5kb3ciLCAicmVkdXhBcHAiLCAiaW5mZXJlbmNlQXBwIl0KfQo=
