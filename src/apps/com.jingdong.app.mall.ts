import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jingdong.app.mall',
  name: '京东',
  groups: [
    {
      key: 0,
      name: '通用-去首页领京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 100,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        '.personel.FloatViewActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去首页领京豆|继续做任务-×',
          matches: [
            'ImageView[width=height][desc="关闭"] < FrameLayout - @View -n FrameLayout < ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout +n LinearLayout > [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '去首页领京豆-京喜自营-×',
          matches: [
            '@[text="去首页领京豆"][clickable=true] -n [text="点击【首页-京喜自营】入口即可领取"] <n View + TextView <n View <n View < View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '京东首页-京喜自营',
          matches: ['@[desc="京喜自营"] > ViewGroup > [text="京喜自营"]'],
          activityIds: ['.MainFrameActivity'],
        },
        {
          key: 3,
          name: '恭喜获得-开心收下',
          matches: [
            '@[text~="开心收下.*"] <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '通用-返回',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 100,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        '.personel.FloatViewActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          action: 'back',
          matches: [
            '[desc="返回"] +n * [text*="金融" || text*="京东特价版" || text="加载页面"]',
            '[text="点击立即返回"] - [getChild(0).getChild(0).text="已完成"] < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '[text~="京东AI购|看视频赚现金|去京东金融领京豆|.*签到领现金|京东金融｜能赚又能花"] < RelativeLayout -n @[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="挑好物逛京东特价版"] < RelativeLayout -n @[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          action: 'back',
          matches: [
            '@[text="此功能需访问京东金融APP"] <n View < View <n View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="back"] < @View < View < [id="J_ui-div"] < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '天天赚京豆',
          action: 'back',
          matches: [
            '@[text="做任务赚京豆"] <n View <n View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '京东健康-限时福利',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[text="back"] < View < View < View < View < View < View < View < View < View < View < View <n View < [id*="JDHDownloadLark"] < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '彩票券',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '[text="03e61e2045a1599e"] < View - @TextView < View <n View < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20, 40, 50, 80, 81, 160, 170, 320],
      key: 7,
      name: '通用-返回-其他',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
      ],
      rules: [
        {
          preKeys: [40],
          key: 0,
          name: '京东新品-<',
          action: 'back',
          actionDelay: 6000,
          matches: [
            'TextView[index=parent.childCount.minus(1)] - TextView - @TextView[width=height] < View - TextView < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [40],
          key: 1,
          name: '赚京豆-×',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@TextView[width=height] < View < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [160],
          key: 2,
          name: '圈子-8s',
          action: 'back',
          actionDelay: 8000,
          matches: [
            '@[desc="退出圈子"] < View < View < View <n WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [80, 81],
          key: 3,
          name: '圈子-10s',
          action: 'back',
          actionDelay: 11000,
          matches: [
            '@[desc="退出圈子"] < View < View < View <n WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [170],
          key: 4,
          name: '笔笔返现-6s',
          action: 'back',
          actionDelay: 6000,
          matches: [
            'TextView - @TextView < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [80, 81],
          key: 5,
          name: '笔笔返现-10s',
          action: 'back',
          actionDelay: 11000,
          matches: [
            'TextView - @TextView < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [300],
          key: 6,
          name: '抽免单还能送体检-AI*团队-<',
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            'Image[index=parent.childCount.minus(1)] < @View < View < View < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            'Image[width=height][index=parent.childCount.minus(1)] < @View < View < View < View < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [50],
          key: 7,
          name: '现金抽抽乐-<',
          action: 'back',
          actionDelay: 15000,
          matches: [
            '@[text="返回"] < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [50],
          key: 8,
          name: '权益中心-<',
          action: 'back',
          actionDelay: 15000,
          matches: [
            '@[text="返回上一级"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [50],
          key: 9,
          name: '进口啤酒-<',
          action: 'back',
          actionDelay: 15000,
          matches: [
            'Image[width=height][index=parent.childCount.minus(1)] < @View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [320],
          key: 10,
          name: '养大鹅-<',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '[text="03e6058058b35dde"] < @View < View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [20],
          key: 11,
          name: '东东超市游戏-<',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[id="gold-effect"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [20],
          key: 12,
          name: '京东超市卡-<',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[text="京东超市卡"] < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [20],
          key: 13,
          name: '京东超市-去结算-<',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '[text="search-icon"] < View - @TextView[clickable=true] < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [20],
          key: 14,
          name: '京东超市-搜索-<',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@Image[width=height] < View[width=height][clickable=true] < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [50, 80, 81, 90, 110, 300, 320],
      key: 8,
      name: '通用-返回-返回按钮',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
      ],
      rules: [
        {
          preKeys: [90, 300, 320],
          key: 0,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[text="返回按钮"] < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="返回按钮"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回按钮"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [80, 81, 110],
          key: 1,
          action: 'back',
          actionDelay: 11000,
          anyMatches: [
            '@[text="返回按钮"] < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="返回按钮"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回按钮"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [50],
          key: 2,
          action: 'back',
          actionDelay: 15000,
          anyMatches: [
            '@[text="返回按钮"] < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="返回按钮"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回按钮"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 3,
          name: '去领取',
          matches: [
            '@[text="去领取"] < View <n View + TextView[width=height] <n View <n View < View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [90],
      key: 9,
      name: '通用-返回-店铺页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.jshop.jshop.JshopMainShopActivity',
        'com.jd.lib.productdetail.ProductDetailActivity',
      ],
      rules: [
        {
          preKeys: [90],
          key: 0,
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[desc="返回"] < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [
        20, 22, 30, 40, 50, 60, 70, 71, 80, 81, 90, 94, 110, 122, 130, 140, 160,
        170, 210, 299, 300, 313,
      ],
      key: 10,
      name: '通用-返回-scopeKeys',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        '.MainFrameActivity',
        '.personel.FloatViewActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.jshop.jshop.JshopMainShopActivity',
        'com.jd.lib.productdetail.ProductDetailActivity',
        'com.jd.lib.videoimmersionstyleb.view.activity.VideoImmersionStyleBActivity',
        'com.jingdong.hybrid.halfsheet.WebHalfSheetActivity',
      ],
      rules: [
        {
          preKeys: [20, 50, 80, 90, 110, 140],
          key: 10,
          name: '半屏弹窗-×',
          actionDelay: 1000,
          anyMatches: [
            '@[name*="Image"] - [text~="天天抽奖|天天领权益"] < View < View < WebView < *',
            '@TextView - TextView - [text="能源工坊"] < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@ImageButton[desc="marketing"] - [desc="status"] < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@ImageView[width=height] - FrameLayout < RelativeLayout < FrameLayout < FrameLayout <n FrameLayout + LinearLayout > [id="android:id/content"]',
          ],
        },
        {
          preKeys: [
            10, 11, 20, 30, 40, 50, 60, 70, 71, 80, 81, 90, 94, 110, 122, 130,
            140, 170, 210, 299, 300, 313,
          ],
          key: 11,
          name: '已完成 点击立即返回',
          action: 'back',
          matches: [
            '[text="点击立即返回"] - [getChild(0).getChild(0).text="已完成"] < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [
            10, 12, 20, 30, 40, 50, 60, 70, 71, 80, 81, 90, 94, 110, 130, 140,
            170, 210, 299, 210, 213,
          ],
          key: 12,
          name: '已完成 点击立即返回-加载',
          action: 'back',
          matches: [
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [11, 12],
          key: 13,
          name: '放弃优惠',
          matches: [
            '@Button[text="放弃优惠"] <n View < Dialog < View <n View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [
        10, 13, 20, 30, 40, 50, 60, 80, 81, 90, 140, 160, 170, 180, 190, 200,
        300, 320, 330,
      ],
      key: 11,
      name: '通用-返回-频道页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          preKeys: [
            0, 10, 13, 20, 30, 40, 60, 90, 140, 180, 190, 300, 320, 330,
          ],
          key: 0,
          name: '频道页-<-6s',
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < FrameLayout < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1, 10, 160],
          key: 1,
          name: '频道页-<-8s',
          action: 'back',
          actionDelay: 8000,
          anyMatches: [
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < FrameLayout < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [2, 10, 80, 81],
          key: 2,
          name: '频道页-<-10s',
          action: 'back',
          actionDelay: 11000,
          anyMatches: [
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < FrameLayout < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [2, 10, 50],
          key: 3,
          name: '频道页-<-15s',
          action: 'back',
          actionDelay: 15000,
          anyMatches: [
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < FrameLayout < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 3, 4],
          key: 4,
          name: '直接离开|京东服务',
          anyMatches: [
            '@[text="直接离开"] <n View < View <n View <n View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout <n ViewPager < RelativeLayout < ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text="明天再来领奖励"] <n View < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < ViewPager < RelativeLayout < ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text="明天再来领奖励"] <n View < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < ViewPager < RelativeLayout < ViewGroup < FrameLayout < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [90, 160, 300],
      key: 12,
      name: '通用-返回-back',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
      ],
      rules: [
        {
          preKeys: [90, 160, 300],
          key: 0,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '[text="back"] < @View < View < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="back"] < View < @View < View <n View < View < View <n [id="J_babelOptPage"] < View <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="back"] < View < @View < View <n View < View < View <n [id="J_babelOptPage"] < View <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [
        20, 30, 40, 50, 60, 70, 71, 80, 81, 90, 110, 140, 150, 151, 170, 200,
        299, 300, 330,
      ],
      key: 13,
      name: '通用-返回-商品页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.productdetail.ProductDetailActivity'],
      rules: [
        {
          preKeys: [20, 60, 90, 140, 150, 151, 170, 200, 299, 300, 330],
          key: 13,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < FrameLayout <n ViewGroup <n LinearLayout < FrameLayout < [id="android:id/content"]',
            'ImageView < @[desc="返回"] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [80, 81, 110],
          key: 1,
          action: 'back',
          actionDelay: 11000,
          anyMatches: [
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < FrameLayout <n ViewGroup <n LinearLayout < FrameLayout < [id="android:id/content"]',
            'ImageView < @[desc="返回"] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [50],
          key: 2,
          action: 'back',
          actionDelay: 15000,
          anyMatches: [
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < FrameLayout <n ViewGroup <n LinearLayout < FrameLayout < [id="android:id/content"]',
            'ImageView < @[desc="返回"] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [70, 71],
          key: 3,
          action: 'back',
          actionDelay: 20000,
          anyMatches: [
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < FrameLayout <n ViewGroup <n LinearLayout < FrameLayout < [id="android:id/content"]',
            'ImageView < @[desc="返回"] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [30, 70, 71, 80, 81, 90, 140, 160, 200],
      key: 14,
      name: '通用-返回-活动会场页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
      ],
      rules: [
        {
          preKeys: [30, 90, 140, 200],
          key: 0,
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@ImageView[desc="返回"] < RelativeLayout <n [vid="root_layout"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [160],
          key: 1,
          action: 'back',
          actionDelay: 8000,
          anyMatches: [
            '@ImageView[desc="返回"] < RelativeLayout <n [vid="root_layout"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [80, 81],
          key: 2,
          action: 'back',
          actionDelay: 11000,
          matches: [
            '@ImageView[desc="返回"] < RelativeLayout <n [vid="root_layout"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [70, 71],
          key: 3,
          action: 'back',
          actionDelay: 20000,
          matches: [
            '@ImageView[desc="返回"] < RelativeLayout <n [vid="root_layout"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [
        20, 40, 50, 70, 71, 80, 81, 90, 140, 150, 151, 160, 170, 180, 200, 300,
        330,
      ],
      key: 15,
      name: '通用-返回-活动会场页-长',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
      ],
      rules: [
        {
          preKeys: [20, 40, 90, 140, 150, 151, 170, 180, 200, 300, 330],
          key: 0,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < * <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [160],
          key: 1,
          action: 'back',
          actionDelay: 8000,
          anyMatches: [
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < * <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [80, 81],
          key: 2,
          action: 'back',
          actionDelay: 11000,
          anyMatches: [
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < * <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [50],
          key: 3,
          action: 'back',
          actionDelay: 15000,
          anyMatches: [
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < * <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="返回"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [70, 71],
          key: 4,
          name: '京东特价版签到领现金-<',
          action: 'back',
          actionDelay: 20000,
          matches: [
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 3, 4, 5],
          key: 5,
          name: '放弃优惠|*离开',
          anyMatches: [
            '@Button[text="放弃优惠"] <n View < Dialog < View <n View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="暂时离开"] < View <n View < View <n View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="暂时离开"] < View <n View < View <n View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="先离开"] <n View <n View < View < View < View < View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="先离开"] <n View <n View < View < View < View < View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="back"] < @View + [text="PLUS会员"] <n View < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            'TextView - @TextView - View < View + Image <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20, 50, 70, 80, 110, 140, 150, 160, 170, 300, 320, 330],
      key: 16,
      name: '通用-返回-看视频|看小说',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.Discovery.view.DiscoveryActivity'],
      rules: [
        {
          preKeys: [20, 110, 140, 150, 170, 300, 320, 330],
          key: 0,
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[desc="返回"] < LinearLayout < FrameLayout < LinearLayout < ViewGroup < LinearLayout <n RelativeLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [160],
          key: 1,
          action: 'back',
          actionDelay: 8000,
          matches: [
            '@[desc="返回"] < LinearLayout < FrameLayout < LinearLayout < ViewGroup < LinearLayout <n RelativeLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [80],
          key: 2,
          action: 'back',
          actionDelay: 11000,
          matches: [
            '@[desc="返回"] < LinearLayout < FrameLayout < LinearLayout < ViewGroup < LinearLayout <n RelativeLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [50],
          key: 3,
          action: 'back',
          actionDelay: 15000,
          matches: [
            '@[desc="返回"] < LinearLayout < FrameLayout < LinearLayout < ViewGroup < LinearLayout <n RelativeLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [70],
          key: 4,
          action: 'back',
          actionDelay: 20000,
          matches: [
            '@[desc="返回"] < LinearLayout < FrameLayout < LinearLayout < ViewGroup < LinearLayout <n RelativeLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [30, 80, 110, 140, 150, 160, 170, 300, 313],
      key: 17,
      name: '通用-返回-看直播',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.mylive.view.activity.VideoLiveRoomActivity',
        'com.jd.lib.videoimmersionstyleb.view.activity.VideoImmersionStyleBActivity',
      ],
      rules: [
        {
          preKeys: [30, 80, 110, 140, 160, 170, 300, 313],
          key: 0,
          name: '建议开启边看边听-暂不开启',
          matches: [
            '@[text="暂不开启"] < LinearLayout -n [text="建议开启边看边听"] < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 30, 140, 170, 300, 313],
          key: 1,
          action: 'back',
          actionDelay: 6000,
          matches: [
            'ImageView < @[desc="关闭直播间"] < ViewGroup < FrameLayout <n FrameLayout < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 2, 160],
          key: 2,
          action: 'back',
          actionDelay: 8000,
          matches: [
            'ImageView < @[desc="关闭直播间"] < ViewGroup < FrameLayout <n FrameLayout < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 3, 80],
          key: 3,
          action: 'back',
          actionDelay: 11000,
          matches: [
            'ImageView < @[desc="关闭直播间"] < ViewGroup < FrameLayout <n FrameLayout < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [200],
          key: 4,
          action: 'back',
          actionDelay: 6000,
          matches: [
            'ImageView - ViewGroup < @[desc="返回"] < ViewGroup <n ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jd.lib.mylive.predict.view.activity.LiveNewPredictActivity',
          ],
        },
        {
          preKeys: [150],
          key: 5,
          action: 'back',
          actionDelay: 6000,
          matches: [
            'ImageView - ViewGroup - @ImageView[width=height] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jd.lib.videoimmersionstyleb.view.activity.VideoImmersionStyleBActivity',
          ],
        },
      ],
    },
    {
      scopeKeys: [50, 70, 140, 160],
      key: 18,
      name: '通用-返回-看小说赚钱',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity', '.bundle.taromodule.TaroActivity'],
      rules: [
        {
          preKeys: [160],
          key: 0,
          name: '弹窗广告-×',
          anyMatches: [
            '@[name*="Image"] - [name*="Image"] < View < View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[name*="Image"] - [name*="Image"] < View < View <n View < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          actionDelay: 1000,
          matches: [
            '@[desc="关闭"] <n View < View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1, 3],
          key: 2,
          name: '继续看书赚钱-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.6',
          },
          actionDelay: 2000,
          matches: [
            '[id="horizontal-read"] <n @View < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[name*="Image"] - [name*="Image"] < View < View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[name*="Image"] - [name*="Image"] < View < View <n View < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="关闭"] <n View < View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 3,
          action: 'back',
          actionDelay: 3000,
          matches: [
            'View[index=parent.childCount.minus(1)] - @TextView < View < View <n View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[name*="Image"] - [name*="Image"] < View < View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[name*="Image"] - [name*="Image"] < View < View <n View < View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="关闭"] <n View < View <n View < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [70, 140],
          key: 5,
          name: '小说赚钱-<',
          action: 'back',
          actionDelay: 10000,
          matches: [
            'View[height=0] - View - @View < @ViewGroup - ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [70, 140],
          key: 6,
          name: '小说赚钱-<-加载',
          action: 'back',
          actionDelay: 10000,
          matches: [
            '@ViewGroup[childCount=3] - ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'View[height=0] - View - View < @ViewGroup - ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20, 50, 140, 300],
      key: 19,
      name: '通用-返回-游戏',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jingdong.manto.ui.MantoActivityUp',
        'com.jingdong.manto.ui.MantoActivitySingleProcess',
        'com.jingdong.manto.ui.MantoActivitySingleProcessUp',
      ],
      rules: [
        {
          preKeys: [0, 20, 50, 140, 300],
          key: 0,
          name: '获取位置-拒绝',
          anyMatches: [
            '@[text="拒绝"] < LinearLayout -n [text="获取你的位置信息"] <n LinearLayout < [id="android:id/content"]',
            '@[text="取消"] < LinearLayout -n [text="京民通需要获取您的位置进行城市服务展示，请允许京民通获取您的定位"] < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 20, 140],
          key: 1,
          name: '关闭-⊙-6s',
          actionDelay: 6000,
          anyMatches: [
            '@[desc="关闭"] <n LinearLayout <n LinearLayout < LinearLayout <n RelativeLayout <n LinearLayout <n FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout <n LinearLayout <n RelativeLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 50],
          key: 2,
          name: '市民服务-⊙-15s',
          actionDelay: 15000,
          anyMatches: [
            '@[desc="关闭"] <n LinearLayout <n LinearLayout < LinearLayout <n RelativeLayout <n LinearLayout <n FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout <n LinearLayout <n RelativeLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 300],
          key: 3,
          name: '关闭-⊙-50s',
          actionDelay: 50000,
          anyMatches: [
            '@[desc="关闭"] <n LinearLayout <n LinearLayout < LinearLayout <n RelativeLayout <n LinearLayout <n FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout <n LinearLayout <n RelativeLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1, 2, 3],
          key: 4,
          name: '知道啦',
          matches: [
            '@[text="知道啦"][clickable=true] - LinearLayout - ImageView - ViewGroup < ViewGroup < [id="android:id/content"]',
          ],
          activityIds: ['.personel.FloatViewActivity'],
        },
        {
          preKeys: [1, 2, 3],
          key: 5,
          name: '关闭',
          matches: [
            '@[desc="关闭"] <n LinearLayout <n LinearLayout < LinearLayout <n RelativeLayout <n LinearLayout <n FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1, 2, 3],
          key: 6,
          name: '退出游戏',
          matches: [
            '@[text="退出游戏"] < LinearLayout -n RelativeLayout > [text="添加桌面快捷入口"] + ImageView',
          ],
        },
        {
          preKeys: [1, 2, 3, 4, 5, 6],
          key: 7,
          action: 'back',
          actionDelay: 1000,
          anyMatches: [
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < FrameLayout <n ViewGroup <n LinearLayout < FrameLayout < [id="android:id/content"]',
            'ImageView < @[desc="返回"] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.jd.lib.productdetail.ProductDetailActivity'],
        },
        {
          preKeys: [1, 2, 3, 4, 5, 6],
          key: 8,
          action: 'back',
          actionDelay: 1000,
          matches: [
            '@[desc="返回"] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['.WebActivity'],
        },
        {
          preKeys: [1, 2, 3, 4, 5, 6],
          key: 9,
          action: 'back',
          actionDelay: 1000,
          matches: [
            'ImageView - ViewGroup - @ImageView[width=height] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jd.lib.videoimmersionstyleb.view.activity.VideoImmersionStyleBActivity',
          ],
        },
      ],
    },
    //24.04.08-29.07.31 京东超市-每日签到 汪贝狂欢日 每月月底最后3天
    //https://pro.m.jd.com/mall/active/3xhqjGH1wMz5FaMgrfYhR22sFvqz/index.html
    //https://pro.m.jd.com/mall/active/3nh7HzSjYemGqAHSbktTrf8rrH8M/index.html
    {
      key: 20,
      name: '每日签到-赚更多汪贝',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 20,
          name: '去浏览|去关注|去加购|去玩儿|去观看',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去浏览"] -3 [text="浏览5S以上，可获得"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text~="去浏览|去关注|去加购|去玩儿|去观看"] <n View -n [text="赚更多汪贝"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="展开任务列表"] -n [text="赚更多汪贝"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '展开任务列表',
          matches: [
            '@[text="展开任务列表"] -n [text="赚更多汪贝"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '每日签到-签到得卡|奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '签到得卡|奖',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去签到"] <n [id="blackFiveSignInFloor"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text~="签到得(卡|奖)"] <n [id="follow-signin-business-floor"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] <n [id^="bab_aid"] < WebView < *',
            '@[text~="签到得(卡|奖)"] <n View < [id="follow-signin-business-floor"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '签到有奖',
          actionDelay: 2000,
          matches: [
            '@[text="去签到"] <n [id="blackFiveSignInFloor"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 2,
          name: '半屏弹窗-×-每日签到',
          anyMatches: [
            '@[name*="Image"] < View - [text="赚汪贝"] <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[name*="Image"] -n [getChild(1).text="汪贝"] <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text~="去浏览|去加购|去玩儿|去观看"] <n View -n [text="赚更多汪贝"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '每日签到-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '弹窗-×-立即抢购',
          matches: [
            '@View - [getChild(0).getChild(0).text="015346a384caa3ff"] < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 23,
      name: '每日签到-汪贝兑换商城-兑换-京东超市卡',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 10000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '兑换',
          matches: ['[text="汪贝日每天10点抢"] +2 @[text="兑换"]'],
        },
        {
          preKeys: [0],
          key: 1,
          name: '确认',
          matches: ['[text="是否确认兑换"] +n [text="取消"] + @[text="确认"]'],
        },
      ],
    },
    //来赚钱-限时秒杀
    //https://pro.m.jd.com/mall/active/kyQuYENcpSTbAcsdQXKHaa9oCdG/index.html
    {
      key: 24,
      name: '限时秒杀-立即抢',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: ['.WebActivity', 'com.jd.lib.ttt.page.TTTMultiPageActivity'],
      rules: [
        {
          key: 0,
          name: '立即抢',
          matches: [
            '@[text="立即抢"] -n [text="0.1"] <n View <n View <n [id="welfare-flash-sale"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '立即兑换',
          matches: [
            '@[text="立即兑换"] < View < View <n View < View < View < View < View < [id="hello"] < [id="m_common_content"] < WebView < *',
          ],
        },
      ],
    },
    //京东超市-黑色星期五 4.9抢15枚鸡蛋-周四 20:00/20:30/22:00-周五 10:00/16:00/20:00/22:00
    //https://pro.m.jd.com/mall/active/6g7nXqEqSD9FXFB4cStkfWD47qJ/index.html
    {
      key: 25,
      name: '黑色星期五-领券抢',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          name: '领券抢购',
          anyMatches: [
            '@[text="领券抢购"] < View -n [text="趣尝鲜五谷鲜鸡蛋15枚"] < View <n View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="4.90"] <n View <n View + @[text="领券抢购"] <n View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="4.90"] <n View <n View + @[text="领券抢购"] <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          activityIds: [
            'com.jd.lib.ttt.page.TTTMultiPageActivity',
            'com.jd.lib.babel.view.activity.BabelActivity',
          ],
        },
      ],
    },
    //25.01.15-25.03.30 内测时间
    //25.01.15-25.12.31 测试周期
    //25.12.05-26.03.31 京东省钱卡
    //https://mcard.jd.com/?cardIdEnc=_vxHkMHQS98=
    {
      key: 30,
      name: '京东省钱卡-去访问',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          key: 60,
          name: '去访问',
          matches: [
            '@[text="去访问"] <n View -n [text="做任务得奖励"] < View < View <n View < View <n View <n [id="sskTopContentId"] < View <n View < [text="京东省钱卡"] < *',
          ],
          excludeMatches: [
            '@[text="签到"] <n View <n View <n View <n View <n [id="sskTopContentId"] < View <n View < [text="京东省钱卡"] < *',
            '@TextView - [getChild(0).text="领取成功，恭喜获得"] < View < View <n View < [text="京东省钱卡"] < *',
            '@[text="领取奖励"] <n View -n [text="做任务得奖励"] < View < View <n View < View <n View <n [id="sskTopContentId"] < View <n View < [text="京东省钱卡"] < *',
            '@Image -n [text="奖励已领取"] < View < View <n [id="sskTopContentId"] < View <n View < [text="京东省钱卡"] < *',
          ],
        },
        {
          key: 11,
          name: '领取奖励',
          matches: [
            '@[text="领取奖励"] <n View -n [text="做任务得奖励"] < View < View <n View < View <n View <n [id="sskTopContentId"] < View <n View < [text="京东省钱卡"] < *',
          ],
        },
        {
          preKeys: [11],
          key: 12,
          name: '弹窗-×',
          matches: [
            '@Image -n [text="奖励已领取"] < View < View <n [id="sskTopContentId"] < View <n View < [text="京东省钱卡"] < *',
          ],
        },
      ],
    },
    {
      key: 31,
      name: '京东省钱卡-签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          key: 0,
          name: '签到',
          matches: [
            '@[text="签到"] <n View <n View <n View <n View <n [id="sskTopContentId"] < View <n View < [text="京东省钱卡"] < *',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '弹窗-×',
          matches: [
            '@TextView - [getChild(0).text="领取成功，恭喜获得"] < View < View <n View < [text="京东省钱卡"] < *',
          ],
        },
      ],
    },
    //PLUS会员
    //https://plus.m.jd.com/index
    //https://pro.m.jd.com/mall/active/6w3mq3TEifS3Js7G6f41YLMJj8N/index.html
    //25.05.23-27.04.29 PLUS开盲盒抽大奖
    //https://pro.m.jd.com/mall/active/2pjYk2h525q3hXAkeGCfd5TgmYBD/index.html
    {
      key: 40,
      name: '天天开盲盒-去浏览',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          key: 0,
          name: '弹窗-×',
          anyMatches: [
            '@Button <n View <n [name$="Dialog"] <n [id^="bab_aid"] < WebView < *',
            '@[text~="关闭.*奖.*弹窗"] <n Dialog < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 40,
          name: '去浏览',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去浏览"] <n View -n [id="daily-task-id"] <n View < View < View <n View < View <n [id^="bab_aid"] < WebView < *',
            '@[text$="去浏览"] <n View <n ListView < View < [id="page-task-list"] <n View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@Button <n View <n [name$="Dialog"] <n [id^="bab_aid"] < WebView < *',
            '@[text~="关闭.*奖.*弹窗"] <n Dialog < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 41,
      name: '天天开盲盒-再开一次',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          name: '再开一次',
          actionDelay: 2000,
          anyMatches: [
            '@[text~="再开一次 \\\\(剩余[1-9]+次\\\\)"] < View <n View < View < View <n View < View <n [id^="bab_aid"] < WebView < *',
            '@[text^="再开一次"] - [text~="我有([1-9]|[0-9]{2,})个盲盒"] < View <n View < View < View <n View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去浏览"] <n View -n [id="daily-task-id"] <n View < View < View <n View < View <n [id^="bab_aid"] < WebView < *',
            '@[text$="去浏览"] <n View <n ListView < View < [id="page-task-list"] <n View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="盲盒开奖中..."] <n View < View < View <n View < View <n [id^="bab_aid"] < WebView < *',
            '@Button <n View <n [name$="Dialog"] <n [id^="bab_aid"] < WebView < *',
            '@[text~="关闭.*奖.*弹窗"] <n Dialog < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //PLUS生活服务包-惊喜权益 每月8日 10点更新
    //https://pro.m.jd.com/mall/active/2xgcc7tN17DxZvKs7XQchcootw4h/index.html?sourceCode=zszicon
    {
      key: 42,
      name: '会员权益兑换',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          name: '积分+兑换',
          matches: [
            '@[text="1积分+￥0.1兑换"] <n View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 43,
      name: '会员权益兑换-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          name: '弹窗-×',
          matches: [
            'Image[text="关闭"] < @View <n View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //25.08.01开始 京东特价-天天签到抽奖
    //https://pro.m.jd.com/mall/active/4WMAPf9VCBdEE8Rva1AVEPH7CBbj/index.html
    {
      key: 50,
      name: '京东特价-天天签到抽奖-逛一逛',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.MainFrameActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 50,
          name: '逛一逛',
          action: 'clickNode',
          actionDelay: 2000,
          anyMatches: [
            '@[text="逛一逛"] <n View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="逛一逛"] < View <n View < View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="点击领奖"] <n View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="点击领奖"] < View <n View < View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '点击领奖',
          action: 'clickNode',
          anyMatches: [
            '@[text="点击领奖"] <n View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="点击领奖"] < View <n View < View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          name: '刷新试试',
          matches: [
            '@[text="刷新试试"] < View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 51,
      name: '京东特价-天天签到抽奖-去完成-首页访特价领红包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.MainFrameActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去完成',
          action: 'clickNode',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] -n [text~="首页访特价领.*"] - View < View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] < View -n [text~="首页访特价领.*"] - View < View < View < View <n View <n View - [getChild(0).getChild(0).name$="Image"] < View < View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '京东首页-特价',
          matches: [
            '@[text="特价"] < RelativeLayout < LinearLayout < HorizontalScrollView < RelativeLayout <n RelativeLayout < FrameLayout <n RelativeLayout < LinearLayout < FrameLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 52,
      name: '京东特价-天天签到抽奖-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.MainFrameActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '弹窗-×',
          matches: [
            '[desc="关闭"] < @FrameLayout < ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout -n LinearLayout > [id="android:id/content"]',
          ],
        },
      ],
    },
    //25.10.11-26.12.31 京东秒杀-天天刮京豆
    //https://pro.m.jd.com/mall/active/LXrBwmgGwkJs5GpTLn9qh2vhpeC/index.html-天天领豆
    //https://pro.m.jd.com/mall/active/25xqCADVDNAd1wTHojZv2p37yKBG/index.html-京豆
    //https://pro.m.jd.com/mall/active/4E1fFrgX1eGtWTc5KBNFzXMrh6xn/index.html
    {
      key: 60,
      name: '天天刮京豆-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 60,
          name: '去完成|去浏览',
          actionDelay: 2000,
          matches: [
            '@[text~=".*去(完成|浏览)"] <n View <n View <n * <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      scopeKeys: [60],
      key: 61,
      name: '天天刮京豆-去完成-从我的-京豆访问',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          preKeys: [60],
          key: 1,
          name: '前往【我的】页面',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.68',
          },
          anyMatches: [
            '@TextView + [getChild(1).desc="关闭"] > [getChild(1).desc^="从我的-京豆访问"] > TextView + Button[desc^="从我的-京豆访问"]',
            '@TextView + [getChild(1).text="关闭"] > [getChild(1).text^="从我的-京豆访问"] > TextView + Button[text^="从我的-京豆访问"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            'GridView >n ViewGroup > @Button > ViewGroup > [text="京豆"]',
          ],
          activityIds: ['.MainFrameActivity'],
        },
      ],
    },
    {
      scopeKeys: [60],
      key: 62,
      name: '天天刮京豆-去完成-访问互动游戏',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          preKeys: [60],
          key: 1,
          name: '点击【我的】-互动游戏',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.65',
          },
          matches: [
            '@TextView + [getChild(1).text="关闭"] > [getChild(1).text^="访问互动游戏"] > TextView + Button[text^="访问互动游戏"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            'GridView >n ViewGroup > Button > @ViewGroup > ViewGroup > [text="互动游戏"]',
          ],
          activityIds: ['.MainFrameActivity'],
        },
        {
          preKeys: [2],
          key: 3,
          matches: ['[text="互动游戏"] >n @View > [text="点击返回"]'],
        },
      ],
    },
    {
      key: 63,
      name: '天天刮京豆-去刮卡',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '开心收下-×',
          matches: [
            '@[text="关闭"] - [text~="[0-9]秒后自动关闭"] < View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '去刮卡',
          matches: [
            '@[text~=".*去刮卡"] <n View <n View <n * <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text~=".*(去浏览|去完成)"] - [text!*="AI"] <n View <n View <n * <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 2,
          name: '做任务解锁刮卡',
          anyMatches: [
            '@[desc="全部任务"] - [desc="做任务解锁刮卡"] - [desc="秒杀领豆"] - View > Button[desc~="做任务解锁刮卡 (?!.*AI).*做任务"]',
            '@TextView - [text="做任务解锁刮卡"] - TextView - * TextView[text~=".*浏览 刮卡.*"]',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            'View - @TextView - TextView < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 3,
          name: '立即刮卡',
          actionDelay: 3000,
          anyMatches: [
            'TextView - @[desc="立即刮卡"] - TextView <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            'Button - @[text="立即刮卡"] - Button <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            'View - @TextView - TextView < View <n View <n [id^="bab_aid"] < WebView < *',
            'View > [text="关闭"] + View > TextView + @Button[text!~="AI.*|.*已刮卡"]',
            '@[text="刮下一张"] + [text="稍后再说"]',
            'Image < View < View < View - @TextView < Dialog <n [id^="bab_aid"] < WebView < *',
            'View > TextView + View > @View > [text~="[0-9]秒后自动关闭"] + [desc="关闭"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '刮下一张',
          matches: [
            '[text="天天领豆"] >n @[text="刮下一张"] + [text="稍后再说"]',
          ],
        },
        {
          preKeys: [3],
          key: 5,
          name: '刮下一张×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.675',
          },
          matches: [
            'Image < View < View < View - @TextView < Dialog <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text="天天领豆"] >n @[text="刮下一张"] + [text="稍后再说"]',
          ],
        },
        {
          key: 6,
          matches: [
            'View > TextView + View > @View > [text~="[0-9]秒后自动关闭"] + [desc="关闭"]',
          ],
        },
      ],
    },
    {
      key: 64,
      name: '天天刮京豆-点*个商品',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          matches: [
            '[text="个商品"] -n [text="点"] <<n * View[index=0][childCount=10] > View[index=0] >n @[getChild(0).getChild(0).text="image"]',
          ],
          excludeMatches: [
            'View - @TextView - TextView < View <n View <n [id^="bab_aid"] < [text="天天领豆"] < *',
            '[text="全部任务"] - @[text="立即刮卡"] - [text="秒杀领豆"] - * Button[text~=".*待刮卡.*"]',
            '@[desc="全部任务"] - [desc="做任务解锁刮卡"] - [desc="秒杀领豆"] - View > Button[desc~="做任务解锁刮卡 (?!.*AI).*做任务"]',
            '@TextView - [text="做任务解锁刮卡"] - TextView - * TextView[text~=".*浏览 刮卡.*"]',
            'TextView - @[desc="立即刮卡" || text="立即刮卡"] - TextView <n View  <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[text="个商品"] -n [text="点"] <<n * View[index=1][childCount=10] > View[index=0] >n @[getChild(0).getChild(0).text="image"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          matches: [
            '[text="个商品"] -n [text="点"] <<n * View[index=0][childCount=10] > View[index=1] >n @[getChild(0).getChild(0).text="image"]',
          ],
        },
        {
          preKeys: [1, 2],
          key: 3,
          name: '点击领取*京豆',
          matches: [
            '[text="京豆"] -n [text="点击领取"] < View < View - [text="图片"]  < View < @View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '恭喜你获得奖励-我知道了-×',
          matches: [
            '@TextView + [text~="[0-9]+"] + [text="京豆"] + [text="我知道了"]',
          ],
        },
      ],
    },
    //26.01.01-26.12.31 国家补贴×超级补贴-天天领补贴
    //https://pro.m.jd.com/mall/active/DvFPmKRas9GYjDPZjT9NT14BAv6/index.html
    {
      key: 70,
      name: '天天领补贴-去完成+京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 70,
          actionDelay: 2000,
          anyMatches: [
            '[text~="去看看|去完成"] - [text*="京豆"] -2 [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text~="去看看|去完成"] - [getChild(1).text*="京豆"] - [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text="领取奖励"] - [text*="京豆"] -2 [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="领取奖励"] - [getChild(1).text*="京豆"] - [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@TextView[width=height][index=parent.childCount.minus(1)] -n [text="开心收下"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          anyMatches: [
            '[text="领取奖励"] - [text*="京豆"] -2 [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="领取奖励"] - [getChild(1).text*="京豆"] - [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] -n [text="开心收下"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] -n [text="开心收下"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 71,
      name: '天天领补贴-去完成+抽奖机会',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 71,
          actionDelay: 2000,
          anyMatches: [
            '[text~="去看看|去完成"] - [text*="抽奖机会"] -2 [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text~="去看看|去完成"] - [getChild(1).text*="抽奖机会"] - [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="去看看|去完成"] - [text*="京豆"] -2 [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text~="去看看|去完成"] - [getChild(1).text*="京豆"] - [text!~="分享.*|邀请.*"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="领取奖励"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@TextView[width=height][index=parent.childCount.minus(1)] -n [text="开心收下"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          matches: [
            '[text="领取奖励"] <n @View <n View < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] -n [text="开心收下"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 72,
      name: '天天领补贴-弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          anyMatches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] - View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@TextView[width=height][index=parent.childCount.minus(1)] - View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.03.15-27.05.31 便宜包邮-天天砸金蛋
    //https://pro.m.jd.com/mall/active/3iXU1kvcZaGz6Xf9L3cJ9aCS6ShN/index.html
    {
      key: 80,
      name: '天天砸金蛋-去完成+京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 80,
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] - [text*="京豆"] <n View <n View <n View - Button < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] - [text*="京豆"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] - [getChild(0).text*="京豆"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="恭喜获得"] <n View - Button[desc="关闭弹窗" || text="关闭弹窗"] < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          activityIds: [
            '.MainFrameActivity',
            'com.jd.lib.ttt.page.TTTMultiPageActivity',
            'com.jd.lib.babel.view.activity.BabelActivity',
          ],
        },
      ],
    },
    {
      key: 81,
      name: '天天砸金蛋-去完成+抽奖机会',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 81,
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] - [text~="完成任务，可获得奖励.*"] <n View <n View <n View - Button < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] - [text~="完成任务，可获得奖励.*"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] - [getChild(0).text~="完成任务，可获得奖励.*"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去完成"] - [text*="京豆"] <n View <n View <n View - Button < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] - [text*="京豆"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] - [getChild(0).text*="京豆"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="恭喜获得"] <n View - Button[desc="关闭弹窗" || text="关闭弹窗"] < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@TextView - View < View < View - Button[desc="关闭弹窗" || text="关闭弹窗"] < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          activityIds: [
            '.MainFrameActivity',
            'com.jd.lib.ttt.page.TTTMultiPageActivity',
            'com.jd.lib.babel.view.activity.BabelActivity',
          ],
        },
      ],
    },
    {
      key: 82,
      name: '天天砸金蛋-砸一下',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.MainFrameActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          anyMatches: [
            '@[text~="砸一下.*"] <n View <n View <n View - Button < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text~="砸一下.*"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去完成"] <n View <n View <n View - Button < View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@TextView - View < View < View - Button[desc="关闭弹窗" || text="关闭弹窗"] < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          matches: [
            '@TextView - View < View < View - Button[desc="关闭弹窗" || text="关闭弹窗"] < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      scopeKeys: [80],
      key: 83,
      name: '天天砸金蛋-去首页领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          preKeys: [80],
          key: 0,
          name: '恭喜您获得-去首页领取',
          matches: [
            '@TextView[index=parent.childCount.minus(1)] - [getChild(0).text~=".*京豆"] <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '恭喜您获得-开心收下',
          matches: [
            '@TextView[index=parent.childCount.minus(1)] - [getChild(0).text~=".*京豆"] <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '返回-<',
          action: 'back',
          matches: [
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '9.9包邮, 1元特价',
          matches: ['[desc="9.9包邮, 1元特价"] > ViewGroup > [text="1元特价"]'],
          activityIds: ['.MainFrameActivity'],
        },
        {
          preKeys: [3],
          key: 4,
          name: '点击领京豆',
          matches: [
            '[text="sign icon"] < View < View < @View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          activityIds: ['.MainFrameActivity'],
        },
      ],
    },
    //26.03.25-27.03.24 月黑风高-月光宝盒
    //https://pro.m.jd.com/mall/active/3MwGoRXcgfa3yFYKujMC2AsjmB3h/index.html
    {
      key: 90,
      name: '月光宝盒-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 90,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] -n TextView[text!~="邀请.*"] - View < View <n View - [text="做任务 赚次数"] <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text="去完成"] < @View <n View <n View <n [id^="bab_aid"] < WebView < *',
            '[text="去完成"] < @View <n View < View < View <n View <n [id^="bab_aid"] < WebView < *',
            '@[text="待领奖"] -n TextView[text!~="邀请.*"] - View < View <n View - [text="做任务 赚次数"] <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '[text="开心收下"] <n View <n @View <n [id^="bab_aid"] < WebView < *',
            '@View[childCount=2] - [id="chunk3"] - [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          matches: [
            '@[text="待领奖"] -n TextView[text!~="邀请.*"] - View < View <n View - [text="做任务 赚次数"] <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          position: {
            left: 'width * 0.5',
            top: 'height * 0.606',
          },
          actionDelay: 1000,
          matches: [
            '[text="开心收下"] <n View <n @View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 13,
          position: {
            left: 'width * 0.5',
            top: 'height * 0.606',
          },
          actionDelay: 1000,
          matches: [
            '@View[childCount=2] - [id="chunk3"] - [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text="开心收下"] <n View <n @View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 14,
          actionDelay: 5000,
          matches: [
            '[text="做任务 赚次数"] - @TextView < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text~="去完成|待领奖"] -n TextView[text!~="邀请.*"] - View < View <n View - [text="做任务 赚次数"] <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      scopeKeys: [90],
      key: 91,
      name: '月光宝盒-去完成-从首页访问月黑风高',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          preKeys: [90],
          key: 0,
          position: {
            left: 'width * 0.5',
            top: 'height * 0.606',
          },
          actionDelay: 1000,
          anyMatches: [
            '[text="去完成"] < @View <n View <n View <n [id^="bab_aid"] < WebView < *',
            '[text="去完成"] < @View <n View < View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [90],
          key: 1,
          position: {
            left: 'width * 0.5',
            top: 'height * 0.606',
          },
          actionDelay: 1000,
          matches: [
            '@View[childCount=2] - [id="chunk3"] - [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text="去完成"] < @View <n View <n View <n [id^="bab_aid"] < WebView < *',
            '[text="去完成"] < @View <n View < View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          matches: ['@[desc="月黑风高"] > ViewGroup > [text="月黑风高"]'],
          activityIds: ['.MainFrameActivity'],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '@[text="075e15f06e18eb7f.png!q50"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout <n ViewPager < RelativeLayout < ViewGroup < [vid="layout_main"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '赚次数',
          matches: [
            '@TextView - TextView - TextView <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      scopeKeys: [90],
      key: 92,
      name: '月光宝盒-去完成-预约月黑风高商品',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          anyMatches: [
            '[text="预约商品"] - [text~="[0-2]/3"] < View < View < View -n [id="dark-moon-feeds-container"] >n TextView +n View > TextView + @TextView',
            '[text="预约商品"] - [text~="[0-2]/3"] < View < View < View < View -n [id="dark-moon-feeds-container"] >n TextView +n View > TextView + @TextView',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          action: 'back',
          matches: [
            '@[desc="返回"] <n RelativeLayout < RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.jd.lib.productdetail.ProductDetailActivity'],
        },
        {
          key: 2,
          action: 'back',
          anyMatches: [
            '[text="返回领奖"] - [text="已完成"] < View < @View < View -n [id="dark-moon-feeds-container"]',
            '[text="返回领奖"] - [text="已完成"] < View < @View < View < View -n [id="dark-moon-feeds-container"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [90],
      key: 93,
      name: '月光宝盒-立即抽奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          preKeys: [1, 2, 14],
          key: 0,
          actionDelay: 2000,
          matches: [
            '[text~="[1-9][0-9]*"] <n View < @View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            'Image < View < View <n View < @View <n [id^="bab_aid"] < WebView < *',
            'Image < View < View <n View < View < @View <n [id^="bab_aid"] < WebView < *',
            '@View[childCount=1] - [name$="View"] - TextView - [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          position: {
            left: 'width * 0.5',
            top: 'height * 0.585',
          },
          actionDelay: 1000,
          anyMatches: [
            'Image < View < View <n View < @View <n [id^="bab_aid"] < WebView < *',
            'Image < View < View <n View < View < @View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          position: {
            left: 'width * 0.5',
            top: 'height * 0.585',
          },
          actionDelay: 1000,
          matches: [
            '@View[childCount=1] - [name$="View"] - TextView - [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            'Image < View < View <n View < @View <n [id^="bab_aid"] < WebView < *',
            'Image < View < View <n View < View < @View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 94,
      name: '月光宝盒-盲盒礼包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 94,
          matches: [
            '@[text="立即开"] <n View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="[1-9][0-9]*"] <n View < @View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          matches: [
            '@[text="点击领取"] <n View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.04.01-27.03.31 京东秒杀-幸运奖励
    //https://pro.m.jd.com/mall/active/Md9FMi1pJXg2q7qc8CmE9FNYDS4/index.html
    //https://pro.m.jd.com/mall/active/43mNbs4F53FUMVin65VHVYYKB94f/index.html
    //https://pro.m.jd.com/mall/active/z9JX362NWYGwm6TwWpaQ5UBnWW9/index.html
    {
      key: 101,
      name: '京东秒杀-签到领京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '签到领京豆',
          matches: [
            '@[text="签到领京豆"] < View <n View <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 108,
      name: '京东秒杀-幸运奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '幸运奖励-去解锁',
          matches: [
            '[text="去解锁"] <n @[id="cardViewIcon"] < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '恭喜您获得-去首页领取|开心收下',
          matches: [
            '@TextView[index=parent.childCount.minus(1)] - [getChild(0).text~=".*京豆"] <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '京东首页-秒杀',
          matches: ['@[desc="秒杀"] > ViewGroup > [text="秒杀"]'],
          activityIds: ['.MainFrameActivity'],
        },
        {
          key: 3,
          name: '幸运奖励-点击领取',
          anyMatches: [
            '[text="点击领取"] <n @[id="cardViewIcon"] <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="点击领取"] <n @[id="cardViewIcon"] < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [1],
          key: 5,
          name: '返回-<',
          action: 'back',
          actionDelay: 5000,
          anyMatches: [
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text=""] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < FrameLayout < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    //26.04.27-27.04.23 京东服务-天天签到抽奖
    //https://pro.m.jd.com/mall/active/jpeZLX5Lb3gpwH98tAaB8Y1HY99/index.html
    //26.09.29-26.12.31 京东家政-天天签到抽奖
    //https://pro.m.jd.com/mall/active/jpeZLX5Lb3gpwH98tAaB8Y1HY99/index.html
    {
      key: 110,
      name: '京东服务-天天签到抽奖-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 110,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] -n [text!~="邀请.*"] - View < View[id^="taskItem"] <n View <n View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去抽奖"] <n View[id^="taskItem"] <n View <n View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="02761c52195b8a45"] - [text~="恭喜抽中.*个京豆"] < View < View < View < View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '去抽奖',
          actionDelay: 1000,
          matches: [
            '@[text="去抽奖"] <n View[id^="taskItem"] <n View <n View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 111,
      name: '京东服务-天天签到抽奖-去完成-从首页访问京东家政',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 111,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] -n [text~="邀1请.*"] - View < View[id^="taskItem"] <n View <n View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去抽奖"] <n View[id^="taskItem"] <n View <n View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="02761c52195b8a45"] - [text~="恭喜抽中.*个京豆"] < View < View < View < View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '去抽奖',
          actionDelay: 1000,
          matches: [
            '@[text="去1抽奖"] <n View[id^="taskItem"] <n View <n View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 112,
      name: '京东服务-弹窗',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '弹窗-×-立即领取',
          matches: [
            '@Image[text="11bc3eede4b90fb5"] < View < [id="close_btn"] <n [id="coupon_modal_content"] < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.05.06-26.12.31 JOY游记
    //https://pro.m.jd.com/mall/active/3VeB2YCUT4XLVJKWM3W5wXMA7JXG/index.html
    {
      key: 121,
      name: 'JOY游记-收集图鉴',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去领奖',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去领奖"] < View[clickable=true] <n View <n View <n View < View <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="去领奖"][clickable=true] <n View <n View <n View <n View < View <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="开心收下"] -n [text="京豆奖励"] < View <n View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text="京豆奖励"] < View < View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '收集图鉴-×',
          actionDelay: 5000,
          matches: [
            '@[text="0276048048845724"] < View[clickable=true] -n [text="收集图鉴"] < View < View < View <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去领奖"] < View[clickable=true] <n View <n View <n View < View <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="去领奖"][clickable=true] <n View <n View <n View <n View < View <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 122,
      name: 'JOY游记-宠物互动赢红包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 122,
          name: '逛一逛',
          actionDelay: 2000,
          matches: [
            '@[text="逛一逛"] < View[clickable=true] <n View < View < View < View < View < View - [text="做任务提升心情"] < View <n View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '优惠券奖励已到账-开心收下',
          actionDelay: 2000,
          matches: [
            '@[text="开心收下"][clickable=true] <n View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          name: '×',
          actionDelay: 5000,
          matches: [
            '@[text="关闭"] < View[clickable=true] < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="逛一逛"] < View[clickable=true] <n View < View < View < View < View < View - [text="做任务提升心情"] < View <n View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"][clickable=true] <n View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.05.14-27.05.13 领券中心-天天领京豆25.12.29起
    //https://pro.m.jd.com/mall/active/VAjs3vpayA513UwxL5XC4eGBXqY/index.html?babelChannel=ttt128&linkTopTab=best&jumpTab=1&visitScene=page1
    {
      key: 130,
      name: '天天领京豆-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.MainFrameActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 130,
          name: '去完成',
          actionDelay: 3000,
          matches: [
            '@[text="去完成"] < View[clickable=true] <n View < View < View < View < View <n View < View < View <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[desc="关闭"] < FrameLayout[clickable=true] <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n ViewPager < RelativeLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[desc="关闭"] < FrameLayout[clickable=true] <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < ViewPager < RelativeLayout <n ViewGroup < RelativeLayout < ViewPager < RelativeLayout < LinearLayout < FrameLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 11,
          name: '恭喜抽中*-开心收下-×',
          anyMatches: [
            '@[desc="关闭"] < FrameLayout[clickable=true] <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n ViewPager < RelativeLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[desc="关闭"] < FrameLayout[clickable=true] <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < ViewPager < RelativeLayout <n ViewGroup < RelativeLayout < ViewPager < RelativeLayout < LinearLayout < FrameLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 131,
      name: '天天领京豆-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.MainFrameActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '弹窗-×-幸运惊喜奖励-开心收下',
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] -n TextView < View < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '弹窗-×-恭喜获得',
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] <n [id="dev-popup-main"] < View < View <n View < View < View < View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 2,
          name: '弹窗-×-开启定位领更多神券-去开启',
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] - TextView < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.06.28-27.05.31 互动游戏
    //https://pro.m.jd.com/mall/active/3fcyrvLZALNPWCEDRvaZJVrzek8v/index.html
    {
      key: 140,
      name: '互动游戏-逛一逛/去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.productdetail.ProductDetailActivity',
      ],
      rules: [
        {
          key: 140,
          name: '逛一逛|去完成',
          actionDelay: 2000,
          anyMatches: [
            '[text~="逛一逛|去完成"] < @View -n [text~="浏览.*"] <n View < View <n View - [text="做任务 攒经验"] < View <n View < View < View <n [id^="bab_aid"] < WebView < *',
            '[text~="逛一逛|去完成"] < @View -n [text~="浏览.*"] <n View < View < View <n View < View < View - [text="做任务 攒经验"] < View <n View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@TextView - TextView < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '做任务 攒经验-×',
          actionDelay: 5000,
          matches: [
            '[text="做任务 攒经验"] < View - @TextView < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="逛一逛|去完成"] < @View -n [text~="浏览.*"] <n View < View <n View - [text="做任务 攒经验"] < View <n View < View < View <n [id^="bab_aid"] < WebView < *',
            '[text~="逛一逛|去完成"] < @View -n [text~="浏览.*"] <n View < View < View <n View < View < View - [text="做任务 攒经验"] < View <n View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 141,
      name: '互动游戏-签到领奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 0,
          name: '签到领奖',
          matches: [
            '@[text^="今日奖励"] < [id="ihub-wg-skeleton-id-online-gift"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
            '@TextView - TextView < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '立即签到|我知道了|明天继续',
          matches: [
            '@[text~="立即签到|我知道了|明天继续"] < View <n View <n View <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="开心收下"] -n [text="京豆奖励"] < View <n View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text="京豆奖励"] < View < View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 2,
          name: '特别奖励已到账-开心收下',
          actionDelay: 1000,
          anyMatches: [
            '@[text="开心收下"] -n [text="京豆奖励"] < View <n View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text="京豆奖励"] < View < View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 142,
      name: '互动游戏-攒经验|领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 0,
          name: '攒经验 ›',
          actionDelay: 3000,
          anyMatches: [
            '@[text="攒经验 ›"] < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="攒经验 ›"] < View <n View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text^="今日奖励"] < [id="ihub-wg-skeleton-id-online-gift"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] <n [id^="bab_aid"] < WebView < *',
            '@TextView - TextView < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text="京豆奖励"] < View <n View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text="京豆奖励"] < View < View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '[text="做任务 攒经验"] < View - @TextView < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '领取',
          actionDelay: 2000,
          anyMatches: [
            '@Button[desc="领取"] <n View < View < View <n View < View < View - [text="全部奖励已解锁"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@Button[text="领取"] <n View <n View < View <n View < View < View < View - [text="全部奖励已解锁"] <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text="做任务 攒经验"] < View - @TextView < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text="京豆奖励"] < View <n View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text="京豆奖励"] < View < View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.08.19-27.08.19 京东拍卖-猜价格赢京豆
    //https://pro.m.jd.com/mall/active/3xVB23LvQ7W5hEQVeMKbuu53wLn/index.html
    {
      key: 150,
      name: '猜价格赢京豆-去完成-京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 150,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] -n [text="京豆"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="展开更多任务"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="关闭"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '展开更多任务',
          matches: [
            '@[text="展开更多任务"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          name: '完成浏览-开心收下',
          matches: [
            '@[text="开心收下"] <n View <n View + [text="关闭"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 151,
      name: '猜价格赢京豆-去完成-猜价次数',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 151,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] -n [text="猜价次数"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="展开更多任务"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="关闭"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] -n [text="京豆"] <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '展开更多任务',
          matches: [
            '@[text="展开更多任务"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          name: '完成浏览-开心收下',
          matches: [
            '@[text="开心收下"] <n View <n View + [text="关闭"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.08.20-27.08.18 权益中心-签到开盲盒-天天开盲盒
    //https://pro.m.jd.com/mall/active/34bpxyqcsNkowPnSfyhS1c11qwga/index.html
    {
      key: 160,
      name: '签到开盲盒-去浏览',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        '.personel.FloatViewActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 11,
          name: '一键领取盲盒奖品',
          matches: [
            '@Button[text="一键领取盲盒奖品"] < View <n View < View <n [name$="Dialog"] < [name$="Dialog"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          key: 12,
          name: '点击领取',
          matches: [
            '@Button[text="点击领取" || desc="点击领取"] <n View <n [name$="Dialog"] < [name$="Dialog"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          key: 160,
          name: '去浏览',
          anyMatches: [
            '@[desc$="去浏览" || text$="去浏览"] < View <n View < View <n View <n [name$="Dialog"] < [name$="Dialog"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[desc$="去浏览" || text$="去浏览"] <n View < View <n View <n [name$="Dialog"] < [name$="Dialog"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[desc$="去浏览" || text$="去浏览"] <n View <n View <n [name$="Dialog"] < [name$="Dialog"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[desc$="去浏览" || text$="去浏览"] <n View <n [name$="Dialog"] < [name$="Dialog"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
      ],
    },
    //26.08.21-27.05.13 整点秒杀 抢20元金券-天天赚京豆
    //https://pro.m.jd.com/mall/active/3iXU1kvcZaGz6Xf9L3cJ9aCS6ShN/index.html
    {
      key: 170,
      name: '天天赚京豆-去完成+京豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 170,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] -2 [text!~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] -2 [text!~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text="0153164076a67fc0"] < @View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 171,
      name: '天天赚京豆-去完成+砸金蛋机会',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 171,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] -2 [text~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] -2 [text~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去完成"] -2 [text!~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] -2 [text!~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      scopeKeys: [170],
      key: 172,
      name: '天天赚京豆-去完成-完成任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          preKeys: [170],
          key: 0,
          matches: [
            '[text="0153164076a67fc0"] < @View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            'ImageView < @[desc="领券中心20元金券"] < ViewGroup <n ViewGroup < HorizontalScrollView < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n RecyclerView < FrameLayout < LinearLayout < LinearLayout < RelativeLayout < RelativeLayout <n ViewPager < RelativeLayout < LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['.MainFrameActivity'],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="01530f20f0d91f23"] < @View < View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
        },
      ],
    },
    {
      key: 173,
      name: '天天赚京豆-砸一下',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '砸一下',
          anyMatches: [
            '@[text~="砸一下 \\\\(剩余[1-9][0-9]*次\\\\)"] <n View < View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text~="砸一下 \\\\(剩余[1-9][0-9]*次\\\\)"] <n View < View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去完成"] -2 [text~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="去完成"] -2 [text~=".*砸金蛋机会"] -2 [text!~="逛市民服务领京豆|下单抽大奖|签到领无门槛红包"] -n [text="做任务"] < View <n View <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="02760480480fb046"] < @View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '弹窗-×',
          matches: [
            '[text="02760480480fb046"] < @View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 174,
      name: '天天赚京豆-弹窗',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '领取成功-去使用-×',
          matches: [
            'TextView - @TextView - [getChild(0).text="去使用"] <n View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 2,
          name: '残忍退出',
          matches: [
            '@[text="残忍退出"] < View <n View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            'TextView - @TextView - [getChild(0).text="去使用"] <n View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //充值中心
    //https://txsm-m.jd.com
    //26.09.18-26.12.31 赚话费
    //https://pro.m.jd.com/mall/active/eEcYM32eezJB7YX4SBihziJCiGV/index.html
    {
      key: 180,
      name: '赚话费-立即前往',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 180,
          name: '立即前往',
          actionDelay: 2000,
          matches: [
            '@[text="立即前往"] <n View +n [text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="立即签到"] +n [text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="立即领取"] <n View +n [text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '立即领取',
          matches: [
            '@[text="立即领取"] <n View +n [text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          name: '赚取更多充值金',
          actionMaximum: 1,
          matches: [
            '@[text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="立即签到"] +n [text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text~="立即前往|立即领取"] <n View +n [text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 181,
      name: '赚话费-立即签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.WebActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '立即签到',
          matches: [
            '@[text="立即签到"] +n [text="赚取更多充值金"] <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@TextView[index=parent.childCount.minus(1)] - TextView <n View < View - [id="babelFeedsTab"] <n [id^="bab_aid"] < WebView < *',
            '@TextView[index=parent.childCount.minus(1)] - TextView <n View < View <n View - [id="babelFeedsTab"] <n [id^="bab_aid"] < WebView < *',
            '@View - [desc="签到领京豆马上签到"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@View - [desc="签到领京豆马上签到"] < View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.09.20-27.08.31 看病买药-天天低价
    //https://pro.m.jd.com/mall/active/3RLqT5qKR4uVAXKxezQTYL9ArSR2/index.html
    {
      key: 190,
      name: '天天低价-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 190,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] <n View -n [text="做任务赚更多京豆"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 191,
      name: '天天低价-去加购',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 190,
          name: '去加购',
          actionDelay: 2000,
          matches: [
            '@[text="去加购"] <n View <n View -n [text="做任务赚更多京豆"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去完成"] <n View -n [text="做任务赚更多京豆"] < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 192,
      name: '天天低价-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 0,
          name: '去京东健康App限时领*京豆-自动领取中',
          matches: [
            '@[text~="自动领取中.*"] < View <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 198,
      name: '京东首页-看病买药',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bundle.taromodule.TaroActivity',
        'com.jingdong.common.jdreactFramework.activities.JDReactNativeCommonActivity',
      ],
      rules: [
        {
          key: 0,
          name: '恭喜您获得-去首页领取',
          anyMatches: [
            'ImageView[width=height] < ViewGroup -n @ViewGroup[childCount=0] - View -n ImageView < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < ViewGroup -n @ViewGroup[childCount=0] - View -n ImageView < ViewGroup < ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '恭喜您获得-去首页领取-加载',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.75',
          },
          actionDelay: 1000,
          matches: [
            'ViewGroup[childCount=1][index=parent.childCount.minus(1)] - @ViewGroup[childCount=1] <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'ImageView[width=height] < ViewGroup -n @ViewGroup[childCount=0] - [text="京豆"] -n ImageView < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          name: '京东首页-看病买药',
          matches: ['@[desc="看病买药"] > ViewGroup > [text="看病买药"]'],
          activityIds: ['.MainFrameActivity'],
        },
        {
          key: 3,
          name: '恭喜您领取成功-开心收下',
          anyMatches: [
            'ImageView[width=height] < ViewGroup -n @ViewGroup[childCount=0] -n [text="京豆"] -n ImageView < ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < ViewGroup - @ViewGroup - View - View - ImageView < ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '逛看病买药频道-<',
          action: 'back',
          anyMatches: [
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [3],
          key: 5,
          name: '逛看病买药频道-<加载',
          action: 'back',
          anyMatches: [
            'ViewGroup[childCount=1][index=parent.childCount.minus(1)] - @ViewGroup[childCount=1] <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ViewGroup[index=parent.childCount.minus(1)] - ViewGroup - @ViewGroup[childCount=4] <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [4, 5],
          key: 6,
          name: '逛看病买药频道-暂时离开',
          matches: [
            '[text="暂时离开"] < @ViewGroup < ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20, 40, 50, 70, 71, 80, 90, 140, 170, 300],
      key: 199,
      name: '通用-返回-逛看病买药频道',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bundle.taromodule.TaroActivity',
        'com.jingdong.common.jdreactFramework.activities.JDReactNativeCommonActivity',
      ],
      rules: [
        {
          preKeys: [40, 50, 70, 71, 80, 90, 140, 170, 300],
          key: 0,
          name: '半屏广告-×',
          actionDelay: 1000,
          anyMatches: [
            '@ImageView[width=height] < ViewGroup - ImageView < ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
            '@ImageView[width=height] < ViewGroup - ImageView < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
            '@ImageView < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [20, 40, 50, 70, 71, 80, 90, 140, 170, 300],
          key: 1,
          name: '弹窗广告-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 1.09',
          },
          actionDelay: 1000,
          matches: [
            '@ImageView[width=height] < ViewGroup - ImageView < ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [20, 40, 50, 70, 71, 80, 90, 140, 170, 300],
          key: 2,
          name: '弹窗广告-×<0',
          position: {
            left: 'width * 40',
            top: 'height * 40',
          },
          actionDelay: 1000,
          matches: [
            '@ImageView[height<0] < ViewGroup - ImageView < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 20, 40, 90, 140, 170, 300],
          key: 3,
          name: '逛看病买药频道-<-6s',
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 80],
          key: 4,
          name: '逛看病买药频道-<-10s',
          action: 'back',
          actionDelay: 10000,
          anyMatches: [
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 50],
          key: 5,
          name: '逛看病买药频道-<-15s',
          action: 'back',
          actionDelay: 15000,
          anyMatches: [
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 70],
          key: 6,
          name: '逛看病买药频道-<-20s',
          action: 'back',
          actionDelay: 20000,
          anyMatches: [
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height] < @ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [3, 4, 5, 6, 7],
          key: 7,
          name: '逛看病买药频道-暂时离开',
          anyMatches: [
            'View < @ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '[text="暂时离开"] < @ViewGroup < ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //26.11.03-26.12.31 健康守护
    //https://pro.m.jd.com/mall/active/22waCSVVgE7bZ2PNR8EcuphmZAHd/index.html
    {
      key: 200,
      name: '健康守护-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          key: 200,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@TextView - [text!~=".*邀请.*"] -3 [text*="0/1" || text~=".*[0-2]/3.*"] <n View <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] - TextView <n View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [200],
          key: 11,
          name: '添加药师微信-关闭页面',
          actionDelay: 6000,
          matches: [
            '@[desc="关闭页面"][vid="web_close"] -n [desc="返回"] < RelativeLayout <n [vid="root_layout"]',
          ],
        },
      ],
    },
    {
      key: 201,
      name: '健康守护-弹窗广告',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          key: 0,
          name: '弹窗-×',
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] - TextView <n View < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.11.23-26.12.31 美的家电套购福利专区
    //https://pro.m.jd.com/mall/active/wszNtgGCK3HW3nVckCB9V5AUuy3/index.html
    {
      key: 202,
      name: '美的8888-去搜索',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '去搜索',
          position: {
            left: 'width * 0.85',
            top: 'height * 0.59',
          },
          actionDelay: 2000,
          actionMaximum: 2,
          anyMatches: [
            '@[text="去搜索>"] < View <n View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="奖品"] - [text="规则"] < View - Image < View < @View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
        },
        {
          preKeys: [0],
          key: 11,
          name: '半屏弹窗-×',
          actionDelay: 2000,
          matches: [
            '@ImageView - ViewGroup < Button[desc="关闭"] < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.bundle.aigclib.poplayer.JDAiChatActivity'],
        },
        {
          preKeys: [0],
          key: 12,
          name: '半屏弹窗-×-搜索页',
          actionDelay: 2000,
          matches: [
            '[text="关闭"] < @View < View <n View < View < [id="mkt-fe-root"] < View < WebView < *',
          ],
          activityIds: ['com.jd.lib.aigc.activity.AiHelpHomeActivity'],
        },
        {
          preKeys: [0, 11, 12],
          key: 13,
          name: '返回<',
          action: 'back',
          actionDelay: 3000,
          anyMatches: [
            '@[desc="返回"] < RelativeLayout < RelativeLayout < LinearLayout < LinearLayout <n FrameLayout < FrameLayout < ViewGroup < DrawerLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '[desc="返回"] < @ViewGroup < ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < RelativeLayout < LinearLayout < LinearLayout <n FrameLayout < FrameLayout < ViewGroup < DrawerLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          activityIds: ['com.jd.lib.search.view.Activity.ProductListActivity'],
        },
      ],
    },
    //26.12.17-26.12.25 年度精品盛典投票
    //https://pro.jd.com/mall/active/31sdUCJd5FfCbYvFMpWVjBjZ3orb/index.html
    {
      key: 210,
      name: '年度精品盛典投票-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 210,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] <n View <n View < View - [getChild(0).text="做任务赚人气值"] < View <n View < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '做任务赚人气值',
          actionDelay: 2000,
          matches: [
            '[text="做任务赚人气值"] < @View <n View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="关闭"] < View < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@[text="关闭"] <n View < View < View < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          name: '去送人气值',
          actionDelay: 2000,
          matches: [
            '@[text="去送人气值"] <n View < View <n View < View < View < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //26.10.12-26.11.11 京享红包
    //https://u.jd.com/FDT8Var
    {
      key: 299,
      name: '京享红包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
        'com.jd.lib.productdetail.ProductDetailActivity',
      ],
      rules: [
        {
          key: 299,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '[text="去完成"] < @View <n View <n View <n View <n View < View < [id="union-coupon-sdk"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          matches: [
            '[text="4c1b204204e75dd7"] < View < View < @View <n View <n View <n View < View < [id="union-coupon-sdk"] < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //汪汪庄园
    //https://joypark.jd.com?activityId=99DZNpaCTAv8f4TuKXr0Ew
    {
      key: 300,
      name: '汪汪庄园-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity', '.personel.FloatViewActivity'],
      rules: [
        {
          key: 300,
          name: '去完成',
          actionDelay: 2000,
          actionMaximum: 3,
          anyMatches: [
            '@TextView - [text~="完成可得汪币.*"] - [text!~="精选好物热卖中.*"] <n View < View <n View - [text="close"] < View < View <n View <n View < View < WebView < *',
            '@TextView - [text~="完成可得汪币.*"] - [text!~="精选好物热卖中.*"] <n View < View < View <n View < View < View < View < View - [text="close"] < View < View <n View <n View < View < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          key: 11,
          name: '恭喜获得-领取奖励',
          matches: [
            '@[text="领取奖励"] <n View + [text="close"] <n View < View <n View <n View < View < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 301,
      name: '汪汪庄园-离线汪币奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity', '.personel.FloatViewActivity'],
      rules: [
        {
          key: 0,
          name: '确定-×',
          matches: [
            '@[text="close"] - [text="offline_bottom_btn"] <n View < View <n View <n View < View < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '赚汪币',
          actionDelay: 2000,
          actionMaximum: 1,
          matches: [
            '[id="newJoy"] - @[name*="Image"] <n View <n View < View < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
            '@[text="close"] <n View < View <n View <n View < View < WebView < *',
          ],
        },
      ],
    },
    //东东农场
    //https://pro.m.jd.com/mall/active/42HV4J3Q87B2xFQMJk81PCc1mEs3/index.html
    //https://h5.m.jd.com/pb/015686010/Bc9WX7MpCW7nW9QjZ5N3fFeJXMH/index.html
    {
      key: 310,
      name: '东东农场-参与固定渠道任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 0,
          name: '去*领取',
          actionDelay: 2000,
          matches: [
            'Button - @[name*="Image"] < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
            '@Button[width=height] <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '京东首页-东东农场',
          matches: ['@[desc="东东农场"] > ViewGroup > [text="东东农场"]'],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
          activityIds: ['.MainFrameActivity'],
        },
        {
          key: 2,
          name: '京豆',
          matches: [
            '@Button[text~=".*京豆"] < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
            '[name~=".*Button|TextView"] - @[name*="Image"] < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 3,
          name: '开心收下',
          matches: [
            'TextView - @[name*="Image"] < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 311,
      name: '东东农场-签到领红包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 0,
          name: '点击领奖',
          actionDelay: 2000,
          matches: [
            '@[text*="点击领奖"][id="signIn-float-wrapper"] <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
            '@Button[width=height] <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '[name~=".*Button|TextView"] - @[name*="Image"] < View <n View <n [id^="bab_aid"] < WebView < *',
            '@Button[text~=".*京豆"] < View <n View < View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '@TextView < View < View < View < View < View < View <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="关闭弹窗"] <n View < View < View <n [id^="bab_aid"] < WebView < *',
            '@TextView < View < View < View < View < View < View < View - TextView < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="关闭"] <n View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '7天限时礼包-*奖励*',
          matches: [
            '@[text~=".*奖励.*"] <n View - [text="7天限时礼包"] < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 2,
          name: '恭喜中奖啦-×',
          matches: [
            '@TextView < View + [text="浇水次数达到1次"] <n View < View < View < View < View < View - TextView < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 3,
          name: '精选活动推荐-×',
          matches: [
            '@[text="关闭"] - [text="去完成"] -n [text="精选活动推荐"] < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 4,
          name: '关闭弹窗-×',
          matches: [
            '@[text="关闭弹窗"] <n View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text~=".*奖励.*"] <n View - [text="7天限时礼包"] < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      key: 312,
      name: '东东农场-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 0,
          name: '恭喜获得水滴-去浇水-×',
          matches: [
            '@Button[width=height] - [text="我知道了"] -n [text="恭喜获得水滴"] < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '发现惊喜入口-我知道了-×',
          matches: [
            '@[text="去浇水"] <n View < View <n View < View < View < View < View < View <n View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '[text~="继续浏览.*|已完成"] <n LinearLayout < LinearLayout < LinearLayout <n RelativeLayout < @RelativeLayout <n [id="android:id/content"]',
            '@RelativeLayout[childCount=1] - * < [id="android:id/content"]',
          ],
        },
      ],
    },
    //幸运转盘
    //https://pro.m.jd.com/mall/active/3RGwW369dRh1NqubovrqZsicb2u8/index.html
    {
      key: 313,
      name: '东东农场-幸运转盘',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
      rules: [
        {
          key: 313,
          name: '逛一逛',
          actionDelay: 2000,
          matches: [
            '@[text="逛一逛"] < View <n View < View < View < View < View < View < View <n View <n View < [id="J_babelOptPage"] < [id="J_babelOpt"] <  [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '开始抽奖',
          actionDelay: 2000,
          matches: [
            '@[text~="剩余[1-9][0-9]*次"] < View < View < View <n [id="draw_prize_mix"] < View < View <n View < [id="J_babelOptPage"] < [id="J_babelOpt"] <  [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="逛一逛"] < View <n View < View < View < View < View < View < View <n View <n View < [id="J_babelOptPage"] < [id="J_babelOpt"] <  [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text~=".*奖励"] < View <n View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text~=".*奖励"] < View < View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 12,
          name: '开心收下',
          actionDelay: 1000,
          anyMatches: [
            '@[text="开心收下"] -n [text~=".*奖励"] < View <n View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
            '@[text="开心收下"] -n [text~=".*奖励"] < View < View <n View < View < View < View < View < View < View < View < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //京东校园-签到领京豆/任务赢京豆
    //https://pro.m.jd.com/mall/active/3B6CgwugAyBR67P3MSNhykj5Eqyr/index.html
    {
      key: 320,
      name: '京东校园-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 320,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] <n View - [text="headerTitleImg"] < View <n [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@[text="去领奖"] <n View - [text="headerTitleImg"] < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 11,
          name: '去领奖',
          matches: [
            '@[text="去领奖"] <n View - [text="headerTitleImg"] < View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //京东笔笔返
    //https://ipay.jd.com/pages/bbf/index
    {
      key: 330,
      name: '笔笔返-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          key: 330,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] < View -(1,3) [getChild(1).text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < *',
          ],
        },
        {
          key: 11,
          actionDelay: 2000,
          matches: [
            '[text="余额"] <n View <n @[id^="bubble-ci-"][clickable=true] <n View < View <n View <n [id="bbf-page"] < View < View < WebView < *',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] < View -(1,3) [getChild(1).text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < *',
          ],
        },
        {
          key: 12,
          actionDelay: 5000,
          matches: [
            '[id="bbf-page"] < View < View < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="返回"][clickable=true] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] < View -(1,3) [getChild(1).text~="现金0.0[0-9]元"] <n View < View <n View < View <n View <n [id="bbf-page"] < View < View < WebView < *',
            '[text="余额"] <n View <n @[id^="bubble-ci-"][clickable=true] <n View < View <n View <n [id="bbf-page"] < View < View < WebView < *',
          ],
        },
      ],
    },
    {
      key: 331,
      name: '笔笔返-半屏弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          matches: [
            '@Button[text=""][clickable=true] - [getChild(0).text="今日限时福利"] < [name$="Dialog"] <n View <n View < WebView < * < [vid="webview"]',
          ],
        },
      ],
    },
    //京东礼品卡-天天抢京豆
    //https://o.jd.com/market/marketChannel/index
    {
      key: 387,
      name: '天天抢京豆-去领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.WebActivity'],
      rules: [
        {
          key: 0,
          name: '弹窗-×',
          matches: [
            '@[desc="关闭"] < @FrameLayout <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout - LinearLayout > [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '去领取',
          matches: [
            '@[text="去领取"] - [text="天天抢.*京豆"] <n @View <n View < View <n View <n View <n View <n View <n View < WebView < *',
          ],
          excludeMatches: [
            '@[desc="关闭"] < @FrameLayout <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout - LinearLayout > [id="android:id/content"]',
          ],
        },
      ],
    },
    //直播-天天领好礼
    //https://lives.jd.com
    //https://zhibo.jd.com
    {
      key: 388,
      name: '天天领好礼',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.jdlivelistlib.view.activity.FaxianLiveListActivity',
      ],
      rules: [
        {
          key: 0,
          name: '签到领取',
          matches: [
            '@[text="签到领取"] < ViewGroup -n [text="天天领好礼"] < Button < ViewGroup < HorizontalScrollView < ViewGroup < ViewGroup < ViewGroup < RelativeLayout < LinearLayout < ViewGroup <n LinearLayout < ViewGroup < FrameLayout < ViewGroup < FrameLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="027604804849d808"] < View < @View <n View < View <n View < WebView < *',
          ],
        },
        {
          key: 1,
          name: '签到赢好礼-签到领取',
          matches: [
            '[text="签到领取"] < @View < View <n View < View < View <n View < WebView < *',
          ],
        },
        {
          key: 2,
          name: '签到成功-×',
          matches: [
            '[text="027604804849d808"] < View < @View <n View < View <n View < WebView < *',
          ],
        },
      ],
    },
    //京豆摇一摇
    //https://pro.m.jd.com/mall/active/3v9ux57AgAdJ6PuFPijC6HZzFYkC/index.html
    {
      key: 389,
      name: '京豆摇一摇',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.jdlivelistlib.view.activity.FaxianLiveListActivity',
      ],
      rules: [
        {
          key: 0,
          name: '立即开摇',
          actionMaximum: 1,
          matches: [
            '@ImageButton - View < View < [id="Femobile_sellshake"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
          excludeMatches: [
            '@TextView <n View + [text="摇一摇"] <n View <n View <n [id="Femobile_sellshake"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
            '[text="继续开"] < @View <n View <n View <n [id="Femobile_sellshake"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '开',
          matches: [
            '@TextView <n View + [text="摇一摇"] <n View <n View <n [id="Femobile_sellshake"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [1, 2],
          key: 2,
          name: '继续开',
          matches: [
            '[text="继续开"] < @View <n View <n View <n [id="Femobile_sellshake"] <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //批量操作类
    //店铺关注
    //https://shop.m.jd.com/favorite/home
    //https://pro.m.jd.com/mall/active/2WUEUPEgJ6bMgeW6CatRVTViJ9xU/index.html
    {
      key: 390,
      name: '店铺关注',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchDelay: 1000,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '我的-关注',
          matches: [
            '@Button[desc^="关注"] > [getChild(0).getChild(0).text~="[0-9]{2,}"] - ViewGroup > [text="关注"]',
          ],
          activityIds: ['.MainFrameActivity'],
        },
        {
          key: 390,
          name: '管理',
          matches: [
            '@[text="管理"] < LinearLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jd.lib.setting.view.activity.PersonalMultiTabActivity',
          ],
        },
      ],
    },
    {
      scopeKeys: [390],
      key: 391,
      name: '店铺关注-取消关注',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.setting.view.activity.PersonalMultiTabActivity',
      ],
      rules: [
        {
          preKeys: [390],
          key: 1,
          name: '已选0个店铺-全选',
          matches: [
            '[text="已选0个店铺"] - @CheckBox < View < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '已选*个店铺',
          matches: [
            '@[text="取消关注"] - [getChild(1).text~="已选[1-9][0-9]*个店铺"] < View <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '确定',
          matches: [
            '@[text="确定"] -n [text^="取消关注"] < [name$="Dialog"] < View <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      scopeKeys: [390],
      key: 392,
      name: '商品收藏-取消收藏',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.setting.view.activity.PersonalMultiTabActivity',
      ],
      rules: [
        {
          preKeys: [390],
          key: 1,
          name: '全选未选择',
          matches: [
            '@[desc="全选未选择"] < View < View <n View <n View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '全选已选择-取消收藏',
          matches: [
            '@[text="取消收藏(10)"] - [getChild(0).desc="全选已选择"] < View <n View <n View < View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '取消收藏-确定',
          matches: [
            '@[text="确定"] -n [text^="取消收藏"] < AlertDialog <n View <n [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    {
      scopeKeys: [390],
      key: 393,
      name: '商品足迹-删除',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jd.lib.setting.view.activity.PersonalMultiTabActivity',
      ],
      rules: [
        {
          preKeys: [390],
          key: 1,
          name: '清空',
          matches: [
            '@[text="清空"] < LinearLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '确认删除',
          matches: [
            'View < @ViewGroup[index=parent.childCount.minus(1)] <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < RecyclerView < ViewPager < FrameLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '京东隐私政策协议-同意并继续',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="同意并继续"] -n [text="京东隐私政策协议"] < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['.main.PrivacyActivity'],
        },
      ],
    },
    {
      key: 401,
      name: '开启定位服务-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[desc="关闭"] - FrameLayout > LinearLayout > [text="开启定位服务"]',
          ],
          activityIds: ['.MainFrameActivity'],
        },
      ],
    },
    {
      key: 402,
      name: '定位服务未开启-取消',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout -n [text="定位服务未开启"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.jd.lib.ttt.page.TTTMultiPageActivity'],
        },
      ],
    },
    {
      key: 403,
      name: '去开启通知-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: ['@[desc="关闭"] - * [text="去开启通知"]'],
          activityIds: ['.MainFrameActivity'],
        },
      ],
    },
    {
      key: 404,
      name: '申请通知权限-确定',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="确定"] <n LinearLayout - ScrollView > [text*="通知权限"] < ScrollView < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.MainFrameActivity',
            'com.jd.lib.ttt.page.TTTMultiPageActivity',
          ],
        },
      ],
    },
    {
      key: 405,
      name: '手机存储空间*不足-稍后处理',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="稍后处理"] < LinearLayout -n [text~="手机存储空间.*不足"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.MainFrameActivity',
            'com.jd.lib.ttt.page.TTTMultiPageActivity',
            'com.jd.lib.babel.view.activity.BabelActivity',
          ],
        },
      ],
    },
    //首页广告类
    {
      key: 500,
      name: '首页广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="跳过"] < [desc="跳过"] <n RelativeLayout < FrameLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['.MainFrameActivity'],
        },
      ],
    },
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          anyMatches: [
            'ImageView < @[desc="关闭"] < ViewGroup - ViewGroup',
            '[desc="关闭"] < @FrameLayout <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout + LinearLayout > [id="android:id/content"]',
          ],
          activityIds: ['.MainFrameActivity', '.WebActivity'],
        },
      ],
    },
  ],
});
