// node_modules/primeng/fesm2022/primeng-defer.mjs
import { isPlatformBrowser, DOCUMENT, CommonModule } from "@angular/common";
import * as i0 from "@angular/core";
import { EventEmitter, PLATFORM_ID, TemplateRef, Directive, Inject, Output, ContentChild, NgModule } from "@angular/core";
var DeferredLoader = class _DeferredLoader {
  document;
  platformId;
  el;
  renderer;
  viewContainer;
  cd;
  /**
   * Callback to invoke when deferred content is loaded.
   * @param {Event} event - Browser event.
   * @group Emits
   */
  onLoad = new EventEmitter();
  template;
  documentScrollListener;
  view;
  window;
  constructor(document, platformId, el, renderer, viewContainer, cd) {
    this.document = document;
    this.platformId = platformId;
    this.el = el;
    this.renderer = renderer;
    this.viewContainer = viewContainer;
    this.cd = cd;
    this.window = this.document.defaultView;
  }
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      if (this.shouldLoad()) {
        this.load();
      }
      if (!this.isLoaded()) {
        this.documentScrollListener = this.renderer.listen(this.window, "scroll", () => {
          if (this.shouldLoad()) {
            this.load();
            this.documentScrollListener && this.documentScrollListener();
            this.documentScrollListener = null;
          }
        });
      }
    }
  }
  shouldLoad() {
    if (this.isLoaded()) {
      return false;
    } else {
      let rect = this.el.nativeElement.getBoundingClientRect();
      let docElement = this.document.documentElement;
      let winHeight = docElement.clientHeight;
      return winHeight >= rect.top;
    }
  }
  load() {
    this.view = this.viewContainer.createEmbeddedView(this.template);
    this.onLoad.emit();
    this.cd.detectChanges();
  }
  isLoaded() {
    return this.view != null && isPlatformBrowser(this.platformId);
  }
  ngOnDestroy() {
    this.view = null;
    if (this.documentScrollListener) {
      this.documentScrollListener();
    }
  }
  static \u0275fac = function DeferredLoader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeferredLoader)(i0.\u0275\u0275directiveInject(DOCUMENT), i0.\u0275\u0275directiveInject(PLATFORM_ID), i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(i0.Renderer2), i0.\u0275\u0275directiveInject(i0.ViewContainerRef), i0.\u0275\u0275directiveInject(i0.ChangeDetectorRef));
  };
  static \u0275dir = /* @__PURE__ */ i0.\u0275\u0275defineDirective({
    type: _DeferredLoader,
    selectors: [["", "pDefer", ""]],
    contentQueries: function DeferredLoader_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        i0.\u0275\u0275contentQuery(dirIndex, TemplateRef, 5);
      }
      if (rf & 2) {
        let _t;
        i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.template = _t.first);
      }
    },
    hostAttrs: [1, "p-element"],
    outputs: {
      onLoad: "onLoad"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DeferredLoader, [{
    type: Directive,
    args: [{
      selector: "[pDefer]",
      host: {
        class: "p-element"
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
    type: i0.Renderer2
  }, {
    type: i0.ViewContainerRef
  }, {
    type: i0.ChangeDetectorRef
  }], {
    onLoad: [{
      type: Output
    }],
    template: [{
      type: ContentChild,
      args: [TemplateRef]
    }]
  });
})();
var DeferModule = class _DeferModule {
  static \u0275fac = function DeferModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeferModule)();
  };
  static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
    type: _DeferModule
  });
  static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DeferModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule],
      exports: [DeferredLoader],
      declarations: [DeferredLoader]
    }]
  }], null, null);
})();
export {
  DeferModule,
  DeferredLoader
};
//# sourceMappingURL=primeng_defer.pfE9KSOa02-dev.js.map
