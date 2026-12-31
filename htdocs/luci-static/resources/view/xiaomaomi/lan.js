'use strict';
'require view';
'require fs';
'require uci';
'require ui';


var XMM2_CSS='#tabmenu{display:none!important}.xmm-page{--xg:linear-gradient(90deg,#ec4899,#9333ea);--xp:#7c3aed}'
+'.xmm-hero2{position:relative;overflow:hidden;background:radial-gradient(circle at 88% 0%,rgba(255,255,255,.28) 0 90px,transparent 91px),radial-gradient(circle at 72% 115%,rgba(255,255,255,.18) 0 55px,transparent 56px),radial-gradient(circle at 96% 110%,rgba(255,255,255,.16) 0 70px,transparent 71px),linear-gradient(100deg,#f43f8e,#c026d3 55%,#7c3aed);color:#fff;border-radius:18px;padding:22px 26px;margin:0 0 16px;display:flex;align-items:center;gap:16px;box-shadow:0 10px 26px rgba(192,38,211,.35);box-sizing:border-box}'
+'.xmm-hero2 img{width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);flex:none}'
+'.xmm-hero2 .t{font-size:30px;font-weight:800;line-height:1.15;color:#fff}'
+'.xmm-hero2 .s{opacity:.92;margin-top:3px;font-size:15px;line-height:1.4}'
+'.xmm-ver{margin-left:auto;border:1.5px solid rgba(255,255,255,.65);background:rgba(255,255,255,.16);border-radius:999px;padding:8px 22px;font-weight:700;font-size:17px;white-space:nowrap}'
+'.xmm-nav{display:flex;gap:16px;flex-wrap:wrap;margin:0 0 16px;position:relative;z-index:20;pointer-events:auto}'
+'.xmm-nav a{cursor:pointer;pointer-events:auto;position:relative;z-index:21;padding:10px 46px;border-radius:999px;background:#fff;border:1px solid #e9d5ff;color:#5b5470!important;text-decoration:none;font-size:16px;box-shadow:0 2px 8px rgba(124,58,237,.07)}'
+'.xmm-nav a.on{background:var(--xg);color:#fff!important;font-weight:700;border-color:transparent}'
+'.xmm-white{background:#fff;border:1px solid #f0e6ff;border-radius:16px;padding:20px 26px;margin:0 0 16px;box-shadow:0 6px 20px rgba(124,58,237,.09);color:#2e2a3d;box-sizing:border-box}'
+'.xmm-row{display:flex;align-items:center;gap:16px}.xmm-row .grow{flex:1;min-width:0}'
+'.xmm-row .rt{font-size:19px;font-weight:700}.xmm-row .rs{color:#8a84a3;margin-top:3px;word-break:break-all}'
+'.xmm-btn{border-radius:12px;padding:12px 30px;font-size:16px;min-height:44px;box-sizing:border-box;font-weight:700;cursor:pointer;white-space:nowrap;text-decoration:none;display:inline-block;text-align:center}'
+'.xmm-grad{background:var(--xg);color:#fff!important;border:0;box-shadow:0 6px 16px rgba(192,38,211,.3)}'
+'.xmm-line{background:#faf5ff;color:var(--xp)!important;border:1.5px solid #d8b4fe}'
+'.xmm-btn:hover{filter:brightness(1.05)}.xmm-btn:disabled{opacity:.55;cursor:default}'
+'.xmm-dark{background:#17142b!important;color:#d6deeb!important;border-radius:16px;padding:20px 24px;box-shadow:0 8px 24px rgba(23,20,43,.35);box-sizing:border-box}'
+'.xmm-dots{display:flex;gap:9px;margin:0 0 12px}.xmm-dots i{width:15px;height:15px;border-radius:50%;display:block}'
+'.xmm-page .cbi-map>h2,.xmm-page .cbi-map-descr{display:none}'
+'.xmm-page .cbi-section{background:#fff;border:1px solid #f0e6ff;border-radius:16px;padding:8px 26px 20px;box-shadow:0 6px 20px rgba(124,58,237,.09);margin:0 0 16px}'
+'.xmm-page .cbi-tabmenu{display:flex;gap:12px;flex-wrap:wrap;border:0;margin:0 0 16px;padding:0;list-style:none}'
+'.xmm-page .cbi-tabmenu li{margin:0}.xmm-page .cbi-tabmenu a{display:block;padding:11px 44px;border-radius:12px;background:#faf5ff;border:1.5px solid #d8b4fe;color:var(--xp)!important;text-decoration:none;font-weight:700;font-size:16px}'
+'.xmm-page .cbi-tabmenu .cbi-tab a{background:var(--xg);color:#fff!important;border-color:transparent}'
+'.xmm-page .cbi-page-actions .btn,.xmm-page .cbi-section .btn{border-radius:12px;padding:11px 34px;font-weight:700;font-size:15px}'
+'.xmm-page .cbi-button-apply,.xmm-page .cbi-button-save{background:var(--xg)!important;color:#fff!important;border:0!important}'
+'.xmm-page select,.xmm-page input[type=text],.xmm-page input[type=password],.xmm-page input[type=number]{border:1.5px solid #e9d5ff;border-radius:12px;padding:10px 14px;background:#fff;color:#2e2a3d;font-size:16px;min-height:44px;box-sizing:border-box;max-width:100%}'
+'.xmm-six{display:grid!important;grid-template-columns:repeat(6,1fr);gap:12px;margin:0 0 16px}'
+'.xmm-six .xmm-hero-btn{flex-direction:row!important;min-height:0!important;padding:13px 2px!important;border-radius:12px!important;background:#faf5ff!important;border:1.5px solid #d8b4fe!important;color:var(--xp)!important;box-shadow:none!important}'
+'.xmm-six .xmm-hero-btn:first-child{background:var(--xg)!important;color:#fff!important;border-color:transparent!important}'
+'.xmm-six .xmm-ico{font-size:17px!important;filter:none!important}.xmm-six .xmm-label{text-shadow:none!important;font-weight:700}'
+'.xmm-page .xmm-card{background:#fff;border:1px solid #f0e6ff;border-radius:16px;box-shadow:0 6px 20px rgba(124,58,237,.09);color:#2e2a3d}'
+'.xmm-page .xmm-stat{background:#faf5ff;border:1px solid #f0e6ff}'
+'.xmm-page .table td{border-top:1px solid #f3eaff;padding:13px 8px}.xmm-page .table td:first-child{font-weight:700;color:#2e2a3d}'
+'@media(max-width:900px){.xmm-six{grid-template-columns:repeat(3,1fr)}.xmm-row{flex-wrap:wrap}.xmm-hero2 .t{font-size:24px}}';
XMM2_CSS+='.xmm-page{font-size:16px;line-height:1.55;box-sizing:border-box}.xmm-page *{box-sizing:border-box}'
+'.xmm-hero2 .t{font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;font-weight:900;letter-spacing:3px;color:#fff;-webkit-text-stroke:1.5px rgba(236,72,153,.85);text-shadow:0 1px 0 #fbcfe8,0 2px 0 #f9a8d4,0 3px 0 #ec4899,0 4px 0 #c026d3,0 5px 0 #9333ea,0 7px 14px rgba(88,28,135,.45),-1px 0 0 rgba(147,51,234,.8),1px 0 0 rgba(236,72,153,.8)}'
+'.xmm-ver{margin-left:auto;flex:none;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;border:1.5px solid rgba(255,255,255,.65);background:rgba(255,255,255,.16);border-radius:16px;padding:9px 18px;min-width:140px;text-align:center}'
+'.xmm-ver .vl{display:block;width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;font-size:18px;font-weight:700;line-height:1.45;letter-spacing:0;color:#fff;white-space:nowrap;text-align:center}.xmm-ver .vl .seg{display:inline}'
+'.xmm-page{width:100%;max-width:none}.xmm-hero2{width:100%}.xmm-nav{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:14px;width:100%!important;max-width:none!important;margin:0 0 16px!important;padding:0!important;box-sizing:border-box}'
+'.xmm-nav a{display:flex!important;align-items:center;justify-content:center;width:100%!important;min-width:0!important;margin:0!important;padding:10px 6px!important;text-align:center;font-size:16px;white-space:nowrap;overflow:hidden;box-sizing:border-box}'
+'.xmm-page .cbi-tabmenu{display:grid!important;grid-template-columns:repeat(4,1fr);gap:14px;width:100%}'
+'.xmm-page .cbi-tabmenu li{margin:0;min-width:0}.xmm-page .cbi-tabmenu a{display:block;text-align:center;padding:11px 6px;font-size:16px;white-space:nowrap;overflow:hidden}'
+'.xmm-page .cbi-value{display:flex;align-items:center;gap:16px;padding:10px 0;margin:0;border-bottom:1px solid #f6f0ff}'
+'.xmm-page .cbi-value:last-child{border-bottom:0}'
+'.xmm-page .cbi-value-title{flex:0 0 230px;width:230px;text-align:left;font-size:16px;font-weight:700;color:#2e2a3d;line-height:1.45;padding:0}'
+'.xmm-page .cbi-value-field{flex:1 1 auto;min-width:0;text-align:left;font-size:16px}'
+'.xmm-page .cbi-value-field select,.xmm-page .cbi-value-field input[type=text],.xmm-page .cbi-value-field input[type=password],.xmm-page .cbi-value-field input[type=number]{width:100%;max-width:560px;font-size:16px;min-height:44px;text-align:left}'
+'.xmm-page .cbi-value-description{font-size:14px;color:#8a84a3;line-height:1.55;text-align:left;margin-top:6px}'
+'.xmm-page select,.xmm-page input[type=text],.xmm-page input[type=password],.xmm-page input[type=number]{font-size:16px;min-height:44px}'
+'.xmm-white .rt,.xmm-row .rt{font-size:19px;line-height:1.4;text-align:left}.xmm-white .rs,.xmm-row .rs{font-size:15px;line-height:1.55;text-align:left}'
+'.xmm-btn{font-size:16px;min-height:44px}'
+'@media(max-width:900px){.xmm-nav{grid-template-columns:repeat(3,minmax(0,1fr))!important;width:100%!important}.xmm-page .cbi-tabmenu{grid-template-columns:repeat(2,1fr)}.xmm-page .cbi-value{flex-wrap:wrap}.xmm-page .cbi-value-title{flex:1 1 100%;width:auto}.xmm-ver{min-width:0;padding:8px 14px}.xmm-ver .vl{font-size:16px}}';
XMM2_CSS+='/* v0.4.36 一级/二级/三级菜单电脑手机自动适应 */'
+'.xmm-page{width:100%!important;max-width:100%!important;overflow-x:hidden}'
+'.xmm-page img,.xmm-page pre,.xmm-page textarea{max-width:100%!important;box-sizing:border-box}'
+'.xmm-page textarea{width:100%!important}'
+'.xmm-page pre{overflow:auto;word-break:break-all;white-space:pre-wrap}'
+'.xmm-white,.xmm-page .xmm-card,.xmm-page .cbi-section,.xmm-home-card{width:100%!important;max-width:100%!important;box-sizing:border-box}'
+'.xmm-row{flex-wrap:wrap!important}.xmm-row>*{min-width:0}'
+'.xmm-grid{grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr))!important}'
+'.xmm-links{display:flex!important;flex-wrap:wrap;gap:10px}.xmm-links a,.xmm-links button{margin:0!important;flex:1 1 auto;text-align:center}'
+'.xmm-page .table{display:block;width:100%;overflow-x:auto;box-sizing:border-box}'
+'.xmm-page input[type=checkbox]{width:20px;height:20px;flex:none;vertical-align:middle}'
+'.xmm-lan-row{width:100%;box-sizing:border-box}.xmm-lan-row select,.xmm-lan-row input{min-width:0!important}'
+'.xmm-page .cbi-page-actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:flex-end}'
+'@media(max-width:900px){'
+'.xmm-nav{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}'
+'.xmm-nav a{font-size:15px!important;padding:10px 4px!important}'
+'.xmm-page .cbi-tabmenu{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}'
+'.xmm-page .cbi-tabmenu a{font-size:15px!important;padding:11px 4px!important}'
+'.xmm-page .cbi-value{flex-wrap:wrap!important;gap:6px 12px!important}'
+'.xmm-page .cbi-value-title{flex:1 1 100%!important;width:auto!important}'
+'.xmm-page .cbi-value-field{flex:1 1 100%!important;width:100%!important}'
+'.xmm-page .cbi-value-field select,.xmm-page .cbi-value-field input[type=text],.xmm-page .cbi-value-field input[type=password],.xmm-page .cbi-value-field input[type=number]{width:100%!important;max-width:none!important}'
+'.xmm-six{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important;padding:14px!important}'
+'.xmm-home-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}'
+'.xmm-version-row{grid-template-columns:1fr!important;text-align:center!important;gap:8px!important;padding:18px!important}'
+'.xmm-version-row .vk{text-align:center!important}.xmm-version-row .vv{white-space:normal!important;word-break:break-all}'
+'.xmm-bottom-actions{grid-template-columns:1fr!important;gap:14px!important}'
+'.xmm-hero2{flex-wrap:wrap!important;padding:18px!important;gap:12px!important}'
+'.xmm-hero2 img{width:54px!important;height:54px!important}'
+'.xmm-hero2 .t{font-size:25px!important}.xmm-hero2 .s{font-size:14px!important}'
+'.xmm-ver{margin-left:auto!important;min-width:0!important;padding:8px 14px!important}.xmm-ver .vl{font-size:16px!important}'
+'.xmm-white,.xmm-page .cbi-section{padding-left:18px!important;padding-right:18px!important}'
+'.xmm-row{gap:12px!important}.xmm-btn{padding:12px 18px!important}'
+'.xmm-lan-row select,.xmm-lan-row input{flex:1 1 44%!important}'
+'.xmm-lan-row .xmm-btn{flex:0 1 auto}'
+'.xmm-traffic{padding:22px 20px!important}.xmm-traffic-foot{font-size:16px!important}'
+'.xmm-runmode-row{grid-template-columns:repeat(3,minmax(0,1fr))!important}'
+'}'
+'@media(max-width:560px){'
+'.xmm-page{font-size:15px!important}'
+'.xmm-nav{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}'
+'.xmm-nav a{font-size:14px!important;padding:9px 2px!important;border-radius:999px}'
+'.xmm-page .cbi-tabmenu{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}'
+'.xmm-page .cbi-tabmenu a{font-size:15px!important}'
+'.xmm-six{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;padding:10px!important;border-radius:20px!important}'
+'.xmm-six .xmm-hero-btn{min-height:92px!important;padding:10px 2px 8px!important;aspect-ratio:auto!important}'
+'.xmm-six .xmm-ico svg{width:40px!important;height:40px!important}'
+'.xmm-six .xmm-label{font-size:12px!important}'
+'.xmm-home-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}'
+'.xmm-home-cell{min-height:128px!important;padding:16px 8px!important}'
+'.xmm-home-cell .xmm-home-k{font-size:15px!important;white-space:normal!important;margin-bottom:12px!important}'
+'.xmm-hero2{padding:16px!important}.xmm-hero2 img{width:48px!important;height:48px!important}'
+'.xmm-hero2 .t{font-size:23px!important;letter-spacing:2px!important}.xmm-hero2 .s{font-size:13px!important}'
+'.xmm-ver{flex:1 1 100%!important;margin-left:0!important;text-align:center!important;align-items:center!important}'
+'.xmm-ver .vl{font-size:16px!important}'
+'.xmm-white,.xmm-page .cbi-section{padding:16px 14px!important}'
+'.xmm-row .rt,.xmm-white .rt{font-size:17px!important}.xmm-row .rs,.xmm-white .rs{font-size:14px!important}'
+'.xmm-btn{font-size:15px!important;padding:11px 16px!important;white-space:normal!important}'
+'.xmm-page .cbi-value-title{font-size:15px!important}'
+'.xmm-page select,.xmm-page input[type=text],.xmm-page input[type=password],.xmm-page input[type=number]{font-size:16px!important;min-height:44px!important;width:100%!important;max-width:none!important}'
+'.xmm-lan-row select,.xmm-lan-row input{flex:1 1 100%!important;width:100%!important}'
+'.xmm-lan-row .xmm-btn{flex:1 1 auto}'
+'.xmm-traffic{padding:20px 16px!important}.xmm-traffic-title{font-size:21px!important}'
+'.xmm-traffic-big{font-size:27px!important}.xmm-traffic-foot{font-size:15px!important;gap:8px!important}'
+'.xmm-bottom-actions .xmm-btn{font-size:17px!important;padding:14px 16px!important}'
+'.xmm-runmode-row{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}'
+'.xmm-page .cbi-page-actions .btn{flex:1 1 auto}'
+'.xmm-page pre{font-size:13px!important}'
+'}';
XMM2_CSS+='/* v0.4.36 二级菜单真铺满+子选项全左对齐：根因是 cbi-section 卡片左右内边距把 tabmenu 内缩 */'
+'.xmm-page .cbi-section{padding-left:0!important;padding-right:0!important}'
+'.xmm-page .cbi-section>.cbi-tabmenu{width:100%!important;max-width:none!important;margin:0 0 16px!important;padding:0!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px!important;box-sizing:border-box!important;list-style:none!important}'
+'.xmm-page .cbi-section>.cbi-tabmenu>li{width:auto!important;min-width:0!important;margin:0!important;padding:0!important;float:none!important}'
+'.xmm-page .cbi-section>.cbi-tabmenu>li>a{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-width:0!important;margin:0!important;padding:11px 6px!important;box-sizing:border-box!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important}'
+'.xmm-page .cbi-section>h3,.xmm-page .cbi-section>.cbi-section-descr,.xmm-page .cbi-section>.cbi-tabcontainer,.xmm-page .cbi-section>.cbi-value,.xmm-page .cbi-section>.cbi-page-actions{margin-left:26px!important;margin-right:26px!important}'
+'.xmm-page .cbi-value{display:flex!important;justify-content:flex-start!important;align-items:center!important;text-align:left!important}'
+'.xmm-page .cbi-value-title{text-align:left!important;float:none!important;justify-content:flex-start!important;margin-left:0!important;padding-left:0!important}'
+'.xmm-page .cbi-value-field{text-align:left!important;justify-content:flex-start!important;margin-left:0!important;padding-left:0!important}'
+'.xmm-page .cbi-value-field label{text-align:left!important;justify-content:flex-start!important;margin-left:0!important}'
+'.xmm-page .cbi-value-description{text-align:left!important;margin-left:0!important;padding-left:0!important}'
+'.xmm-page .cbi-value-field select,.xmm-page .cbi-value-field input,.xmm-page .cbi-value-field textarea{text-align:left!important;margin-left:0!important}'
+'.xmm-page .cbi-value-field input[type=checkbox]{margin-left:0!important}'
+'@media(max-width:900px){.xmm-page .cbi-section>.cbi-tabmenu{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}.xmm-page .cbi-section>h3,.xmm-page .cbi-section>.cbi-section-descr,.xmm-page .cbi-section>.cbi-tabcontainer,.xmm-page .cbi-section>.cbi-value,.xmm-page .cbi-section>.cbi-page-actions{margin-left:18px!important;margin-right:18px!important}.xmm-page .cbi-value{align-items:flex-start!important}}'
+'@media(max-width:560px){.xmm-page .cbi-section>h3,.xmm-page .cbi-section>.cbi-section-descr,.xmm-page .cbi-section>.cbi-tabcontainer,.xmm-page .cbi-section>.cbi-value,.xmm-page .cbi-section>.cbi-page-actions{margin-left:14px!important;margin-right:14px!important}}';
XMM2_CSS+='/* v0.4.37 真铺满:主题 .cbi-tabmenu>li{max-width:48%;height:25px;flex:0 1 auto} 把每格压成小胶囊,必须清掉 */'
+'.xmm-page .cbi-tabmenu{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px!important;width:100%!important;max-width:none!important;margin:0 0 16px!important;padding:0!important;background:none!important;list-style:none!important;box-sizing:border-box!important}'
+'.xmm-page .cbi-tabmenu>li{display:block!important;flex:none!important;width:100%!important;max-width:none!important;min-width:0!important;height:auto!important;margin:0!important;padding:0!important;float:none!important;background:none!important;border:0!important;border-radius:12px!important;box-sizing:border-box!important}'
+'.xmm-page .cbi-tabmenu>li>a{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;max-width:none!important;min-width:0!important;height:100%!important;margin:0!important;padding:11px 6px!important;box-sizing:border-box!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;border-radius:12px!important;line-height:1.4!important}'
+'.xmm-page .cbi-section{padding-left:0!important;padding-right:0!important}'
+'/* v0.4.37 子选项全左对齐:标签上/控件下/备注下,左边缘一条线 */'
+'.xmm-page .cbi-value{display:block!important;text-align:left!important;padding:14px 0!important;margin:0!important}'
+'.xmm-page .cbi-value-title,.xmm-page label.cbi-value-title{display:block!important;float:none!important;flex:none!important;width:100%!important;max-width:none!important;text-align:left!important;margin:0!important;padding:0!important}'
+'.xmm-page .cbi-value-field{display:block!important;float:none!important;flex:none!important;width:100%!important;max-width:none!important;text-align:left!important;margin:8px 0 0!important;padding:0!important}'
+'.xmm-page .cbi-value-field select,.xmm-page .cbi-value-field input[type=text],.xmm-page .cbi-value-field input[type=password],.xmm-page .cbi-value-field input[type=number],.xmm-page .cbi-value-field textarea,.xmm-page .cbi-value-field .cbi-dropdown{width:100%!important;max-width:none!important;margin-left:0!important;text-align:left!important;box-sizing:border-box!important}'
+'.xmm-page .cbi-value-field label{display:inline-flex!important;justify-content:flex-start!important;text-align:left!important;margin-left:0!important}'
+'.xmm-page .cbi-value-description{display:block!important;text-align:left!important;margin:6px 0 0!important;padding:0!important}'
+'.xmm-page .cbi-value-description::before{left:0!important;position:static!important;margin-right:4px!important}'
+'/* v0.4.37 首页进程表拉满整宽两列对齐 */'
+'.xmm-page .xmm-proc-card{width:100%!important;box-sizing:border-box!important}'
+'.xmm-page table.xmm-proc-table{display:table!important;width:100%!important;max-width:none!important;table-layout:fixed!important;border-collapse:collapse!important;margin:0!important}'
+'.xmm-page table.xmm-proc-table tbody{display:table-row-group!important;width:100%!important}'
+'.xmm-page table.xmm-proc-table tr{display:table-row!important;width:100%!important}'
+'.xmm-page table.xmm-proc-table td{display:table-cell!important;text-align:left!important;word-break:break-all!important;box-sizing:border-box!important}'
+'.xmm-page table.xmm-proc-table td:first-child{width:30%!important;font-weight:700!important}'
+'.xmm-page table.xmm-proc-table td:last-child{width:70%!important}'
+'@media(max-width:900px){.xmm-page .cbi-tabmenu{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}}';
XMM2_CSS+='/* v0.4.55 六页统一美化:无素面区域,粉紫卡片/胶囊/按钮/输出区 */'
+'.xmm-page .xmm-white,.xmm-page .xmm-card,.xmm-page .cbi-section{background:linear-gradient(180deg,#fff,#fdf7ff)!important;border:1.5px solid #f0d9ff!important;border-radius:20px!important;box-shadow:0 8px 24px rgba(147,51,234,.10)!important;color:#2e2a3d!important}'
+'.xmm-page .xmm-white{padding:22px 26px!important;margin:0 0 16px!important}'
+'.xmm-page .rt{display:inline-flex!important;align-items:center!important;gap:9px!important;font-size:20px!important;font-weight:800!important;color:#4a044e!important;background:linear-gradient(90deg,#fdf2f8,#f5f3ff)!important;border:1.5px solid #f9a8d4!important;border-radius:999px!important;padding:7px 18px!important;box-shadow:0 2px 8px rgba(219,39,119,.12)!important}'
+'.xmm-page .rt::before{content:""!important;width:9px!important;height:9px!important;border-radius:50%!important;background:linear-gradient(135deg,#ec4899,#9333ea)!important;flex:none!important}'
+'.xmm-page .rs{margin-top:12px!important;background:#faf5ff!important;border:1px solid #f3e8ff!important;border-radius:14px!important;padding:11px 16px!important;color:#57506e!important;font-size:15px!important;line-height:1.65!important;word-break:break-all!important}'
+'.xmm-page .xmm-btn{border-radius:999px!important;padding:13px 28px!important;font-weight:800!important;box-shadow:0 6px 16px rgba(192,38,211,.22)!important;transition:filter .15s,transform .15s!important}'
+'.xmm-page .xmm-btn:hover{filter:brightness(1.06)!important;transform:translateY(-1px)!important}'
+'.xmm-page .xmm-line{background:linear-gradient(180deg,#fff,#faf5ff)!important;border:1.5px solid #d8b4fe!important}'
+'.xmm-page select,.xmm-page input[type=text],.xmm-page input[type=password],.xmm-page input[type=number],.xmm-page textarea{background:linear-gradient(180deg,#fff,#fdfaff)!important;border:1.5px solid #e9d5ff!important;border-radius:14px!important;box-shadow:inset 0 1px 3px rgba(147,51,234,.06)!important}'
+'.xmm-page .xmm-dark, .xmm-page pre{background:linear-gradient(180deg,#2e1065,#1e1033)!important;color:#f5d0fe!important;border:1.5px solid #7e22ce!important;border-radius:16px!important;padding:16px 18px!important;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;font-size:14px!important;line-height:1.65!important;box-shadow:0 8px 22px rgba(88,28,135,.28)!important}'
+'.xmm-page>p{background:linear-gradient(90deg,#fdf2f8,#f5f3ff)!important;border:1.5px solid #fbcfe8!important;border-radius:16px!important;padding:14px 20px!important;color:#6b21a8!important;font-size:15px!important;line-height:1.65!important}'
+'.xmm-page .cbi-value-description{background:#faf5ff!important;border:1px solid #f3e8ff!important;border-radius:12px!important;padding:9px 14px!important;color:#57506e!important}'
+'@media(max-width:560px){.xmm-page .xmm-white{padding:18px 16px!important}.xmm-page .rt{font-size:17px!important;padding:6px 14px!important}.xmm-page .rs{font-size:14px!important}}';
function xmmStyle2(){return E('style',{},[XMM2_CSS]);}
XMM2_CSS+='.xmm-draggable{cursor:grab;user-select:none;-webkit-user-select:none;-webkit-user-drag:none;-webkit-touch-callout:none}.xmm-draggable:active{cursor:grabbing}.xmm-drag-placeholder{background:transparent!important;border:0!important;outline:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important;opacity:1;pointer-events:none}.xmm-dragging-active{opacity:1!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important;transition:none!important;animation:none!important;will-change:transform;cursor:grabbing!important}body.xmm-dragging-body{user-select:none;-webkit-user-select:none;cursor:grabbing}body.xmm-dragging-body *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}.xmm-draggable img{-webkit-user-drag:none;-webkit-touch-callout:none;pointer-events:none}.xmm-draggable a{-webkit-user-drag:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}.xmm-page a,.xmm-page img{-webkit-touch-callout:none}.xmm-sidebar a,.xmm-nav a,.xmm-page .cbi-tabmenu a{-webkit-touch-callout:none;-webkit-user-drag:none;user-select:none;-webkit-user-select:none}.xmm-sidebar img{-webkit-touch-callout:none;-webkit-user-drag:none}.xmm-page input,.xmm-page textarea,.xmm-page select,.xmm-page [contenteditable]{-webkit-touch-callout:default}.xmm-page input,.xmm-page textarea,.xmm-page [contenteditable]{user-select:text;-webkit-user-select:text}';
function xmmHero2(sub,ver){return E('div',{'class':'xmm-hero2'},[E('img',{'src':'data:image/png;base64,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','alt':'小猫咪'}),E('div',{},[E('div',{'class':'t'},['小猫咪']),E('div',{'class':'s'},[sub])]),xmmVerBlock(ver)]);}function xmmVerSegs(el,text){var m=String(text||'').match(/v(\d+(?:\.\d+)+)/);el.textContent='';if(!m){el.textContent=text||'--';return;}('v'+m[1]).split(/(\.)/).forEach(function(p){el.appendChild(E('span',{'class':'seg'},[p]));});}
function xmmVerBlock(ver){var pv=(ver&&ver.nodeType)?ver.textContent:(ver||'v1.4');var pm=String(pv).match(/v\d+(?:\.\d+)+/);pv=pm?pm[0]  :'v1.4';var pluginLine=E('span',{'class':'vl'},[]);xmmVerSegs(pluginLine,pv);var coreLine=E('span',{'class':'vl'},[]);xmmVerSegs(coreLine,'--');var block=E('span',{'class':'xmm-ver'},[pluginLine,coreLine]);try{fs.exec('/usr/libexec/xiaomaomi-status',[]).then(function(res){var kv={};(res.stdout||'').split(/\n/).forEach(function(l){var i=l.indexOf('=');if(i>0)kv[l.slice(0,i)]=l.slice(i+1).trim();});if(kv.plugin_version)xmmVerSegs(pluginLine,'v'+kv.plugin_version.replace(/^v/,''));var vm=(kv.core_version||'').match(/v\d+(?:\.\d+)+/);xmmVerSegs(coreLine,vm?vm[0]:(kv.core_version||'--'));}).catch(function(){});}catch(e){}return block;}
function xmmNav(active){var base=window.location.pathname.replace(/\/xiaomaomi(\/.*)?$/,'/xiaomaomi/');if(base.indexOf('/xiaomaomi/')<0)base='/cgi-bin/luci/admin/services/xiaomaomi/';var pages=[['status','运行状态'],['update','面板内核'],['settings','高级设置'],['editor','文件订阅'],['lan','局域代理'],['log','运行日志']];return E('div',{'class':'xmm-nav'},pages.map(function(p){var href=base+p[0];return E('a',{'href':href,'class':p[0]===active?'on':'','click':function(ev){ev.preventDefault();window.location.href=href;}},[_(p[1])]);}));}

