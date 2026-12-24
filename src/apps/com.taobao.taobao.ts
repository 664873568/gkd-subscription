import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.taobao.taobao',
  name: '淘宝',
  groups: [
    //26.12.16-27.01.03 天猫超市-天天签到
    //26.12.16|26.12.20|26.12.25|
    //https://pages-fast.m.taobao.com/wow/an/cs/cs-main-sign-ssr/luck-sign?wh_ttid=phone
    {
      key: 10,
      name: '天猫超市-好运签-做任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.taobao.themis.container.app.TMSActivity'],
      rules: [
        {
          key: 0,
          name: '领任务',
          actionDelay: 2000,
          matches: [
            '@[text="领任务"] - [text~="分享.*"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="领奖励"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '任务已完成 快去领奖励',
          matches: [
            '[text="快去领奖励"] -n [text="任务已完成"] <n @[desc="任务已完成 快去领奖励"][clickable=true] <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '领奖励',
          matches: [
            '@[text="领奖励"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '赚好运金 兑好礼-×',
          matches: [
            '@Image[width=height][clickable=true] - [text="赚好运金 兑好礼"] < View < View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="领任务|领奖励"] - [text~="分享.*"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '去补签',
          matches: [
            '@Image <n View[clickable=true] - [text="赚好运金"] <n View <n View <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="立即补签"][clickable=true] <n View <n View <n View <n View < View <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '立即补签',
          matches: [
            '@[text="立即补签"][clickable=true] <n View <n View <n View <n View < View <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //薅羊毛 赚话费
    {
      key: 20,
      name: '薅羊毛 赚话费',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.tao.welcome.Welcome',
        'com.taobao.themis.container.app.TMSActivity',
      ],
      rules: [
        {
          key: 0,
          name: '待领',
          matches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          key: 1,
          name: '每日签到-立即领取',
          matches: [
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          key: 2,
          name: '签到奖励',
          matches: [
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          key: 3,
          name: '产粮机',
          matches: [
            '[text="装满啦"] <n @View[clickable=true] < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          key: 4,
          name: '商品点击',
          action: 'clickCenter',
          actionDelay: 2000,
          matches: [
            '[text="商品点击"] <n View < @View[clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '[text="装满啦"] <n @View[clickable=true] < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '薅羊毛 赚话费-点击5个商品',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.android.detail.alittdetail.TTDetailActivity',
        'com.taobao.themis.container.app.TMSActivity',
      ],
      rules: [
        {
          preKeys: [1, 2, 3, 4, 5],
          key: 0,
          matches: [
            '[vid="actionbar_layout"] >n [text="ꁽ"][desc="返回，按钮"]',
          ],
        },
        {
          key: 1,
          matches: [
            '[id="shopping-waterfall"] > [id="tabsId"] + View >4 View[index=0] > View[index=0]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          matches: [
            '[id="shopping-waterfall"] > [id="tabsId"] + View >4 View[index=1] > View[index=0]',
          ],
        },
        {
          preKeys: [0],
          key: 3,
          matches: [
            '[id="shopping-waterfall"] > [id="tabsId"] + View >4 View[index=0] > View[index=1]',
          ],
        },
        {
          preKeys: [0],
          key: 4,
          matches: [
            '[id="shopping-waterfall"] > [id="tabsId"] + View >4 View[index=1] > View[index=1]',
          ],
        },
        {
          preKeys: [0],
          key: 5,
          matches: [
            '[id="shopping-waterfall"] > [id="tabsId"] + View >4 View[index=0] > View[index=2]',
          ],
        },
        {
          preKeys: [0],
          key: 6,
          matches: [
            '[text="任务已完成，500饲料已到账"] -n * [id="feedBubble"] +2 View',
          ],
        },
      ],
    },
    //芭芭农场
    {
      key: 30,
      name: '芭芭农场',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.taobao.tao.welcome.Welcome'],
      rules: [
        {
          key: 0,
          name: '点击领取',
          anyMatches: [
            '@Button[text~=".*点击领取"][clickable=true] <n View < View <n View < View < View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="点击领取"] <n View + Button[text~=".*点击领取"][clickable=true] <n View <n View < View <n View < View < View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
      ],
    },
    {
      key: 398,
      name: '百度地图-点商品',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alibaba.triver.container.TriverMainActivity'],
      rules: [
        {
          key: 0,
          name: '任务指引',
          matches: [
            '@[text~=".*领取.*"][clickable=true] < LinearLayout < ScrollView <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-×',
          matches: [
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
        },
        {
          key: 2,
          name: '淘宝福利红包-恭喜获得-去会场逛逛-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.5',
          },
          actionDelay: 1000,
          matches: [
            '@TextView[index=parent.childCount.minus(1)] -n [text="恭喜获得"] <n View < View <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
        },
        {
          key: 3,
          name: '一键领取优惠|领取',
          anyMatches: [
            '@TextView - [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@TextView < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@[text="领取"] <n View < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
          excludeMatches: [
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@[text="正在跳转详情页..."] -n [text="恭喜你, 获得优惠"] <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@TextView[index=parent.childCount.minus(1)] -n [text="恭喜获得"] <n View < View <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
        },
        {
          key: 4,
          name: '商品弹窗',
          fastQuery: true,
          action: 'back',
          matches: [
            '@[vid="fl_tt_detail_inside_container"] <n LinearLayout <n FrameLayout < FrameLayout < LinearLayout <n FrameLayout < LinearLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.taobao.android.tbabilitykit.pop.StdPopActivityGroup',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          name: '淘金币-返回-<',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '[text="返回"] < @View[clickable=true] < View < View < View <n View <n WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          activityIds: ['com.taobao.themis.container.app.TMSActivity'],
        },
        {
          preKeys: [3],
          key: 6,
          name: '商品页-<',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '@[desc="返回，按钮"][clickable=true] < FrameLayout < LinearLayout < FrameLayout < LinearLayout < [vid="actionbar_layout"]',
          ],
          activityIds: [
            'com.taobao.themis.container.app.TMSActivity',
            'com.taobao.android.detail.alittdetail.TTDetailActivity',
          ],
        },
        {
          key: 7,
          name: '任务已完成',
          matches: [
            '@[text="返回"][clickable=true] <n LinearLayout < ScrollView <n LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 399,
      name: '一淘-跳过',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '去百亿补贴完成任务',
          matches: [
            '@[text^="去百亿补贴完成任务"][clickable=true] <n View < View < View < [id="root"] < View < WebView < * <n WebView < RelativeLayout - [vid="tms_title_bar"]',
          ],
          activityIds: ['com.taobao.themis.container.app.TMSActivity'],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '淘宝首页-百亿补贴-活动横幅',
          matches: [
            'FrameLayout - @FrameLayout - FrameLayout < FrameLayout < FrameLayout < FrameLayout <n RecyclerView < FrameLayout <n ViewPager <n ViewGroup < LinearLayout < FrameLayout < ViewPager < FrameLayout <n [vid="home_swipe_refresh"]',
          ],
          activityIds: ['com.taobao.tao.TBMainActivity'],
        },
        {
          preKeys: [0],
          key: 2,
          name: '淘宝首页-百亿补贴',
          matches: [
            '[desc="百亿补贴"] < LinearLayout <n @[desc="百亿补贴"][clickable=true] < [desc="百亿补贴"]',
          ],
          activityIds: ['com.taobao.tao.TBMainActivity'],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '温馨提示-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="provision_positive_button"][clickable=true] < LinearLayout -n FrameLayout > [text="温馨提示"][vid="provision_title_text"]',
          ],
          activityIds: ['com.taobao.tao.welcome.Welcome'],
        },
      ],
    },
    {
      key: 401,
      name: '剪贴板信息-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView - * [text="剪贴板信息"]',
          ],
          activityIds: ['com.alibaba.triver.container.TriverMainActivity'],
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
            '@[vid="ll_close"][clickable=true] > [text="跳过"][vid="tv_close"] + [text~="[0-9]"][vid="tv_countdown"]',
          ],
          activityIds: ['com.taobao.themis.container.app.TMSActivity'],
        },
      ],
    },
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          fastQuery: true,
          matches: [
            '@[desc="关闭按钮"][clickable=true] - [vid="poplayer_native_state_id"] < FrameLayout < [vid="poplayer_inner_view"]',
          ],
          activityIds: [
            'com.taobao.tao.welcome.Welcome',
            'com.taobao.tao.TBMainActivity',
          ],
        },
      ],
    },
  ],
});
