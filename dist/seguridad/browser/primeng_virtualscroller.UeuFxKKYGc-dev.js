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

// node_modules/primeng/fesm2022/primeng-virtualscroller.mjs
import * as i1 from "@angular/common";
import { CommonModule } from "@angular/common";
import * as i0 from "@angular/core";
import { EventEmitter, numberAttribute, booleanAttribute, Component, ChangeDetectionStrategy, ViewEncapsulation, Input, Output, ContentChild, ContentChildren, ViewChild, NgModule } from "@angular/core";
import * as i2 from "primeng/api";
import { Header, Footer, PrimeTemplate as PrimeTemplate2, SharedModule } from "primeng/api";
import * as i3 from "primeng/scroller";
import { ScrollerModule } from "primeng/scroller";
var _c0 = ["scroller"];
var _c1 = [[["p-header"]], [["p-footer"]]];
var _c2 = ["p-header", "p-footer"];
var _c3 = (a0) => ({
  height: a0
});
var _c4 = (a0, a1) => ({
  $implicit: a0,
  options: a1
});
function VirtualScroller_div_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainer(0);
  }
}
function VirtualScroller_div_1_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "div", 8);
    i0.\u0275\u0275projection(1);
    i0.\u0275\u0275template(2, VirtualScroller_div_1_ng_container_2_Template, 1, 0, "ng-container", 9);
    i0.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275property("ngTemplateOutlet", ctx_r1.headerTemplate);
  }
}
function VirtualScroller_ng_template_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainer(0);
  }
}
function VirtualScroller_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "div", 10);
    i0.\u0275\u0275template(1, VirtualScroller_ng_template_6_ng_container_1_Template, 1, 0, "ng-container", 11);
    i0.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const scrollerOptions_r4 = ctx.options;
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275property("ngStyle", i0.\u0275\u0275pureFunction1(3, _c3, ctx_r1.itemSize + "px"));
    i0.\u0275\u0275advance();
    i0.\u0275\u0275property("ngTemplateOutlet", item_r3 ? ctx_r1.itemTemplate : ctx_r1.loadingItemTemplate)("ngTemplateOutletContext", i0.\u0275\u0275pureFunction2(5, _c4, item_r3, scrollerOptions_r4));
  }
}
function VirtualScroller_div_7_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainer(0);
  }
}
function VirtualScroller_div_7_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "div", 12);
    i0.\u0275\u0275projection(1, 1);
    i0.\u0275\u0275template(2, VirtualScroller_div_7_ng_container_2_Template, 1, 0, "ng-container", 9);
    i0.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275attribute("data-pc-section", "footer");
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275property("ngTemplateOutlet", ctx_r1.footerTemplate);
  }
}
var VirtualScroller = class _VirtualScroller {
  el;
  cd;
  /**
   * An array of objects to display.
   * @group Props
   */
  value;
  /**
   * Height of an item in the list.
   * @group Props
   */
  itemSize;
  /**
   * Inline style of the component.
   * @group Props
   */
  style;
  /**
   * Style class of the component.
   * @group Props
   */
  styleClass;
  /**
   * Max height of the content area in inline mode.
   * @group Props
   */
  scrollHeight;
  /**
   * Defines if data is loaded and interacted with in lazy manner.
   * @group Props
   */
  lazy;
  /**
   * Whether to use the scroller feature. The properties of scroller component can be used like an object in it.
   * @group Props
   */
  options;
  /**
   * Threshold in milliseconds to delay lazy loading during scrolling.
   * @group Props
   */
  delay = 250;
  /**
   * Callback to invoke in lazy mode to load new data.
   * @param {VirtualScrollerLazyLoadEvent} event - custom lazy load event.
   * @group Emits
   */
  onLazyLoad = new EventEmitter();
  header;
  footer;
  templates;
  scroller;
  itemTemplate;
  headerTemplate;
  footerTemplate;
  loadingItemTemplate;
  virtualScrollTimeout;
  constructor(el, cd) {
    this.el = el;
    this.cd = cd;
  }
  ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
        case "item":
          this.itemTemplate = item.template;
          break;
        case "loadingItem":
          this.loadingItemTemplate = item.template;
          break;
        case "header":
          this.headerTemplate = item.template;
          break;
        case "footer":
          this.footerTemplate = item.template;
          break;
        default:
          this.itemTemplate = item.template;
          break;
      }
    });
  }
  onLazyItemLoad(event) {
    if (this.virtualScrollTimeout) {
      clearTimeout(this.virtualScrollTimeout);
    }
    this.virtualScrollTimeout = setTimeout(() => {
      this.onLazyLoad.emit(__spreadProps(__spreadValues({}, event), {
        rows: event.last - event.first,
        forceUpdate: () => this.cd.detectChanges()
      }));
    }, this.delay);
  }
  getBlockableElement() {
    return this.el.nativeElement.children[0];
  }
  scrollToIndex(index, mode) {
    this.scroller?.scrollToIndex(index, mode);
  }
  static \u0275fac = function VirtualScroller_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VirtualScroller)(i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(i0.ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({
    type: _VirtualScroller,
    selectors: [["p-virtualScroller"]],
    contentQueries: function VirtualScroller_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        i0.\u0275\u0275contentQuery(dirIndex, Header, 5);
        i0.\u0275\u0275contentQuery(dirIndex, Footer, 5);
        i0.\u0275\u0275contentQuery(dirIndex, PrimeTemplate2, 4);
      }
      if (rf & 2) {
        let _t;
        i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.header = _t.first);
        i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.footer = _t.first);
        i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.templates = _t);
      }
    },
    viewQuery: function VirtualScroller_Query(rf, ctx) {
      if (rf & 1) {
        i0.\u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.scroller = _t.first);
      }
    },
    hostAttrs: [1, "p-element"],
    inputs: {
      value: "value",
      itemSize: [2, "itemSize", "itemSize", numberAttribute],
      style: "style",
      styleClass: "styleClass",
      scrollHeight: "scrollHeight",
      lazy: [2, "lazy", "lazy", booleanAttribute],
      options: "options",
      delay: [2, "delay", "delay", numberAttribute]
    },
    outputs: {
      onLazyLoad: "onLazyLoad"
    },
    features: [i0.\u0275\u0275InputTransformsFeature],
    ngContentSelectors: _c2,
    decls: 8,
    vars: 17,
    consts: [["content", ""], ["scroller", ""], [3, "ngClass", "ngStyle"], ["class", "p-virtualscroller-header", 4, "ngIf"], [1, "p-virtualscroller-content"], ["styleClass", "p-virtualscroller-list", 3, "onLazyLoad", "items", "itemSize", "lazy", "options"], ["pTemplate", "item"], ["class", "p-virtualscroller-footer", 4, "ngIf"], [1, "p-virtualscroller-header"], [4, "ngTemplateOutlet"], [1, "p-virtualscroller-item", 3, "ngStyle"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "p-virtualscroller-footer"]],
    template: function VirtualScroller_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = i0.\u0275\u0275getCurrentView();
        i0.\u0275\u0275projectionDef(_c1);
        i0.\u0275\u0275elementStart(0, "div", 2);
        i0.\u0275\u0275template(1, VirtualScroller_div_1_Template, 3, 1, "div", 3);
        i0.\u0275\u0275elementStart(2, "div", 4, 0)(4, "p-scroller", 5, 1);
        i0.\u0275\u0275listener("onLazyLoad", function VirtualScroller_Template_p_scroller_onLazyLoad_4_listener($event) {
          i0.\u0275\u0275restoreView(_r1);
          return i0.\u0275\u0275resetView(ctx.onLazyItemLoad($event));
        });
        i0.\u0275\u0275template(6, VirtualScroller_ng_template_6_Template, 2, 8, "ng-template", 6);
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275template(7, VirtualScroller_div_7_Template, 3, 2, "div", 7);
        i0.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i0.\u0275\u0275classMap(ctx.styleClass);
        i0.\u0275\u0275property("ngClass", "p-virtualscroller p-component")("ngStyle", ctx.style);
        i0.\u0275\u0275attribute("data-pc-name", "virtualscroller")("data-pc-section", "root");
        i0.\u0275\u0275advance();
        i0.\u0275\u0275property("ngIf", ctx.header || ctx.headerTemplate);
        i0.\u0275\u0275advance();
        i0.\u0275\u0275attribute("data-pc-section", "content");
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275styleMap(i0.\u0275\u0275pureFunction1(15, _c3, ctx.scrollHeight));
        i0.\u0275\u0275property("items", ctx.value)("itemSize", ctx.itemSize)("lazy", ctx.lazy)("options", ctx.options);
        i0.\u0275\u0275advance(3);
        i0.\u0275\u0275property("ngIf", ctx.footer || ctx.footerTemplate);
      }
    },
    dependencies: [i1.NgClass, i1.NgIf, i1.NgTemplateOutlet, i1.NgStyle, i2.PrimeTemplate, i3.Scroller],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(VirtualScroller, [{
    type: Component,
    args: [{
      selector: "p-virtualScroller",
      template: `
        <div [ngClass]="'p-virtualscroller p-component'" [ngStyle]="style" [class]="styleClass" [attr.data-pc-name]="'virtualscroller'" [attr.data-pc-section]="'root'">
            <div class="p-virtualscroller-header" *ngIf="header || headerTemplate">
                <ng-content select="p-header"></ng-content>
                <ng-container *ngTemplateOutlet="headerTemplate"></ng-container>
            </div>
            <div #content class="p-virtualscroller-content" [attr.data-pc-section]="'content'">
                <p-scroller #scroller [items]="value" styleClass="p-virtualscroller-list" [style]="{ height: scrollHeight }" [itemSize]="itemSize" [lazy]="lazy" (onLazyLoad)="onLazyItemLoad($event)" [options]="options">
                    <ng-template pTemplate="item" let-item let-scrollerOptions="options">
                        <div [ngStyle]="{ height: itemSize + 'px' }" class="p-virtualscroller-item">
                            <ng-container *ngTemplateOutlet="item ? itemTemplate : loadingItemTemplate; context: { $implicit: item, options: scrollerOptions }"></ng-container>
                        </div>
                    </ng-template>
                </p-scroller>
            </div>
            <div class="p-virtualscroller-footer" *ngIf="footer || footerTemplate" [attr.data-pc-section]="'footer'">
                <ng-content select="p-footer"></ng-content>
                <ng-container *ngTemplateOutlet="footerTemplate"></ng-container>
            </div>
        </div>
    `,
      changeDetection: ChangeDetectionStrategy.Default,
      encapsulation: ViewEncapsulation.None,
      host: {
        class: "p-element"
      }
    }]
  }], () => [{
    type: i0.ElementRef
  }, {
    type: i0.ChangeDetectorRef
  }], {
    value: [{
      type: Input
    }],
    itemSize: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    style: [{
      type: Input
    }],
    styleClass: [{
      type: Input
    }],
    scrollHeight: [{
      type: Input
    }],
    lazy: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    options: [{
      type: Input
    }],
    delay: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    onLazyLoad: [{
      type: Output
    }],
    header: [{
      type: ContentChild,
      args: [Header]
    }],
    footer: [{
      type: ContentChild,
      args: [Footer]
    }],
    templates: [{
      type: ContentChildren,
      args: [PrimeTemplate2]
    }],
    scroller: [{
      type: ViewChild,
      args: ["scroller"]
    }]
  });
})();
var VirtualScrollerModule = class _VirtualScrollerModule {
  static \u0275fac = function VirtualScrollerModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VirtualScrollerModule)();
  };
  static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
    type: _VirtualScrollerModule
  });
  static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({
    imports: [CommonModule, SharedModule, ScrollerModule, SharedModule, ScrollerModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(VirtualScrollerModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, SharedModule, ScrollerModule],
      exports: [VirtualScroller, SharedModule, ScrollerModule],
      declarations: [VirtualScroller]
    }]
  }], null, null);
})();
export {
  VirtualScroller,
  VirtualScrollerModule
};
//# sourceMappingURL=primeng_virtualscroller.UeuFxKKYGc-dev.js.map