var xmmDragging = false;
function xmmDragChildren(container) {
	return Array.prototype.filter.call(container.children, function(el) { return el.getAttribute('data-xmm-drag-id'); });
}
function xmmApplyDragOrder(container, key) {
	try {
		var saved = JSON.parse(window.localStorage.getItem('xiaomaomi-mac11-drag-' + key) || '[]');
		if (!Array.isArray(saved) || !saved.length) return;
		var kids = xmmDragChildren(container);
		kids.sort(function(a, b) {
			var ia = saved.indexOf(a.getAttribute('data-xmm-drag-id'));
			var ib = saved.indexOf(b.getAttribute('data-xmm-drag-id'));
			if (ia < 0) ia = 999; if (ib < 0) ib = 999;
			return ia - ib;
		});
		kids.forEach(function(el) { container.appendChild(el); });
	} catch (e) {}
}
function xmmMakeDraggable(container, key, ids, onlyIds) {
	if (!container) return;
	if (ids) Array.prototype.forEach.call(container.children, function(el, i) {
		if (ids[i] && !el.getAttribute('data-xmm-drag-id')) el.setAttribute('data-xmm-drag-id', ids[i]);
	});
	container._xmmOnlyIds = onlyIds || null;
	xmmDragChildren(container).forEach(function(el) {
		if (onlyIds && onlyIds.indexOf(el.getAttribute('data-xmm-drag-id')) < 0) return;
		el.classList.add('xmm-draggable');
		el.setAttribute('draggable', 'false');
		Array.prototype.forEach.call(el.querySelectorAll('a,img'), function(n) { n.setAttribute('draggable', 'false'); });
		if (!el.getAttribute('title')) el.setAttribute('title', _('按住拖动换位置'));
	});
	xmmApplyDragOrder(container, key);
	if (container._xmmDragBound) return;
	container._xmmDragBound = true;
	var cand = null, src = null, holder = null, pid = null;
	var startX = 0, startY = 0, lastX = 0, lastY = 0;
	var origNext = null, origStyle = null, suppressUntil = 0, scrollTimer = null, holdTimer = null, holdReady = true;
	function directChild(node) {
		while (node && node.parentNode !== container) node = node.parentNode;
		return (node && node.getAttribute('data-xmm-drag-id')) ? node : null;
	}
	/* 其他模块平滑让位：先记旧位置，换位后从旧位置滑到新位置（照 Mac 版） */
	function flip(mutate) {
		var sibs = xmmDragChildren(container).filter(function(el) { return el !== src; });
		var before = sibs.map(function(el) { return el.getBoundingClientRect(); });
		mutate();
		sibs.forEach(function(el, i) {
			var b = before[i], a = el.getBoundingClientRect();
			var dx = b.left - a.left, dy = b.top - a.top;
			if (!dx && !dy) return;
			el.style.setProperty('transition', 'none', 'important');
			el.style.setProperty('box-shadow', 'none', 'important');
			el.style.setProperty('transform', 'translate(' + dx + 'px,' + dy + 'px)', 'important');
			window.requestAnimationFrame(function() {
				el.style.setProperty('transition', 'transform .18s ease', 'important');
				el.style.setProperty('transform', 'none', 'important');
				window.setTimeout(function() { el.style.removeProperty('transition'); el.style.removeProperty('transform'); el.style.removeProperty('box-shadow'); }, 220);
			});
		});
	}
	function move(x, y) {
		if (!src || !holder) return;
		/* 原元素本身跟随鼠标 */
		src.style.setProperty('transform', 'translate3d(' + (x - startX) + 'px,' + (y - startY) + 'px,0)', 'important');
		var under = document.elementFromPoint(x, y);
		var over = under ? directChild(under) : null;
		if (!over || over === src) return;
		var r = over.getBoundingClientRect();
		/* 同一行按左右中点判前后，跨行按上下中点判（网格/单列都适用） */
		var before;
		if (y >= r.top && y <= r.bottom && container.clientWidth > r.width * 1.5)
			before = (x - r.left) <= r.width / 2;
		else
			before = (y - r.top) <= r.height / 2;
		var ref = before ? over : over.nextSibling;
		if (ref !== holder && holder.nextSibling !== ref)
			flip(function() { container.insertBefore(holder, ref); });
	}
	function autoScroll() {
		if (!src) return;
		var m = 70, dy = 0;
		if (lastY < m) dy = -14;
		else if (lastY > window.innerHeight - m) dy = 14;
		if (dy) { window.scrollBy(0, dy); move(lastX, lastY); }
	}
	function endDrag(commit) {
		if (scrollTimer) { window.clearInterval(scrollTimer); scrollTimer = null; }
		if (src) {
			if (commit && holder) container.insertBefore(src, holder);
			else if (origNext && origNext.parentNode === container) container.insertBefore(src, origNext);
			else container.appendChild(src);
			if (holder) holder.remove();
			src.classList.remove('xmm-dragging-active');
			if (origStyle === null) src.removeAttribute('style');
			else src.setAttribute('style', origStyle);
		}
		Array.prototype.forEach.call(container.querySelectorAll('.xmm-drag-placeholder'), function(el) { el.remove(); });
		document.body.classList.remove('xmm-dragging-body');
		cand = null; src = null; holder = null; pid = null; holdReady = true; if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
		origNext = null; origStyle = null; xmmDragging = false;
	}
	function cancel() {
		if (src) endDrag(false);
		else { cand = null; pid = null; }
	}
	container.addEventListener('dragstart', function(ev) { ev.preventDefault(); });
	container.addEventListener('pointerdown', function(ev) {
		if (src || (ev.button != null && ev.button !== 0)) return;
		var el = directChild(ev.target);
		if (!el) return;
		if (container._xmmOnlyIds && container._xmmOnlyIds.indexOf(el.getAttribute('data-xmm-drag-id')) < 0) return;
		var ctl = ev.target.closest ? ev.target.closest('select,input,textarea') : null;
		if (ctl) return;
		/* 嵌套模块：起手在内层小模块上就拖内层（如六入口/四格/运行信息格），
		   起手在整块空白/标题/流量套餐等整块上就拖整块；按钮/链接/开关上
		   也能起手拖，移动<6px 仍是正常点击，拖过才抑制点击不误触。 */
		var nearest = ev.target.closest ? ev.target.closest('[data-xmm-drag-id]') : null;
		if (nearest && nearest !== el) return;
		cand = el; pid = ev.pointerId;
		startX = ev.clientX; startY = ev.clientY;
		lastX = ev.clientX; lastY = ev.clientY;
		/* 手机触摸：长按 350ms 才进入拖动，之前滑动是正常滚动不误触 */
		holdReady = (ev.pointerType !== 'touch');
		if (!holdReady) {
			if (holdTimer) clearTimeout(holdTimer);
			holdTimer = setTimeout(function() { holdReady = true; }, 350);
		}
	});
	container.addEventListener('pointermove', function(ev) {
		if (pid !== null && ev.pointerId !== pid) return;
		lastX = ev.clientX; lastY = ev.clientY;
		if (!cand && !src) return;
		if (!src) {
			if (!holdReady) {
				if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) { cand = null; pid = null; if (holdTimer) clearTimeout(holdTimer); }
				return;
			}
			if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 6) return;
			src = cand; xmmDragging = true;
			origNext = src.nextSibling;
			origStyle = src.getAttribute('style');
			var r = src.getBoundingClientRect(), cs = window.getComputedStyle(src);
			holder = document.createElement('div');
			holder.className = 'xmm-drag-placeholder';
			holder.setAttribute('aria-hidden', 'true');
			/* 占位框同尺寸锁定：网格/弹性容器里也不能被撑大或压小，
			   占的格子（grid 行列/对齐/外边距）和原模块一模一样 */
			[['width', r.width + 'px'], ['height', r.height + 'px'],
			 ['min-width', r.width + 'px'], ['max-width', r.width + 'px'],
			 ['min-height', r.height + 'px'], ['max-height', r.height + 'px'],
			 ['margin', cs.margin], ['box-sizing', 'border-box'], ['padding', '0'],
			 ['flex', 'none'], ['align-self', cs.alignSelf], ['justify-self', cs.justifySelf],
			 ['grid-column', cs.gridColumn], ['grid-row', cs.gridRow],
			 ['float', 'none'], ['aspect-ratio', 'auto']].forEach(function(kv) {
				holder.style.setProperty(kv[0], kv[1], 'important');
			});
			container.insertBefore(holder, src);
			try { container.setPointerCapture(pid); } catch (e) {}
			src.classList.add('xmm-dragging-active');
			/* 所有框统一锁尺寸：顶部菜单项/整块菜单/整卡/子菜单
			   都带 width:100%!important（还有 min-height/aspect-ratio 等），
			   拖起变 fixed 后普通赋值压不过去，会按屏幕宽撑成大框。
			   位置/宽高/最小最大宽高/盒模型/显示方式全用 !important
			   锁成拖起前实测尺寸，框多大拖起来就多大，按比例不变。 */
			[['position', 'fixed'], ['left', r.left + 'px'], ['top', r.top + 'px'],
			 ['right', 'auto'], ['bottom', 'auto'],
			 ['width', r.width + 'px'], ['height', r.height + 'px'],
			 ['min-width', r.width + 'px'], ['max-width', r.width + 'px'],
			 ['min-height', r.height + 'px'], ['max-height', r.height + 'px'],
			 ['box-sizing', 'border-box'], ['margin', '0'], ['flex', 'none'],
			 ['float', 'none'], ['aspect-ratio', 'auto'],
			 ['display', cs.display === 'none' ? 'block' : cs.display],
			 ['z-index', '999'], ['pointer-events', 'none'],
			 ['transform', 'translate3d(0,0,0)']].forEach(function(kv) {
				src.style.setProperty(kv[0], kv[1], 'important');
			});
			document.body.classList.add('xmm-dragging-body');
			scrollTimer = window.setInterval(autoScroll, 30);
		}
		ev.preventDefault();
		move(ev.clientX, ev.clientY);
	});
	function finish(ev) {
		if (pid !== null && ev && ev.pointerId !== pid) return;
		if (!src) { cand = null; pid = null; return; }
		endDrag(true);
		suppressUntil = Date.now() + 400;
		try {
			window.localStorage.setItem('xiaomaomi-mac11-drag-' + key,
				JSON.stringify(xmmDragChildren(container).map(function(el) { return el.getAttribute('data-xmm-drag-id'); })));
		} catch (e) {}
	}
	container.addEventListener('pointerup', finish);
	container.addEventListener('pointercancel', cancel);
	window.addEventListener('blur', cancel);
	document.addEventListener('visibilitychange', function() { if (document.hidden) cancel(); });
	document.addEventListener('keydown', function(ev) { if (ev.key === 'Escape') cancel(); });
	/* 预备修复(未发布): iPhone Safari 长按菜单链接/模块会先弹链接菜单抢拖动。
	   只拦可拖模块、侧边栏/菜单链接、页面内链接/图片的 contextmenu;
	   输入框/选择框/编辑器与日志文本区/可编辑区不拦,保留选中复制。普通点击不受影响。 */
	document.addEventListener('contextmenu', function(ev) {
		var t = ev.target;
		if (t && t.closest && t.closest('input,textarea,select,[contenteditable]')) return;
		var hit = src || cand || (t && t.closest && (t.closest('.xmm-draggable,.xmm-sidebar,.xmm-nav,.cbi-tabmenu') || (t.closest('a,img') && t.closest('.xmm-page'))));
		if (hit) { ev.preventDefault(); if (src) cancel(); }
	});
	container.addEventListener('click', function(ev) {
		if (Date.now() < suppressUntil) { ev.preventDefault(); ev.stopPropagation(); }
	}, true);
}



