# ngx-clampy

Angular directive that clamps an element's content with an ellipsis. It keeps the `[clampy]` directive, `clampyContent`, `clampyTruncationCharacter`, `clampyTruncationHTML`, `originalContent`, `isClamped`, and `ClampyModule` APIs and delegates truncation to [`@clampy-js/clampy`](https://github.com/clampy-js/clampy).

## Compatibility

Version 8 is a future-major migration to Angular 22. It supports Angular `>=22.0.0 <23.0.0`, Node `>=24.15.0 <25`, and pnpm 10.8.1. This is an intentional peer-range narrowing from the Angular 8-era package; Angular 8–21 applications must remain on their compatible ngx-clampy release and migrate to Angular 22 before upgrading. The peer change is not a patch-level compatibility claim.

## Local development

Use Node 24.15.0 (`.nvmrc`) and the pinned pnpm version. The demo application remains in `src/` and imports the library through its workspace path.

```sh
pnpm install
pnpm start
pnpm test:behavior
pnpm build
pnpm build:lib
```

`test:behavior` runs the directive behavior test with Angular's maintained Vitest builder. `build:lib` produces the Angular Package Format library under `dist/clampy-js/ngx-clampy`. The library uses Angular's official `@angular/build:library` builder (the maintained CLI integration for ng-packagr/APF).

## Production package checks

The production package contains only runtime dependencies: `@clampy-js/clampy` is bundled as a package dependency; Angular and `element-resize-detector` are peer dependencies. Build and pack the exact library output with:

```sh
pnpm pack:lib
```

The generated tarball can then be installed into a supported Angular 22 consumer and built. CI performs the source behavior test, demo build, and library build. A staged publish workflow is deliberately not included; no direct publish or npm OIDC setup is claimed.

## API example

```html
<p [clampy]="3"
   (originalContent)="saveOriginal($event)"
   (isClamped)="clamped = $event">
  Long content goes here.
</p>
```

The directive also accepts a CSS size (`px`/`em`) or `auto` as the clamp value.
