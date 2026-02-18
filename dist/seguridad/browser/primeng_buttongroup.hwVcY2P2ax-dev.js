// node_modules/primeng/fesm2022/primeng-buttongroup.mjs
import { CommonModule } from "@angular/common";
import * as i0 from "@angular/core";
import { Component, ChangeDetectionStrategy, ViewEncapsulation, NgModule } from "@angular/core";
var _c0 = ["*"];
var ButtonGroup = class _ButtonGroup {
  static \u0275fac = function ButtonGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ButtonGroup)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({
    type: _ButtonGroup,
    selectors: [["p-buttonGroup"]],
    ngContentSelectors: _c0,
    decls: 2,
    vars: 0,
    consts: [["role", "group", 1, "p-button-group", "p-component"]],
    template: function ButtonGroup_Template(rf, ctx) {
      if (rf & 1) {
        i0.\u0275\u0275projectionDef();
        i0.\u0275\u0275elementStart(0, "span", 0);
        i0.\u0275\u0275projection(1);
        i0.\u0275\u0275elementEnd();
      }
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ButtonGroup, [{
    type: Component,
    args: [{
      selector: "p-buttonGroup",
      template: `
        <span class="p-button-group p-component" role="group">
            <ng-content></ng-content>
        </span>
    `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None
    }]
  }], null, null);
})();
var ButtonGroupModule = class _ButtonGroupModule {
  static \u0275fac = function ButtonGroupModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ButtonGroupModule)();
  };
  static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
    type: _ButtonGroupModule
  });
  static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ButtonGroupModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule],
      exports: [ButtonGroup],
      declarations: [ButtonGroup]
    }]
  }], null, null);
})();
export {
  ButtonGroup,
  ButtonGroupModule
};
//# sourceMappingURL=primeng_buttongroup.hwVcY2P2ax-dev.js.map
