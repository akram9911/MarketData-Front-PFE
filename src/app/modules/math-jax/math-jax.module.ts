import { NgModule, ModuleWithProviders } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MathJaxDirective } from "./directives/math-jax.directive";
import { MathJaxService } from "./services/math-jax.service";

@NgModule({
  declarations: [MathJaxDirective],
  exports: [MathJaxDirective],
  imports: [CommonModule],
})
export class MathJaxModule {
  constructor(mathService: MathJaxService) {
    // see https://docs.mathjax.org/en/latest/advanced/dynamic.html
    const script = document.createElement("script") as HTMLScriptElement;
    script.type = "text/javascript";
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.5/MathJax.js?config=TeX-MML-AM_CHTML";
    script.async = true;

    document.getElementsByTagName("head")[0].appendChild(script);

    const config = document.createElement("script") as HTMLScriptElement;
    config.type = "text/x-mathjax-config";
    config.text = `
    MathJax.Hub.Config({
        skipStartupTypeset: true,
        tex2jax: { inlineMath: [["$", "$"]],displayMath:[["$$", "$$"]] }
      });
      MathJax.Hub.Register.StartupHook('End', () => {
        window.hubReady.next();
        window.hubReady.complete();
      });
    `;

    document.getElementsByTagName("head")[0].appendChild(config);
  }

  public static forRoot(): ModuleWithProviders<MathJaxModule> {
    return {
      ngModule: MathJaxModule,
      providers: [{ provide: MathJaxService, useClass: MathJaxService }],
    };
  }
}
