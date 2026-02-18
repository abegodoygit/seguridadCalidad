var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b ||= {})
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

// node_modules/primeng/fesm2022/primeng-animateonscroll.mjs
import { isPlatformBrowser, DOCUMENT, CommonModule } from "@angular/common";
import * as i0 from "@angular/core";
import { PLATFORM_ID, numberAttribute, booleanAttribute, Directive, Inject, Input, NgModule } from "@angular/core";
import { DomHandler } from "primeng/dom";
var AnimateOnScroll = class _AnimateOnScroll {
  document;
  platformId;
  host;
  el;
  renderer;
  /**
   * Selector to define the CSS class for enter animation.
   * @group Props
   */
  enterClass;
  /**
   * Selector to define the CSS class for leave animation.
   * @group Props
   */
  leaveClass;
  /**
   * Specifies the root option of the IntersectionObserver API.
   * @group Props
   */
  root;
  /**
   * Specifies the rootMargin option of the IntersectionObserver API.
   * @group Props
   */
  rootMargin;
  /**
   * Specifies the threshold option of the IntersectionObserver API
   * @group Props
   */
  threshold;
  /**
   * Whether the scroll event listener should be removed after initial run.
   * @group Props
   */
  once = true;
  observer;
  resetObserver;
  isObserverActive = false;
  animationState;
  animationEndListener;
  constructor(document, platformId, host, el, renderer) {
    this.document = document;
    this.platformId = platformId;
    this.host = host;
    this.el = el;
    this.renderer = renderer;
  }
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.renderer.setStyle(this.host.nativeElement, "opacity", this.enterClass ? "0" : "");
    }
  }
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.bindIntersectionObserver();
    }
  }
  get options() {
    return {
      root: this.root,
      rootMargin: this.rootMargin,
      threshold: this.threshold
    };
  }
  bindIntersectionObserver() {
    this.observer = new IntersectionObserver(([entry]) => {
      if (this.isObserverActive) {
        if (entry.boundingClientRect.top > 0) {
          entry.isIntersecting ? this.enter() : this.leave();
        }
      } else if (entry.isIntersecting) {
        this.enter();
      }
      this.isObserverActive = true;
    }, this.options);
    setTimeout(() => this.observer.observe(this.host.nativeElement), 0);
    this.resetObserver = new IntersectionObserver(([entry]) => {
      if (entry.boundingClientRect.top > 0 && !entry.isIntersecting) {
        this.host.nativeElement.style.opacity = this.enterClass ? "0" : "";
        DomHandler.removeMultipleClasses(this.host.nativeElement, [this.enterClass, this.leaveClass]);
        this.resetObserver.unobserve(this.host.nativeElement);
      }
      this.animationState = void 0;
    }, __spreadProps(__spreadValues({}, this.options), {
      threshold: 0
    }));
  }
  enter() {
    if (this.animationState !== "enter" && this.enterClass) {
      this.host.nativeElement.style.opacity = "";
      DomHandler.removeMultipleClasses(this.host.nativeElement, this.leaveClass);
      DomHandler.addMultipleClasses(this.host.nativeElement, this.enterClass);
      this.once && this.unbindIntersectionObserver();
      this.bindAnimationEvents();
      this.animationState = "enter";
    }
  }
  leave() {
    if (this.animationState !== "leave" && this.leaveClass) {
      this.host.nativeElement.style.opacity = this.enterClass ? "0" : "";
      DomHandler.removeMultipleClasses(this.host.nativeElement, this.enterClass);
      DomHandler.addMultipleClasses(this.host.nativeElement, this.leaveClass);
      this.bindAnimationEvents();
      this.animationState = "leave";
    }
  }
  bindAnimationEvents() {
    if (!this.animationEndListener) {
      this.animationEndListener = this.renderer.listen(this.host.nativeElement, "animationend", () => {
        DomHandler.removeMultipleClasses(this.host.nativeElement, [this.enterClass, this.leaveClass]);
        !this.once && this.resetObserver.observe(this.host.nativeElement);
        this.unbindAnimationEvents();
      });
    }
  }
  unbindAnimationEvents() {
    if (this.animationEndListener) {
      this.animationEndListener();
      this.animationEndListener = null;
    }
  }
  unbindIntersectionObserver() {
    this.observer?.unobserve(this.host.nativeElement);
    this.resetObserver?.unobserve(this.host.nativeElement);
    this.isObserverActive = false;
  }
  ngOnDestroy() {
    this.unbindAnimationEvents();
    this.unbindIntersectionObserver();
  }
  static \u0275fac = function AnimateOnScroll_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnimateOnScroll)(i0.\u0275\u0275directiveInject(DOCUMENT), i0.\u0275\u0275directiveInject(PLATFORM_ID), i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(i0.Renderer2));
  };
  static \u0275dir = /* @__PURE__ */ i0.\u0275\u0275defineDirective({
    type: _AnimateOnScroll,
    selectors: [["", "pAnimateOnScroll", ""]],
    hostVars: 2,
    hostBindings: function AnimateOnScroll_HostBindings(rf, ctx) {
      if (rf & 2) {
        i0.\u0275\u0275classProp("p-animateonscroll", true);
      }
    },
    inputs: {
      enterClass: "enterClass",
      leaveClass: "leaveClass",
      root: "root",
      rootMargin: "rootMargin",
      threshold: [2, "threshold", "threshold", numberAttribute],
      once: [2, "once", "once", booleanAttribute]
    },
    features: [i0.\u0275\u0275InputTransformsFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AnimateOnScroll, [{
    type: Directive,
    args: [{
      selector: "[pAnimateOnScroll]",
      host: {
        "[class.p-animateonscroll]": "true"
      }
    }]
  }], () => [{
    type: Document,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [PLATFORM_ID]
    }]
  }, {
    type: i0.ElementRef
  }, {
    type: i0.ElementRef
  }, {
    type: i0.Renderer2
  }], {
    enterClass: [{
      type: Input
    }],
    leaveClass: [{
      type: Input
    }],
    root: [{
      type: Input
    }],
    rootMargin: [{
      type: Input
    }],
    threshold: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    once: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var AnimateOnScrollModule = class _AnimateOnScrollModule {
  static \u0275fac = function AnimateOnScrollModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnimateOnScrollModule)();
  };
  static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
    type: _AnimateOnScrollModule
  });
  static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AnimateOnScrollModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule],
      exports: [AnimateOnScroll],
      declarations: [AnimateOnScroll]
    }]
  }], null, null);
})();
export {
  AnimateOnScroll,
  AnimateOnScrollModule
};
//# sourceMappingURL=primeng_animateonscroll.__mHQrJBtT-dev.js.map