XMM2_CSS += '\n/* v1.0 Mac布局：左侧粉紫侧边栏 + 浅紫壁纸 + 圆角卡片 */\n.xmm-page.xmm-mac-layout{display:grid!important;grid-template-columns:200px minmax(0,1fr)!important;gap:0!important;width:100%!important;max-width:none!important;min-height:calc(100vh - 120px);margin:0!important;padding:0!important;overflow:hidden;border-radius:24px;background:radial-gradient(ellipse 55% 45% at 92% 0%,rgba(236,72,153,.20),transparent 65%),radial-gradient(ellipse 45% 40% at 55% 105%,rgba(124,58,237,.18),transparent 65%),linear-gradient(145deg,#f6f0ff,#ede9fe 55%,#f5f0ff)!important;box-shadow:0 14px 38px rgba(124,58,237,.16);color:#2e2a3d}\n.xmm-sidebar{display:flex;flex-direction:column;gap:18px;padding:24px 14px 18px;background:linear-gradient(180deg,#e879f9 0%,#a855f7 42%,#6d28d9 78%,#4c1d95 100%);color:#fff;min-width:0}\n.xmm-sidebar .xmm-hero2{display:flex!important;flex-direction:column!important;align-items:center!important;text-align:center!important;gap:6px!important;width:100%!important;margin:0!important;padding:2px 4px 8px!important;background:transparent!important;border:0!important;box-shadow:none!important;color:#fff!important}\n.xmm-sidebar .xmm-hero2 img{width:64px!important;height:64px!important;border-radius:50%!important;background:#fff!important;padding:3px!important;object-fit:cover!important;box-shadow:0 6px 18px rgba(76,29,149,.35)!important}\n.xmm-sidebar .xmm-hero2 .t{font-size:24px!important;font-weight:900!important;color:#fff!important;line-height:1.2!important}\n.xmm-sidebar .xmm-hero2 .s{font-size:13px!important;color:rgba(255,255,255,.88)!important;margin:0!important}\n.xmm-sidebar .xmm-ver{display:flex!important;justify-content:center!important;min-width:0!important;margin:2px 0 0!important;padding:5px 12px!important;background:rgba(255,255,255,.16)!important;border:1px solid rgba(255,255,255,.35)!important;border-radius:999px!important;color:#fff!important;box-shadow:none!important}\n.xmm-sidebar .xmm-ver .vl{font-size:14px!important;color:#fff!important}\n.xmm-sidebar .xmm-ver .vl:last-child{display:none!important}\n.xmm-sidebar .xmm-nav{display:flex!important;flex-direction:column!important;gap:8px!important;width:100%!important;margin:0!important;padding:0!important}\n.xmm-sidebar .xmm-nav a{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-height:48px!important;margin:0!important;padding:11px 8px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:#fff!important;font-size:16px!important;font-weight:600!important;text-align:center!important;white-space:nowrap!important;box-shadow:none!important}\n.xmm-sidebar .xmm-nav a:hover{background:rgba(255,255,255,.18)!important}\n.xmm-sidebar .xmm-nav a.on{background:#fff!important;color:#7c3aed!important;font-weight:900!important;box-shadow:0 6px 16px rgba(76,29,149,.25)!important}\n.xmm-repo-btn{margin-top:auto!important;display:flex!important;align-items:center!important;justify-content:center!important;min-height:46px!important;padding:10px 12px!important;border:1.5px solid rgba(255,255,255,.85)!important;border-radius:999px!important;color:#fff!important;text-decoration:none!important;font-size:15px!important;font-weight:700!important;background:rgba(76,29,149,.18)!important}\n.xmm-repo-btn:hover{background:rgba(255,255,255,.18)!important;color:#fff!important}\n.xmm-main{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important;align-content:start!important;padding:28px!important;min-width:0!important}\n.xmm-main>*{min-width:0!important;margin:0!important}\n.xmm-page-head{grid-column:1/-1!important;padding:0 2px 2px!important}\n.xmm-page-head h1{margin:0!important;font-size:34px!important;line-height:1.2!important;font-weight:900!important;color:#2e1065!important}\n.xmm-page-sub{margin-top:5px!important;color:#8a84a3!important;font-size:15px!important}\n.xmm-main>.xmm-modules,.xmm-main>.xmm-home-modules{grid-column:1/-1!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important;align-items:stretch!important;min-width:0!important}\n.xmm-main>.xmm-modules>*,.xmm-main>.xmm-home-modules>*{min-width:0!important;margin:0!important}\n.xmm-main .xmm-white,.xmm-main .xmm-card,.xmm-main .xmm-traffic,.xmm-main .xmm-runinfo,.xmm-main .cbi-section{border-radius:24px!important}\n.xmm-main .xmm-white{padding:22px!important}\n.xmm-main [data-xmm-drag-id="six"],.xmm-main [data-xmm-drag-id="runmode"],.xmm-main [data-xmm-drag-id="files-panel"],.xmm-main [data-xmm-drag-id="sub-panel"],.xmm-main [data-xmm-drag-id="speed-log"],.xmm-main [data-xmm-drag-id="runinfo-card"],.xmm-main [data-xmm-drag-id="bottom"],.xmm-main [data-xmm-drag-id="out"],.xmm-main [data-xmm-drag-id="form"]{grid-column:1/-1!important}\n.xmm-main [data-xmm-drag-id="stat"],.xmm-main [data-xmm-drag-id="traffic"],.xmm-main [data-xmm-drag-id="panel"],.xmm-main [data-xmm-drag-id="geodata"],.xmm-main [data-xmm-drag-id="core"],.xmm-main [data-xmm-drag-id="version"]{grid-column:auto!important}\n.xmm-main .xmm-six{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:12px!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}\n.xmm-main .xmm-six .xmm-hero-btn{flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:7px!important;aspect-ratio:auto!important;min-height:58px!important;height:58px!important;padding:8px 6px!important;border-radius:999px!important;border:0!important;background:linear-gradient(90deg,#e879f9,#7c3aed)!important;box-shadow:0 7px 18px rgba(147,51,234,.28)!important}\n.xmm-main .xmm-six .xmm-hero-btn::before{display:none!important}\n.xmm-main .xmm-six .xmm-ico{flex:none!important;width:auto!important}\n.xmm-main .xmm-six .xmm-ico svg{width:24px!important;height:24px!important}\n.xmm-main .xmm-six .xmm-label{width:auto!important;font-size:15px!important;font-weight:800!important;white-space:nowrap!important}\n.xmm-main .xmm-home-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;height:100%!important;padding:18px!important;background:linear-gradient(180deg,#fff,#fdf7ff)!important;border:1.5px solid #f0d9ff!important;border-radius:24px!important;box-shadow:0 8px 24px rgba(147,51,234,.10)!important}\n.xmm-main .xmm-home-cell{min-width:0!important;border-radius:18px!important}\n.xmm-main .xmm-traffic{height:100%!important;box-sizing:border-box!important}\n.xmm-main .xmm-bottom-actions{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important}\n.xmm-main .xmm-bottom-actions .xmm-btn{width:100%!important;min-height:54px!important}\n.xmm-main .xmm-runmode-row{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}\n.xmm-main .xmm-runmode-row .xmm-btn{min-height:52px!important}\n.xmm-main .xmm-modules>.xmm-white.xmm-row{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:16px!important}\n.xmm-main .xmm-modules>.xmm-white .xmm-btn{width:100%!important;min-height:52px!important;justify-content:center!important;text-align:center!important}\n.xmm-main .xmm-modules>pre.xmm-dark{min-height:210px!important;margin:0!important}\n.xmm-main .cbi-section{padding:20px!important}\n.xmm-main .cbi-tabmenu{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;padding:6px!important;background:#fff!important;border:1.5px solid #f0d9ff!important;border-radius:999px!important}\n.xmm-main .cbi-tabmenu>li{margin:0!important;min-width:0!important}\n.xmm-main .cbi-tabmenu>li>a{border-radius:999px!important;min-height:46px!important}\n.xmm-main div[data-tab]{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important;align-items:start!important}\n.xmm-main div[data-tab][hidden],.xmm-main div[data-tab].hidden{display:none!important}\n.xmm-main .cbi-value{min-width:0!important;margin:0!important;padding:16px!important;background:#fff!important;border:1.5px solid #f3e8ff!important;border-radius:20px!important}\n.xmm-main .cbi-page-actions{display:flex!important;gap:14px!important;flex-wrap:wrap!important;margin-top:16px!important}\n.xmm-main .cbi-page-actions>*{flex:1 1 180px!important;min-height:52px!important;border-radius:999px!important}\n.xmm-editor-toolbar,.xmm-editor-card,.xmm-editor-actions,.xmm-lan-main,.xmm-lan-save,.xmm-log-toolbar,.xmm-log-card{grid-column:1/-1!important}\n.xmm-editor-actions{display:flex!important;gap:14px!important;flex-wrap:wrap!important;align-items:center!important}\n.xmm-editor-actions .xmm-btn{flex:1 1 200px!important;min-height:54px!important;text-align:center!important;justify-content:center!important}\n.xmm-lan-save{min-height:56px!important;width:100%!important;justify-content:center!important;text-align:center!important}\n.xmm-log-card{padding:20px!important}\n.xmm-log-card pre{margin:0!important;min-height:520px!important}\n.xmm-main select,.xmm-main input[type=text],.xmm-main input[type=password],.xmm-main input[type=number]{min-height:48px!important;font-size:16px!important}\n\n.xmm-sidebar .xmm-hero2 .t{text-shadow:none!important;-webkit-text-stroke:0!important}\n.xmm-main .xmm-tun-select{width:100%!important;max-width:100%!important;font-size:14px!important;padding:8px 28px 8px 10px!important;text-overflow:ellipsis!important}\n.xmm-main .xmm-editor-card textarea{color:#f5d0fe!important;caret-color:#f0abfc!important;padding:18px!important;border:1px solid rgba(216,180,254,.45)!important;border-radius:16px!important}\n.xmm-main .xmm-editor-card textarea::placeholder{color:rgba(245,208,254,.55)!important}\n.xmm-main input[type=checkbox]{width:24px!important;height:24px!important;accent-color:#9333ea!important;cursor:pointer!important}\n@media(max-width:1100px){.xmm-page.xmm-mac-layout{grid-template-columns:176px minmax(0,1fr)!important}.xmm-main{padding:22px!important}.xmm-main .xmm-six{grid-template-columns:repeat(3,minmax(0,1fr))!important}}\n@media(max-width:820px){.xmm-page.xmm-mac-layout{grid-template-columns:1fr!important;border-radius:20px}.xmm-sidebar{padding:18px 14px 14px}.xmm-sidebar .xmm-hero2{flex-direction:row!important;justify-content:center!important}.xmm-sidebar .xmm-hero2 img{width:52px!important;height:52px!important}.xmm-sidebar .xmm-nav{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}.xmm-repo-btn{margin-top:0!important}.xmm-main{grid-template-columns:1fr!important;padding:18px 14px 22px!important}.xmm-main>.xmm-modules,.xmm-main>.xmm-home-modules{grid-template-columns:1fr!important}.xmm-main div[data-tab]{grid-template-columns:1fr!important}.xmm-main .cbi-tabmenu{grid-template-columns:repeat(2,minmax(0,1fr))!important;border-radius:24px!important}.xmm-page-head h1{font-size:28px!important}}\n@media(max-width:560px){.xmm-sidebar .xmm-nav{grid-template-columns:repeat(2,minmax(0,1fr))!important}.xmm-main .xmm-six{grid-template-columns:repeat(2,minmax(0,1fr))!important}.xmm-main .xmm-home-grid{grid-template-columns:1fr!important}.xmm-main .xmm-bottom-actions{grid-template-columns:1fr!important}.xmm-main .xmm-runmode-row{grid-template-columns:1fr!important}.xmm-main .xmm-white{padding:18px 16px!important}}\n';
XMM2_CSS += '\n/* v1.1 照电脑版排版：196侧栏/纯文字胶囊/单列整宽白卡 */\n'
+'.xmm-page.xmm-mac-layout{grid-template-columns:196px minmax(0,1fr)!important;background:linear-gradient(135deg,#fdf4ff,#ede9fe)!important;border-radius:0!important;box-shadow:none!important;color:#2e1065!important;font-family:"PingFang SC",-apple-system,system-ui,sans-serif!important}\n'
+'.xmm-sidebar{gap:6px!important;padding:18px 14px!important;background:linear-gradient(180deg,#d946ef,#7c3aed 55%,#4c1d95)!important}\n'
+'.xmm-sidebar .xmm-hero2{gap:2px!important;padding:6px 0 2px!important}\n'
+'.xmm-sidebar .xmm-hero2 img{width:54px!important;height:54px!important;border:0!important;padding:0!important}\n'
+'.xmm-sidebar .xmm-hero2 .t{font-size:22px!important;font-weight:800!important;letter-spacing:0!important}\n'
+'.xmm-sidebar .xmm-hero2 .s{font-size:12px!important;opacity:.85!important;padding-bottom:14px!important}\n'
+'.xmm-sidebar .xmm-ver{display:none!important}\n'
+'.xmm-sidebar .xmm-nav{gap:6px!important}\n'
+'.xmm-sidebar .xmm-nav a{min-height:0!important;padding:13px 16px!important;font-size:16px!important;font-weight:400!important}\n'
+'.xmm-sidebar .xmm-nav a.on{font-weight:700!important}\n'
+'.xmm-repo-btn{margin-top:auto!important;min-height:0!important;padding:12px!important;font-size:15px!important;font-weight:400!important;border:1.5px solid rgba(255,255,255,.75)!important;background:transparent!important}\n'
+'.xmm-main{display:flex!important;flex-direction:column!important;gap:16px!important;padding:20px 22px!important;background:transparent!important}\n'
+'.xmm-page-head{display:none!important}\n'
+'.xmm-main>.xmm-modules,.xmm-main>.xmm-home-modules{display:flex!important;flex-direction:column!important;gap:16px!important;width:100%!important}\n'
+'.xmm-main>.xmm-modules>*,.xmm-main>.xmm-home-modules>*{width:100%!important;margin:0!important;min-width:0!important;box-sizing:border-box!important}\n'
+'.xmm-main .xmm-white,.xmm-main .xmm-card,.xmm-main .xmm-traffic,.xmm-main .xmm-runinfo,.xmm-main .cbi-section{background:#fff!important;border:1px solid #f0e2fb!important;border-radius:22px!important;padding:18px 20px!important;box-shadow:0 6px 24px rgba(124,58,237,.07)!important;color:#2e1065!important;margin:0!important}\n'
+'.xmm-main h3{font-size:16px!important;margin:4px 0 12px!important;color:#2e1065!important}\n'
+'.xmm-main .rt{font-size:16px!important;font-weight:700!important;color:#2e1065!important}\n'
+'.xmm-main .rs{font-size:13px!important;color:#888!important;margin-top:3px!important}\n'
+'.xmm-main .xmm-btn{border-radius:999px!important;padding:13px 18px!important;font-size:16px!important;min-height:0!important;font-weight:700!important}\n'
+'.xmm-main .xmm-grad{background:linear-gradient(90deg,#ec4899,#7c3aed)!important;color:#fff!important;border:0!important;box-shadow:none!important}\n'
+'.xmm-main .xmm-line{background:#fdf4ff!important;color:#7c3aed!important;border:1.5px solid #f0e2fb!important}\n'
+'.xmm-main select,.xmm-main input[type=text],.xmm-main input[type=password],.xmm-main input[type=number]{border:1.5px solid #f0e2fb!important;border-radius:14px!important;min-height:48px!important;font-size:15px!important;color:#2e1065!important;background:#fff!important;padding:10px 14px!important}\n'
+'.xmm-main textarea{border:1.5px solid #f0e2fb!important;border-radius:14px!important;color:#2e1065!important}\n'
+'.xmm-upd-row{display:flex!important;gap:10px!important;flex-wrap:nowrap!important}\n'
+'.xmm-upd-row>*{flex:1 1 0!important;min-width:0!important;white-space:nowrap!important;text-align:center!important;text-decoration:none!important}\n'
+'.xmm-core-ver{display:inline!important;font-size:12px!important;font-weight:400!important;opacity:.88!important;margin-left:6px!important}\n'
+'.xmm-lamp-wrap{text-align:center!important}\n'
+'.xmm-lamp{width:86px!important;height:86px!important;margin:0 auto!important;border-radius:50%!important;background:#fff!important;border:4px solid #d8cdea!important;overflow:hidden!important;box-sizing:border-box!important}\n'
+'.xmm-lamp img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}\n'
+'.xmm-lamp-wrap.on .xmm-lamp{border-color:#22c55e!important;box-shadow:0 0 0 6px rgba(34,197,94,.18)!important}\n'
+'.xmm-lamp-text{text-align:center!important;font-size:20px!important;font-weight:800!important;margin:10px 0 4px!important;color:#2e1065!important}\n'
+'.xmm-lamp-sub{text-align:center!important;color:#888!important;font-size:13px!important}\n'
+'.xmm-sub-link{border:0!important;background:transparent!important;color:#7c3aed!important;font-size:13px!important;cursor:pointer!important;padding:2px 6px!important}\n'
+'.xmm-field{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:14px!important;padding:10px 0!important}\n'
+'.xmm-field .fl{font-size:16px!important;font-weight:700!important;color:#2e1065!important}\n'
+'.xmm-field .fn{color:#888!important;font-size:13px!important;margin-top:3px!important;font-weight:400!important}\n'
+'.xmm-main .xmm-switch{width:58px!important;height:32px!important;background:#d9cde9!important}\n'
+'.xmm-main .xmm-switch::after{width:26px!important;height:26px!important;top:3px!important;left:3px!important}\n'
+'.xmm-main .xmm-switch.on{background:#22c55e!important}\n'
+'.xmm-main .xmm-switch.on::after{left:29px!important}\n'
+'.xmm-switch-state{display:none!important}\n'
+'.xmm-main .xmm-runmode-row{display:flex!important;gap:4px!important;background:#fdf4ff!important;border:1.5px solid #f0e2fb!important;border-radius:999px!important;padding:4px!important;margin:0!important}\n'
+'.xmm-main .xmm-runmode-row .xmm-btn{flex:1!important;border:0!important;background:transparent!important;color:#8b7bb8!important;padding:11px!important;font-size:15px!important;box-shadow:none!important}\n'
+'.xmm-main .xmm-tun-select{width:100%!important;height:48px!important}\n'
+'.xmm-speed-row{display:flex!important;align-items:center!important;gap:12px!important}\n'
+'.xmm-speed-half{flex:1!important;display:flex!important;align-items:center!important;gap:12px!important;min-width:0!important}\n'
+'.xmm-speed-half .grow{flex:1!important;min-width:0!important}\n'
+'.xmm-speed-half .sl{font-size:16px!important;font-weight:700!important}\n'
+'.xmm-speed-big{font-size:24px!important;font-weight:800!important;color:#16a34a!important}\n'
+'.xmm-main .xmm-traffic-head{display:flex!important;justify-content:space-between!important;align-items:center!important}\n'
+'.xmm-main .xmm-traffic-title{font-size:16px!important;font-weight:700!important;color:#2e1065!important}\n'
+'.xmm-main .xmm-traffic-pill{background:#f5eafe!important;color:#7c3aed!important;border-radius:999px!important;padding:5px 14px!important;font-size:13px!important;font-weight:700!important}\n'
+'.xmm-traffic-nums{display:flex!important;gap:12px!important;margin:12px 0!important}\n'
+'.xmm-traffic-num{flex:1!important;background:#f6efff!important;border-radius:24px!important;padding:16px 20px!important;min-width:0!important}\n'
+'.xmm-traffic-num small{display:block!important;color:#8b7aa8!important;font-size:13px!important}\n'
+'.xmm-traffic-num b{font-size:32px!important;font-weight:800!important;color:#2e1065!important;white-space:nowrap!important}\n'
+'.xmm-main .xmm-traffic-bar{height:12px!important;border-radius:999px!important;background:#f0e2fb!important;overflow:hidden!important;margin:14px 0 10px!important}\n'
+'.xmm-main .xmm-traffic-fill{height:100%!important;border-radius:999px!important;background:linear-gradient(90deg,#ec4899,#7c3aed)!important}\n'
+'.xmm-main .xmm-traffic-foot{display:flex!important;justify-content:space-between!important;color:#8b7aa8!important;font-size:13px!important}\n'
+'.xmm-main .xmm-traffic-note{color:#888!important;font-size:13px!important;margin-top:8px!important}\n'
+'.xmm-main .xmm-runinfo-head{display:block!important;margin:0 0 12px!important}\n'
+'.xmm-main .xmm-runinfo-ico,.xmm-main .xmm-runinfo-sub,.xmm-main .xmm-runinfo-head .xmm-runinfo-pill{display:none!important}\n'
+'.xmm-main .xmm-runinfo-title{font-size:16px!important;font-weight:700!important;color:#2e1065!important}\n'
+'.xmm-main .xmm-runinfo-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}\n'
+'.xmm-main .xmm-runinfo-cell{height:46px!important;min-height:46px!important;padding:0 8px!important;border:1.5px solid #f0e2fb!important;background:#fdf4ff!important;border-radius:999px!important;color:#7c3aed!important;font-size:15px!important;font-weight:600!important;gap:6px!important}\n'
+'.xmm-main .xmm-runinfo-dot{display:none!important}\n'
+'.xmm-main .xmm-runinfo-k{color:#7c3aed!important;font-size:15px!important}\n'
+'.xmm-main .xmm-bottom-actions{display:flex!important;gap:10px!important}\n'
+'.xmm-main .xmm-bottom-actions>*{flex:1!important;min-width:0!important}\n'
+'.xmm-main .xmm-bottom-actions .xmm-btn{width:100%!important;height:50px!important}\n'
+'.xmm-main .xmm-bottom-note{text-align:center!important;color:#888!important;font-size:13px!important;margin-top:8px!important}\n'
+'.xmm-main .xmm-modules>.xmm-white.xmm-row{display:flex!important;flex-direction:row!important;align-items:center!important;gap:16px!important}\n'
+'.xmm-main .xmm-modules>.xmm-white .xmm-btn{width:auto!important;min-width:180px!important;justify-content:center!important;text-align:center!important}\n'
+'.xmm-main [data-xmm-drag-id="version"]{flex-direction:column!important;align-items:stretch!important}\n'
+'.xmm-main [data-xmm-drag-id="version"] .xmm-btn{width:100%!important;min-height:52px!important}\n'
+'.xmm-main .cbi-tabmenu{display:flex!important;gap:4px!important;background:#fdf4ff!important;border:1.5px solid #f0e2fb!important;border-radius:999px!important;padding:4px!important;margin:0 0 8px!important;list-style:none!important}\n'
+'.xmm-main .cbi-tabmenu>li{flex:1!important;margin:0!important;min-width:0!important}\n'
+'.xmm-main .cbi-tabmenu>li>a{display:block!important;text-align:center!important;padding:11px 6px!important;border-radius:999px!important;background:transparent!important;border:0!important;color:#8b7bb8!important;font-size:15px!important;font-weight:400!important;text-decoration:none!important;white-space:nowrap!important;overflow:hidden!important}\n'
+'.xmm-main .cbi-tabmenu>li.cbi-tab>a,.xmm-main .cbi-tabmenu>li.active>a{background:linear-gradient(90deg,#ec4899,#7c3aed)!important;color:#fff!important;font-weight:700!important}\n'
+'.xmm-main div[data-tab]{display:block!important}\n'
+'.xmm-main div[data-tab][hidden],.xmm-main div[data-tab].hidden{display:none!important}\n'
+'.xmm-main .cbi-value{display:flex!important;align-items:center!important;gap:16px!important;padding:10px 0!important;margin:0!important;background:transparent!important;border:0!important;border-bottom:1px solid #f6f0ff!important;border-radius:0!important}\n'
+'.xmm-main .cbi-value:last-child{border-bottom:0!important}\n'
+'.xmm-main .cbi-value-title{flex:0 0 230px!important;width:230px!important;font-size:16px!important;font-weight:700!important;color:#2e1065!important;text-align:left!important;padding:0!important}\n'
+'.xmm-main .cbi-value-field{flex:1!important;min-width:0!important;text-align:left!important}\n'
+'.xmm-main .cbi-value-field select,.xmm-main .cbi-value-field input{width:100%!important;max-width:560px!important}\n'
+'.xmm-main .cbi-value-description{font-size:14px!important;color:#888!important;margin-top:6px!important}\n'
+'.xmm-main .cbi-page-actions{display:flex!important;gap:10px!important;flex-wrap:wrap!important;justify-content:flex-end!important;margin-top:16px!important}\n'
+'.xmm-main .cbi-page-actions>*{flex:1 1 180px!important;min-height:50px!important;border-radius:999px!important;font-size:16px!important;font-weight:700!important}\n'
+'.xmm-main .xmm-editor-card{background:#fff!important;border:1px solid #f0e2fb!important;border-radius:22px!important;padding:18px 20px!important;box-shadow:0 6px 24px rgba(124,58,237,.07)!important}\n'
+'.xmm-main .xmm-editor-card textarea{background:#2b1454!important;color:#d8c8ff!important;border-radius:20px!important;padding:18px!important;border:0!important}\n'
+'.xmm-main .xmm-log-card pre,.xmm-main pre.xmm-dark{background:#2b1454!important;color:#d8c8ff!important;border-radius:20px!important;padding:18px!important}\n'
+'.xmm-main .xmm-editor-actions{display:flex!important;gap:10px!important;flex-wrap:wrap!important}\n'
+'.xmm-main .xmm-editor-actions .xmm-btn{flex:1 1 200px!important;min-height:50px!important}\n'
+'.xmm-main .xmm-lan-save{width:100%!important;min-height:52px!important}\n'
+'.xmm-main .xmm-lan-row{display:flex!important;gap:10px!important;align-items:center!important;padding:10px 0!important;border-bottom:1px solid #f6f0ff!important}\n'
+'@media(max-width:900px){.xmm-page.xmm-mac-layout{grid-template-columns:176px minmax(0,1fr)!important}.xmm-traffic-num b{font-size:24px!important}}\n'
+'@media(max-width:760px){.xmm-upd-row{gap:7px!important}.xmm-upd-row>*{padding-left:5px!important;padding-right:5px!important;font-size:14px!important}.xmm-main .cbi-value{flex-wrap:wrap!important}.xmm-main .cbi-value-title{flex:1 1 100%!important;width:auto!important}.xmm-main .xmm-modules>.xmm-white.xmm-row{flex-wrap:wrap!important}.xmm-main .xmm-modules>.xmm-white .xmm-btn{width:100%!important}}\n'
+'@media(max-width:560px){.xmm-page.xmm-mac-layout{grid-template-columns:1fr!important}.xmm-sidebar{padding:18px 14px 14px!important}.xmm-sidebar .xmm-nav{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}.xmm-repo-btn{margin-top:6px!important}.xmm-main{padding:18px 14px 22px!important}.xmm-upd-row{flex-wrap:wrap!important}.xmm-upd-row>*{flex:1 1 44%!important}.xmm-speed-row{flex-direction:column!important;align-items:stretch!important}.xmm-traffic-nums{flex-direction:column!important}.xmm-main .xmm-runinfo-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}.xmm-main .xmm-bottom-actions{flex-direction:column!important}.xmm-main .cbi-tabmenu{flex-wrap:wrap!important;border-radius:24px!important}.xmm-main .cbi-tabmenu>li{flex:1 1 44%!important}}\n';
XMM2_CSS += '\n/* v1.1 修正+手机自适应 */\n'
+'.xmm-draggable{touch-action:pan-y}\n'
+'.xmm-upd-row>*{height:52px!important;display:flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important}\n'
+'.xmm-speed-half{flex:1 1 0!important}\n'
+'@media(max-width:760px){'
+'.xmm-page.xmm-mac-layout{grid-template-columns:1fr!important}'
+'.xmm-sidebar{flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;padding:14px!important;gap:10px!important}'
+'.xmm-sidebar .xmm-hero2{flex-direction:row!important;width:auto!important;padding:0!important;gap:10px!important;text-align:left!important}'
+'.xmm-sidebar .xmm-hero2 img{width:44px!important;height:44px!important}'
+'.xmm-sidebar .xmm-hero2 .t{font-size:20px!important}'
+'.xmm-sidebar .xmm-hero2 .s{padding-bottom:0!important}'
+'.xmm-repo-btn{margin:0 0 0 auto!important;width:auto!important;padding:10px 20px!important;min-height:44px!important}'
+'.xmm-sidebar .xmm-nav{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;width:100%!important;order:3!important}'
+'.xmm-sidebar .xmm-nav a{min-height:46px!important;padding:10px 4px!important;font-size:15px!important}'
+'.xmm-main{padding:16px 14px 22px!important;gap:14px!important}'
+'.xmm-main>.xmm-modules,.xmm-main>.xmm-home-modules{gap:14px!important}'
+'.xmm-main .xmm-white,.xmm-main .xmm-card,.xmm-main .xmm-traffic,.xmm-main .xmm-runinfo,.xmm-main .cbi-section{padding:16px!important}'
+'.xmm-upd-row{flex-wrap:wrap!important}'
+'.xmm-upd-row>*{flex:1 1 44%!important;font-size:15px!important}'
+'.xmm-main .xmm-runinfo-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}'
+'.xmm-traffic-num{padding:14px!important}'
+'.xmm-traffic-num b{font-size:24px!important}'
+'.xmm-speed-row{flex-direction:column!important;align-items:stretch!important;gap:16px!important}'
+'.xmm-main .xmm-modules>.xmm-white.xmm-row{flex-wrap:wrap!important}'
+'.xmm-main .xmm-modules>.xmm-white .xmm-btn{width:100%!important;min-height:50px!important}'
+'.xmm-main .cbi-tabmenu{flex-wrap:wrap!important;border-radius:24px!important}'
+'.xmm-main .cbi-tabmenu>li{flex:1 1 44%!important}'
+'.xmm-main .cbi-value{flex-wrap:wrap!important;gap:6px!important}'
+'.xmm-main .cbi-value-title{flex:1 1 100%!important;width:auto!important}'
+'.xmm-main .cbi-value-field{flex:1 1 100%!important}'
+'.xmm-main .cbi-value-field select,.xmm-main .cbi-value-field input{max-width:none!important}'
+'.xmm-main .xmm-editor-toolbar{flex-wrap:wrap!important}'
+'.xmm-main .xmm-editor-toolbar select{flex:1 1 100%!important}'
+'.xmm-main .xmm-log-toolbar{flex-wrap:wrap!important}'
+'.xmm-main .xmm-log-toolbar .xmm-btn{flex:1 1 30%!important;min-width:0!important}'
+'.xmm-main .xmm-lan-row{flex-wrap:wrap!important}'
+'.xmm-main .xmm-lan-row select{flex:3 1 55%!important;min-width:0!important}'
+'.xmm-main .xmm-lan-row input{flex:2 1 35%!important;min-width:0!important}'
+'.xmm-main .xmm-bottom-actions{flex-direction:column!important}'
+'.xmm-field{gap:10px!important}'
+'}'
+'@media(max-width:420px){.xmm-traffic-nums{flex-direction:column!important}.xmm-main .xmm-runmode-row .xmm-btn{font-size:14px!important;padding:10px 4px!important}}\n';
XMM2_CSS += '.xmm-main .rt{background:transparent!important;border:0!important;padding:0!important;box-shadow:none!important}'
+'.xmm-main .rs{background:transparent!important;border:0!important;padding:0!important}'
+'.xmm-main .xmm-modules>[data-xmm-drag-id="version"]{flex-direction:column!important;align-items:stretch!important}'
+'.xmm-main .xmm-runmode-row .xmm-btn.cur{background:linear-gradient(90deg,#ec4899,#7c3aed)!important;color:#fff!important;font-weight:700!important}'
+'.xmm-upd-row a.xmm-btn{display:flex!important;align-items:center!important;justify-content:center!important;height:52px!important;background:linear-gradient(90deg,#ec4899,#7c3aed)!important;border-radius:999px!important;color:#fff!important}';
XMM2_CSS += '.xmm-main label.cbi-value-title{flex:0 0 230px!important;width:230px!important}'
+'.xmm-main .cbi-value-description{background:transparent!important;border:0!important;padding:0!important}'
+'.xmm-main .cbi-value-field{text-align:left!important}'
+'.xmm-main .rt::before{content:none!important;display:none!important}'
+'.xmm-main .xmm-editor-card textarea{color:#d8c8ff!important}'
+'@media(max-width:760px){.xmm-main label.cbi-value-title{flex:1 1 100%!important;width:auto!important}}';
XMM2_CSS+='.xmm-page.xmm-dark-theme{background:linear-gradient(145deg,#1e1033,#2b1454)!important}.xmm-dark-theme .xmm-main .xmm-white,.xmm-dark-theme .xmm-main .xmm-card,.xmm-dark-theme .xmm-main .xmm-traffic,.xmm-dark-theme .xmm-main .xmm-runinfo,.xmm-dark-theme .xmm-main .cbi-section{background:#2e1a52!important;color:#ede9fe!important;border-color:#4c2a85!important}.xmm-dark-theme .xmm-main h3,.xmm-dark-theme .xmm-main .rt,.xmm-dark-theme .xmm-main .fl,.xmm-dark-theme .xmm-main .cbi-value-title,.xmm-dark-theme .xmm-lamp-text,.xmm-dark-theme .xmm-traffic-num b{color:#ede9fe!important}.xmm-dark-theme .xmm-traffic-num{background:#3b2270!important}.xmm-dark-theme .xmm-main select,.xmm-dark-theme .xmm-main input{background:#241243!important;color:#ede9fe!important;border-color:#4c2a85!important}';
function xmmMacShell(page, active, title, subtitle) {
	if (!page || page._xmmMacShell) return page;
	page._xmmMacShell = true;
	var hero = page.querySelector('.xmm-hero2');
	var nav = page.querySelector('.xmm-nav');
	var styles = Array.prototype.slice.call(page.children).filter(function(el) { return el.tagName === 'STYLE'; });
	styles.forEach(function(el) { el.parentNode.removeChild(el); });
	if (hero) {
		hero.removeAttribute('data-xmm-drag-id');
		var sub = hero.querySelector('.s');
		if (sub) sub.textContent = _('路由器版 v1.4');
		if (hero.parentNode) hero.parentNode.removeChild(hero);
	}
	if (nav) {
		nav.removeAttribute('data-xmm-drag-id');
		if (nav.parentNode) nav.parentNode.removeChild(nav);
		xmmMakeDraggable(nav, 'mac11-nav', [ 'status', 'update', 'settings', 'editor', 'lan', 'log' ]);
	}
	var main = E('main', { 'class': 'xmm-main' }, [
		E('div', { 'class': 'xmm-page-head' }, [
			E('h1', {}, [ _(title) ]),
			E('div', { 'class': 'xmm-page-sub' }, [ _(subtitle) ])
		])
	]);
	Array.prototype.slice.call(page.children).forEach(function(el) { main.appendChild(el); });
	var repo = E('a', {
		'class': 'xmm-repo-btn',
		'href': 'https://github.com/wuyaohu806/xiaomaomi-router',
		'target': '_blank', 'rel': 'noopener noreferrer'
	}, [ _('仓库地址') ]);
	var sideChildren = [];
	if (hero) sideChildren.push(hero);
	if (nav) sideChildren.push(nav);
	sideChildren.push(repo);
	var sidebar = E('aside', { 'class': 'xmm-sidebar' }, sideChildren);
	page.innerHTML = '';
	styles.forEach(function(el) { page.appendChild(el); });
	page.classList.add('xmm-mac-layout');
	try { if (window.localStorage.getItem('xiaomaomi-ui-theme') === 'dark') page.classList.add('xmm-dark-theme'); } catch (e) {}
	page.appendChild(sidebar);
	page.appendChild(main);
	xmmMakeDraggable(sidebar, 'mac11-sidebar-' + active, [ 'hero', 'nav', 'repo' ].slice(0, sideChildren.length));
	Array.prototype.forEach.call(main.children, function(el, i) {
		if (!el.getAttribute('data-xmm-drag-id'))
			el.setAttribute('data-xmm-drag-id', i === 0 ? 'page-head' : ('mac-module-' + i));
	});
	xmmMakeDraggable(main, 'mac11-main-' + active, null);
	/* v1.1 每张卡内层模块也可任意拖：给未绑定的卡片直接子模块补拖动，
	   已有拖动 id 不覆盖；输入框/选择框/文本区起手仍不拖。 */
	Array.prototype.forEach.call(main.querySelectorAll('.xmm-editor-actions,.xmm-traffic-nums,.xmm-speed-row,.xmm-upd-row,.xmm-bottom-actions,.xmm-runmode-row,.xmm-runinfo-grid,.xmm-power-inner'), function(card, ci) {
		if (card._xmmDragBound) return;
		Array.prototype.forEach.call(card.children, function(el, i) {
			if (!el.getAttribute('data-xmm-drag-id'))
				el.setAttribute('data-xmm-drag-id', 'inner-' + ci + '-' + i);
		});
		xmmMakeDraggable(card, 'mac11-inner-' + active + '-' + ci, null);
	});
	return page;
}

