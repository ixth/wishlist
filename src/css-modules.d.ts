// css-loader is configured with `namedExport: true`, so each class is a named export.
declare module '*.module.css' {
  const classes: { readonly [className: string]: string };
  export = classes;
}

declare module '*.css';
