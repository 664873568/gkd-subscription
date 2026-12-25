import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jd.jrapp',
  name: '京东金融',
  groups: [
    //省钱中心
    //https://member.jr.jd.com/member/mermberRights/rightsCenter/
    //京豆每日抢
    //https://member.jr.jd.com/member/memberScore/rightsScore/
    {
      key: 0,
      name: '京豆秒杀-京豆每日抢-小金库白条还款券',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.bm.jrv8.JRCustomDyPageActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 500,
          matches: [
            '[getChild(0).text="小金库白条还款券"] +n ViewGroup > @ViewGroup[clickable=true] > ViewGroup > [text="00"] + [text=":"] + [text="00"]',
          ],
        },
        {
          key: 1,
          matches: [
            '[getChild(0).text="小金库白条还款券"] +n ViewGroup > @ViewGroup[clickable=true] > ViewGroup > [text="抢兑"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          matches: ['@ViewGroup[clickable=true] > [text="2京豆兑换"]'],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '@[text="确认兑换"][clickable=true] <n * -n * [text="小金库白条还款券"]',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '京豆秒杀-京豆每日抢-1元白条支付立减券',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.bm.jrv8.JRCustomDyPageActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 500,
          matches: [
            '[getChild(0).text="1元白条支付立减券"] +n ViewGroup > @ViewGroup[clickable=true] > ViewGroup > [text="00"] + [text=":"] + [text="00"]',
          ],
        },
        {
          key: 1,
          matches: [
            '[getChild(0).text="1元白条支付立减券"] +n ViewGroup > @ViewGroup[clickable=true] > ViewGroup > [text="抢兑"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          matches: ['@ViewGroup[clickable=true] > [text="2京豆兑换"]'],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '@[text="确认兑换"][clickable=true] <n * -n * [text="1元白条支付立减券"]',
          ],
        },
      ],
    },
    //通用
    {
      key: 10,
      name: '通用-返回',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '商品详情-点击打开小程序',
          action: 'back',
          actionDelay: 2000,
          matches: [
            'View < WebView < * < [vid="webview"] < [vid="web_all"] <n * @Button[clickable=true] < [vid="common_webview_navbar_left"] + [text="商品详情"]',
          ],
        },
        {
          key: 1,
          name: '正在跳转...',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@Button[clickable=true] < [vid="common_webview_navbar_left"] + [text="正在跳转..."]',
          ],
        },
        {
          key: 2,
          name: '正在跳转......',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[text="正在跳转......"] <n View < WebView < * < [vid="webview"] < [vid="web_all"] <n * @Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
        {
          key: 3,
          name: 'JoyAI对话',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '[text="JoyAI"] < * < [vid="webview"] < [vid="web_all"] <n * @Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
        {
          key: 4,
          action: 'back',
          matches: [
            '@[getChild(0).text="返回上级页面"][clickable=true] - [getChild(0).getChild(1).getChild(0).text="abnormal"]',
          ],
        },
        {
          key: 5,
          name: '京东健康-限时福利',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '[id*="JDHDownloadLark"] < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 6,
          name: '快来下载京东APP-继续逛逛',
          action: 'back',
          matches: [
            '[text="点击极速下载"] - @[text="继续逛逛"][clickable=true] < View -n [text="快来下载京东APP"] < View < View < View <n [id^="bab_aid"] < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [
        20, 23, 27, 30, 33, 35, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140,
        150, 200, 210, 211, 220,
      ],
      key: 11,
      name: '通用-返回-scopeKeys',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.bm.common.container.ui.BaseContainerActivity',
        '.bm.common.web.ui.WebActivity',
        '.bm.common.web.ui.WebFreeSizeActivity',
        '.bm.common.web.ui.landscape.WebLandscapeActivity',
        '.bm.jrv8.JRCustomDyPageActivity',
        '.bm.sh.jm.video.ui.VibratoActivity',
      ],
      rules: [
        {
          key: 0,
          name: '半屏弹窗-×',
          action: 'back',
          matches: [
            '@FrameLayout[clickable=true] < LinearLayout <n RelativeLayout < RelativeLayout < [vid="ll_top_nav_bar"] - [vid="web_all"]',
          ],
          activityIds: ['.bm.common.web.ui.WebFreeSizeActivity'],
        },
        {
          preKeys: [0, 1, 20, 30, 40, 50, 70, 90, 120, 140, 150, 200, 220],
          key: 1,
          name: '返回领奖|返回签到|奖励已到账|浏览完成',
          action: 'back',
          matches: [
            '@[getChild(0).text~="返回领奖|返回签到|奖励已到账|浏览完成"] - * [text~="readMissionDown|ff776b55ee07c915"]',
          ],
          excludeMatches: [
            '@[getChild(0).text="浏览完成"][clickable=false] - [getChild(1).getChild(0).text="ff776b55ee07c915"] < View <n View < WebView < * < [vid="webview"] < [vid="web_all"] <n [vid="web_show_root"] >n @Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
        {
          preKeys: [2, 20, 27, 30, 40, 70],
          key: 2,
          name: '浏览完成-<',
          matches: [
            '@[getChild(0).text="浏览完成"][clickable=false] - [getChild(1).getChild(0).text="ff776b55ee07c915"] < View <n View < WebView < * < [vid="webview"] < [vid="web_all"] <n [vid="web_show_root"] >n @Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
        {
          preKeys: [3, 20, 30, 35, 40, 70, 120, 200],
          key: 3,
          name: '返回领奖|返回签到|返回「打卡拿好礼」|继续做任务|继续浏览页面',
          action: 'back',
          matches: [
            'ViewGroup - ImageView -(3-n) ViewGroup > @[text="返回领奖" || text="返回签到" || text="返回「打卡拿好礼」" || text="继续做任务" || text="继续浏览页面"][clickable=true]',
          ],
        },
        {
          preKeys: [
            0, 20, 23, 27, 30, 33, 35, 40, 50, 70, 90, 120, 150, 200, 210, 211,
            220,
          ],
          key: 4,
          name: '返回-<Button',
          actionDelay: 5000,
          actionMaximum: 1,
          matches: [
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20, 30, 35, 40, 50, 70, 90, 120, 200, 210, 220],
      key: 12,
      name: '通用-返回-其他',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.bm.common.container.ui.BaseContainerActivity',
        '.bm.common.web.ui.WebActivity',
        '.bm.common.web.ui.WebFreeSizeActivity',
        '.bm.common.web.ui.landscape.WebLandscapeActivity',
        '.bm.jrv8.JRCustomDyPageActivity',
        '.bm.sh.jm.video.ui.VibratoActivity',
        '.bm.mainbox.main.finance.ui.WealthV3SingleChannelActivity',
      ],
      rules: [
        {
          preKeys: [20, 30, 35, 40, 50, 70, 90, 120, 200, 210, 220],
          key: 5,
          action: 'back',
          actionDelay: 5000,
          anyMatches: [
            '@TextView[clickable=true] < View -n View < WebView < * < [vid="webview"]', //黄金频道页
            'View - @TextView[clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]', //彩票频道
            'TextView - @TextView[clickable=true] < View < View < View < WebView < * < [vid="webview"]', //对口令赢苹果18Pro
            'TextView - @TextView < View < View < View < View <n View < WebView < * < [vid="webview"]', //浏览基金圈 结交同路人
            'TextView - @TextView < View <n View < View < View < View <n View < WebView < * < [vid="webview"]', //浏览基金圈 结交同路人
            'TextView - @Button[clickable=true] < View < View < [id="root"] < WebView < * < [vid="webview"]', //现金抽抽乐
            'TextView - @TextView[clickable=true] < View <n View < [id="joyai-root"] < View < WebView < * < [vid="webview"]', //逛测财运智能体
            '[text="03e6058058b35dde"] < @View[clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]', //天天来提额
            '@ImageView[width=height][clickable=true] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup <n SlideFrameLayout < [id="android:id/content"]', //看社区达人
            'TextView - @TextView[clickable=true] < View < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < [vid="webview"]', //京东图书
            'TextView[clickable=true] - @TextView[clickable=true] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < [vid="webview"]', //逛家电家居频道
            '@ImageView[width=height] < ViewGroup[clickable=true] < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout < [vid="fragment_container"]', //逛逛理财频道领黄金豆
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20, 30, 40, 200],
      key: 18,
      name: '通用-返回-市民服务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jingdong.manto.ui.MantoActivityUp',
        'com.jingdong.manto.ui.MantoActivitySingleProcess',
        'com.jingdong.manto.ui.MantoActivitySingleProcessUp',
      ],
      rules: [
        {
          preKeys: [20, 30, 40, 200],
          key: 0,
          name: '获取你的位置信息，是否允许？-拒绝',
          matches: [
            '@[text="拒绝"][clickable=true][vid="bt_reject"] < LinearLayout -n [text~=".*获取你的位置信息，是否允许？"][vid="tv_auth_content"] <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 20, 30, 40, 200],
          key: 1,
          name: '⊙',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[vid="manto_actionbar_home"][clickable=true] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout <n [vid="manto_action_bar_root"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [11],
      key: 19,
      name: '通用-返回-游戏',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.common.web.ui.landscape.WebLandscapeActivity',
        'com.jingdong.manto.ui.MantoActivityUp',
        'com.jingdong.manto.ui.MantoActivitySingleProcess',
        'com.jingdong.manto.ui.MantoActivitySingleProcessUp',
      ],
      rules: [
        {
          preKeys: [2],
          key: 0,
          name: '提示-是否退出游戏',
          matches: [
            'Button - @Button[clickable=true] - Button - [text="主人 是否退出游戏"] - [text="提示"] < View <n [id="popupFrame"] <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '@[vid="back_button"][clickable=true] <n [vid="rl_root"] < SlideFrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //22.12.26-26.12.31 养猪猪
    //https://u.jr.jd.com/uc-fe-wxgrowing/cloudpig/index/
    {
      key: 20,
      name: '养猪猪-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 20,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] -n TextView[text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"] -n TextView[text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"] -n [getChild(0).text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"] -n [getChild(0).text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View <n View < WebView < * < [vid="webview"]',
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [text="继续浏览"] -n [text="恭喜获得浏览奖励"] < View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [text="继续浏览"] -n [text="恭喜获得浏览奖励"] < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="领奖"] <n View <n View < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领奖"] <n View <n View < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="createAwardSignfull"] -n @TextView < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="createAwardSignfull"] -n @TextView < View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] < View - [getChild(0).text^="pkTitleImg"] < View <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          name: '恭喜获得浏览奖励-继续浏览-×',
          anyMatches: [
            '@TextView[clickable=true] - [text="继续浏览"] -n [text="恭喜获得浏览奖励"] < View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [text="继续浏览"] -n [text="恭喜获得浏览奖励"] < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 12,
          name: '领奖',
          actionDelay: 1000,
          anyMatches: [
            '@[text="领奖"] <n View <n View < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领奖"] <n View <n View < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[clickable=true] - [text="继续浏览"] -n [text="恭喜获得浏览奖励"] < View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [text="继续浏览"] -n [text="恭喜获得浏览奖励"] < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '养猪猪-喂食10次',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 5000,
          anyMatches: [
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text~="去完成|领奖"] -n TextView[text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text~="去完成|领奖"] -n TextView[text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text~="去完成|领奖"] -n [getChild(0).text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text~="去完成|领奖"] -n [getChild(0).text!~="成功.*|领.*元.*|.*话费.*|玩玩.*|玩一玩.*|完成.*订单|购券.*|首绑.*|去看.*"] - View < View <n View < View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 1,
          actionMaximum: 10,
          actionCd: 3000,
          anyMatches: [
            '[text="喂食10次"] < @View[clickable=true] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="喂食10次"] < @View[clickable=true] < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '养猪猪-阶段奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '猪猪长到*年期啦-立即领取',
          anyMatches: [
            '@[text="立即领取"][clickable=true] <n View -n [text~="猪猪长到.*年期啦"] < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="立即领取"][clickable=true] <n View -n [text~="猪猪长到.*年期啦"] < View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '阶段奖励-可领取',
          anyMatches: [
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂食"][clickable=true] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂食"][clickable=true] <n View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂食"][clickable=true] <n View <n View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 2,
          name: '恭喜获得阶段奖励-领取并喂食',
          anyMatches: [
            '@[text="领取并喂食"][clickable=true] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂食"][clickable=true] <n View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂食"][clickable=true] <n View <n View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 3,
          name: '阶段奖励-去喂食-×',
          matches: [
            '@TextView[width=height][clickable=true] - [text="去喂食"] <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 4,
          name: '养成奖励-可领取',
          matches: [
            '[text="可领取"] -n @View < View[clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[width=height][clickable=true] <n View < View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[width=height][clickable=true] <n View <n View < View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[width=height][clickable=true] -n [getChild(1).text=" 阶段奖励 "] < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 5,
          name: '养成奖励-确认兑换',
          anyMatches: [
            '@[text="确认兑换"][clickable=true] <n View <n View < View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="确认兑换"][clickable=true] <n View <n View < View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 6,
          name: '养成奖励-兑换成功',
          matches: [
            '@TextView[clickable=true] < View - [text="兑换成功"] <n View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 7,
          name: '选奖励-鸡蛋10枚-就选这个',
          matches: [
            '@[text="就选这个"][clickable=true] - [text="鸡蛋10枚"] <n View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 23,
      name: '养猪猪-抽奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '签到并喂食',
          matches: [
            '@[text^="签到并喂食"][clickable=true] < View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '签到七天得-去喂食-×',
          matches: [
            '@TextView[clickable=true] - [getChild(0).text="去喂食"] <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          name: '可抽奖',
          actionDelay: 2000,
          anyMatches: [
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[clickable=true] - [getChild(0).text~=".*喂食"] <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] -n [id="draw"] < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] -n [id="draw"] < View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] < View - [getChild(0).text^="pkTitleImg"] < View <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 12,
          name: '幸运大转盘-免费抽奖',
          anyMatches: [
            '@[text="免费抽奖x1"][clickable=true] < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="免费抽奖x1"][clickable=true] < View <n View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [12],
          key: 23,
          name: '幸运大转盘-浏览任务得抽奖次数',
          anyMatches: [
            '[text="浏览任务得抽奖次数"] < @View[clickable=true] <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="浏览任务得抽奖次数"] < @View[clickable=true] < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 13,
          name: '幸运大转盘-去喂食-×',
          actionDelay: 5000,
          anyMatches: [
            '@TextView[clickable=true] -n [id="draw"] < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] -n [id="draw"] < View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [25],
      key: 24,
      name: '养猪猪-桌面组件',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '桌面组件',
          actionDelay: 2000,
          anyMatches: [
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] -n [id="draw"] < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] -n [id="draw"] < View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] < View - [getChild(0).text^="pkTitleImg"] < View <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '组件登录有礼-领取并喂猪',
          anyMatches: [
            '@[text="领取并喂猪"][clickable=true] <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂猪"][clickable=true] <n View < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂猪"][clickable=true] <n View < View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '组件登录有礼-领取并喂猪-加载',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.5',
          },
          actionDelay: 1000,
          matches: [
            'TextView <n @View[clickable=true] -n TextView < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="领取并喂猪"][clickable=true] <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂猪"][clickable=true] <n View < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取并喂猪"][clickable=true] <n View < View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 3,
          name: '明日再来-×',
          actionDelay: 5000,
          anyMatches: [
            '[text="明日再来"] <n View + @TextView[clickable=true] <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="明日再来"] <n View + @TextView[clickable=true] <n View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="明日再来"] <n View + @TextView[clickable=true] <n View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 25,
      name: '养猪猪-喂食竞赛',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          anyMatches: [
            '[text="领"] <n @View[clickable=true] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View <n View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          anyMatches: [
            '@[text="收下并喂食"][clickable=true] <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="收下并喂食"][clickable=true] <n View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="收下并喂食"][clickable=true] <n View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 2,
          actionDelay: 5000,
          matches: [
            '@TextView[clickable=true] < View - [getChild(0).text^="pkTitleImg"] < View <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 26,
      name: '养猪猪-红包大挑战',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '领',
          actionDelay: 2000,
          anyMatches: [
            '@[text^="领"][clickable=true] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text^="领"][clickable=true] < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text^="领"][clickable=true] < View < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View <n View < WebView < * < [vid="webview"]',
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View < View <n View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View <n View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="收下并喂食"][clickable=true] <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="收下并喂食"][clickable=true] <n View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="收下并喂食"][clickable=true] <n View < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] < View - [getChild(0).text^="pkTitleImg"] < View <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '开心收下',
          actionDelay: 1000,
          anyMatches: [
            '@[text="开心收下"][clickable=true] < View <n View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] < View < View <n View <n View <n View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 2,
          name: '可领取',
          anyMatches: [
            '@View[clickable=true] - [text="可领取"] <n View <n View <n View < View <n View < WebView < * < [vid="webview"]',
            '@View[clickable=true] - [text="可领取"] <n View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="开心收下"][clickable=true] < View <n View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] < View < View <n View <n View <n View <n View < View <n View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 3,
          name: '恭喜获得奖励-开心收下',
          actionDelay: 1000,
          anyMatches: [
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 4,
          name: '×',
          actionDelay: 5000,
          anyMatches: [
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="开心收下"][clickable=true] < View <n View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] < View < View <n View <n View <n View <n View < View <n View < WebView < * < [vid="webview"]',
            '@View[clickable=true] - [text="可领取"] <n View <n View <n View < View <n View < WebView < * < [vid="webview"]',
            '@View[clickable=true] - [text="可领取"] <n View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 27,
      name: '养猪猪-节日活动',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '[text~="\\\\+.*g"] < @View[clickable=true] <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="g"] < @View[clickable=true] <n ListView < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView < View -n [getChild(0).getChild(2).text="做任务 赚粮食"] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="可抽奖"][clickable=true] < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text$="京豆"] < @[desc$="京豆"][clickable=true] <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领"] <n @View[clickable=true] < View < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text^="领"][clickable=true] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text^="领"][clickable=true] < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text^="领"][clickable=true] < View < View <n View < View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '[getChild(0).text="开红包抽"] - @TextView[clickable=true] < View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '@[text="closeButton"][clickable=true] <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="closeButton"][clickable=true] <n View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 27,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"][clickable=true] <n View <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] <n View <n View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="领取"][clickable=true] <n View <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取"][clickable=true] <n View <n View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] < @View[clickable=true] <n View < View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '领取',
          anyMatches: [
            '@[text="领取"][clickable=true] <n View <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="领取"][clickable=true] <n View <n View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 2,
          name: '可领取',
          anyMatches: [
            '[text="可领取"] < @View[clickable=true] <n View < View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 3,
          name: '×',
          actionDelay: 5000,
          anyMatches: [
            '@[text="closeButton"][clickable=true] <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text="closeButton"][clickable=true] <n View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text~="去完成|领取"][clickable=true] <n View <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '@[text~="去完成|领取"][clickable=true] <n View <n View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] < @View[clickable=true] <n View < View < View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] <n @View[clickable=true] <n View <n View <n View <n View < View < View <n [id="J_GAME_MARKET_POP_SDK"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 28,
      name: '养猪猪-产粮机',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          key: 28,
          anyMatches: [
            '[text="createAwardSignfull"] -n @TextView < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="createAwardSignfull"] -n @TextView < View <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          activityIds: ['.bm.common.web.ui.WebActivity'],
        },
      ],
    },
    {
      scopeKeys: [70, 200],
      key: 29,
      name: '养猪猪-赚京豆/看视频 赚现金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          preKeys: [70, 200],
          key: 0,
          anyMatches: [
            '[text="喂食10次"] < @View[clickable=true] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="喂食10次"] < @View[clickable=true] < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          action: 'back',
          anyMatches: [
            '[text="back"] < @View[clickable=true] < View < View < View < WebView < * < [vid="webview"]',
            '[text="back"] < @View[clickable=true] < View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //23.08.01-29.12.31 签到领现金
    //https://member.jr.jd.com/activity/sign/v5/indexV2.html
    //https://member.jr.jd.com/activity/new-sign-in/home/
    {
      key: 30,
      name: '签到领现金-赚抽奖次数-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.mainbox.main.MainActivity',
        '.bm.common.web.ui.WebActivity',
      ],
      rules: [
        {
          key: 30,
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"][clickable=true] -n [text!~="额外.*|.*话费|.*一笔.*订单.*"] < View -n [getChild(0).text="赚抽奖次数"] < [id="taskFloorId"] <n View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] -n [text!~="额外.*|.*话费|.*一笔.*订单.*"] < View -n [getChild(0).text="赚抽奖次数"] < [id="taskFloorId"] <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text^="领取今日现金"][clickable=true] <n [id="popInner"] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          anyMatches: [
            '@[text="点击查看更多"][clickable=true] <n [id="taskFloorId"] <n View < View < WebView < * < [vid="webview"]',
            '@[text="点击查看更多"][clickable=true] <n [id="taskFloorId"] <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[getChild(0).text^="返回"][clickable=true] - * [text="readMissionDown"]',
            '@[text="返回「打卡拿好礼」"][clickable=true] < ViewGroup + ImageView + ViewGroup',
          ],
        },
      ],
    },
    {
      key: 31,
      name: '签到领现金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.mainbox.main.MainActivity',
        '.bm.common.web.ui.WebActivity',
      ],
      rules: [
        {
          key: 0,
          matches: [
            '@[text^="领取今日现金"][clickable=true] <n [id="popInner"] < View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="开心收下"][clickable=true] <n View <n View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 32,
      name: '签到领现金-每日抽提现-立即抽提现',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.mainbox.main.MainActivity',
        '.bm.common.web.ui.WebActivity',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          anyMatches: [
            '[text~="（可抽[1-9][0-9]*次）"] < @[id="lottieButton"][clickable=true] <n [id="lottieButton"] <n View <n [id="headFloor"] <n View < View < WebView < * < [vid="webview"]',
            '[text~="（可抽[1-9][0-9]*次）"] < @[id="lottieButton"][clickable=true] <n [id="lottieButton"] <n View <n [id="headFloor"] <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -n [text!~="额外.*|.*话费|.*一笔.*订单.*"] < View -n [getChild(0).text="赚抽奖次数"] < [id="taskFloorId"] <n View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] -n [text!~="额外.*|.*话费|.*一笔.*订单.*"] < View -n [getChild(0).text="赚抽奖次数"] < [id="taskFloorId"] <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="5ab97cb77eab3155"] <n View <n View <n View < View < WebView < * < [vid="webview"]', //抽奖中...
            '@[text="close1_6723ec4261"][clickable=true] <n View <n View <n View < View < WebView < * < [vid="webview"]',
            '@[text~="放弃升级，只领.*元"][clickable=true] <n Image < [id="lottieRef"] < View <n View <n View < View < WebView < * < [vid="webview"]',
            '@[text="开心收下"][clickable=true] <n View <n View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '@[text="close1_6723ec4261"][clickable=true] <n View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          matches: [
            '@[text~="放弃升级，只领.*元"][clickable=true] <n Image < [id="lottieRef"] < View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0, 2],
          key: 3,
          matches: [
            '@[text="开心收下"][clickable=true] <n View <n View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 33,
      name: '签到领现金-赚更多现金-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.mainbox.main.MainActivity',
        '.bm.common.web.ui.WebActivity',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 5000,
          anyMatches: [
            '@TextView[clickable=true] -n [text="去提现"] <n View +n [getChild(1).getChild(0).text="（可抽0次）"] <n View < [id="headFloor"] <n View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] -n [text="去提现"] <n View +n [getChild(1).getChild(0).text="（可抽0次）"] <n View < [id="headFloor"] <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="去打卡"] <n @View[clickable=true] < View + [getChild(3).getChild(1).getChild(0).text="（可抽0次）"] <n [id="headFloor"] <n View < View < WebView < * < [vid="webview"]',
            '[text="去打卡"] <n @View[clickable=true] < View + [getChild(3).getChild(1).getChild(0).text="（可抽0次）"] <n [id="headFloor"] <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 33,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -n [text!~="开通.*|首次.*"] < View -n [text="赚更多现金"] < [id="taskFloorId"] <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          actionDelay: 5000,
          matches: [
            '@Button[clickable=true] < [vid="common_webview_navbar_left"] + [text="提现"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -n [text!~="开通.*|首次.*"] < View -n [text="赚更多现金"] < [id="taskFloorId"] <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [11],
          key: 12,
          actionDelay: 2000,
          matches: [
            'Image - @TextView[clickable=true] < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //26.07.01-26.12.31 打卡拿好礼|连续打卡白拿好礼
    {
      key: 34,
      name: '签到领现金-打卡拿好礼-每日点签',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.mainbox.main.MainActivity',
        '.bm.common.web.ui.WebActivity',
      ],
      rules: [
        {
          key: 0,
          anyMatches: [
            '[text="去打卡"] <n @View[clickable=true] < View + [getChild(3).getChild(1).getChild(0).text="（可抽0次）"] <n [id="headFloor"] <n View < View < WebView < * < [vid="webview"]',
            '[text="去打卡"] <n @View[clickable=true] < View + [getChild(3).getChild(1).getChild(0).text="（可抽0次）"] <n [id="headFloor"] <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text~="点击签到|去完成"][clickable=true] <n View <n View <n View <n View <n View < View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="点击签到"][clickable=true] <n View <n View <n View <n View <n View < View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 35,
      name: '签到领现金-打卡拿好礼-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.mainbox.main.MainActivity',
        '.bm.common.web.ui.WebActivity',
      ],
      rules: [
        {
          key: 35,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] <n View <n View <n View <n View <n View < View <n View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -n [text!~="额外.*|.*话费|.*一笔.*订单.*"] < View - [getChild(0).text="赚抽奖次数"] < [id="taskFloorId"] <n View < View < WebView < * < [vid="webview"]',
            '@[text="点击签到"][clickable=true] <n View <n View <n View <n View <n View < View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          actionDelay: 5000,
          matches: [
            '@TextView[clickable=true] - TextView < View -n [text^="今日打卡任务"] < View < View <n View <n View < View <n View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text~="点击签到|去完成"][clickable=true] <n View <n View <n View <n View <n View < View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [11],
          key: 12,
          anyMatches: [
            '[desc="签到领现金"] - @TextView[clickable=true] < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[desc="签到领现金"] - @TextView[clickable=true] < View < View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //24.08.20-26.12.31 养大鹅
    //https://u.jr.jd.com/uc-fe-wxgrowing/cloudgoose/index/
    {
      key: 40,
      name: '养大鹅-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 40,
          actionDelay: 2000,
          anyMatches: [
            '[text="去完成"] < @[desc="去完成"][clickable=true] <n [getChild(1).text!~="打.*|体验.*|完成.*|通过.*|去看.*|购券.*|添加.*"] <n View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="去完成"] < @[desc="去完成"][clickable=true] <n [getChild(1).text!~="打.*|体验.*|完成.*|通过.*|去看.*|购券.*|添加.*"] <n View < View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View <n View < WebView < * < [vid="webview"]',
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View < View <n View < WebView < * < [vid="webview"]',
            '[text="领奖"] < @[desc="领奖"][clickable=true] <n View <n View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领奖"] < @[desc="领奖"][clickable=true] <n View <n View < View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            'TextView - @TextView[clickable=true] -n [text="从京东信誉分频道 进游戏"] < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[desc="Close modal"][index=parent.childCount.minus(1)][clickable=true] <n AlertDialog < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          anyMatches: [
            '[text="领奖"] < @[desc="领奖"][clickable=true] <n View <n View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="领奖"] < @[desc="领奖"][clickable=true] <n View <n View < View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [40],
      key: 41,
      name: '养大鹅-去完成-从京东信誉分频道进入',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          preKeys: [40],
          key: 0,
          name: '从京东信誉分频道 进游戏',
          matches: [
            'TextView - @TextView[clickable=true] -n [text="从京东信誉分频道 进游戏"] < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '京东信誉分-天天来提额',
          anyMatches: [
            '@[text="551d38b59d892f29"][clickable=true] <n View <n View <n View <n View <n View < View <n WebView < * < [vid="webview"]',
            '@[text="551d38b59d892f29"][clickable=true] <n View <n View <n View <n View <n View < View <n View < WebView < * < [vid="webview"]',
            '[text="天天来提额"] < @View[clickable=true] <n View <n View < View < ListView < View <n View <n View < View < View <n WebView < * < [vid="webview"]',
            '[text="天天来提额"] < @View[clickable=true] <n View <n View < View < ListView < View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '京东信誉分专属福利-领',
          matches: [
            '@[text="领"][clickable=true] - [text="京东信誉分专属福利"] < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '养大鹅-返回<',
          actionDelay: 10000,
          matches: [
            '[text="03e6058058b35dde"] < @View[clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '京东信誉分-返回<',
          matches: [
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
        {
          preKeys: [40],
          key: 5,
          name: '从金融APP首页进游戏',
          matches: [
            'TextView - @TextView[clickable=true] -n [text="从金融APP首页进游戏"] < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [5],
          key: 6,
          name: '首页-天天来提额',
          matches: [
            '[text="天天来提额"] <n ViewGroup < @FrameLayout[clickable=true] <n GridView < FrameLayout <   ViewPager < ViewGroup <n [vid="page_list"]',
          ],
          activityIds: ['.bm.mainbox.main.MainActivity'],
        },
        {
          preKeys: [6],
          key: 7,
          name: '赚鹅粮-领',
          matches: [
            '@[text="领"][clickable=true] < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 42,
      name: '养大鹅-喂鹅翻倍',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 5000,
          anyMatches: [
            '@View[index=parent.childCount.minus(1)][clickable=true] - View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@View[index=parent.childCount.minus(1)][clickable=true] - View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[desc~="领奖|去完成"][clickable=true] <n [getChild(1).text!~="打.*|体验.*|完成.*|通过.*|去看.*|购券.*|添加.*"] <n View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[desc~="领奖|去完成"][clickable=true] <n [getChild(1).text!~="打.*|体验.*|完成.*|通过.*|去看.*|购券.*|添加.*"] <n View < View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          anyMatches: [
            '@TextView[clickable=true] - [text="明日0点可领，10点之后慢慢减少"] - TextView < View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [text="明日0点可领，10点之后慢慢减少"] - TextView < View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 2,
          actionDelay: 2000,
          matches: [
            '[text="连喂3次"] < @View[clickable=true] <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="明日0点领"] - [getChild(0).text~="([3-9][0-9]{2}|[0-9]{4,})g"] - @View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="明日0点领"] - [getChild(0).getChild(0).text~="([3-9][0-9]{2}|[0-9]{4,})g"] - @View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 43,
      name: '养大鹅-签到并喂食',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="领"][clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="签到并喂食"][clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="签到并喂食"][clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 44,
      name: '养大鹅-产粮机',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '可领取',
          actionDelay: 2000,
          matches: [
            '@TextView[clickable=true] +n [getChild(1).getChild(0).text="连喂3次"] <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="领"][clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="签到并喂食"][clickable=true] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '恭喜你获得-开心收下',
          matches: [
            '@TextView[clickable=true] - View[clickable=true] - [text~=".*g"] <n View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 45,
      name: '养大鹅-桌面组件',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '可领取',
          actionDelay: 2000,
          anyMatches: [
            '[text="可领取"] < @View[clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] < @View[clickable=true] < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[clickable=true] < View + [getChild(0).getChild(0).text="可领取"] <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - View[clickable=true] - [text~=".*g"] <n View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="立即领取"][clickable=true] < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '登录有礼-立即领取',
          matches: [
            '@[text="立即领取"][clickable=true] < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 46,
      name: '养大鹅-喂鹅翻倍奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          anyMatches: [
            '[text="可领取"] - @View[clickable=true] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] - @View[clickable=true] <n View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="可领取"] < @View[clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] < @View[clickable=true] < View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[text="立即领取"][clickable=true] < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得鹅粮奖励-收下喂鹅-×',
          anyMatches: [
            '@TextView[clickable=true] - View[clickable=true] - [text~=".*g"] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - View[clickable=true] - [text~=".*g"] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 47,
      name: '养大鹅-天天提额',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '点我收蛋',
          actionDelay: 2000,
          anyMatches: [
            '[text="点我收蛋"] < @View[clickable=true] <n View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="点我收蛋"] < @View[clickable=true] <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="可领取"] - @View[clickable=true] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="可领取"] - @View[clickable=true] <n View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - View[clickable=true] - [text~=".*g"] <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - View[clickable=true] - [text~=".*g"] <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - TextView[text~="（.*s）"] <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '恭喜获得收蛋奖励-开心收下-×',
          matches: [
            '@TextView[clickable=true] - TextView[text~="（.*s）"] <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 2,
          name: '兑换额度',
          actionDelay: 5000,
          anyMatches: [
            '[text="兑换额度"] < @View[clickable=true] <n View <n View < View < View < View < WebView < * < [vid="webview"]',
            '[text="兑换额度"] < @View[clickable=true] <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[clickable=true] - TextView[text~="（.*s）"] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@[id="J_airLevel_-"][clickable=true] <n Image <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [getChild(0).text~="获得.*"] <n View <n View < View < View < WebView < * < [vid="webview"]',
            '@View[index=parent.childCount.minus(1)][clickable=true] - View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@View[index=parent.childCount.minus(1)][clickable=true] - View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '恭喜你，成功收满100个蛋-立即兑换提额机会',
          matches: [
            '@[id="J_airLevel_-"][clickable=true] <n Image <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '我知道了-×',
          matches: [
            '@TextView[clickable=true] - [getChild(0).text~="获得.*"] <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //24.08.20-26.12.31 返场送鹅粮
    {
      key: 48,
      name: '养大鹅-节日活动',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="待领取"][clickable=true] <n View <n View <n View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@View[childCount=0][clickable=true] - View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '@View[childCount=0][clickable=true] - View < View < View < View < View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="明日0点领"] - [getChild(0).text~="([0-9]|[0-9][0-9]|[0-2][0-9][0-9])g"] - @View < View <n View < View < View < WebView < * < [vid="webview"]',
            '[text="明日0点领"] - [getChild(0).getChild(0).text~="([0-9]|[0-9][0-9]|[0-2][0-9][0-9])g"] - @View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [11, 200],
      key: 49,
      name: '养大鹅-看视频 赚现金/赚鹅粮',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          preKeys: [200],
          key: 0,
          action: 'back',
          matches: [
            '[text="03e6058058b35dde"] < @View[clickable=true] < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
        {
          preKeys: [5],
          key: 49,
          matches: [
            '[text="关闭"] - @[getChild(0).text^="立即领取"][clickable=true] -n [text="赚鹅粮"] <n View < View <n View < View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
      ],
    },
    //24.12.25-26.12.31 天天领红包
    //https://fu.jr.jd.com/fq-free-channel/redenvelope/outside/
    {
      key: 50,
      name: '天天领红包-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.common.web.ui.WebActivity',
        '.bm.common.container.ui.BaseContainerActivity',
      ],
      rules: [
        {
          key: 0,
          name: '弹窗-×',
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n View < View <n [id="home"] < View <n WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 50,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] - [text!~="去移动领话费"] <n View <n View <n [id="home"] < View <n WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n View < View <n [id="home"] < View <n WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          actionDelay: 5000,
          matches: [
            '[id="home"] < View <n WebView < * < [vid="webview"] < [vid="web_all"] < * @Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
          excludeMatches: [
            '@[text="去完成"] - [text!~="去移动领话费"] <n View <n View <n [id="home"] < View <n WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //25.03.17-27.04.30 财宝分
    //https://finshop.jd.com/p/shop/?appId=269cfbad0ed744eeb60816a8a95bca83#/exchange-zone/
    {
      key: 60,
      name: '财宝分-浏览',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '[text="财宝分"] >n [getChild(0).text!~="开.*"] > @Image[clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 1000,
          },
          matches: [
            '[text="正在浏览"] - [getChild(0).getChild(1).text~=".*"] < View <n WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          action: 'back',
          matches: [
            '@[getChild(0).text="返回领奖"][clickable=true] - * [text="readMissionDown"]',
          ],
        },
      ],
    },
    //26.09.30-27.09.29 机构福利-财宝分福利
    //https://show.jd.com/m/De5VMnmwbxY2Pyk3/?pageKey=De5VMnmwbxY2Pyk3
    {
      key: 61,
      name: '财宝分福利-加自选',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          actionMaximum: 1,
          matches: [
            '@[name*="Image"][clickable=true] -n [text^="加自选"] < View <n View <n View < View < WebView < WebView < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[text="已自选"] <n @View[clickable=true] <n View <n View < View < View <n View < View < View < WebView < WebView < [vid="webview"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          matches: [
            '[text="加自选"] <n @View[clickable=true] <n View <n View < View < View <n View < View < View < WebView < WebView < [vid="webview"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          action: 'back',
          matches: [
            '@[text="已添加到自选"] <n View < View <n View <n View < View < View <n View < View < View < WebView < WebView < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 62,
      name: '财宝分福利-浏览',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          actionMaximum: 1,
          matches: [
            '@[name*="Image"][clickable=true] -n [text~="浏览.*"] < View <n View <n View < View < WebView < WebView < [vid="webview"]',
          ],
          excludeMatches: [
            '@[name*="Image"][clickable=true] -n [text~="加自选.*"] < View <n View <n View < View < WebView < WebView < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 1000,
          },
          anyMatches: [
            '[text="正在浏览"] - [getChild(0).getChild(1).text~=".*"] < View <n WebView < * < [vid="webview"]',
            '[text="正在浏览"] - [getChild(0).getChild(1).text~=".*"] < View < View <n WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          action: 'back',
          matches: [
            '@[getChild(0).text="返回领奖"][clickable=true] - * [text="readMissionDown"]',
          ],
        },
      ],
    },
    {
      key: 63,
      name: '财宝分福利-关注',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[name*="Image"][clickable=true] -n [text~="关注.*"] < View <n View <n View < View < WebView < WebView < [vid="webview"]',
          ],
          excludeMatches: [
            '@[name*="Image"][clickable=true] -n [text~="加自选.*|浏览.*"] < View <n View <n View < View < WebView < WebView < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[id="wrap"] > View > View > View > View > [text="已关注"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          matches: ['[id="wrap"] > View > View > View > View > [text="+关注"]'],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
      ],
    },
    //25.04.28-26.12.31 赚京豆-做任务领京豆二级页24.04.22-25.12.31
    //https://member.jr.jd.com/member/coinQuest/coin/
    //做任务领奖励24.08.22-26.09.29
    //https://member.jr.jd.com/member/integral-mall/mission/
    {
      key: 70,
      name: '赚京豆-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '收下并开启今日挑战',
          anyMatches: [
            '@[text="收下并开启今日挑战"][clickable=true] <n View < View < View < View <n [id="page-container"] < WebView < * < [vid="webview"]',
            '@[text="收下并开启今日挑战"][clickable=true] <n View < View < View < View <n [id="page-container"] < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 70,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '[text="去完成"] - [getChild(0).getChild(0).text!~=".*话费|完成.*|消灭.*|.*权益|学习.*|加赠.*|开通.*|分享.*|.*取现"] <n @View[clickable=true] <n View <n View < View <n View < View <n View < View < [id="page-container"] < WebView < * < [vid="webview"]',
            '[text="去完成"] - [getChild(0).getChild(0).text!~=".*话费|完成.*|消灭.*|.*权益|学习.*|加赠.*|开通.*|分享.*|.*取现"] <n @View[clickable=true] <n View <n View < View <n View <n View <n View < View < View < [id="page-container"] < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="收下并开启今日挑战"][clickable=true] <n View < View < View < View <n [id="page-container"] < WebView < * < [vid="webview"]',
            '@[text="收下并开启今日挑战"][clickable=true] <n View < View < View < View <n [id="page-container"] < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          name: '返回-<',
          actionDelay: 5000,
          anyMatches: [
            'Image[width=height] < @View[clickable=true] < View <n View < View < View <n View < View < [id="page-container"] < WebView < * < [vid="webview"]',
            'Image[width=height] < @View[clickable=true] < View <n View < View < View <n View < View < View < [id="page-container"] < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="去完成"] - [getChild(0).getChild(0).text!~=".*话费|完成.*|消灭.*|.*权益|学习.*|加赠.*|开通.*|分享.*|.*取现"] <n @View[clickable=true] <n View <n View < View <n View < View <n View < View < [id="page-container"] < WebView < * < [vid="webview"]',
            '[text="去完成"] - [getChild(0).getChild(0).text!~=".*话费|完成.*|消灭.*|.*权益|学习.*|加赠.*|开通.*|分享.*|.*取现"] <n @View[clickable=true] <n View <n View < View <n View <n View <n View < View < View < [id="page-container"] < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [90],
      key: 71,
      name: '赚京豆-一键领京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.mainbox.main.MainActivity',
        '.bm.jrv8.JRCustomDyPageActivity',
      ],
      rules: [
        {
          preKeys: [15],
          key: 0,
          name: '一键领京豆',
          actionDelay: 1000,
          matches: [
            '[text="一键领京豆"] < ViewGroup < @ViewGroup[clickable=true] <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout <n RecyclerView <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < FrameLayout < [vid="fragment_container"]',
          ],
        },
        {
          preKeys: [0, 15],
          key: 1,
          name: '领取成功-×',
          actionDelay: 1000,
          matches: [
            '@ImageView[width=height][clickable=true] - [text~=".*京豆领取成功"] <n ViewGroup <n ViewGroup < ViewGroup + * [text*="京豆"]',
          ],
        },
        {
          preKeys: [0, 15],
          key: 2,
          name: '限时奖励已开启-×',
          actionDelay: 1000,
          matches: [
            '@ImageView[width=height][clickable=true] - ViewGroup > ViewGroup > ViewGroup > [text="去浏览精选得"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 15],
          key: 3,
          name: '做任务赚京豆',
          actionDelay: 1000,
          matches: [
            '[text="做任务赚京豆"] < ViewGroup < @ViewGroup[clickable=true] <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout <n RecyclerView <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < FrameLayout < [vid="fragment_container"]',
          ],
        },
      ],
    },
    //25.07.22-27.12.31-财富庄园
    //https://u.jr.jd.com/uc-fe-wxgrowing/rich-farm/index
    //25.12.29-26.12.31 天天赚钱 领京豆|天天赚京豆
    //https://show.jd.com/m/RkO0AE9rKrYy6ZDd/?pageKey=RkO0AE9rKrYy6ZDd
    {
      key: 90,
      name: '天天赚京豆-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 90,
          name: '去完成/继续完成',
          actionDelay: 2000,
          matches: [
            '[text~="去完成|继续完成"] < @View[clickable=true] -2 [text!~="分享.*|.*领取|开.*|.*订单"] <n View <n ListView -n [text="做任务赚京豆"] <n View <n View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[width=height][clickable=true] <n Dialog <n WebView < * < [vid="webview"]',
            '@TextView[width=height][clickable=true] <n View < AlertDialog <n WebView < * < [vid="webview"]',
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n View < View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          name: '任务已完成|任务未完成-×',
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n View < View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 12,
          name: '恭喜获得-立即领取-×',
          anyMatches: [
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n Dialog <n WebView < * < [vid="webview"]',
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n View < AlertDialog <n WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 13,
          name: '赚京豆-立即领取',
          matches: [
            '[text="ff0fe9dd65ab466d"] > @View[clickable=true] > [text="立即领取"]',
          ],
        },
        {
          key: 14,
          name: '任务完成，奖励已到账-返回上一页',
          matches: [
            '@[text="返回上一页"][clickable=true] - [text="任务完成，奖励已到账"] - [text="logo.f893fcfe"] < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 15,
          actionDelay: 5000,
          matches: [
            '[text="做任务赚京豆"] <n View <n View < View < WebView < * < [vid="webview"] < [vid="web_all"] + * @Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
          excludeMatches: [
            '[text~="去完成|继续完成"] < @View[clickable=true] -2 [text!~="分享.*|.*领取|开.*|.*订单"] <n View <n ListView -n [text="做任务赚京豆"] <n View <n View < View < WebView < * < [vid="webview"]',
            '[text="待领取"] - @View[clickable=true] < View <n ListView < View <n View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 91,
      name: '天天赚京豆-做任务开福袋',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '待领取',
          matches: [
            '[text="待领取"] - @View[clickable=true] < View <n ListView < View <n View <n View <n View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text~="去完成|继续完成"] < @View[clickable=true] -2 [text!~="分享.*|.*领取|开.*|.*订单"] <n View <n ListView -n [text="做任务赚京豆"] <n View <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '恭喜获得-福袋奖励-×',
          matches: [
            '@TextView[clickable=true] <n [name$="Dialog"] <n WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 92,
      name: '天天赚京豆-去完成-浏览App-首页-做任务领京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.mainbox.main.MainActivity'],
      rules: [
        {
          key: 0,
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.55',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            duration: 200,
          },
          actionDelay: 2000,
          actionMaximum: 1,
          anyMatches: [
            '[getChild(0).getChild(1).getChild(0).text="领话费" || getChild(0).getChild(2).getChild(0).text="查奖励"] - [getChild(0).getChild(1).getChild(0).text="领话费" || getChild(0).getChild(2).getChild(0).text="查奖励"] < ViewGroup <n ViewGroup < ViewGroup < FrameLayout <n @[vid="page_list"]',
          ],
        },
        {
          key: 1,
          actionDelay: 2000,
          matches: [
            '[text="去完成"] < ViewGroup <n ViewGroup < @ViewGroup[clickable=true] <n ViewGroup <n ViewGroup < ViewGroup < FrameLayout <n [vid="page_list"]',
          ],
        },
      ],
    },
    //25.12.30-26.12.31 游戏大厅|互动游戏24.05.16-25.12.31|25.01.01-29.12.31 冲榜赢京豆
    //https://u.jr.jd.com/uc-fe-wxgrowing/game-polymerization/index/
    {
      key: 100,
      name: '互动游戏-集电量赚京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          anyMatches: [
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View <n View < WebView < * < [vid="webview"]',
            '[text="+3"] -n [text="44df241fb2dec3cc"] < @View[clickable=true] < View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="每日赚京豆玩游戏得电量"] < View <n View - @TextView[clickable=true] < View < View < View <n View < WebView < * < [vid="webview"]',
            '[text="每日赚京豆玩游戏得电量"] < View <n View - @TextView[clickable=true] < View < View < View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          anyMatches: [
            '[text="待领"] <n @View[clickable=true] <n View < View <n View < View < View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '[text="待领"] <n @View[clickable=true] <n View < View <n View < View < View <n View <n View < View < View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [1, 2],
          key: 2,
          anyMatches: [
            '[text="每日赚京豆玩游戏得电量"] < View <n View - @TextView[clickable=true] < View < View < View <n View < WebView < * < [vid="webview"]',
            '[text="每日赚京豆玩游戏得电量"] < View <n View - @TextView[clickable=true] < View < View < View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '[text="待领"] <n @View[clickable=true] <n View < View <n View < View < View <n View <n View < View < View <n View < WebView < * < [vid="webview"]',
            '[text="待领"] <n @View[clickable=true] <n View < View <n View < View < View <n View <n View < View < View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20],
      key: 101,
      name: '互动游戏-<',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          preKeys: [20],
          key: 0,
          name: '逛逛游戏中心',
          actionDelay: 5000,
          matches: [
            'Image[desc="dancing" || text="dancing"] < @View[clickable=true] < View <n View < View < View < View <n View < [id="pageGameCenter"] < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
          ],
        },
      ],
    },
    //25.12.30-26.12.31 京豆捕鱼
    //https://u.jr.jd.com/uc-fe-wxgrowing/catch-fish/index/
    {
      scopeKeys: [20, 40, 70, 111],
      key: 110,
      name: '京豆捕鱼-养猪猪|养大鹅|赚京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.landscape.WebLandscapeActivity'],
      rules: [
        {
          preKeys: [0, 20, 40, 70, 111],
          key: 0,
          name: '开炮',
          action: 'longClickCenter',
          actionCd: 200,
          matches: [
            '[id="Cocos2dGameContainer"] - [id="J_ui-load"] < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '退出',
          actionDelay: 10000,
          anyMatches: [
            '@[text="退出"][clickable=true] <n View <n [id="main"] < View <n View < WebView < * < [vid="webview"]',
            '@[text="退出"][clickable=true] <n View <n [id="main"] < View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 111,
      name: '京豆捕鱼-悬浮奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.landscape.WebLandscapeActivity'],
      rules: [
        {
          key: 0,
          name: '可领取',
          matches: [
            '[text="可领取"] <n @View[clickable=true] < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            'Image - @ImageButton[clickable=true] <n View <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 111,
          name: '恭喜获得-×',
          matches: [
            'Image - @ImageButton[clickable=true] <n View <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //2026.01.15-2027.12.31 天天摇黄金26.06.05-30.09.29
    //https://fu.jr.jd.com/fq-free-channel/shake-gold/index?channelLv=202209231527222DMrDH
    //赚次数 得黄金
    {
      key: 120,
      name: '天天摇黄金-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '赚次数',
          actionDelay: 1000,
          anyMatches: [
            '@TextView[clickable=true] - [getChild(0).text~="摇黄金 x[1-9]"] <n View <n View < View <n WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [getChild(0).text~="摇黄金 x[1-9]"] <n View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[index=parent.childCount.minus(1)][clickable=true] -n [text^="立即摇"] <n View < View <n View <n View <n View <n WebView < * < [vid="webview"]',
            '@TextView[clickable=true] < View < View <n View < View <n WebView < * < [vid="webview"]',
            '@TextView[clickable=true] < View < View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 120,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"][clickable=true] -(3-n) [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View < View <n View < View <n WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] -(3-n) [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View <n View < View <n View < View <n WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] - [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View <n View < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] - [getChild(0).getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(0).getChild(2).text="次"] <n View <n View < View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 121,
      name: '天天摇黄金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@TextView[index=parent.childCount.minus(1)][clickable=true] -n [text^="立即摇"] <n View < View <n View <n View <n View <n WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '摇黄金',
          actionDelay: 2000,
          anyMatches: [
            '@[text~="摇黄金 x[1-9]"][clickable=true] < View <n View <n View < View <n WebView < * < [vid="webview"]',
            '@[text~="摇黄金 x[1-9]"][clickable=true] < View <n View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -(3-n) [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View < View <n View < View <n WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] -(3-n) [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View <n View < View <n View < View <n WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] - [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View <n View < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] - [getChild(0).getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(0).getChild(2).text="次"] <n View <n View < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [getChild(2).getChild(0).text="开心收下"] < View - [id="popBGAni"] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [getChild(2).getChild(0).text="开心收下"] < View - [id="popBGAni"] < View < View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '开心收下-×',
          anyMatches: [
            '@TextView[clickable=true] - [getChild(2).getChild(0).text="开心收下"] < View - [id="popBGAni"] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [getChild(2).getChild(0).text="开心收下"] < View - [id="popBGAni"] < View < View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 3,
          name: '赚次数 得黄金-×',
          actionDelay: 5000,
          anyMatches: [
            '[text="去完成"] -n @TextView[clickable=true] < View < View <n View < View <n WebView < * < [vid="webview"]',
            '[text="去完成"] -n @TextView[clickable=true] < View < View <n View < View <n View < WebView < * < [vid="webview"]',
            '[text="去完成"] <n View - @TextView[clickable=true] < View < View <n View < View <n WebView < * < [vid="webview"]',
            '[text="去完成"] <n View - @TextView[clickable=true] < View < View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text~="摇黄金 x[1-9]"][clickable=true] < View <n View <n View < View <n WebView < * < [vid="webview"]',
            '@[text~="摇黄金 x[1-9]"][clickable=true] < View <n View <n View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [getChild(2).getChild(0).text="开心收下"] < View - [id="popBGAni"] < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@TextView[clickable=true] - [getChild(2).getChild(0).text="开心收下"] < View - [id="popBGAni"] < View < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] -(3-n) [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View < View <n View < View <n WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] -(3-n) [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View <n View < View <n View < View <n WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] - [getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(2).text="次"] <n View <n View < View <n View < View <n View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] - [getChild(0).getChild(0).text!~="攒入.*|首绑.*|开通.*|开启.*"&&getChild(0).getChild(2).text="次"] <n View <n View < View <n View < View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '返回<',
          actionDelay: 5000,
          matches: [
            '@Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
        },
      ],
    },
    //26.08.16-26.08.31 超级指数节
    //https://lca.jd.com/yx/index-channel/home/
    {
      key: 130,
      name: '超级指数节',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '抽',
          matches: [
            '[text~="剩余次数:[1-9]+"] - @TextView[clickable=true] -n [text="奖励明细"] <n View <n View < View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < AlertDialog <n WebView < WebView < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '太幸运了-×',
          matches: [
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - View < AlertDialog <n WebView < WebView < [vid="webview"]',
          ],
        },
      ],
    },
    //26.10.08-26.10.16 京9黄金节
    //https://member.jr.jd.com/activity/gold-tree/
    {
      key: 140,
      name: '京9黄金节-摘金叶',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '摘金叶',
          actionDelay: 3000,
          matches: [
            'View - TextView < @View[clickable=true] <n View <n View < View <n View < View < [text="京9黄金节"] < * < [vid="webview"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
            '[text="京9黄金节"] >n [getChild(3).text="暂时错过这笔钱"] + @TextView[clickable=true]',
            '[text="京9黄金节"] >n TextView[text="换一换"] + *[clickable=true] + @TextView[clickable=true]',
            '[text="京9黄金节"] >n TextView[clickable=false] + TextView[clickable=true] + @TextView[clickable=true]',
            '[text="京9黄金节"] > View > TextView + View > View > @TextView[clickable=true] + View',
            '[text="京9黄金节"] >n @[text="领取"][clickable=true]',
            '[text="京9黄金节"] >n [text="先收下了"] + @TextView[clickable=true]',
          ],
        },
        {
          key: 1,
          name: '暂时错过这笔钱-×',
          matches: [
            '[text="京9黄金节"] >n [getChild(3).text="暂时错过这笔钱"] + @TextView[clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '摘到金叶子-立即领取-×',
          matches: [
            '[text="京9黄金节"] >n TextView[text="换一换"] + *[clickable=true] + @TextView[clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 3,
          name: '金叶子飞走啦-我知道了-×',
          matches: [
            '[text="京9黄金节"] >n TextView[clickable=false] + TextView[clickable=true] + @TextView[clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 130,
          name: '我的金叶筐-立即领',
          matches: [
            '[text="京9黄金节"] >n [getChild(0).text!~="体验.*|开通.*"] + @[text="立即领"][clickable=true]',
          ],
          excludeMatches: [
            '[text="京9黄金节"] >n TextView[text="换一换"] + *[clickable=true] + @TextView[clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 5,
          name: '我的金叶筐-立即领-×',
          matches: [
            '[text="京9黄金节"] > View > TextView + View > View > @TextView[clickable=true] + View',
          ],
        },
      ],
    },
    {
      key: 141,
      name: '京9黄金节-领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '领取',
          matches: ['[text="京9黄金节"] >n @[text="领取"][clickable=true]'],
          excludeMatches: [
            '[text="京9黄金节"] >n TextView[text="换一换"] + *[clickable=true] + @TextView[clickable=true]',
            '[text="京9黄金节"] >n [text="先收下了"] + @TextView[clickable=true]',
            '[text="京9黄金节"] >n TextView + TextView[clickable=true] + View + @TextView[clickable=true] + TextView',
            '[text="京9黄金节"] >n TextView[clickable=true] + @TextView[clickable=true] + TextView',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '恭喜获得-×',
          matches: [
            '[text="京9黄金节"] >n [text="先收下了"] + @TextView[clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '解锁奖池-立即抽奖',
          matches: [
            '[text="京9黄金节"] >n TextView + TextView[clickable=true] + View + @TextView[clickable=true] + TextView',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '恭喜获得-开心收下-×',
          matches: [
            '[text="京9黄金节"] >n TextView[clickable=true] + @TextView[clickable=true] + TextView',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '解锁奖池-立即抽奖-×',
          matches: [
            '[text="京9黄金节"] >n TextView + @TextView[clickable=true] + View + TextView[clickable=true] + TextView',
          ],
        },
      ],
    },
    //26.12.24-27.01.01 白条送你跨年好礼
    //https://show.jd.com/n/QwMWVE50ZrndKr0x/?pageKey=QwMWVE50ZrndKr0x
    {
      key: 150,
      name: '白条送你跨年好礼-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '赚礼物',
          actionDelay: 1000,
          matches: [
            '@[text="赚礼物"][clickable=true] - [desc~="剩余拆礼次数：0次"] <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[desc="关闭结果"][clickable=true] <n AlertDialog < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 150,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] <n View -2 [text!~=".*(白条|金条).*"] <n View <n View <n AlertDialog < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [150],
          key: 11,
          name: '与鹅宝对话3次',
          matches: [
            '@TextView[clickable=true] < View - [text="内容由 AI 生成，仅供参考"] < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [11],
          key: 12,
          name: '鹅宝AI-<',
          actionDelay: 5000,
          matches: [
            '@[desc="back"] < View[clickable=true] + [text="鹅宝AI"] <n View < View <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 13,
          name: '做任务赚礼物-×',
          actionDelay: 5000,
          matches: [
            '@[desc="关闭列表"][clickable=true] <n AlertDialog < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] <n View -2 [text!~=".*(白条|金条).*"] <n View <n View <n AlertDialog < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 151,
      name: '白条送你跨年好礼-拆今日礼物',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '拆今日礼物',
          actionDelay: 1000,
          matches: [
            '@[desc~="剩余拆礼次数：[1-9]次"][clickable=true] <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[desc="关闭结果"][clickable=true] <n AlertDialog < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得-×',
          matches: [
            '@[desc="关闭结果"][clickable=true] -n [text="恭喜获得"] < AlertDialog < View < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //26.12.31 看视频 赚现金
    //https://u.jr.jd.com/downloadApp/index.html?jumpUrl=https://content.jr.jd.com/shareProject/shortVideo/vertical/index.html?contentId=824242245632133120
    //做任务赚金币
    {
      key: 200,
      name: '看视频 赚现金-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.common.web.ui.WebActivity',
        '.bm.mainbox.main.MainActivity',
        '.bm.sh.jm.video.ui.VibratoActivity',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 5000,
          matches: [
            '[text="我的钱"] < ViewGroup < ViewGroup < ViewGroup - @ViewGroup[clickable=true] < ViewGroup < * [text="53/53"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|.*返回.*|.*继续.*|金币获取加倍中"]',
          ],
        },
        {
          key: 200,
          actionDelay: 2000,
          matches: [
            '[text="去完成"] < @ViewGroup[clickable=true] - [getChild(1).getChild(0).text!~="开通财宝消费卡|买一笔黄金|社区-稳健万元|今日赠送彩票券|去移动领话费"] < ViewGroup < ViewGroup < ViewGroup < FrameLayout -n FrameLayout > ViewGroup > [text="做任务赚金币"]',
          ],
        },
        {
          key: 11,
          actionDelay: 5000,
          matches: [
            '@ImageView[clickable=true] < ViewGroup + * [text="做任务赚金币"]',
          ],
          excludeMatches: [
            '[text="去完成"] < @ViewGroup[clickable=true] - [getChild(1).getChild(0).text!~="开通财宝消费卡|买一笔黄金|社区-稳健万元|今日赠送彩票券|去移动领话费"] < ViewGroup < ViewGroup < ViewGroup < FrameLayout -n FrameLayout > ViewGroup > [text="做任务赚金币"]',
          ],
        },
        {
          preKeys: [11],
          key: 12,
          matches: ['@ImageView[clickable=true] <n * [text="53/53"]'],
        },
      ],
    },
    {
      key: 201,
      name: '看视频 赚现金-上滑',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bm.common.web.ui.WebActivity',
        '.bm.mainbox.main.MainActivity',
        '.bm.sh.jm.video.ui.VibratoActivity',
      ],
      rules: [
        {
          key: 0,
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          actionDelay: 2000,
          actionCd: 20000,
          matches: [
            '[text~="([0-9]|[1-4][0-9]|5[0-2])/53"] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < @[vid="fl_operating_group"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|.*返回.*|金币获取加倍中"]',
          ],
        },
        {
          key: 1,
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          matches: ['@[vid="recycler_view"] >n [text="上滑继续看视频"]'],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|.*返回.*|金币获取加倍中"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20],
      key: 202,
      name: '养猪猪-看视频 赚现金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          preKeys: [20],
          key: 0,
          name: '返回<',
          matches: [
            '@[vid="back_button"][clickable=true] <n [vid="rl_root"] < SlideFrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.bm.sh.jm.video.ui.VibratoActivity'],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '首页-养猪猪',
          matches: [
            '[text="养猪猪"] <n ViewGroup < @FrameLayout[clickable=true] <n GridView < FrameLayout <   ViewPager < ViewGroup <n [vid="page_list"]',
          ],
          activityIds: ['.bm.mainbox.main.MainActivity'],
        },
        {
          preKeys: [1],
          key: 2,
          name: '赚粮食',
          matches: [
            '@[text="可领取"][id="J_footTask"][clickable=true] <n View <n View < View < View < WebView < * < [vid="webview"]',
          ],
          activityIds: ['.bm.common.web.ui.WebActivity'],
        },
      ],
    },
    //余额
    //https://web-pay.jdpay.com/m-wallet/balance/home
    {
      key: 210,
      name: '余额-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          name: '半屏弹窗-×',
          matches: [
            '@TextView[clickable=true] < View < AlertDialog <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 210,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] -n [text!~="体验.*|车险.*|首次.*|.*开通.*"] < View -n [text="天天赚现金"] <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [210],
          key: 11,
          name: '东东餐厅-返回',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[id="GameCanvas"] < [id="Cocos2dGameContainer"] - [id="fission-component-root"] < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //26.08.31-27.01.31 天天赚余额-26.11.29下线
    //https://show.jd.com/m/WdajVEdbegoZNRgk/?pageKey=WdajVEdbegoZNRgk
    {
      key: 211,
      name: '天天赚余额-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 211,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] < View -n TextView[text!~="您的车主权益待领取|购券包赠彩票券"] - View < View <n ListView -n [text="做任务赚余额"] <n View <n View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@TextView[width=height] -n [text~=".*天天赚余额奖励"] <n View < View <n View <n View < View < WebView < * < [vid="webview"]',
            '@TextView[width=height] - [getChild(1).text~=".*天天赚余额奖励"] <n View < AlertDialog <n WebView < * < [vid="webview"]',
            '@TextView[width=height] - [getChild(1).getChild(0).text~=".*天天赚余额奖励"] <n AlertDialog <n WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          name: '天天赚余额奖励-立即领取-×',
          anyMatches: [
            '@TextView[width=height] -n [text~=".*天天赚余额奖励"] <n View < View <n View <n View < View < WebView < * < [vid="webview"]',
            '@TextView[width=height] - [getChild(1).text~=".*天天赚余额奖励"] <n View < AlertDialog <n WebView < * < [vid="webview"]',
            '@TextView[width=height] - [getChild(1).getChild(0).text~=".*天天赚余额奖励"] <n AlertDialog <n WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //京东笔笔返
    //https://ipay.jd.com/pages/bbf/index
    {
      key: 220,
      name: '笔笔返-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 220,
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"][clickable=true] < View -(1,3) [text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] < View -(1,3) [getChild(1).text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 11,
          actionDelay: 2000,
          matches: [
            '[text="余额"] <n View <n @[id^="bubble-ci-"][clickable=true] <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] < View -(1,3) [text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] < View -(1,3) [getChild(1).text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 12,
          actionDelay: 5000,
          matches: [
            '[id="bbf-page"] < View < View < WebView < * < [vid="webview"] < [vid="web_all"] + * @Button[clickable=true] < [vid="common_webview_navbar_left"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] < View -(1,3) [text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
            '@[text="去完成"][clickable=true] < View -(1,3) [getChild(1).text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
            '[text="余额"] <n View <n @[id^="bubble-ci-"][clickable=true] <n View < View <n View <n [id="bbf-page"] < View < View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    {
      key: 221,
      name: '笔笔返-半屏弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          matches: [
            '@Button[text=""][clickable=true] - [getChild(0).text="今日限时福利"] < [name$="Dialog"] <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //小金库-购物返红包
    {
      key: 230,
      name: '购物返红包-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bm.common.web.ui.WebActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[text="查看全部任务"][clickable=true] <n View <n View <n View < View < View < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            '@[text="立即领取"][clickable=true] -4 [text!~=".*攒.*|体验.*|.*金库.*|完成.*"] <n View <n View < View < AlertDialog <n View < View < WebView < * < [vid="webview"]',
            '[text="立即领取"] < @View[clickable=true] -4 [text!~=".*攒.*|体验.*|.*金库.*|完成.*"] <n View <n View < View < AlertDialog <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          key: 230,
          actionDelay: 2000,
          anyMatches: [
            '@[text="立即领取"][clickable=true] -4 [text!~=".*攒.*|体验.*|.*金库.*|完成.*"] <n View <n View < View < AlertDialog <n View < View < WebView < * < [vid="webview"]',
            '[text="立即领取"] < @View[clickable=true] -4 [text!~=".*攒.*|体验.*|.*金库.*|完成.*"] <n View <n View < View < AlertDialog <n View < View < WebView < * < [vid="webview"]',
          ],
        },
        {
          preKeys: [230],
          key: 11,
          action: 'back',
          actionDelay: 5000,
          matches: ['[text="我的盯盘"] < ViewGroup - * [text="我的盯盘"]'],
          activityIds: ['.bm.mainbox.main.MainActivity'],
        },
      ],
    },
    {
      key: 231,
      name: '小金库-半屏弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '[id="main-button-pay-in"] <n View - @ImageButton[clickable=true] < View < View <n View < View <n WebView < * < [vid="webview"]',
          ],
          activityIds: ['.bm.common.web.ui.WebActivity'],
        },
      ],
    },
    {
      key: 232,
      name: '白条-半屏弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@ImageButton[clickable=true] - ImageButton[text="06405c0630ae32a8"][id="popupImage"] < View < View < View <n View < WebView < * < [vid="webview"]',
          ],
          activityIds: ['.bm.common.web.ui.WebActivity'],
        },
      ],
    },
    //26.07.24-26.12.31 东东养宠
    //https://u.jr.jd.com/uc-fe-wxgrowing/pet-planet/
    {
      scopeKeys: [20],
      key: 240,
      name: '东东养宠-返回-<',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          preKeys: [20],
          key: 240,
          actionDelay: 6000,
          matches: [
            '[id="GameCanvas"] < [id="Cocos3dGameContainer"] < [id="GameDiv"] < View < WebView < * < [vid="webview"]',
          ],
          excludeMatches: [
            'TextView[text~="浏览完成|正在浏览|浏览页面.*完成任务|浏览.*秒|.*返回.*|京东验证"]',
          ],
          activityIds: ['.bm.common.web.ui.WebActivity'],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '发现新版本-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          action: 'back',
          matches: [
            '@[vid="ib_close"][clickable=true] < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 401,
      name: '打开通知提醒-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          action: 'back',
          matches: [
            '@[vid="iv_close"][clickable=true] - [text="打开通知提醒"][vid="tv_title1"]',
          ],
        },
      ],
    },
  ],
});
