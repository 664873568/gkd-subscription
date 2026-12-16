import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.taobao.etao',
  name: '一淘',
  groups: [
    {
      key: 0,
      name: '首页-签到领钱',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.maintab.MainTabActivity',
        'com.taobao.sns.tms.CommonTMSActivity',
        'com.taobao.sns.activity.ISWebViewActivity',
      ],
      rules: [
        {
          matches: [
            '[desc="签到领钱"] - FrameLayout - @LinearLayout[clickable=true] < FrameLayout <n RecyclerView < LinearLayout < LinearLayout < FrameLayout < RecyclerView <n FrameLayout <n ViewGroup < RelativeLayout < FrameLayout <n FrameLayout < FrameLayout < [vid="home_fragment_container"]',
          ],
        },
      ],
    },
    //福狸中心
    {
      key: 10,
      name: '福狸中心-浏览任务',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.sns.tms.CommonTMSActivity',
        'com.taobao.sns.activity.ISWebViewActivity',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          anyMatches: [
            '[text="签到"] - @View[getChild(2).text="?元"] < View < View < View <n View < [id="J_u_root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text!~="去中国移动逛逛"] - @[getChild(2).text="最高1元"] < View < View <n View <n View < [id="J_u_root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text!~="去中国移动逛逛"] - @[getChild(2).text="最高1元"] < View <n View <n View < [id="J_u_root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@Image[width=height] <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text!~="去中国移动逛逛"] - @[text="领取"] <n View <n View <n View < [id="J_u_root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text!~="去中国移动逛逛"] - @[text="领取"] <n View < View <n View <n View < [id="J_u_root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-×-恭喜获得-去使用',
          matches: [
            '@Image[width=height] <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '弹窗-×-恭喜获得-去使用-加载',
          matches: [
            '@[id$="DIALOG"] <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@Image[width=height] <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 3,
          name: '逛大促会场',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[id="recyclerview"] < [id="root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 4,
          name: '去点淘领红包',
          matches: [
            '[text="下载/打开APP"] < @View[clickable=true] <n View < View <n View < View < [id="ice-container"] < WebView < * <n WebView < RelativeLayout - [vid="tms_title_bar"]',
          ],
        },
        {
          preKeys: [0, 4],
          key: 5,
          name: '正在离开一淘，打开',
          matches: [
            '[getChild(0).getChild(1).text="提示"] + [getChild(0).getChild(0).getChild(0).text^="正在离开一淘"] + [vid="buttonPanel"] > LinearLayout > @[text="打开"][clickable=true]',
          ],
        },
        {
          key: 6,
          name: '返回',
          actionDelay: 3000,
          matches: [
            '@[desc="返回"][clickable=true] < [vid="left_panel"] < [vid="tms_title_bar"]',
          ],
        },
        {
          key: 7,
          name: '领取',
          actionDelay: 2000,
          anyMatches: [
            '[text!~="去中国移动逛逛"] - @[text="领取"] <n View <n View <n View < [id="J_u_root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text!~="去中国移动逛逛"] - @[text="领取"] <n View < View <n View <n View < [id="J_u_root"] < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 20,
      name: '领补贴 得1元现金-顶部',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.detailv2.EtaoTTDetailActivity'],
      rules: [
        {
          key: 0,
          position: {
            left: 'width * 0.8',
            top: 'height * 0.6',
          },
          matches: [
            '@[vid="tt_detail_inside_top_view"][clickable=true] < [vid="tt_detail_inside_root"] <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[desc="立即到账"] - ImageView - @FrameLayout[clickable=true] <n FrameLayout < FrameLayout < [vid="dialog_container"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[desc="开心收下"] - ImageView - @FrameLayout[clickable=true] <n FrameLayout < FrameLayout < [vid="dialog_container"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '领补贴 得1元现金-底部',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.sns.tms.CommonTMSActivity',
        '.detailv2.EtaoTTDetailActivity',
      ],
      rules: [
        {
          key: 0,
          matches: [
            '[desc="立即领取"] - @ImageView[clickable=true] <n FrameLayout < [vid="dialog_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[desc="领现金"] < @FrameLayout[clickable=true] -n [desc="领两个商品补贴可得"] <n FrameLayout < [vid="dialog_container"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[desc="点我立即到账"] < @FrameLayout[clickable=true] -n [desc="领两个商品补贴可得"] <n FrameLayout < [vid="dialog_container"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '开心收下',
          matches: [
            '@ImageView[clickable=true] -n [desc="现金奖励"] <n LinearLayout <n FrameLayout < [vid="dialog_container"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '温馨提示-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][clickable=true] <n LinearLayout -n [text="温馨提示"][vid="privacy_dialog_title"]',
          ],
          activityIds: ['com.taobao.sns.activity.LaunchActivity'],
        },
      ],
    },
    {
      key: 41,
      name: '更新提示-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="取消"] < LinearLayout < ScrollView -n LinearLayout > LinearLayout > [text="更新提示"]',
          ],
          activityIds: [
            '.app.homev4.HomeV4Activity',
            '.maintab.MainTabActivity',
          ],
        },
      ],
    },
    {
      key: 42,
      name: '发现新版本-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '[text="下次再说"][vid="btn_later"] -n [text^="发现新版本"][vid="tv_title"] <n ViewGroup - @[vid="iv_close"][clickable=true] < ViewGroup < [id="android:id/content"]',
          ],
          activityIds: ['com.taobao.sns.tms.CommonTMSActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 50,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            'ImageView[index=parent.childCount.minus(1)] - @ImageView[width=height][clickable=true] - FrameLayout < FrameLayout < [vid="dialog_container"] < [id="android:id/content"]',
            '@ImageView[width=height][index=parent.childCount.minus(1)][clickable=true] - FrameLayout - LinearLayout < FrameLayout < [vid="dialog_container"] < [id="android:id/content"]',
          ],
          activityIds: [
            '.maintab.MainTabActivity',
            'com.taobao.sns.tms.CommonTMSActivity',
          ],
        },
      ],
    },
  ],
});
