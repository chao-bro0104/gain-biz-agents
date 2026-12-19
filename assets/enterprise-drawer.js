/* 超哥 GAIN 企业经营智能体矩阵 · 企业实装版（I→N）样板间抽屉 & 单表异常红灯动态提示条
 * 纯原生离线运行 · 零外部依赖 · 仅展示 G+A 到 I+N 能力落差，不含 I+N 施工代码
 */
(function () {
  'use strict';
  if (window.__CG_ENTERPRISE_LOADED__) return;
  window.__CG_ENTERPRISE_LOADED__ = true;

  const ROOMS = [
    {
      id: 'room-01',
      num: '01',
      badge: '企业实装',
      title: '多源脏表自动清洗与日更同步',
      shortTitle: '多源脏表日更',
      pain: '告别每周手工拼 4 个后台 Excel，跨月退货、平台扣点与返利口径自动核平',
      codeword: '体检复核',
      ctaText: '带自家数据现状找超哥核对 ↗',
      memoPrompt: '我想核对自家多平台/多张业务表口径怎么统一，避免单表算错真实毛利和跨月退货。',
      brake: '单机版适合 3 分钟看清漏洞，但每天手工导 CSV 坚持不过两周。',
      anchors: [
        { k: '档案抢救实绩', v: '曾抢救近 2,000 条误删档案' },
        { k: '历史错账核平', v: '核平数千份历史错填合同' },
        { k: '业财对账目标', v: '唯一主键宽表 · 0 误差利润桥' }
      ],
      previewHtml: `
        <div class="cged-flow">
          <div class="cged-flow-col">
            <div class="cged-flow-k">原始 4 份乱表（常见现状）</div>
            <div class="cged-chip-list">
              <span>电商/团购后台结算表</span>
              <span>收银 POS / ERP 流水</span>
              <span>退换货与售后补差表</span>
              <span>财务手工返利/账期表</span>
            </div>
          </div>
          <div class="cged-flow-arrow" aria-hidden="true">→</div>
          <div class="cged-flow-col is-mid">
            <div class="cged-flow-k">统一主键宽表（日更校验）</div>
            <ul class="cged-mini-ul">
              <li>剥离订单×SKU 多行重复加总</li>
              <li>跨月退货冲减自动回溯原单</li>
              <li>直营 / 加盟与渠道扣点分账核算</li>
            </ul>
          </div>
          <div class="cged-flow-arrow" aria-hidden="true">→</div>
          <div class="cged-flow-col is-out">
            <div class="cged-flow-k">0 误差利润桥（每日 8:00）</div>
            <div class="cged-bridge">
              <div><span>牌面 GMV</span><b>100%</b></div>
              <div><span>扣退货与隐形扣点</span><b class="is-neg">−21.4%</b></div>
              <div><span>扣履约与投流实耗</span><b class="is-neg">−58.2%</b></div>
              <div class="is-total"><span>真实贡献毛利</span><b>20.4%</b></div>
            </div>
          </div>
        </div>`
    },
    {
      id: 'room-02',
      num: '02',
      badge: '企业实装',
      title: '飞书轻中台 × 老板早报红绿灯',
      shortTitle: '飞书轻中台早报',
      pain: '每天早 8 点手机飞书直出异常红卡，一线员工在轻量桌面端 ≤3 步处理即回写',
      codeword: '企业落地',
      ctaText: '看我司适合哪种轻中台方案 ↗',
      memoPrompt: '我想了解怎么在不推翻现有 ERP 的前提下，用飞书多维表格轻中台搭老板早报红绿灯和一线 ≤3 步工作台。',
      brake: '不推翻现有 ERP，用飞书多维表格免运维云存 + 本地轻客户端，把几十万 BI 门槛打下来。',
      anchors: [
        { k: '一线防弃用线', v: '日常操作严格压到 ≤ 3 步' },
        { k: '架构轻量化', v: '零重型服务器运维成本' },
        { k: '早报触达节奏', v: '每日 08:00 自动分诊推送' }
      ],
      previewHtml: `
        <div class="cged-cards">
          <div class="cged-lark is-black">
            <div class="cged-lark-hd"><span>黑卡 · 审批强拦截</span><time>今日 08:02</time></div>
            <strong>大客异常降价审批</strong>
            <p>某华南客户框架单申请让价 14% 且账期拉长至 90 天，已触及底线毛利红线，系统已自动锁停，待老板 1 步确认。</p>
          </div>
          <div class="cged-lark is-red">
            <div class="cged-lark-hd"><span>红卡 · 经营异常预警</span><time>今日 08:00</time></div>
            <strong>某门店加权实收率跌破 65%</strong>
            <p>连续 7 日较基准下滑 9.4 个点，三段归因锁定「深折团购占比暴涨」，已附店长整改清单供督导 2 步下发。</p>
          </div>
          <div class="cged-lark is-green">
            <div class="cged-lark-hd"><span>绿卡 · 例行自动巡检</span><time>昨日 19:15</time></div>
            <strong>300+ 店经营周报 1 小时派发完成</strong>
            <p>核销、差评与异常订单全部按统一口径核平并自动回写门店档案，常规项免人工复制粘贴。</p>
          </div>
        </div>`
    },
    {
      id: 'room-03',
      num: '03',
      badge: '企业实装',
      title: '销冠 .md 规则库与物理防呆护栏',
      shortTitle: '规则库与防呆',
      pain: '把头部 20% 老师傅的经验拆成规则库，写死改价、退费、解约的强制人工红线',
      codeword: '企业落地',
      ctaText: '咨询销冠经验固化与防呆设计 ↗',
      memoPrompt: '我想把销冠/老员工的判断经验沉淀成独立规则库，并加上售价、退费、解约的人工防呆红线。',
      brake: '效率提高但错误也多了，那叫灾难。先立标准，再给 AI 关进制度笼子。',
      anchors: [
        { k: '规则解耦维护', v: '换政策只改 .md，无需改代码' },
        { k: '岗位私教复盘', v: '10 分制带原话逐句批改' },
        { k: '物理只读护栏', v: '4 类高危动作 0 越权执行' }
      ],
      previewHtml: `
        <div class="cged-guard">
          <div class="cged-guard-layer">
            <div class="cged-guard-tag">规则层（独立 .md 标准库）</div>
            <p>从 20+ 条真实成交与丢单录音、历史错单台账中提炼本行业专属扣分尺、阶梯底价与异议接招标准。</p>
          </div>
          <div class="cged-guard-layer">
            <div class="cged-guard-tag">私教层（10 分制 AI 岗位复盘）</div>
            <p>自动定位掉单原话、标红违规承诺、给出销冠级大白话改写，让普通员工稳定跑出 85% 销冠水准。</p>
          </div>
          <div class="cged-guard-redlines">
            <div class="cged-guard-tag is-red">4 条物理只读红线（强制拦截交由真人审批）</div>
            <div class="cged-rl-grid">
              <div><b>售价 / 改价</b><span>只读测算，禁自动改价</span></div>
              <div><b>库存 / 调拨</b><span>出建议单，禁自动扣库</span></div>
              <div><b>客户退费</b><span>0.1 秒标红转主管接管</span></div>
              <div><b>合同解约</b><span>硬拦截，禁 AI 越权回复</span></div>
            </div>
          </div>
        </div>`
    },
    {
      id: 'room-04',
      num: '04',
      badge: '企业实装',
      title: '一动一静双 AI 数字员工巡检',
      shortTitle: '双 AI 数字员工',
      pain: '1 个 AI 专员群内实时接单回图 + 1 个 AI 监控专员主动揪出业绩下滑苗头',
      codeword: '企业落地',
      ctaText: '预约 15 分钟业务场景评估 ↗',
      memoPrompt: '我想评估我司最适合先切入哪个 2–6 周可验证增收的场景，看看能否跑通 80 分人机协同与数字员工巡检。',
      brake: '不是盲目追求全自动，而是真人优先退避 + 操作回读核验的 80 分人机协同。',
      anchors: [
        { k: '单机日处理量', v: '自动回评 200 → 600 家' },
        { k: '一线人效释放', v: '运营有效黄金工时翻倍' },
        { k: '已结项实盘', v: '3 个月老板口述认账增收 40 万*' }
      ],
      previewHtml: `
        <div class="cged-dual">
          <div class="cged-dual-box">
            <div class="cged-dual-role">动 · AI 运营专员（群内实时接单）</div>
            <ul>
              <li>常规好评回复、换季改名与定时动态自动执行</li>
              <li>检测到真人发言立即优先退避，绝不抢话乱回</li>
              <li>每次执行后回读核验结果，如实回报真实状态</li>
            </ul>
          </div>
          <div class="cged-dual-box">
            <div class="cged-dual-role">静 · AI 监控专员（主动巡检防掉量）</div>
            <ul>
              <li>盯紧未回复、未落地、未确认、长沉寂 4 类隐患</li>
              <li>比客户抱怨早一步亮红灯，主动推送复盘线索</li>
              <li>让骨干人力腾出手深耕头部 20% 高利大客户</li>
            </ul>
          </div>
          <p class="cged-dual-note">* 注：上述增收数字为已结项餐饮代运营实盘老板复盘口述，包含节省人工与新增业绩估算；不同行业须按 GAIN 第一场景三硬条件现场校准。</p>
        </div>`
    }
  ];

  const AGENT_META = {
    '01': { name: '01 广告投流止损', room: 'room-04', focus: '1' },
    '02': { name: '02 销售跟进与话术复盘', room: 'room-03', focus: '2' },
    '03': { name: '03 沉睡老客精准回访', room: 'room-04', focus: '3' },
    '04': { name: '04 商品真毛利与库存现金', room: 'room-01', focus: '4' },
    '05': { name: '05 多门店健康体检', room: 'room-02', focus: '5' },
    '06': { name: '06 产能瓶颈与高利接单', room: 'room-02', focus: '6' },
    '07': { name: '07 大客报价与合同扫雷', room: 'room-03', focus: '7' },
    '08': { name: '08 应收账款穿透与回款追责', room: 'room-01', focus: '8' }
  };

  function privateText(value) {
    return String(value ?? '')
      .replace(/((?:甲方|乙方|丙方|买方|卖方|供应商|客户名称|客户单位|单位名称|公司名称|委托方|受托方|收款方|采购方|服务商)(?:[（(][^（）()\n]{1,12}[）)])?[：:][ \t]*)[^\n，,。;；、：:]{2,70}/g, '$1〔企业已隐去〕')
      .replace(/[\u3400-\u9fffA-Za-z0-9（）()·&-]{2,44}(?:股份有限公司|有限责任公司|有限公司|合伙企业|集团公司|集团|分公司|总公司|工作室|商贸中心|个体工商户|商行)(?:[\u3400-\u9fff]{1,10}分公司)?/g, '〔企业已隐去〕')
      .replace(/\b(?:[A-Za-z0-9&'’-]+[ \t]+){1,9}(?:Co\.?,?[ \t]*Ltd\.?|Limited|Corporation|Corp\.?|LLC|GmbH|Inc\.?|PLC|Ltd\.?)(?![A-Za-z])/gi, '〔企业已隐去〕')
      .replace(/(?<!\d)1[3-9]\d(?:[\s-]?\d{4}){2}(?!\d)/g, '〔手机号已隐去〕')
      .replace(/(?<!\d)[1-9]\d{5}(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx](?!\d)/g, '〔证件号已隐去〕')
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '〔邮箱已隐去〕')
      .replace(/(?:〔企业已隐去〕){2,}/g, '〔企业已隐去〕');
  }

  function copyToClipboard(text, cb) {
    const clean = String(text || '').trim();
    if (!clean) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(() => cb && cb(true)).catch(() => fallbackCopy(clean, cb));
    } else {
      fallbackCopy(clean, cb);
    }
  }
  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    if (cb) cb(ok);
  }

  function showMiniToast(msg) {
    let el = document.getElementById('cged-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cged-toast';
      el.className = 'cged-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('is-show'), 3200);
  }

  function injectStyles() {
    if (document.getElementById('cged-styles')) return;
    const style = document.createElement('style');
    style.id = 'cged-styles';
    style.textContent = `
      .cged-badge{display:inline-flex;align-items:center;gap:4px;font:600 11px/1 -apple-system,"PingFang SC",sans-serif;padding:3px 8px;border-radius:999px;background:#fef3c7;color:#92400e;border:1px solid #f59e0b66;letter-spacing:.03em;white-space:nowrap}
      .cged-nav-btn{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:8px;background:#fff8eb;color:#92400e;border:1px solid #eab30877;font:600 12px/1.3 -apple-system,"PingFang SC",sans-serif;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s}
      .cged-nav-btn:hover{background:#fef3c7;border-color:#d97706}
      .cged-nav-btn i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#d97706}
      /* Portal 02.5 Showcase Section */
      .cged-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:15px}
      .cged-card{background:#fffefa;border:1px solid #dfdbd0;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:10px;text-align:left;cursor:pointer;transition:border-color .18s,box-shadow .18s,transform .18s}
      .cged-card:hover{border-color:#d9770699;box-shadow:0 8px 24px #78350f12;transform:translateY(-1px)}
      .cged-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .cged-card-num{font:700 12px/1 "SFMono-Regular",Consolas,monospace;color:#b84821;letter-spacing:.06em}
      .cged-card h3{margin:0;font-family:"Songti SC","STSong","Noto Serif CJK SC",serif;font-size:19px;color:#23221e;line-height:1.38}
      .cged-card p{margin:0;font-size:13.5px;color:#68655d;line-height:1.65}
      .cged-card-foot{margin-top:auto;padding-top:8px;display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:550;color:#92400e;border-top:1px dashed #e7e1d5}
      @media(max-width:760px){.cged-grid{grid-template-columns:1fr}}
      /* Slide-over Editorial Drawer */
      .cged-backdrop{position:fixed;inset:0;z-index:9990;background:rgba(35,34,30,.52);backdrop-filter:blur(4px);opacity:0;visibility:hidden;transition:opacity .22s ease,visibility .22s ease;display:flex;justify-content:flex-end}
      .cged-backdrop.is-open{opacity:1;visibility:visible}
      .cged-drawer{width:min(680px,100vw);height:100dvh;background:#f9f7f1;color:#23221e;box-shadow:-12px 0 42px rgba(28,25,23,.22);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .26s cubic-bezier(.22,1,.36,1);font:14px/1.65 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
      .cged-backdrop.is-open .cged-drawer{transform:translateX(0)}
      .cged-head{padding:16px 24px;border-bottom:1px solid #dfdbd0;background:#fffefa;display:flex;align-items:center;justify-content:space-between;gap:12px;flex:none}
      .cged-head-left{display:flex;align-items:center;gap:10px;min-width:0}
      .cged-head-kicker{font:600 11.5px/1.3 "SFMono-Regular",Consolas,monospace;color:#b84821;letter-spacing:.08em}
      .cged-close{width:34px;height:34px;border-radius:8px;border:1px solid #dfdbd0;background:#fffefa;color:#23221e;font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
      .cged-close:hover{background:#ede9df}
      .cged-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:12px 24px;background:#f4efe6;border-bottom:1px solid #dfdbd0;flex:none}
      .cged-tab{padding:8px 8px;border-radius:9px;border:1px solid transparent;background:transparent;color:#68655d;font-size:12.5px;font-weight:550;cursor:pointer;text-align:center;transition:all .15s;line-height:1.35}
      .cged-tab:hover{background:#fffefa;color:#23221e}
      .cged-tab.is-active{background:#fffefa;color:#92400e;border-color:#eab30899;box-shadow:0 2px 6px rgba(146,64,14,.08)}
      .cged-body{flex:1;overflow-y:auto;padding:16px 22px 18px;display:flex;flex-direction:column;gap:12px}
      .cged-title-block h2{margin:4px 0 4px;font-family:"Songti SC","STSong","Noto Serif CJK SC",serif;font-size:22px;line-height:1.3;color:#23221e}
      .cged-title-block p{margin:0;color:#57534e;font-size:13.5px}
      .cged-anchors{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .cged-anchor{background:#fffefa;border:1px solid #e5dfd3;border-radius:10px;padding:9px 11px}
      .cged-anchor span{display:block;font-size:11.5px;color:#78716c;margin-bottom:2px}
      .cged-anchor strong{display:block;font-size:12.5px;color:#23221e;line-height:1.4}
      .cged-preview{background:#fffefa;border:1px solid #dcd5c8;border-radius:14px;padding:14px 16px}
      .cged-preview-label{font:600 11.5px/1.3 "SFMono-Regular",Consolas,monospace;color:#78716c;letter-spacing:.06em;margin-bottom:10px;display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
      .cged-preview-label>span:last-child{white-space:nowrap;flex-shrink:0}
      .cged-flow{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:10px;align-items:center}
      .cged-flow-col{background:#f9f7f1;border:1px solid #e6dfd3;border-radius:10px;padding:11px;min-width:0}
      .cged-flow-col.is-mid{background:#fffaf0;border-color:#f59e0b66}
      .cged-flow-col.is-out{background:#f2f8f5;border-color:#23624b55}
      .cged-flow-k{font-size:11.5px;font-weight:600;color:#44403c;margin-bottom:7px}
      .cged-flow-arrow{color:#b84821;font-weight:700;font-size:16px}
      .cged-chip-list{display:flex;flex-direction:column;gap:5px}
      .cged-chip-list span{font-size:11.5px;background:#fff;border:1px solid #e5dfd3;padding:4px 7px;border-radius:6px;color:#57534e}
      .cged-mini-ul{margin:0;padding-left:15px;font-size:11.5px;color:#57534e;display:flex;flex-direction:column;gap:5px}
      .cged-bridge{display:flex;flex-direction:column;gap:5px;font-size:11.5px}
      .cged-bridge>div{display:flex;justify-content:space-between;gap:6px;color:#57534e}
      .cged-bridge .is-neg{color:#b84821}
      .cged-bridge .is-total{border-top:1px dashed #23624b66;padding-top:5px;margin-top:2px;color:#23624b;font-weight:700}
      .cged-cards{display:flex;flex-direction:column;gap:8px}
      .cged-lark{border-radius:10px;padding:10px 13px;border:1px solid #e5dfd3;background:#fff}
      .cged-lark.is-black{background:#242720;color:#faf8f2;border-color:#242720}
      .cged-lark.is-black p{color:#d6d3cb}
      .cged-lark.is-red{background:#fdf3ef;border-color:#e6b4a0;border-left:4px solid #b84821}
      .cged-lark.is-green{background:#f2f8f5;border-color:#b7d8c9;border-left:4px solid #23624b}
      .cged-lark-hd{display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;opacity:.85;margin-bottom:4px}
      .cged-lark strong{display:block;font-size:14px;margin-bottom:3px}
      .cged-lark p{margin:0;font-size:12.5px;line-height:1.55;color:#57534e}
      .cged-guard{display:flex;flex-direction:column;gap:10px}
      .cged-guard-layer,.cged-guard-redlines{background:#f9f7f1;border:1px solid #e5dfd3;border-radius:10px;padding:12px}
      .cged-guard-redlines{background:#fdf3ef;border-color:#e6b4a0}
      .cged-guard-tag{font-size:12px;font-weight:700;color:#23221e;margin-bottom:4px}
      .cged-guard-tag.is-red{color:#a83c19;margin-bottom:8px}
      .cged-guard-layer p{margin:0;font-size:12.5px;color:#57534e}
      .cged-rl-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .cged-rl-grid>div{background:#fffefa;border:1px solid #ecd0c3;border-radius:8px;padding:8px 10px}
      .cged-rl-grid b{display:block;font-size:12.5px;color:#a83c19}
      .cged-rl-grid span{font-size:11.5px;color:#68655d}
      .cged-dual{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .cged-dual-box{background:#f9f7f1;border:1px solid #e5dfd3;border-radius:10px;padding:12px}
      .cged-dual-role{font-size:12.5px;font-weight:700;color:#23221e;margin-bottom:7px}
      .cged-dual-box ul{margin:0;padding-left:16px;font-size:12px;color:#57534e;display:flex;flex-direction:column;gap:5px}
      .cged-dual-note{grid-column:1/-1;margin:4px 0 0;font-size:11.5px;color:#78716c;line-height:1.5}
      .cged-brake{background:#f5efe4;border:1px solid #e2d5bf;border-left:3.5px solid #92400e;border-radius:10px;padding:12px 14px}
      .cged-brake b{display:block;font-size:12px;color:#92400e;margin-bottom:3px}
      .cged-brake p{margin:0;font-size:13.5px;color:#292524;font-weight:500}
      .cged-subcopy{background:#fffefa;border:1px solid #dfdbd0;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
      .cged-subcopy label{font-size:12px;font-weight:600;color:#44403c}
      .cged-subcopy textarea{width:100%;min-height:72px;padding:8px 10px;border:1px solid #d9d3c7;border-radius:8px;background:#f9f7f1;font:13px/1.55 -apple-system,"PingFang SC",sans-serif;color:#23221e;resize:vertical}
      .cged-subcopy-acts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
      .cged-btn-sm{padding:7px 12px;border-radius:8px;font-size:12.5px;font-weight:600;cursor:pointer;border:1px solid #dfdbd0;background:#fff;color:#23221e}
      .cged-btn-sm.is-warm{background:#b84821;color:#fff;border-color:#b84821}
      .cged-btn-sm.is-warm:hover{background:#943417}
      .cged-foot{padding:14px 24px;border-top:1px solid #dfdbd0;background:#fffefa;display:flex;align-items:center;justify-content:space-between;gap:14px;flex:none}
      .cged-foot-note{font-size:12px;color:#68655d;line-height:1.45;max-width:54%}
      .cged-foot-cta{padding:11px 16px;border-radius:10px;background:#23221e;color:#fff;font-size:13.5px;font-weight:600;border:none;cursor:pointer;white-space:nowrap;transition:background .15s}
      .cged-foot-cta:hover{background:#433a31}
      @media(max-width:640px){
        .cged-tabs{grid-template-columns:1fr 1fr;padding:10px 14px}
        .cged-body{padding:16px 14px 20px}
        .cged-anchors,.cged-flow,.cged-dual,.cged-rl-grid{grid-template-columns:1fr}
        .cged-flow-arrow{text-align:center;transform:rotate(90deg)}
        .cged-foot{flex-direction:column;align-items:stretch;padding:12px 14px}
        .cged-foot-note{max-width:none}
      }
      /* Agent Dynamic Red-Flag Boundary Bar */
      .cg-anomaly-bar{box-sizing:border-box;width:100%;max-width:min(1180px,100%);margin:14px auto 18px;padding:14px 18px;border-radius:12px;background:#f7f4ec;border:1px solid #e2dacd;border-left:4px solid #9a8d7a;color:#292524;font:13.5px/1.6 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;transition:background .2s,border-color .2s;overflow-wrap:anywhere}
      .cg-anomaly-bar *{box-sizing:border-box}
      .cg-anomaly-bar.is-alert{background:#fdf3ef;border-color:#e6b4a0;border-left-color:#b84821}
      .cg-anomaly-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;min-width:0}
      .cg-anomaly-msg{flex:1 1 220px;min-width:0}
      .cg-anomaly-pill{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:#ebe4d7;color:#57534e;margin-right:7px;vertical-align:1px}
      .cg-anomaly-bar.is-alert .cg-anomaly-pill{background:#b84821;color:#fff}
      .cg-anomaly-acts{display:flex;align-items:center;gap:8px;flex-wrap:wrap;max-width:100%;min-width:0}
      .cg-anomaly-btn{padding:7px 12px;border-radius:8px;font-size:12.5px;font-weight:600;cursor:pointer;border:1px solid #d6c8b8;background:#fffefa;color:#23221e;transition:all .15s;white-space:nowrap;max-width:100%}
      .cg-anomaly-btn:hover{border-color:#b84821;color:#b84821}
      .cg-anomaly-btn.is-primary{background:#b84821;color:#fff;border-color:#b84821}
      .cg-anomaly-btn.is-primary:hover{background:#943417;color:#fff}
      @media(max-width:520px){
        .cg-anomaly-bar{padding:12px 12px;font-size:13px}
        .cg-anomaly-acts{width:100%}
        .cg-anomaly-btn{white-space:normal;text-align:center;width:100%;line-height:1.45;padding:8px 10px}
      }
      .cg-anomaly-editor{margin-top:12px;padding-top:12px;border-top:1px dashed #e2b8a6;display:none;flex-direction:column;gap:8px}
      .cg-anomaly-editor.is-open{display:flex}
      .cg-anomaly-editor textarea{width:100%;min-height:78px;padding:9px 11px;border:1px solid #d9c8be;border-radius:8px;background:#fffefa;font:13px/1.6 -apple-system,"PingFang SC",sans-serif;color:#23221e;resize:vertical}
      .cg-anomaly-ed-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px;color:#68655d}
      .cged-toast{position:fixed;z-index:9999;left:50%;bottom:28px;transform:translateX(-50%) translateY(12px);background:#242720;color:#fff;padding:10px 18px;border-radius:12px;font-size:13.5px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;max-width:90vw;text-align:center}
      .cged-toast.is-show{opacity:1;transform:translateX(-50%) translateY(0)}
    `;
    document.head.appendChild(style);
  }

  let currentRoomId = 'room-01';
  let drawerEl = null;

  function isPortalPage() {
    return !!document.getElementById('consult') && !!document.getElementById('tiles');
  }

  function detectAgentCode() {
    const attr = document.body.getAttribute('data-cg-agent');
    if (attr && AGENT_META[attr]) return attr;
    const badge = document.querySelector('.cg-head .cg-return i');
    if (badge) {
      const code = badge.textContent.trim().padStart(2, '0');
      if (AGENT_META[code]) return code;
    }
    return null;
  }

  function getConsultUrl(room) {
    const agentCode = detectAgentCode();
    const meta = agentCode ? AGENT_META[agentCode] : null;
    const reviewLink = document.querySelector('.cg-head a.cg-review');
    let base = reviewLink ? reviewLink.getAttribute('href') : '../../index.html#consult';
    const hashIdx = base.indexOf('#');
    const pathPart = hashIdx >= 0 ? base.slice(0, hashIdx) : base;
    const sep = pathPart.includes('?') ? '&' : '?';
    const focusParam = meta && !pathPart.includes('focus=') ? 'focus=' + meta.focus + '&' : '';
    return pathPart + sep + focusParam + 'codeword=' + encodeURIComponent(room.codeword) + '&room=' + encodeURIComponent(room.id) + '#consult';
  }

  function renderDrawerContent(roomId) {
    const room = ROOMS.find(r => r.id === roomId) || ROOMS[0];
    currentRoomId = room.id;
    drawerEl.querySelectorAll('.cged-tab').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.room === room.id);
      btn.setAttribute('aria-selected', btn.dataset.room === room.id ? 'true' : 'false');
    });
    const body = drawerEl.querySelector('.cged-body');
    const portal = isPortalPage();
    const agentCode = detectAgentCode();
    const agentPrefix = agentCode && AGENT_META[agentCode] ? '当前刚看：' + AGENT_META[agentCode].name + '。' : '';
    const subMemo = '【暗号：' + room.codeword + '】超哥你好！' + agentPrefix + room.memoPrompt + '（已脱敏，不含公司与客户真实名称）';

    body.innerHTML = `
      <div class="cged-title-block">
        <span class="cged-badge">${room.badge} · I → N 样板间 ${room.num}/04</span>
        <h2>${room.title}</h2>
        <p>${room.pain}</p>
      </div>
      <div class="cged-anchors">
        ${room.anchors.map(a => `<div class="cged-anchor"><span>${a.k}</span><strong>${a.v}</strong></div>`).join('')}
      </div>
      <div class="cged-preview">
        <div class="cged-preview-label"><span>企业实装架构预览（零源码泄露 · 仅展示能力落差）</span><span>GAIN I → N</span></div>
        ${room.previewHtml}
      </div>
      <div class="cged-brake">
        <b>大实话刹车</b>
        <p>${room.brake}</p>
      </div>
      ${portal ? '' : `
      <div class="cged-subcopy">
        <label for="cged-sub-memo">脱敏沟通卡预览（可先编辑再复制 · 加微信 acg0401 备注「${room.codeword}」）</label>
        <textarea id="cged-sub-memo" maxlength="500">${subMemo}</textarea>
        <div class="cged-subcopy-acts">
          <button type="button" class="cged-btn-sm is-warm" id="cged-sub-copy">一键复制沟通卡（微信 acg0401）</button>
          <a class="cged-btn-sm" href="${getConsultUrl(room)}">回门户完整沟通卡 ↗</a>
        </div>
      </div>`}
    `;

    const footBtn = drawerEl.querySelector('.cged-foot-cta');
    footBtn.textContent = portal ? room.ctaText : '带这个问题找超哥复核（微信 acg0401）';
    footBtn.onclick = () => {
      if (portal) {
        closeDrawer();
        if (typeof window.__CG_APPLY_DRAWER_INTENT__ === 'function') {
          window.__CG_APPLY_DRAWER_INTENT__(room);
        } else {
          const consult = document.getElementById('consult');
          if (consult) consult.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        try {
          sessionStorage.setItem('cg-v2-codeword', room.codeword);
          sessionStorage.setItem('cg-v2-drawer-prompt', room.memoPrompt);
        } catch (e) {}
        const target = getConsultUrl(room);
        closeDrawer();
        location.href = target;
      }
    };

    const subCopyBtn = drawerEl.querySelector('#cged-sub-copy');
    if (subCopyBtn) {
      subCopyBtn.onclick = () => {
        const ta = drawerEl.querySelector('#cged-sub-memo');
        const raw = ta.value;
        const clean = privateText(raw);
        if (clean !== raw) {
          ta.value = clean;
          showMiniToast('已自动隐去疑似企业或手机号信息，请检查后再点复制');
          return;
        }
        copyToClipboard(clean, () => showMiniToast('已复制脱敏沟通卡，加微信 acg0401 粘贴发送即可'));
      };
    }
  }

  function ensureDrawer() {
    if (drawerEl) return drawerEl;
    const wrap = document.createElement('div');
    wrap.className = 'cged-backdrop';
    wrap.id = 'cg-enterprise-drawer';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = `
      <div class="cged-drawer" role="dialog" aria-modal="true" aria-label="企业实装版 I到N 样板间抽屉">
        <div class="cged-head">
          <div class="cged-head-left">
            <span class="cged-badge">企业实装</span>
            <span class="cged-head-kicker">GAIN I → N · 4 大样板间</span>
          </div>
          <button type="button" class="cged-close" aria-label="关闭抽屉">×</button>
        </div>
        <div class="cged-tabs" role="tablist">
          ${ROOMS.map(r => `<button type="button" class="cged-tab" role="tab" data-room="${r.id}">${r.num} ${r.shortTitle}</button>`).join('')}
        </div>
        <div class="cged-body"></div>
        <div class="cged-foot">
          <div class="cged-foot-note">沿用同一套 GAIN 口径 · 零推翻现有 ERP · 优先选 2–6 周可验证增收的第一场景</div>
          <button type="button" class="cged-foot-cta">带这个问题找超哥复核（微信 acg0401）</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    drawerEl = wrap;

    wrap.addEventListener('click', e => {
      if (e.target === wrap) closeDrawer();
    });
    wrap.querySelector('.cged-close').addEventListener('click', closeDrawer);
    wrap.querySelectorAll('.cged-tab').forEach(btn => {
      btn.addEventListener('click', () => renderDrawerContent(btn.dataset.room));
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) closeDrawer();
    });
    return wrap;
  }

  function openDrawer(roomId) {
    ensureDrawer();
    renderDrawerContent(roomId || 'room-01');
    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.openEnterpriseDrawer = openDrawer;
  window.closeEnterpriseDrawer = closeDrawer;
  window.__CG_ENTERPRISE_ROOMS__ = ROOMS;

  /* Portal 02.5 Showcase Cards Renderer */
  function initPortalShelf() {
    const mount = document.getElementById('enterpriseCards');
    if (!mount) return;
    mount.className = 'cged-grid';
    mount.innerHTML = ROOMS.map(r => `
      <button type="button" class="cged-card" data-open-room="${r.id}">
        <div class="cged-card-top">
          <span class="cged-card-num">I → N · ${r.num}</span>
          <span class="cged-badge">${r.badge}</span>
        </div>
        <h3>${r.title}</h3>
        <p>${r.pain}</p>
        <div class="cged-card-foot">
          <span>点开看样板间与交付锚点</span>
          <span aria-hidden="true">↗</span>
        </div>
      </button>
    `).join('');
    mount.querySelectorAll('[data-open-room]').forEach(btn => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.openRoom));
    });
  }

  /* Agent Subpage Enhancement: Persistent Header Button + Dynamic Red-Flag Boundary Bar */
  function initAgentEnhancements() {
    const agentCode = detectAgentCode();
    if (!agentCode || isPortalPage()) return;
    const meta = AGENT_META[agentCode];

    // 1. Add persistent amber-gold 「企业实装」 trigger in .cg-head
    const headRight = document.querySelector('.cg-head span');
    if (headRight && !headRight.querySelector('.cged-nav-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cged-nav-btn';
      btn.innerHTML = '<i></i>企业实装';
      btn.title = '查看企业实装版（I→N）4 大样板间';
      btn.onclick = () => openDrawer(meta.room);
      const reviewA = headRight.querySelector('.cg-review');
      if (reviewA) headRight.insertBefore(btn, reviewA);
      else headRight.appendChild(btn);
    }

    // 2. Mount Dynamic Single-Table Anomaly Red-Flag Bar right after hero KPI block
    if (document.getElementById('cg-anomaly-bar')) return;
    const heroAnchor = document.querySelector('section.hero, section.hero-frame, section#sec-hero, section.hero-card, .hero');
    const relatedNav = document.querySelector('nav.cg-related');
    const bar = document.createElement('aside');
    bar.id = 'cg-anomaly-bar';
    bar.className = 'cg-anomaly-bar';
    bar.setAttribute('aria-live', 'polite');
    bar.innerHTML = `
      <div class="cg-anomaly-top">
        <div class="cg-anomaly-msg">
          <span class="cg-anomaly-pill" id="cg-anomaly-pill">口径提醒（G+A 边界）</span>
          <span id="cg-anomaly-text">当前按单表静态口径试算，尚未扣减跨月退货冲减、平台隐形推广费与账期资金成本，真实利润误差通常在 5%–15%。</span>
        </div>
        <div class="cg-anomaly-acts">
          <button type="button" class="cg-anomaly-btn is-primary" id="cg-anomaly-copy-toggle">复制本次脱敏异常摘要，加超哥核对真账口径 ↗</button>
          <button type="button" class="cg-anomaly-btn" id="cg-anomaly-open-drawer">看企业实装版（I→N）↗</button>
        </div>
      </div>
      <div class="cg-anomaly-editor" id="cg-anomaly-editor">
        <textarea id="cg-anomaly-memo" maxlength="500" aria-label="脱敏异常摘要预览，可编辑"></textarea>
        <div class="cg-anomaly-ed-bar">
          <span>已自动过滤疑似公司名与手机号 · 请核对后手动复制，加微信 <b>acg0401</b>（备注「体检复核」）粘贴发送</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="cg-anomaly-btn is-primary" id="cg-anomaly-do-copy">确认复制脱敏摘要</button>
            <a class="cg-anomaly-btn" id="cg-anomaly-go-consult" href="${getConsultUrl(ROOMS.find(r => r.id === meta.room) || ROOMS[0])}">去门户沟通卡编辑 →</a>
          </div>
        </div>
      </div>
    `;

    if (heroAnchor && heroAnchor.parentNode) {
      heroAnchor.parentNode.insertBefore(bar, heroAnchor.nextSibling);
    } else if (relatedNav && relatedNav.parentNode) {
      relatedNav.parentNode.insertBefore(bar, relatedNav);
    } else {
      document.body.appendChild(bar);
    }

    function collectRedFlags() {
      const reasons = [];
      const bodyText = (document.querySelector('main') || document.body).innerText || '';
      const hasCustom = /已导入自有|自有表核对|自定义样本|已加载自有/.test(bodyText);
      if (hasCustom) reasons.push('已导入自有表');

      // Inspect hero KPI values & red/danger badges without altering calculation DOM
      const kpiNodes = document.querySelectorAll('.kpi-plaque__main, .hero-plaque__main, .kpi-cell, .kpi-sub, .vital-card, [id*="kpi"], [id*="Risk"], [id*="Badge"], [id*="verdict"], [class*="danger"], [class*="red"], [class*="alert"], [class*="loss"]');
      const matchedTokens = new Set();
      kpiNodes.forEach(n => {
        if (n.closest('#cg-anomaly-bar') || n.closest('#cg-enterprise-drawer')) return;
        const txt = (n.textContent || '').trim();
        if (!txt || txt.length > 140) return;
        if (/-\s*[¥￥]?\d|−\s*[¥￥]?\d|亏损|负毛利|低于盈亏|赔本|倒贴|断档|红灯|必救|高危|马上停|不建议接|拦截|拒接|逾期|退费风险/.test(txt)) {
          const hit = txt.match(/亏损|负毛利|低于盈亏|赔本|倒贴|断档|红灯|必救|高危|马上停|不建议接|拦截|拒接|逾期|退费风险|[-−]\s*[¥￥]?\d[\d.,]*[%万元]?/);
          if (hit) matchedTokens.add(hit[0]);
        }
      });
      if (matchedTokens.size) {
        reasons.push('检出红灯信号：' + Array.from(matchedTokens).slice(0, 3).join(' / '));
      }
      return { isAlert: reasons.length > 0, reasons };
    }

    function buildSanitizedSummary() {
      const state = collectRedFlags();
      const kpiPieces = [];
      document.querySelectorAll('.kpi-plaque__main, .hero-plaque__main, #kpiRiskScore, #kpiNetVal, #kpiMarginVal, #plaqueMainVal, .plaque-hero-metric').forEach(el => {
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (t && t.length <= 42) kpiPieces.push(t);
      });
      const metricStr = kpiPieces.length ? '当前关键测算值：' + kpiPieces.slice(0, 3).join('｜') + '。' : '';
      const flagStr = state.reasons.length ? state.reasons.join('；') + '。' : '已完成单表试算。';
      const raw = '【暗号：体检复核】超哥你好！我刚在「' + meta.name + '」里做完单表试算（' + flagStr + '）。' + metricStr + '想请你帮我核对一下跨月退货、隐形扣点和真实账期口径，确认第一刀该先改哪。（本摘要已脱敏，不含公司与客户真实名称）';
      return privateText(raw);
    }

    function refreshAnomalyBar() {
      const res = collectRedFlags();
      const pill = document.getElementById('cg-anomaly-pill');
      const txt = document.getElementById('cg-anomaly-text');
      if (!pill || !txt) return;
      if (res.isAlert) {
        bar.classList.add('is-alert');
        pill.textContent = '红灯口径提醒（G+A 边界）';
        txt.textContent = '已触发单表异常信号（' + res.reasons.join(' · ') + '）。当前按单表静态口径试算，尚未扣减跨月退货冲减、平台隐形推广费与账期资金成本，真实利润误差通常在 5%–15%。';
      } else {
        bar.classList.remove('is-alert');
        pill.textContent = '口径提醒（G+A 边界）';
        txt.textContent = '当前按单表静态口径试算，尚未扣减跨月退货冲减、平台隐形推广费与账期资金成本，真实利润误差通常在 5%–15%。';
      }
    }

    document.getElementById('cg-anomaly-open-drawer').onclick = () => openDrawer(meta.room);
    document.getElementById('cg-anomaly-copy-toggle').onclick = () => {
      const ed = document.getElementById('cg-anomaly-editor');
      const ta = document.getElementById('cg-anomaly-memo');
      const openNow = !ed.classList.contains('is-open');
      if (openNow) {
        ta.value = buildSanitizedSummary();
        ed.classList.add('is-open');
        ta.focus();
      } else {
        ed.classList.remove('is-open');
      }
    };
    document.getElementById('cg-anomaly-do-copy').onclick = () => {
      const ta = document.getElementById('cg-anomaly-memo');
      const raw = ta.value;
      const clean = privateText(raw);
      if (clean !== raw) {
        ta.value = clean;
        showMiniToast('已自动隐去疑似企业或手机号信息，请检查后再点复制');
        return;
      }
      try {
        sessionStorage.setItem('cg-v2-codeword', '体检复核');
        sessionStorage.setItem('cg-v2-drawer-prompt', clean);
      } catch (e) {}
      copyToClipboard(clean, () => showMiniToast('已复制脱敏异常摘要，加微信 acg0401（备注「体检复核」）粘贴即可'));
    };

    refreshAnomalyBar();
    let debounceTimer = null;
    const scheduleRefresh = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(refreshAnomalyBar, 180);
    };
    document.addEventListener('input', scheduleRefresh, true);
    document.addEventListener('change', scheduleRefresh, true);
    document.addEventListener('click', e => {
      if (!e.target.closest('#cg-anomaly-bar') && !e.target.closest('#cg-enterprise-drawer')) scheduleRefresh();
    }, true);
    const mo = new MutationObserver(scheduleRefresh);
    const targetNode = document.querySelector('main') || document.body;
    mo.observe(targetNode, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    injectStyles();
    initPortalShelf();
    initAgentEnhancements();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
