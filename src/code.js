// DesignSync - Figma Design System Auto-Apply Plugin
figma.showUI(__html__, { width: 360, height: 480, title: "DesignSync" });

figma.ui.onmessage = async (msg) => {
    switch (msg.type) {
      case "apply-colors": await applyColorStyles(); break;
      case "apply-text-styles": await applyTextStyles(); break;
      case "apply-components": await applyComponents(); break;
      case "cancel": figma.closePlugin(); break;
    }
};

async function applyColorStyles() {
    const localStyles = figma.getLocalPaintStyles();
    if (localStyles.length === 0) {
          figma.ui.postMessage({ type: "error", message: "No color styles found." });
          return;
    }
    const selection = figma.currentPage.selection;
    const targets = selection.length > 0 ? selection : [figma.currentPage];
    let count = 0;
    for (const node of targets) count += await matchColors(node, localStyles);
    figma.ui.postMessage({ type: "success", message: `Applied to ${count} layers.` });
}

async function matchColors(node, styles) {
    let count = 0;
    if ("fills" in node && Array.isArray(node.fills)) {
          for (const style of styles) {
                  const paint = style.paints[0];
                  if (paint && paint.type === "SOLID" && node.fills.length > 0 && node.fills[0].type === "SOLID") {
                            if (colorMatch(node.fills[0].color, paint.color)) { node.fillStyleId = style.id; count++; }
                  }
          }
    }
    if ("children" in node) for (const child of node.children) count += await matchColors(child, styles);
    return count;
}

async function applyTextStyles() {
    const localStyles = figma.getLocalTextStyles();
    if (localStyles.length === 0) {
          figma.ui.postMessage({ type: "error", message: "No text styles found." });
          return;
    }
    const selection = figma.currentPage.selection;
    const targets = selection.length > 0 ? selection : [figma.currentPage];
    let count = 0;
    for (const node of targets) count += await matchText(node, localStyles);
    figma.ui.postMessage({ type: "success", message: `Applied /t/o  D$e{sciogunnSty}n ct e-x tF ilgamyae rDse.s`i g}n) ;S
  y}s
t
eams yAnuct of-uAnpcptliyo nP lmuagticnh
Tfeixgtm(an.osdheo,w UsIt(y_l_ehst)m l{_
_ ,  l{e tw icdotuhn:t  3=6 00,; 
                                       h e iigfh t(:n o4d8e0.,t ytpiet l=e=:=  ""DTeEsXiTg"n)S y{n
                                         c "   } )f;o
                                         r
        f(icgomnas.tu is.toynlmee sosfa gset y=l eass)y n{c
                                                            ( m s g )  i=f>  ({n
                                                                               o d es.wfiotncthS i(zmes g=.=t=y pset)y l{e
                                                                                                                         . f o n tcSaiszee  "&a&p pnloyd-ec.ofloonrtsN"a:m ea.wfaaimti layp p=l=y=C osltoyrlSet.yfloenst(N)a;m eb.rfeaamki;l
                                                                                                                         y )   { 
                                                                                                                         c a s e   " a p pnloyd-et.etxetx-tsSttyylleesI"d:  =a wsatiytl ea.pipdl;y TceoxutnStt+y+l;e sb(r)e;a kb;r
                                                                                                                           e a k ; 
                                                                                                                           } 
                                                            c a s e} 
       " a p}p
         l y -icfo m(p"ocnheinltdsr"e:n "a wiani tn oadpep)l yfCoorm p(ocnoennstts (c)h;i lbdr eoafk ;n
         o d e . cchaisled r"ecna)n cceolu"n:t  f+i=g maaw.acilto smeaPtlcuhgTienx(t)(;c hbirleda,k ;s
                                                          t y l}e
       s});;


 a sryentcu rfnu nccotuinotn; 
a}p
p
laysCyonlco rfSutnyclteiso(n)  a{p
p l ycCoonmspto nleonctasl(S)t y{l
                                 e s  f=i gfmiag.muai..gpeotsLtoMceaslsPaagien(t{S ttyylpees:( )";p
                                   r o -irfe q(uliorceadl"S,t ymleesss.algeen:g t"hC o=m=p=o n0e)n t{ 
                                 r e p l afciegmmean.tu ii.sp oas tPMreos sfaegaet(u{r et.y"p e}:) ;"
                                                                                     e}r
                                   r
                                   ofru"n,c tmieosns acgoel:o r"MNaot ccho(lao,r  bs,t ytl e=s  0f.o0u1n)d .{"
                                                                                                            } )r;e
                                   t u r n  rMeattuhr.na;b
                                   s ( a}.
                                      r   -c obn.srt)  s<e lte c&t&i oMna t=h .faibgsm(aa..cgu r-r ebn.tgP)a g<e .ts e&l&e cMtaitohn.;a
                                   b s (cao.nbs t-  tba.rbg)e t<s  t=; 
                                 s}election.length > 0 ? selection : [figma.currentPage];
                                   let count = 0;
                                   for (const node of targets) count += await matchColors(node, localStyles);
                                   figma.ui.postMessage({ type: "success", message: `Applied to ${count} layers.` });
                                }

async function matchColors(node, styles) {
    let count = 0;
    if ("fills" in node && Array.isArray(node.fills)) {
          for (const style of styles) {
                  const paint = style.paints[0];
                  if (paint && paint.type === "SOLID" && node.fills.length > 0 && node.fills[0].type === "SOLID") {
                            if (colorMatch(node.fills[0].color, paint.color)) { node.fillStyleId = style.id; count++; }
                  }
          }
    }
    if ("children" in node) for (const child of node.children) count += await matchColors(child, styles);
    return count;
}

async function applyTextStyles() {
    const localStyles = figma.getLocalTextStyles();
    if (localStyles.length === 0) {
          figma.ui.postMessage({ type: "error", message: "No text styles found." });
          return;
    }
    const selection = figma.currentPage.selection;
    const targets = selection.length > 0 ? selection : [figma.currentPage];
    let count = 0;
    for (const node of targets) count += await matchText(node, localStyles);
    figma.ui.postMessage({ type: "success", message: `Applied to ${count} text layers.` });
}

async function matchText(node, styles) {
    let count = 0;
    if (node.type === "TEXT") {
          for (const style of styles) {
                  if (node.fontSize === style.fontSize && node.fontName.family === style.fontName.family) {
                            node.textStyleId = style.id; count++; break;
                  }
          }
    }
    if ("children" in node) for (const child of node.children) count += await matchText(child, styles);
    return count;
}

async function applyComponents() {
    figma.ui.postMessage({ type: "pro-required", message: "Component replacement is a Pro feature." });
}

function colorMatch(a, b, t = 0.01) {
    return Math.abs(a.r - b.r) < t && Math.abs(a.g - b.g) < t && Math.abs(a.b 
