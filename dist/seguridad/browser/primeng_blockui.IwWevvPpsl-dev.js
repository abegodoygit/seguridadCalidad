// node_modules/primeng/fesm2022/primeng-blockui.mjs
import * as i2 from "@angular/common";
import { isPlatformBrowser, DOCUMENT, CommonModule } from "@angular/common";
import * as i0 from "@angular/core";
import { PLATFORM_ID, booleanAttribute, numberAttribute, Component, ChangeDetectionStrategy, ViewEncapsulation, Inject, Input, ContentChildren, ViewChild, NgModule } from "@angular/core";
import * as i1 from "primeng/api";
import { PrimeTemplate } from "primeng/api";
import { DomHandler } from "primeng/dom";
import { ZIndexUtils } from "primeng/utils";
var _c0 = ["mask"];
var _c1 = ["*"];
var _c2 = (a0) => ({
  "p-blockui-document": a0,
  "p-blockui p-component-overlay p-component-overlay-enter": true
});
var _c3 = () => ({
  display: "none"
});
function BlockUI_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainer(0);
  }
}
var BlockUI = class _BlockUI {
  document;
  el;
  cd;
  config;
  renderer;
  platformId;
  /**
   * Name of the local ng-template variable referring to another component.
   * @group Props
   */
  target;
  /**
   * Whether to automatically manage layering.
   * @group Props
   */
  autoZIndex = true;
  /**
   * Base zIndex value to use in layering.
   * @group Props
   */
  baseZIndex = 0;
  /**
   * Class of the element.
   * @group Props
   */
  styleClass;
  /**
   * Current blocked state as a boolean.
   * @group Props
   */
  get blocked() {
    return this._blocked;
  }
  set blocked(val) {
    if (this.mask && this.mask.nativeElement) {
      if (val)
        this.block();
      else
        this.unblock();
    } else {
      this._blocked = val;
    }
  }
  templates;
  mask;
  _blocked = false;
  animationEndListener;
  contentTemplate;
  constructor(document, el, cd, config, renderer, platformId) {
    this.document = document;
    this.el = el;
    this.cd = cd;
    this.config = config;
    this.renderer = renderer;
    this.platformId = platformId;
  }
  ngAfterViewInit() {
    if (this._blocked)
      this.block();
    if (this.target && !this.target.getBlockableElement) {
      throw "Target of BlockUI must implement BlockableUI interface";
    }
  }
  ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
        case "content":
          this.contentTemplate = item.template;
          break;
        default:
          this.contentTemplate = item.template;
          break;
      }
    });
  }
  block() {
    if (isPlatformBrowser(this.platformId)) {
      this._blocked = true;
      this.mask.nativeElement.style.display = "flex";
      if (this.target) {
        this.target.getBlockableElement().appendChild(this.mask.nativeElement);
        this.target.getBlockableElement().style.position = "relative";
      } else {
        this.renderer.appendChild(this.document.body, this.mask.nativeElement);
        DomHandler.blockBodyScroll();
      }
      if (this.autoZIndex) {
        ZIndexUtils.set("modal", this.mask.nativeElement, this.baseZIndex + this.config.zIndex.modal);
      }
    }
  }
  unblock() {
    if (isPlatformBrowser(this.platformId) && this.mask && !this.animationEndListener) {
      this.animationEndListener = this.renderer.listen(this.mask.nativeElement, "animationend", this.destroyModal.bind(this));
      DomHandler.addClass(this.mask.nativeElement, "p-component-overlay-leave");
    }
  }
  destroyModal() {
    this._blocked = false;
    if (this.mask && isPlatformBrowser(this.platformId)) {
      ZIndexUtils.clear(this.mask.nativeElement);
      DomHandler.removeClass(this.mask.nativeElement, "p-component-overlay-leave");
      this.renderer.removeChild(this.el.nativeElement, this.mask.nativeElement);
      DomHandler.unblockBodyScroll();
    }
    this.unbindAnimationEndListener();
    this.cd.markForCheck();
  }
  unbindAnimationEndListener() {
    if (this.animationEndListener && this.mask) {
      this.animationEndListener();
      this.animationEndListener = null;
    }
  }
  ngOnDestroy() {
    this.unblock();
    this.destroyModal();
  }
  static \u0275fac = function BlockUI_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BlockUI)(i0.\u0275\u0275directiveInject(DOCUMENT), i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(i0.ChangeDetectorRef), i0.\u0275\u0275directiveInject(i1.PrimeNGConfig), i0.\u0275\u0275directiveInject(i0.Renderer2), i0.\u0275\u0275directiveInject(PLATFORM_ID));
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({
    type: _BlockUI,
    selectors: [["p-blockUI"]],
    contentQueries: function BlockUI_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        i0.\u0275\u0275contentQuery(dirIndex, PrimeTemplate, 4);
      }
      if (rf & 2) {
        let _t;
        i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.templates = _t);
      }
    },
    viewQuery: function BlockUI_Query(rf, ctx) {
      if (rf & 1) {
        i0.\u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.mask = _t.first);
      }
    },
    hostAttrs: [1, "p-element"],
    inputs: {
      target: "target",
      autoZIndex: [2, "autoZIndex", "autoZIndex", booleanAttribute],
      baseZIndex: [2, "baseZIndex", "baseZIndex", numberAttribute],
      styleClass: "styleClass",
      blocked: "blocked"
    },
    features: [i0.\u0275\u0275InputTransformsFeature],
    ngContentSelectors: _c1,
    decls: 4,
    vars: 11,
    consts: [["mask", ""], [3, "ngClass", "ngStyle"], [4, "ngTemplateOutlet"]],
    template: function BlockUI_Template(rf, ctx) {
      if (rf & 1) {
        i0.\u0275\u0275projectionDef();
        i0.\u0275\u0275elementStart(0, "div", 1, 0);
        i0.\u0275\u0275projection(2);
        i0.\u0275\u0275template(3, BlockUI_ng_container_3_Template, 1, 0, "ng-container", 2);
        i0.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i0.\u0275\u0275classMap(ctx.styleClass);
        i0.\u0275\u0275property("ngClass", i0.\u0275\u0275pureFunction1(8, _c2, !ctx.target))("ngStyle", i0.\u0275\u0275pureFunction0(10, _c3));
        i0.\u0275\u0275attribute("aria-busy", ctx.blocked)("data-pc-name", "blockui")("data-pc-section", "root");
        i0.\u0275\u0275advance(3);
        i0.\u0275\u0275property("ngTemplateOutlet", ctx.contentTemplate);
      }
    },
    dependencies: [i2.NgClass, i2.NgTemplateOutlet, i2.NgStyle],
    styles: ["@layer primeng{.p-blockui{position:absolute;top:0;left:0;width:100%;height:100%;background-color:transparent;transition-property:background-color;display:flex;align-items:center;justify-content:center}.p-blockui.p-component-overlay{position:absolute}.p-blockui-document.p-component-overlay{position:fixed}.p-blockui-leave.p-component-overlay{background-color:transparent}}\n"],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(BlockUI, [{
    type: Component,
    args: [{
      selector: "p-blockUI",
      template: `
        <div
            #mask
            [class]="styleClass"
            [attr.aria-busy]="blocked"
            [ngClass]="{ 'p-blockui-document': !target, 'p-blockui p-component-overlay p-component-overlay-enter': true }"
            [ngStyle]="{ display: 'none' }"
            [attr.data-pc-name]="'blockui'"
            [attr.data-pc-section]="'root'"
        >
            <ng-content></ng-content>
            <ng-container *ngTemplateOutlet="contentTemplate"></ng-container>
        </div>
    `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      host: {
        class: "p-element"
      },
      styles: ["@layer primeng{.p-blockui{position:absolute;top:0;left:0;width:100%;height:100%;background-color:transparent;transition-property:background-color;display:flex;align-items:center;justify-content:center}.p-blockui.p-component-overlay{position:absolute}.p-blockui-document.p-component-overlay{position:fixed}.p-blockui-leave.p-component-overlay{background-color:transparent}}\n"]
    }]
  }], () => [{
    type: Document,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: i0.ElementRef
  }, {
    type: i0.ChangeDetectorRef
  }, {
    type: i1.PrimeNGConfig
  }, {
    type: i0.Renderer2
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [PLATFORM_ID]
    }]
  }], {
    target: [{
      type: Input
    }],
    autoZIndex: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    baseZIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    styleClass: [{
      type: Input
    }],
    blocked: [{
      type: Input
    }],
    templates: [{
      type: ContentChildren,
      args: [PrimeTemplate]
    }],
    mask: [{
      type: ViewChild,
      args: ["mask"]
    }]
  });
})();
var BlockUIModule = class _BlockUIModule {
  static \u0275fac = function BlockUIModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BlockUIModule)();
  };
  static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
    type: _BlockUIModule
  });
  static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(BlockUIModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule],
      exports: [BlockUI],
      declarations: [BlockUI]
    }]
  }], null, null);
})();
export {
  BlockUI,
  BlockUIModule
};
//# sourceMappingURL=primeng_blockui.IwWevvPpsl-dev.js.map
