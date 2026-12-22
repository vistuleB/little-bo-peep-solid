window.__LBP_MATHJAX_SETUP_LOADED__ = false;

window.MathJax = {
  ...(window.env?.OFFLINE_MODE === true
    ? { loader: { paths: { fonts: "/mathjax4/fonts" } } }
    : {}),
  svg: {
    mtextInheritFont: true,
    fontCache: window.env && window.env.VITE_ENV === "LOCAL" ? "local" : "global",
  },
  chtml: {
    mtextInheritFont: true,
  },
  tex: {
    tags: "ams",
    inlineMath: [
      ["$", "$"],
      ["\\(", "\\)"],
    ],
    processEscapes: true,
    macros: {
      dblcol:
        "\\!\\rt{0.1}\\mathrel{\\raise.13ex{\\substack{\\small \\circ \\\\ \\small \\circ}}}",
      hc: "\\!\\rt{0.1}\\mathrel{\\raise.13ex{\\substack{\\small \\circ \\\\ \\small \\circ}}}",
      lhc: "\\!\\rt{0.1}\\mathrel{\\raise.05ex{\\substack{\\small \\circ \\\\ \\small \\circ}}}",
      rr: "\\mathbb{R}",
      zz: "\\mathbb{Z}",
      nn: "\\mathbb{N}",
      ww: "\\mathbb{W}",
      qq: "\\mathbb{Q}",
      te: "\\text",
      e: "\\varepsilon",
      dom: "\\text{dom}\\,",
      degree: "\\text{deg}\\,",
      f: "\\rule[-0.8pt]{0.12em}{0.8pt}f",
      fsp: "\\hspace{0.06em}\\rule[-0.8pt]{0.12em}{0.8pt}f",
      sp: "\\rule[-0.8pt]{0.08em}{0.8pt}",
      ra: "\\rightarrow",
      back: "\\backslash",
      sqt: "{\\color{white} *\\!\\!\\!}",
      up: ["\\rule{0pt}{#1em}", 1], // vspace doesn't seem to work / exist ?
      dn: ["\\rule[-#1em]{0pt}{#1em}", 1],
      rt: ["\\hspace{#1em}", 1],
      norm: ["\\Vert{#1}\\Vert", 1],
      hlfbk: "\\!\\hspace{0.1em}",
      fl: ["\\lfloor #1 \\rfloor", 1],
      cl: ["\\lceil #1 \\rceil", 1],
      FL: ["\\left\\lfloor #1 \\right\\rfloor", 1],
      CL: ["\\left\\lceil #1 \\right\\rceil", 1],
      implies: "\\Longrightarrow",
      psa: "{}\\!\\hspace{0.0691em}",
      psb: "{}\\!\\hspace{0.06901311249137em}",
      ncdot: "\\re\\cdot\\re",
      re: "\\!\\hspace{0.1em}",
      bk: "\\!\\hspace{0.1em}",
      gbk: "\\!\\hspace{0.15em}",
      fw: "\\hspace{0.1em}",
      hfbk: "\\!\\hspace{0.2em}",
      deg: "\\circ",
      km: "[\\text{km}]",
      ddx: "{d \\over dx}\\hspace{0.1em}",
      ddt: "{d \\over dt}\\hspace{0.1em}",
      ddu: "{d \\over du}\\hspace{0.1em}",
      ddz: "{d \\over dz}\\hspace{0.1em}",
      ov: ["\\overline{#1}", 1],
      floor: ["\\lfloor{#1}\\rfloor", 1],
      faketextelement: "{\\color{white}\\text{*}}\\!\\!\\!\\rt{0.1}",
      // vb: ["\\vec{\\mathbf{#1}}", 1],
      vv: ["\\vec{\\mathbf{v}}"],
      vu: ["\\vec{\\mathbf{u}}"],
      vw: ["\\vec{\\mathbf{w}}"],
      vx: ["\\vec{\\mathbf{x}}"],
      vy: ["\\vec{\\mathbf{y}}"],
      vz: ["\\vec{\\mathbf{z}}"],
      vi: ["\\vec{\\mathbf{i}}"],
      vj: ["\\vec{\\mathbf{j}}"],
      vk: ["\\vec{\\mathbf{k}}"],
      pvv: ["\\vec{v}"], // 'plain vector v'
      pvu: ["\\vec{u}"],
      pvw: ["\\vec{w}"],
      pvx: ["\\vec{x}"],
      pvy: ["\\vec{y}"],
      pvz: ["\\vec{z}"],
      pvi: ["\\vec{i}"],
      pvj: ["\\vec{j}"],
      pvk: ["\\vec{k}"],
      tA: ["\\text{A}"],
      tB: ["\\text{B}"],
      tC: ["\\text{C}"],
      tD: ["\\text{D}"],
      tE: ["\\text{E}"],
      tF: ["\\text{F}"],
      A: ["\\text{A}"],
      B: ["\\text{B}"],
      C: ["\\text{C}"],
      D: ["\\text{D}"],
      E: ["\\text{E}"],
      F: ["\\text{F}"],
      s: ["\\text{s}"],
      m: ["\\text{m}"],
      Rad: ["\\text{Rad}"],
      rad: ["\\text{rad}"],
      kg: ["\\text{kg}"],
      lbs: ["\\text{lbs}"],
      uA: ["[\\text{A}]"],
      uB: ["[\\text{B}]"],
      uC: ["[\\text{C}]"],
      uD: ["[\\text{D}]"],
      pounds: ["\\rt{0.1}\\text{£}\\rt{0.1}"],
      Px: ["{x}"],
      Qx: ["{y}"],
    }, // end Macros
  },
  options: {
    enableMenu: false,
    // LBP owns equation/box click interactions; do not attach MathJax's
    // interactive explorer, which also opens its expression-help tooltip.
    enableExplorer: false,
  },
  startup: {
    ready: () => {
      MathJax.startup.defaultReady();
      // MathJax 4's menu constructor derives enableExplorer from its saved
      // enrichment settings, overriding the option above even with no menu.
      // Apply our interaction policy to the constructed document before the
      // startup promise begins typesetting (also works with MathJax 3).
      const document = MathJax.startup.document;
      const options = document.options;
      // MathJax 3 checks the saved explorer preference again on each typeset.
      if (document.menu?.settings) {
        document.menu.settings.explorer = false;
        document.menu.settings.help = false;
      }
      options.enableExplorer = false;
      if ("enableExplorerHelp" in options) options.enableExplorerHelp = false;
      MathJax.startup.promise.then(() => {
        window.__LBP_MATHJAX_READY__ = true;
        // document.querySelectorAll(".hidden-on-startup").forEach((elem) => {
        //   elem.classList.remove("hidden-on-startup");
        //   elem.classList.add("animate-appear");
        // });
      });
    },
  },
};

window.__LBP_MATHJAX_SETUP_LOADED__ = true;

// document.getElementsByTagName("body").item(0).style.opacity = 0;
// MathJax.Hub.Register.StartupHook("End", function () {
//   document.querySelectorAll(".hidden-on-startup").forEach((elem) => {
//     elem.classList.remove("hidden-on-startup");
//     elem.classList.add("animate-appear");
//   });

//   const event = new CustomEvent('math-rendered', {
//     bubbles: true,
//   });

//   document.dispatchEvent(event);

//   document.getElementsByTagName("body").item(0).style.opacity = 1;

// });