return view.extend({
	load: function() {
		return Promise.all([
			uci.load('xiaomaomi'),
			fs.exec('/usr/libexec/xiaomaomi-lan-devices').then(function(res) {
				return (res.stdout || '').split('\n').filter(function(l) { return l.trim(); }).map(function(l) {
					var p = l.split('|');
					return { ip: p[0] || '', mac: p[1] || '', name: p[2] || '' };
				}).filter(function(d) { return d.ip; });
			}).catch(function() { return []; })
		]);
	},

	render: function(data) {
		var devices = data[1] || [];
		var cur = uci.get('xiaomaomi', 'main', 'lan_bypass_devices');
		var values = [];
		if (Array.isArray(cur)) values = cur.slice();
		else if (typeof cur === 'string' && cur.trim()) values = cur.split(/[\s,;]+/).filter(Boolean);
		// 备注名与设备一一对应存 lan_bypass_names；空备注存 '-' 占位，回显时还原为空
		var curNames = uci.get('xiaomaomi', 'main', 'lan_bypass_names');
		var names = [];
		if (Array.isArray(curNames)) names = curNames.slice();
		else if (typeof curNames === 'string' && curNames.trim()) names = [ curNames ];
		names = names.map(function(n) { return (n === '-') ? '' : n; });

		var rowsBox = E('div', {});
		var msg = E('div', { 'style': 'margin-top:12px;color:#8a84a3' }, [ '' ]);

		function makeRow(val, name) {
			var known = devices.some(function(d) { return d.ip === val; });
			var sel = E('select', { 'style': 'flex:1.5 1 0;min-width:0;max-width:100%;border:1.5px solid #e9d5ff;border-radius:12px;padding:10px 14px;background:#fff;color:#2e2a3d;font-size:16px;min-height:44px;box-sizing:border-box' },
				[ E('option', { 'value': '' }, [ _('请选择设备…') ]) ]
				.concat(devices.map(function(d) {
					var label = (d.name ? d.name + ' · ' : '') + d.ip + (d.mac ? ' (' + d.mac + ')' : '');
					return E('option', { 'value': d.ip }, [ label ]);
				}))
				.concat([ E('option', { 'value': '__manual__' }, [ _('手动输入 IP / 网段 / MAC…') ]) ]));
			var inp = E('input', { 'type': 'text', 'placeholder': '10.0.0.50', 'style': 'flex:1.5 1 0;min-width:0;max-width:100%;border:1.5px solid #e9d5ff;border-radius:12px;padding:10px 14px;background:#fff;color:#2e2a3d;font-size:16px;min-height:44px;box-sizing:border-box' });
			var nameInp = E('input', { 'type': 'text', 'placeholder': _('备注名字，如：客厅电视'), 'value': name || '', 'style': 'flex:1 1 0;min-width:0;max-width:100%;border:1.5px solid #e9d5ff;border-radius:12px;padding:10px 14px;background:#fff;color:#2e2a3d;font-size:16px;min-height:44px;box-sizing:border-box' });
			if (val && known) { sel.value = val; inp.style.display = 'none'; }
			else if (val) { sel.value = '__manual__'; inp.value = val; }
			else { inp.style.display = 'none'; }
			sel.addEventListener('change', function() {
				inp.style.display = (sel.value === '__manual__') ? '' : 'none';
				if (sel.value === '__manual__') inp.focus();
			});
			var row = E('div', { 'class': 'xmm-lan-row', 'style': 'display:flex;gap:12px;align-items:center;margin:0 0 14px;flex-wrap:wrap' }, [
				sel, inp, nameInp,
				E('button', { 'class': 'xmm-btn xmm-line', 'style': 'padding:12px 20px;min-height:44px;font-size:16px;flex:none;white-space:nowrap', 'click': function() { row.parentNode.removeChild(row); } }, [ _('删除') ])
			]);
			row._get = function() { return { val: (sel.value === '__manual__' ? inp.value : sel.value).trim(), name: nameInp.value.trim() }; };
			return row;
		}

		if (values.length) values.forEach(function(v, i) { rowsBox.appendChild(makeRow(v, names[i] || '')); });
		else rowsBox.appendChild(makeRow(''));
		function refreshRowDrag() {
			Array.prototype.forEach.call(rowsBox.children, function(row, i) {
				if (!row.getAttribute('data-xmm-drag-id'))
					row.setAttribute('data-xmm-drag-id', 'lan-row-' + Date.now() + '-' + i + '-' + Math.random().toString(36).slice(2, 7));
			});
			xmmMakeDraggable(rowsBox, 'mac11-lan-rows', null);
		}
		refreshRowDrag();

		var saveBtn = E('button', { 'class': 'xmm-btn xmm-grad xmm-lan-save', 'click': function() {
			var vals = [], saveNames = [], badVal = '';
			rowsBox.querySelectorAll('.xmm-lan-row').forEach(function(r) {
				var v = r._get().val;
				if (v && !/^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/.test(v) && !/^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/.test(v) && !/^[0-9A-Fa-f:]+(\/\d{1,3})?$/.test(v)) badVal = v;
			});
			if (badVal) { msg.textContent = _('保存失败：「') + badVal + _('」不是合法的 IP / 网段 / MAC，请改好再保存。'); return; }
			rowsBox.querySelectorAll('.xmm-lan-row').forEach(function(r) {
				var item = r._get();
				if (item.val && vals.indexOf(item.val) < 0) { vals.push(item.val); saveNames.push(item.name || '-'); }
			});
			saveBtn.disabled = true;
			msg.textContent = _('保存中…');
			if (vals.length) {
				uci.set('xiaomaomi', 'main', 'lan_bypass_devices', vals);
				uci.set('xiaomaomi', 'main', 'lan_bypass_names', saveNames);
			} else {
				uci.unset('xiaomaomi', 'main', 'lan_bypass_devices');
				uci.unset('xiaomaomi', 'main', 'lan_bypass_names');
			}
			uci.save().then(function() {
				return fs.exec('/etc/init.d/xiaomaomi', [ 'reload' ]);
			}).then(function(res) {
				if (res && res.code) throw new Error(_('名单已保存，但应用（reload）失败：') + String(res.stderr || res.stdout || '').trim());
				msg.textContent = vals.length
					? _('已保存：') + vals.map(function(v, i) { return (saveNames[i] && saveNames[i] !== '-') ? saveNames[i] + '（' + v + '）' : v; }).join('、') + _('，这些设备不走代理、直接走宽带。')
					: _('已保存：没有排除任何设备，全部按规则走。');
				saveBtn.disabled = false;
			}).catch(function(err) {
				msg.textContent = _('保存失败：') + err.message;
				saveBtn.disabled = false;
			});
		} }, [ _('保存并应用') ]);

		return xmmMacShell(E('div', { 'class': 'xmm-page' }, [
			xmmStyle2(), E('style', {}, [ '@media(max-width:560px){.xmm-lan-row select,.xmm-lan-row input{flex:1 1 42%!important;font-size:14px!important;padding:10px!important}}' ]),
			xmmHero2(_('局域代理 不走代理的设备')),
			xmmNav('lan'),
			E('div', { 'class': 'xmm-white xmm-lan-main' }, [
				E('div', { 'class': 'rt', 'style': 'font-size:19px;font-weight:700' }, [ _('不走代理的设备') ]),
				E('div', { 'class': 'rs', 'style': 'color:#8a84a3;margin:4px 0 16px' },
					[ _('选中的设备不走代理、直接走宽带。一行一个设备，点加号添加；下拉里是在线设备，也可以手动输入 IP / 网段 / MAC；后边的框可以给设备写备注名字。仅内核+控制面板模式生效，仅开内核模式按配置文件。') ]),
				rowsBox,
				E('div', { 'style': 'display:flex;gap:12px;flex-wrap:wrap;margin-top:4px;align-items:center;width:100%' }, [
					E('button', { 'class': 'xmm-btn xmm-line', 'style': 'flex:1 1 220px;min-height:52px', 'click': function() { rowsBox.appendChild(makeRow('')); refreshRowDrag(); } }, [ _('＋ 添加设备') ])
				]),
				msg
			]),
			E('div', { 'class': 'xmm-white' }, [
				E('div', { 'class': 'rt' }, [ _('选择框与备注框') ]),
				E('div', { 'class': 'rs' }, [ _('选择框长一点，备注框短一点，比例约 6:4；手动 IP / 网段 / MAC 保留。') ])
			]),
		]), 'lan', '局域代理', '选择不走代理、直接走宽带的设备');
	},
	handleSaveApply: null,
	handleSave: null,
	handleReset: null
});
