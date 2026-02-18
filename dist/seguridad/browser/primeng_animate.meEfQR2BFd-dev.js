// node_modules/primeng/fesm2022/primeng-animate.mjs
import { CommonModule } from "@angular/common";
import * as i0 from "@angular/core";
import { Directive, Input, NgModule } from "@angular/core";
import { DomHandler } from "primeng/dom";
var Animate = class _Animate {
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
  observer;
  timeout;
  constructor(host, el, renderer) {
    this.host = host;
    this.el = el;
    this.renderer = renderer;
  }
  ngOnInit() {
    console.log("pAnimate directive is deprecated in 16.7.0 and will be removed in the future. Use pAnimateOnScroll directive instead");
  }
  ngAfterViewInit() {
    this.bindIntersectionObserver();
  }
  bindIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 1
    };
    this.observer = new IntersectionObserver((el) => this.isVisible(el), options);
    this.observer.observe(this.host.nativeElement);
  }
  isVisible(element) {
    const [intersectionObserverEntry] = element;
    intersectionObserverEntry.isIntersecting ? this.enter() : this.leave();
  }
  enter() {
    this.host.nativeElement.style.visibility = "visible";
    DomHandler.addClass(this.host.nativeElement, this.enterClass);
  }
  leave() {
    DomHandler.removeClass(this.host.nativeElement, this.enterClass);
    if (this.leaveClass) {
      DomHandler.addClass(this.host.nativeElement, this.leaveClass);
    }
    const animationDuration = this.host.nativeElement.style.animationDuration || 500;
    this.timeout = setTimeout(() => {
      this.host.nativeElement.style.visibility = "hidden";
    }, animationDuration);
  }
  unbindIntersectionObserver() {
    if (this.observer) {
      this.observer.unobserve(this.host.nativeElement);
    }
  }
  ngOnDestroy() {
    this.unbindIntersectionObserver();
    clearTimeout(this.timeout);
  }
  static \u0275fac = function Animate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Animate)(i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(i0.Renderer2));
  };
  static \u0275dir = /* @__PURE__ */ i0.\u0275\u0275defineDirective({
    type: _Animate,
    selectors: [["", "pAnimate", ""]],
    hostVars: 2,
    hostBindings: function Animate_HostBindings(rf, ctx) {
      if (rf & 2) {
        i0.\u0275\u0275classProp("p-animate", true);
      }
    },
    inputs: {
      enterClass: "enterClass",
      leaveClass: "leaveClass"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(Animate, [{
    type: Directive,
    args: [{
      selector: "[pAnimate]",
      host: {
        "[class.p-animate]": "true"
      }
    }]
  }], () => [{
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
    }]
  });
})();
var AnimateModule = class _AnimateModule {
  static \u0275fac = function AnimateModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnimateModule)();
  };
  static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
    type: _AnimateModule
  });
  static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AnimateModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule],
      exports: [Animate],
      declarations: [Animate]
    }]
  }], null, null);
})();
export {
  Animate,
  AnimateModule
};
//# sourceMappingURL=primeng_animate.meEfQR2BFd-dev.js.map
