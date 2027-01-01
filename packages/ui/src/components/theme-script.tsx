import * as React from "react";

const SCRIPT = `(function(){try{var s=localStorage.getItem("opencode-color-scheme");if(s!=="light")s="dark";document.documentElement.setAttribute("data-color-scheme",s);}catch(e){document.documentElement.setAttribute("data-color-scheme","dark");}})();`;

/** Pre-paint script: applies the saved color scheme, dark by default like the Console. Render once in <head>. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
