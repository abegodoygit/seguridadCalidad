// node_modules/primeng/fesm2022/primeng-terminal.mjs
import * as i0 from "@angular/core";
import { Injectable, Component, ChangeDetectionStrategy, ViewEncapsulation, Input, NgModule } from "@angular/core";
import * as i3 from "@angular/forms";
import { FormsModule } from "@angular/forms";
import * as i2 from "@angular/common";
import { CommonModule } from "@angular/common";
import { DomHandler } from "primeng/dom";
import { Subject } from "rxjs";
function Terminal_div_1_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "div");
    i0.\u0275\u0275text(1);
    i0.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance();
    i0.\u0275\u0275textInterpolate(ctx_r2.welcomeMessage);
  }
}
function Terminal_div_3_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "div")(1, "span", 8);
    i0.\u0275\u0275text(2);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(3, "span", 9);
    i0.\u0275\u0275text(4);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(5, "div", 10);
    i0.\u0275\u0275text(6);
    i0.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const command_r4 = ctx.$implicit;
    const ctx_r2 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(ctx_r2.prompt);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(command_r4.text);
    i0.\u0275\u0275advance();
    i0.\u0275\u0275attribute("aria-live", "polite");
    i0.\u0275\u0275advance();
    i0.\u0275\u0275textInterpolate(command_r4.response);
  }
}
var TerminalService = class _TerminalService {
  commandSource = new Subject();
  responseSource = new Subject();
  commandHandler = this.commandSource.asObservable();
  responseHandler = this.responseSource.asObservable();
  sendCommand(command) {
    if (command) {
      this.commandSource.next(command);
    }
  }
  sendResponse(response) {
    if (response) {
      this.responseSource.next(response);
    }
  }
  static \u0275fac = function TerminalService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TerminalService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _TerminalService,
    factory: _TerminalService.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TerminalService, [{
    type: Injectable
  }], null, null);
})();
var Terminal = class _Terminal {
  el;
  terminalService;
  cd;
  /**
   * Initial text to display on terminal.
   * @group Props
   */
  welcomeMessage;
  /**
   * Prompt text for each command.
   * @group Props
   */
  prompt;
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
  commands = [];
  command;
  container;
  commandProcessed;
  subscription;
  constructor(el, terminalService, cd) {
    this.el = el;
    this.terminalService = terminalService;
    this.cd = cd;
    this.subscription = terminalService.responseHandler.subscribe((response) => {
      this.commands[this.commands.length - 1].response = response;
      this.commandProcessed = true;
    });
  }
  ngAfterViewInit() {
    this.container = DomHandler.find(this.el.nativeElement, ".p-terminal")[0];
  }
  ngAfterViewChecked() {
    if (this.commandProcessed) {
      this.container.scrollTop = this.container.scrollHeight;
      this.commandProcessed = false;
    }
  }
  set response(value) {
    if (value) {
      this.commands[this.commands.length - 1].response = value;
      this.commandProcessed = true;
    }
  }
  handleCommand(event) {
    if (event.keyCode == 13) {
      this.commands.push({
        text: this.command
      });
      this.terminalService.sendCommand(this.command);
      this.command = "";
    }
  }
  focus(element) {
    element.focus();
  }
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  static \u0275fac = function Terminal_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Terminal)(i0.\u0275\u0275directiveInject(i0.ElementRef), i0.\u0275\u0275directiveInject(TerminalService), i0.\u0275\u0275directiveInject(i0.ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({
    type: _Terminal,
    selectors: [["p-terminal"]],
    hostAttrs: [1, "p-element"],
    inputs: {
      welcomeMessage: "welcomeMessage",
      prompt: "prompt",
      style: "style",
      styleClass: "styleClass",
      response: "response"
    },
    decls: 9,
    vars: 8,
    consts: [["in", ""], [3, "click", "ngClass", "ngStyle"], [4, "ngIf"], [1, "p-terminal-content"], [4, "ngFor", "ngForOf"], [1, "p-terminal-prompt-container"], [1, "p-terminal-content-prompt"], ["type", "text", "autocomplete", "off", "autofocus", "", 1, "p-terminal-input", 3, "ngModelChange", "keydown", "ngModel"], [1, "p-terminal-prompt"], [1, "p-terminal-command"], [1, "p-terminal-response"]],
    template: function Terminal_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = i0.\u0275\u0275getCurrentView();
        i0.\u0275\u0275elementStart(0, "div", 1);
        i0.\u0275\u0275listener("click", function Terminal_Template_div_click_0_listener() {
          i0.\u0275\u0275restoreView(_r1);
          const in_r2 = i0.\u0275\u0275reference(8);
          return i0.\u0275\u0275resetView(ctx.focus(in_r2));
        });
        i0.\u0275\u0275template(1, Terminal_div_1_Template, 2, 1, "div", 2);
        i0.\u0275\u0275elementStart(2, "div", 3);
        i0.\u0275\u0275template(3, Terminal_div_3_Template, 7, 4, "div", 4);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(4, "div", 5)(5, "span", 6);
        i0.\u0275\u0275text(6);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(7, "input", 7, 0);
        i0.\u0275\u0275twoWayListener("ngModelChange", function Terminal_Template_input_ngModelChange_7_listener($event) {
          i0.\u0275\u0275restoreView(_r1);
          i0.\u0275\u0275twoWayBindingSet(ctx.command, $event) || (ctx.command = $event);
          return i0.\u0275\u0275resetView($event);
        });
        i0.\u0275\u0275listener("keydown", function Terminal_Template_input_keydown_7_listener($event) {
          i0.\u0275\u0275restoreView(_r1);
          return i0.\u0275\u0275resetView(ctx.handleCommand($event));
        });
        i0.\u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        i0.\u0275\u0275classMap(ctx.styleClass);
        i0.\u0275\u0275property("ngClass", "p-terminal p-component")("ngStyle", ctx.style);
        i0.\u0275\u0275advance();
        i0.\u0275\u0275property("ngIf", ctx.welcomeMessage);
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275property("ngForOf", ctx.commands);
        i0.\u0275\u0275advance(3);
        i0.\u0275\u0275textInterpolate(ctx.prompt);
        i0.\u0275\u0275advance();
        i0.\u0275\u0275twoWayProperty("ngModel", ctx.command);
      }
    },
    dependencies: [i2.NgClass, i2.NgForOf, i2.NgIf, i2.NgStyle, i3.DefaultValueAccessor, i3.NgControlStatus, i3.NgModel],
    styles: ["@layer primeng{.p-terminal{height:18rem;overflow:auto}.p-terminal-prompt-container{display:flex;align-items:center}.p-terminal-input{flex:1 1 auto;border:0 none;background-color:transparent;color:inherit;padding:0;outline:0 none}.p-terminal-input::-ms-clear{display:none}}\n"],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(Terminal, [{
    type: Component,
    args: [{
      selector: "p-terminal",
      template: `
        <div [ngClass]="'p-terminal p-component'" [ngStyle]="style" [class]="styleClass" (click)="focus(in)">
            <div *ngIf="welcomeMessage">{{ welcomeMessage }}</div>
            <div class="p-terminal-content">
                <div *ngFor="let command of commands">
                    <span class="p-terminal-prompt">{{ prompt }}</span>
                    <span class="p-terminal-command">{{ command.text }}</span>
                    <div class="p-terminal-response" [attr.aria-live]="'polite'">{{ command.response }}</div>
                </div>
            </div>
            <div class="p-terminal-prompt-container">
                <span class="p-terminal-content-prompt">{{ prompt }}</span>
                <input #in type="text" [(ngModel)]="command" class="p-terminal-input" autocomplete="off" (keydown)="handleCommand($event)" autofocus />
            </div>
        </div>
    `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      host: {
        class: "p-element"
      },
      styles: ["@layer primeng{.p-terminal{height:18rem;overflow:auto}.p-terminal-prompt-container{display:flex;align-items:center}.p-terminal-input{flex:1 1 auto;border:0 none;background-color:transparent;color:inherit;padding:0;outline:0 none}.p-terminal-input::-ms-clear{display:none}}\n"]
    }]
  }], () => [{
    type: i0.ElementRef
  }, {
    type: TerminalService
  }, {
    type: i0.ChangeDetectorRef
  }], {
    welcomeMessage: [{
      type: Input
    }],
    prompt: [{
      type: Input
    }],
    style: [{
      type: Input
    }],
    styleClass: [{
      type: Input
    }],
    response: [{
      type: Input
    }]
  });
})();
var TerminalModule = class _TerminalModule {
  static \u0275fac = function TerminalModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TerminalModule)();
  };
  static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
    type: _TerminalModule
  });
  static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({
    imports: [CommonModule, FormsModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TerminalModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, FormsModule],
      exports: [Terminal],
      declarations: [Terminal]
    }]
  }], null, null);
})();
export {
  Terminal,
  TerminalModule,
  TerminalService
};
//# sourceMappingURL=primeng_terminal.OqWwtrx5x_-dev.js.map
