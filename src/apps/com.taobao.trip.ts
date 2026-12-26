import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.taobao.trip',
  name: '飞猪旅行',
  groups: [
    {
      key: 0,
      name: '通用-浏览App返回页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '[text=""] < FrameLayout < @LinearLayout[clickable=true] < LinearLayout < FrameLayout < [vid="fliggyx_navigation_bar_left"]',
          ],
          excludeMatches: [
            '[text="正在打开支付宝应用"] < WebView < * <n WebView <n [vid="trip_pull_container"] <n * [text=""]',
          ],
        },
        {
          key: 1,
          actionDelay: 10000,
          matches: [
            '[text="正在打开支付宝应用"] < WebView < * <n WebView <n [vid="trip_pull_container"] <n * [text=""] < FrameLayout < @LinearLayout[clickable=true] < LinearLayout < FrameLayout < [vid="fliggyx_navigation_bar_left"]',
          ],
        },
        {
          key: 2,
          actionDelay: 5000,
          matches: [
            '@[text=""][clickable=true] - [text=""] < View < View < View < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    //22.06.21-27.09.30 天天集能量-.splash.ui.ImageSplashActivity
    {
      key: 10,
      name: '天天集能量-天降惊喜',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
      rules: [
        {
          matches: [
            '@Button[clickable=true] - Image < View < View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '天天集能量-惊喜任务-下载',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'fliggyx.android.unicorn.ActWebviewActivity',
        'com.qq.e.ads.DialogActivity',
      ],
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          actionDelay: 2000,
          matches: [
            '@Button[text$="元"][clickable=true] <n View <n View < View <n View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
          excludeMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@Button[clickable=true] - Image < View < View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '立即下载',
          anyMatches: [
            '@[text="立即下载"] <n FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '[text="取消下载"] - @View[clickable=true] -n ImageView[width=height] - ImageView < RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.baidu.mobads.sdk.api.BdShellActivity',
            'fliggyx.android.unicorn.ActWebviewActivity',
          ],
        },
        {
          key: 2,
          name: '已安装完成，是否立即打开-取消',
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n * [text="立即打开"]',
          ],
        },
        {
          key: 4,
          matches: [
            '@Button[text="领取奖励"][clickable=true] <n View <n View < View <n View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '天天集能量-惊喜任务-返回',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          actionDelay: 2000,
          matches: [
            '@Button[text$="元"][clickable=true] <n View <n View < View <n View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
          excludeMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@Button[clickable=true] - Image < View < View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          key: 1,
          name: '取消下载',
          actionDelay: 3000,
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="取消下载"][clickable=true] -n ImageView[width=height] - ImageView < RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.baidu.mobads.sdk.api.BdShellActivity',
            'fliggyx.android.unicorn.ActWebviewActivity',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          actionDelay: 11000,
          matches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.qq.e.ads.ADActivity'],
        },
        {
          key: 3,
          matches: [
            '@Button[text="领取奖励"][clickable=true] <n View <n View < View <n View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '天天集能量-看视频领现金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 3000,
          actionMaximum: 3,
          matches: [
            '@Button[text!~=".*逛中国移动|.*读.*领奖励|.*去支付宝领福利|.*许愿星|.*抽奖券|.*猜对价格领奖励"][clickable=true] < View <n View -n Image < View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
          excludeMatches: [
            '@Button[clickable=true] - Image < View < View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@Button[text~=".*元|领取奖励"][clickable=true] <n View <n View < View <n View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          anyMatches: [
            '@[text="打开盒马APP"][clickable=true] < View < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@TextView[clickable=true] - TextView < View < [text*="UC极速版"] < * <n WebView <n [vid="trip_pull_container"]',
            '@TextView[clickable=true] <n View < View < View < [text="全民K歌"] < * <n WebView <n [vid="trip_pull_container"]',
            '[text="立即下载App"] < @View[clickable=true] <n View < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@TextView[clickable=true] < View < View < View < [text="海量小说漫剧 随心看"] < * <n WebView <n [vid="trip_pull_container"]',
            '@[text="点击打开虎牙直播"][clickable=true] <n View < View < View < View < View < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@[text="快速进入"][clickable=true] < View <n View < View < View < View <n View <n View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '任意点击一个酒店',
          action: 'back',
          matches: [
            '[text="飞猪订酒店 真划算"] < View -n @TextView[clickable=true] - TextView < View < View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '天天集能量-看视频领现金-许愿星/抽奖券',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
      rules: [
        {
          actionDelay: 2000,
          matches: [
            '@Button[text~=".*去支付宝领福利|.*许愿星|.*抽奖券"][clickable=true] < View <n View <n View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
          excludeMatches: [
            '@Button[text!~=".*逛中国移动|.*读.*领奖励|.*去支付宝领福利|.*许愿星|.*抽奖券|.*猜对价格领奖励"][clickable=true] < View <n View -n Image < View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '天天集能量-赚能量抵钱-赚更多能量',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
      rules: [
        {
          name: '赚更多能量',
          actionDelay: 5000,
          matches: [
            'View[index=parent.childCount.minus(1)] - @Button[clickable=true] <n View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
          excludeMatches: [
            '@Button[text!~=".*逛中国移动|.*读.*领奖励|.*猜对价格领奖励"][clickable=true] < View <n View -n Image < View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '[getChild(1).text="做任务赚能量"] - @Button[clickable=true] <n View <n View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '天天集能量-赚能量抵钱-做任务赚能量',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[text~=".*能量"][clickable=true] -2 [text!~="逛中国移动|去微信阅读文章领奖励|去猜价格并返回猜价页"] <n View <n View < View < View <n View <n View <n View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
          excludeMatches: [
            '@Button[text!~=".*逛中国移动|.*读.*领奖励|.*猜对价格领奖励"][clickable=true] < View <n View -n Image < View < View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@[text="领取奖励"][clickable=true] <n View <n View < View < View <n View <n View <n View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          anyMatches: [
            '@[text="打开盒马APP"][clickable=true] < View < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@TextView[clickable=true] - TextView < View < [text*="UC极速版"] < * <n WebView <n [vid="trip_pull_container"]',
            '@TextView[clickable=true] <n View < View < View < [text="全民K歌"] < * <n WebView <n [vid="trip_pull_container"]',
            '[text="立即下载App"] < @View[clickable=true] <n View < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@TextView[clickable=true] < View < View < View < [text="海量小说漫剧 随心看"] < * <n WebView <n [vid="trip_pull_container"]',
            '@[text="点击打开虎牙直播"][clickable=true] <n View < View < View < View < View < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
            '@[text="快速进入"][clickable=true] < View <n View < View < View < View <n View <n View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          actionDelay: 5000,
          matches: [
            '@[text=""][clickable=true] <n View < View < [id="pcraft-container"] < View < [text="猪猪宝库"] < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          key: 3,
          matches: [
            '@[text="领取奖励"][clickable=true] <n View <n View < View < View <n View <n View <n View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
        {
          key: 4,
          matches: [
            '@[text="立即领"][clickable=true] <n View <n View <n View < View <n View <n View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
          excludeMatches: [
            '@[text~=".*能量|领取奖励"][clickable=true] -2 [text!~="逛中国移动|去微信阅读文章领奖励|去猜价格并返回猜价页"] <n View <n View < View < View <n View <n View <n View <n View < View <n View < [id="pcraft-container"] < View < WebView < * <n WebView <n [vid="trip_pull_container"]',
          ],
        },
      ],
    },
    {
      key: 19,
      name: '天天集能量-加载中',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          action: 'back',
          actionDelay: 3000,
          matches: [
            '@ImageView[vid="progress"] < [vid="body"] - ImageView < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'fliggyx.android.unicorn.ActWebviewActivity',
            'com.baidu.mobads.sdk.api.MobRewardVideoActivity',
          ],
        },
      ],
    },
    //天天集能量-广告
    {
      key: 20,
      name: '天天集能量-广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            '@[id$="ms_skipView"] < [id$="ms_skipView_container"]',
            '@[text~="跳过.*"][clickable=true] <n * < FrameLayout < [id="android:id/content"]',
            '@[text~=".*跳过"] < FrameLayout[clickable=true] <n RelativeLayout < FrameLayout < [id="android:id/content"]',
            '@[text~=".*(跳过|Skip)"] < FrameLayout[clickable=true] <n FrameLayout <n RelativeLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text*="跳过"] < FrameLayout[clickable=true] < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.fliggy.android.fliggy_3ad_sdk.Fliggy3adSplashActivity',
          ],
        },
      ],
    },
    //看视频-com.anythink.basead.ui.ATPortraitActivity
    {
      key: 30,
      name: '看视频-免看本次广告',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.anythink.basead.ui.ATPortraitActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="免看本次广告"][vid="anythink_myoffer_inctask_cta"] <<n * [vid="anythink_myoffer_btn_close_id"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '@[vid="anythink_myoffer_btn_close_id"] <<n * [text="点击查看详情"][vid="anythink_myoffer_cta_button_major"]',
          ],
        },
      ],
    },
    {
      key: 31,
      name: '看视频-广告-浏览-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.anythink.core.common.inner.ui.ATPortraitActivity'],
      rules: [
        {
          key: 0,
          action: 'none',
          matches: [
            '[vid="anythink_myoffer_count_down_view_id"] < LinearLayout <n [vid="anythink_myoffer_rl_root"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[vid="anythink_myoffer_btn_close_id"][clickable=true] < FrameLayout < LinearLayout <n [vid="anythink_myoffer_rl_root"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '二级广告页',
          matches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.qq.e.ads.ADActivity'],
        },
      ],
    },
    {
      key: 32,
      name: '看视频-广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="跳过"][clickable=true] - * [text="点击跳转至第三方页面"]',
          ],
          activityIds: [
            'com.anythink.core.common.inner.ui.activity.ATMixSplashActivity',
          ],
        },
      ],
    },
    //看视频-com.baidu.mobads.sdk.api.MobRewardVideoActivity
    {
      key: 40,
      name: '看视频-跳过/×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.baidu.mobads.sdk.api.MobRewardVideoActivity',
        'com.baidu.mobads.sdk.api.BdShellActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去体验.*秒可直接拿奖励',
          actionDelay: 1000,
          matches: [
            '[text~=".*体验.*秒立即领奖|我要加速领奖|返回继续体验"] <n @RelativeLayout[clickable=true] <n RelativeLayout <n RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="已领取奖励"] <n RelativeLayout < RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '残忍离开',
          matches: [
            '@[text="残忍离开"][clickable=true] <n RelativeLayout < RelativeLayout < RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '二级广告页×<',
          actionDelay: 11000,
          anyMatches: [
            'View - TextView - @View[clickable=true] - View < RelativeLayout < LinearLayout < RelativeLayout < [id="android:id/content"]',
            '@ImageView[width=height][clickable=true] - RelativeLayout <n RelativeLayout < RelativeLayout < LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.baidu.mobads.sdk.api.AppActivity'],
        },
        {
          key: 3,
          name: '*奖励-跳过',
          matches: [
            '@[text="跳过"][clickable=true] <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="去体验.*秒可直接拿奖励|.*s后可领取奖励"] <n RelativeLayout < RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] < RelativeLayout < RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '恭喜获得奖励-跳过',
          matches: [
            '@[text="跳过"][clickable=true] < RelativeLayout < RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="去体验.*秒可直接拿奖励|.*s后可领取奖励"] <n RelativeLayout < RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '×',
          anyMatches: [
            '@ImageView[clickable=true] < RelativeLayout < RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '@ImageView[width=height][clickable=true] - [text="反馈"] <n RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '@ImageView[width=height][clickable=true] - RelativeLayout - RelativeLayout < RelativeLayout - RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="去体验.*秒可直接拿奖励|.*s后可领取奖励"] <n RelativeLayout < RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          matches: [
            'TextView - @ImageView[clickable=true] <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="去体验.*秒可直接拿奖励|.*s后可领取奖励"] <n RelativeLayout < RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.beizi.ad.internal.activity.BeiZiDownloadDialogActivity
    //看视频-com.beizi.ad.v2.activity.BeiZiNewRewardVideoActivity
    //看视频-com.beizi.ad.v2.activity.BZDpActivity
    {
      key: 50,
      name: '看视频-关闭',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.beizi.ad.internal.activity.BeiZiDownloadDialogActivity',
        'com.beizi.ad.v2.activity.BeiZiNewRewardVideoActivity',
        'com.beizi.ad.v2.activity.BZDpActivity',
      ],
      rules: [
        {
          key: 0,
          name: '观看*秒广告领取奖励/*秒后可领取奖励',
          actionDelay: 1000,
          actionMaximum: 1,
          matches: [
            '@[text~="提前领奖|继续领奖"] <n LinearLayout <n LinearLayout < LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '残忍离开',
          actionDelay: 3000,
          matches: [
            '@[text="残忍离开"][clickable=true] <n LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '关闭广告',
          matches: [
            '@[text="关闭广告"][clickable=true] <n LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '半屏弹窗-×',
          matches: [
            '@ImageView[id$="close_iv"][width=height][clickable=true] <n RelativeLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '二级广告页-<',
          actionDelay: 11000,
          matches: [
            '@ImageView[id$="dp_close_iv"][width=height][clickable=true] < LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '关闭',
          anyMatches: [
            '@[text="已经获得奖励 ｜ 关闭"][clickable=true] <n RelativeLayout < [id="android:id/content"]',
            '@TextView[text~="(立即领取 ｜ 关闭广告)|(已经获得奖励 ｜ 关闭)"][clickable=true] < LinearLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="观看.*秒广告领取奖励"][clickable=true] < LinearLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '@[text="关闭广告"][clickable=true] <n LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.byazt.ff.Stub_Standard_Portrait_Activity
    {
      key: 60,
      name: '看视频-跳过-byazt',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.byazt.ff.Stub_Standard_Portrait_Activity',
        'com.byazt.ff.Stub_Standard_Activity',
        'com.byazt.mw.Stub_Standard_Portrait_Activity',
        'com.byazt.mw.Stub_Standard_Activity',
        'com.byazt.sr.Stub_Standard_Portrait_Activity',
        'com.byazt.sr.Stub_Standard_Activity',
        'com.byazt.tj.Stub_Standard_Portrait_Activity',
        'com.byazt.tj.Stub_Standard_Activity',
        'com.byazt.xs.Stub_Standard_Portrait_Activity',
        'com.byazt.xs.Stub_Standard_Activity',
        'com.bytedance.sdk.openadsdk.stub.activity.Stub_Standard_Portrait_Activity',
        'com.bytedance.sdk.openadsdk.core.activity.base.TTWebPageActivity',
        'com.bytedance.sdk.openadsdk.core.component.reward.activity.TTRewardVideoActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去体验*秒可立即领奖',
          anyMatches: [
            'TextView < @View -n [text!~="恭喜提前获得奖励"] < View < View <n View < View < View < View <n View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            'TextView < @View -n [text!~="恭喜提前获得奖励"] < View < View < View <n View < View < View < View <n View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View <n View <n View < View < View < View <n View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@TextView[index=parent.childCount.minus(1)] <n View <n View <n View <n View <n View < View < View < View <n View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '再逛*秒后可领奖',
          matches: [
            'TextView[text~="可提前.*秒领奖"] <n @View -n [text!~="恭喜获得奖励"] < View < View < View < View <n View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '去加速领奖',
          matches: [
            '@[text="去加速领奖"] <n View < View <n View < View <n View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'TextView[text~="可提前.*秒领奖"] <n @View -n [text!~="恭喜获得奖励"] < View < View < View < View <n View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '二级广告页',
          actionDelay: 15000,
          anyMatches: [
            'View - @ImageView[width=height][clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            '[text="反馈"] - TextView - @ImageView[width=height][clickable=true] - ImageView < RelativeLayout < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '弹窗广告-×',
          matches: [
            '@Image < View <n View < View < View < View < View <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          matches: [
            '@[text="我知道了"] <n View < View <n View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '下滑',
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
          actionCd: 3000,
          anyMatches: [
            '@[id*="scrollView"][childCount>1] <n View < View +n [getChild(0).text="需要下滑浏览更多才能领取奖励哦"] <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
            '[text~=".*:.*"] <n View - @View <n View < View + [text="需要下滑浏览更多才能领取奖励哦"] <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '下滑-立即打开',
          matches: [
            'TextView < @View <n View <n View <n View < [id="_scrollView"][childCount=1] <n View < View + [getChild(0).text="需要下滑浏览更多才能领取奖励哦"] <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '跳过',
          anyMatches: [
            '[text="跳过"] < @LinearLayout[clickable=true] -n [getChild(1).text="领取成功"] < LinearLayout <n LinearLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text$="跳过"] -n [text="奖励已领取"] < View <n View < View <n View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 9,
          name: '返回<',
          anyMatches: [
            '@RelativeLayout[clickable=true] < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'View - @[text="svg%3e"] < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="再逛.*秒后可领奖"] <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '[text~=".*:.*"] <n View - @View <n View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 10,
          name: '×',
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @LinearLayout[clickable=true] < LinearLayout <n LinearLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.kwad.sdk.api.proxy.app.*Activity
    {
      key: 70,
      name: '看视频-跳过-礼包-kwad',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.kwad.sdk.api.proxy.app.AdWebViewActivity',
        'com.kwad.sdk.api.proxy.app.FeedDownloadActivity',
        'com.kwad.sdk.api.proxy.app.KsRewardVideoActivity',
        'com.kwad.sdk.api.proxy.app.KSRewardLandScapeVideoActivity',
      ],
      rules: [
        {
          key: 0,
          name: '*|*秒后可领取奖励|看*秒可直接拿奖励',
          action: 'clickCenter',
          anyMatches: [
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"] < ViewGroup[clickable=true] <n ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            'ImageView < @[desc="gift_box"][clickable=true] < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[desc~=".*easy-playable_scene.*_actionBtn"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '点击灯笼领券|点击领取“天选福袋|恭喜获得天选福利',
          anyMatches: [
            '@[desc="sky_lantern_main"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[desc~=".*easy-playable_scene.*_iconView"][clickable=true] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[desc~=".*easy-playable_scene.*_actionBtn"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '了解详情|立即打开|上滑有惊喜',
          actionDelay: 3000,
          anyMatches: [
            '@ViewGroup[clickable=true] <n [desc="action_button"] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            'TextView < [desc="action_button"] < @[desc^="button"][clickable=true] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '[text="滑"] - [text="上"] < ViewGroup <n ViewGroup - @[desc^="button"][clickable=true] < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '再看*秒，即可获得奖励',
          matches: [
            '@[text="留下看看"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '跳过',
          actionDelay: 2000,
          anyMatches: [
            '@[text="跳过"][clickable=true] < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒后可领取奖励|看.*秒可直接拿奖励"] <n ViewGroup[clickable=true] < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text~="[0-9]+"] < ViewGroup + [desc="sound_button"] <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text~="[0-9]+"] < ViewGroup + [desc="sound_button"] <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text~="[0-9]+"] < ViewGroup + [desc="sound_button"] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="留下看看"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="残忍离开"][clickable=true] < LinearLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[text="坚持退出"][clickable=true] < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '×-立即获取|免费获取',
          actionDelay: 2000,
          anyMatches: [
            '@ImageView[clickable=true] - [text="免费获取"] < LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
            'ImageView < ViewGroup < @ViewGroup[clickable=true] < [desc="close_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            'ImageView < ViewGroup < @ViewGroup[clickable=true] < [desc="close_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            'ImageView < ViewGroup < @ViewGroup[clickable=true] < [desc="close_button"] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '二级广告页-< ×',
          matches: [
            'TextView - @ImageView[width=height][id$="close"][clickable=true] - ImageView[id$="back"] < RelativeLayout < LinearLayout < RelativeLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '残忍离开',
          matches: [
            '@[text="残忍离开"][clickable=true] < LinearLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '坚持退出',
          matches: [
            '@[text="坚持退出"][clickable=true] < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.meishu.sdk.activity.MsRewardVideoPlayerActivity
    //看视频-com.meishu.sdk.activity.MeishuRewardVideoPlayerActivity
    {
      key: 80,
      name: '看视频-×-meishu',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.meishu.sdk.activity.MsRewardVideoPlayerActivity',
        'com.meishu.sdk.activity.MeishuRewardVideoPlayerActivity',
      ],
      rules: [
        {
          key: 0,
          name: '点击后浏览*秒可获得奖励哦',
          matches: [
            '[text~="点击浏览.*秒"][id="time-tips"] <n @View < View < WebView < WebView < RelativeLayout <n RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="恭喜已获得奖励"][id="app-tips"] <n @View < View < WebView < WebView < RelativeLayout <n RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '去浏览*秒免看此广告',
          matches: [
            '@[text="我要加速"][id="btn-text"] < [id="main-button"] <n View < View < View <n View < WebView < WebView < RelativeLayout <n RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="恭喜提前获得奖励"][id="state-message"] <n View < View < View <n View < WebView < WebView < RelativeLayout <n RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '×',
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @RelativeLayout[clickable=true] < LinearLayout <n RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="点击浏览.*秒"][id="time-tips"] <n @View < View < WebView < WebView < RelativeLayout <n RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.meishu.sdk.activity.SdkInterstitialActivity
    {
      key: 81,
      name: '看视频-×meishu',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.meishu.sdk.activity.SdkInterstitialActivity',
        'com.meishu.sdk.activity.MeishuWebviewActivity',
      ],
      rules: [
        {
          key: 0,
          matches: [
            '@ImageView[vid~="ms_activity_sdk_interstitial_cacel|ms_interstitial_v2_close"][clickable=true] <n RelativeLayout < FrameLayout < RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '二级广告页-<',
          matches: [
            'Image - [id="J_navBarTitle"] - Image < @View[clickable=true] <n WebView < WebView < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.qq.e.ads.PortraitADActivity
    {
      key: 90,
      name: '看视频-微信-提前拿奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.qq.e.ads.PortraitADActivity',
        'com.qq.e.ads.ADActivity',
      ],
      rules: [
        {
          key: 0,
          name: '拿奖励',
          matches: [
            '@[text~=".*微信.*(看|玩).*"][index=parent.childCount.minus(1)] <n FrameLayout <n LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'FrameLayout - @ImageView < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]', //恭喜获得奖励
          ],
        },
        {
          key: 1,
          name: '恭喜获得奖励-×',
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'FrameLayout - @[text~=".*拿奖励"] - TextView < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 91,
      name: '看视频-微信-阅读小说 可获得奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.qq.e.ads.PortraitADActivity',
        'com.qq.e.ads.ADActivity',
      ],
      rules: [
        {
          key: 0,
          name: '或向下滑动继续试读',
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
          actionCd: 1000,
          matches: [
            '[text="或向下滑动继续试读"] <n LinearLayout <n FrameLayout < @RecyclerView <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="继续体验.*秒得奖励"] < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '继续体验*秒得奖励',
          matches: [
            '@[text="继续体验.*秒得奖励"] < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '恭喜已经获得奖励！-×',
          matches: [
            '@[text="恭喜已经获得奖励！"] < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="可获得奖励"] - [text="阅读小说"] < @LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 92,
      name: '看视频-×-qq',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.qq.e.ads.PortraitADActivity',
        'com.qq.e.ads.ADActivity',
      ],
      rules: [
        {
          key: 0,
          name: '奖励将于*秒后发放',
          anyMatches: [
            '[text~=".*更快拿奖"] < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*提前拿奖"] <n LinearLayout < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '咨询客服|残忍离开|放弃福利',
          anyMatches: [
            '@[text="咨询客服"] <n LinearLayout < FrameLayout <n LinearLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="残忍离开"] <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="放弃福利"] < FrameLayout <n LinearLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '点击广告，即可获得奖励',
          matches: [
            '@[text~="点击广告.*奖励"] < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~=".*秒后点击广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '*体验*秒，即可获得奖励',
          matches: [
            '@[text="点击打开或下载第三方应用"] <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="点击广告.*奖励"] < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '二级广告页-×',
          actionDelay: 5000,
          anyMatches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            'View - ProgressBar - @ImageView[clickable=true] - TextView < FrameLayout < LinearLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '恭喜获得奖励-×',
          actionDelay: 1000,
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text^="奖励将于"] < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*体验.*秒，即可获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~="立即安装|立即体验|去微信看看"] <n @FrameLayout <n * <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '滑动/点击了解更多|扭动/点击*|点击下载或打开第三方应用-×',
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~=".*更快拿奖"] < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*提前拿奖"] <n LinearLayout < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~="立即安装|立即体验|去微信看看"] <n @FrameLayout <n * <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '立即安装|立即体验|去微信看看|扭动/点击*-×',
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '二级广告页-×打开小程序',
          matches: [
            'View - @ImageView[clickable=true] - TextView[text="打开小程序"] < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 9,
          name: '确认要离开吗？-抓住奖励机会',
          anyMatches: [
            '@[text="抓住奖励机会"][clickable=true] <n LinearLayout <n LinearLayout < [id="android:id/content"]',
            '@[text="抓住奖励机会"] <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 10,
          name: '浏览页面*秒后即可获得奖励',
          matches: [
            '@[text="恭喜获得奖励！"] < LinearLayout <n LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            '@ImageView[width=height][index=parent.childCount.minus(1)][clickable=true] <n LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="秒后即可获得奖励"] - [text~="[0-9]+"] - [text="浏览页面"] < @LinearLayout <n LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 11,
          name: '立即打开|继续下载-取消',
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView <n LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.qq.e.ads.DialogActivity'],
        },
      ],
    },
    //看视频-com.qumeng.advlib.ui.front.InciteADActivity
    {
      key: 100,
      name: '看视频-体验APP，提前拿奖励|完成APP安装，即可领取奖励-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.qumeng.advlib.ui.front.InciteADActivity'],
      rules: [
        {
          key: 0,
          name: '点击打开|扭动/点击下载',
          actionDelay: 2000,
          matches: [
            'View < LinearLayout < @RelativeLayout[clickable=true] < FrameLayout <n LinearLayout < RelativeLayout < FrameLayout <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '我要直接拿奖励',
          matches: [
            '@[text="我要直接拿奖励"][clickable=true] < LinearLayout < FrameLayout <n LinearLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '去体验拿奖励',
          matches: [
            '@[text~="去体验拿奖励"][clickable=true] <n LinearLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '去安装|下载拿奖励-关闭广告',
          matches: [
            '@[text="关闭广告"][clickable=true] - [text~="去(安装|下载)拿奖励"] <n LinearLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '奖励已到账-×',
          anyMatches: [
            '@ImageView[clickable=true] - RelativeLayout - ImageView - FrameLayout - FrameLayout < RelativeLayout < LinearLayout < [id="android:id/content"]',
            'FrameLayout - @ImageView[clickable=true] - RelativeLayout - ImageView - FrameLayout < RelativeLayout < LinearLayout < [id="android:id/content"]',
            'FrameLayout - FrameLayout - @ImageView[clickable=true] - RelativeLayout - ImageView < RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '奖励已到账-⊙',
          position: {
            left: 'width * 0.415',
            top: 'height * 0.5',
          },
          actionDelay: 1000,
          matches: [
            'ImageView - ImageView < FrameLayout - @View[clickable=true] < RelativeLayout <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 101,
      name: '看视频-*秒后可领奖励-×qumeng',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.qumeng.advlib.ui.front.InciteADActivity'],
      rules: [
        {
          key: 0,
          position: {
            left: 'width * 0.39',
            top: 'height * 0.045',
          },
          matches: [
            '[text="广\\n告"] <n LinearLayout <n FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '×',
          position: {
            left: 'width * 0.4',
            top: 'height * 0.5',
          },
          actionDelay: 5000,
          anyMatches: [
            '@View[clickable=true] < FrameLayout + ImageView[width=height] <n RelativeLayout < LinearLayout < [id="android:id/content"]',
            '@View[clickable=true] < RelativeLayout + ImageView[width=height] <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          name: '放弃奖励',
          matches: [
            '@[text="放弃奖励"][clickable=true] <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '奖励已到账-×',
          position: {
            left: 'width * 0.33',
            top: 'height * 0.5',
          },
          matches: [
            '@View[clickable=true] < RelativeLayout + ImageView[width=height] <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@View[clickable=true] < RelativeLayout < RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.sigmob.sdk.base.common.PortraitAdActivity
    {
      key: 110,
      name: '看视频-跳过-×-sigmob',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.sigmob.sdk.base.common.PortraitAdActivity',
        'com.athena.sdk.core.stub.StubActivitySingleTask2_TL_Behind',
      ],
      rules: [
        {
          key: 0,
          name: '(浏览|试玩|再玩)*秒领取奖励',
          matches: [
            '[text="aperture"] - TextView < @View[clickable=true] <n View < View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '点击体验 立刻获取奖励',
          actionDelay: 1000,
          matches: [
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@TextView[index=parent.childCount.minus(1)] <n View <n View <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒领取奖励"] <n View  < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="继续任务"][clickable=true] <n View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s
            '@[id="close_btn"][clickable=true] -n [getChild(1).text="已获得奖励"] < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //浏览|试玩|再玩*秒领取奖励
          ],
        },
        {
          key: 2,
          name: '继续播放视频内容',
          matches: [
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="继续播放视频内容"][clickable=true] - [id="lottie-container"] < View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒领取奖励"] <n View  < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text~=".*s后获取奖励"][clickable=true] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="aperture"] - TextView < @View[clickable=true] <n View < View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '已获得奖励-跳过',
          anyMatches: [
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[text="跳过"][clickable=true] <n [id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s
            '@[id="close_btn"][clickable=true] -n [getChild(1).text="已获得奖励"] < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //浏览|试玩|再玩*秒领取奖励
          ],
        },
        {
          key: 4,
          name: '恭喜获得奖励-×',
          matches: [
            '@[id="close_btn"][clickable=true] <n View <n View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*s后获取奖励"][clickable=true] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //点击体验 立刻获取奖励
          ],
        },
        {
          key: 5,
          name: '恭喜获得奖励-×-反馈',
          matches: [
            '[text="反馈"][id="feed"] - @TextView[clickable=true] < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '立即参与-×',
          matches: [
            '@[id="close_btn"][clickable=true] <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '下载并安装领取奖励-跳过',
          matches: [
            '@[text="跳过"][clickable=true] <n [id="close_btn"] <n View +n * [text="下载并安装领取奖励" || text="立即下载"]',
          ],
          excludeMatches: [
            '@[text="是"][clickable=true] < View - [text="是否放弃领奖？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="关闭广告"][clickable=true] -n [text="要放弃领取奖励吗？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '*放弃领*奖',
          anyMatches: [
            '@[text="是"][clickable=true] < View - [text="是否放弃领奖？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="关闭广告"][clickable=true] -n [text="要放弃领取奖励吗？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 9,
          name: '立即(打开|下载)-×',
          anyMatches: [
            '@[id="close_btn"][clickable=true] <n View <n View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[id="close_btn"][clickable=true] <n View <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 10,
          name: '立即下载|立即查看-×',
          matches: [
            '@TextView[clickable=true] - [text="反馈"] <n View < View < WebView < WebView < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 11,
          name: '*s后获取奖励',
          matches: [
            '[text="直达试玩免看视频"] <n @View[clickable=true] < [id="close_btn"] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 111,
      name: '看视频-跳过-点击领取奖励-sigmob',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.sigmob.sdk.base.common.PortraitAdActivity'],
      rules: [
        {
          key: 0,
          name: '立即|再次前往',
          matches: [
            '@[text~="立即前往|再次前往"][clickable=true] <n View < View <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="继续任务"][clickable=true] <n View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '继续任务',
          matches: [
            '@[text="继续任务"][clickable=true] <n View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 112,
      name: '看视频-跳过-*s后可领取奖励-免',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.sigmob.sdk.base.common.PortraitAdActivity',
        'com.sigmob.sdk.base.common.AdActivity',
      ],
      rules: [
        {
          key: 0,
          name: '立即前往',
          matches: [
            '[text="light"] < View - TextView <n @View[clickable=true] <n View < View <n View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text$="跳过"][clickable=true] - [text="已获得奖励"] <n [id="close_btn"] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '二级广告页',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@ImageView[width=height][clickable=true] < RelativeLayout + LinearLayout + LinearLayout <n ViewGroup < FrameLayout + [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '已获得奖励-跳过',
          matches: [
            '@[text$="跳过"][clickable=true] - [text="已获得奖励"] <n [id="close_btn"] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 113,
      name: '看视频-跳过-反馈-×sigmob',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.sigmob.sdk.base.common.PortraitAdActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="跳过"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          anyMatches: [
            '@[id="close_btn"][clickable=true] <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[id="close_btn"][clickable=true] <n View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '已获得奖励-跳过',
          matches: [
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < View < WebView < WebView < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '反馈-×',
          anyMatches: [
            '@TextView[clickable=true] - [text="反馈"] <n View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@TextView[clickable=true] - [text="反馈"] < View < View < View < WebView < WebView < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          matches: [
            '@TextView[clickable=true] < View - [text="反馈"] < View < View < View < WebView < WebView < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          action: 'back',
          matches: [
            '@TextView[clickable=true] <n [vid="sig_dislike_ll"] < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 119,
      name: '看视频-跳过-sigmob',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        'com.sigmob.sdk.base.common.PortraitTransparentAdActivity',
        'com.sigmob.sdk.base.common.AdActivity',
      ],
      rules: [
        {
          key: 0,
          name: '跳过',
          matches: [
            '@[text="跳过"][id="close_btn"][clickable=true] < View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="剩余时间"] < View <n View < View <n View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '反馈-×',
          anyMatches: [
            '@TextView[clickable=true] - [text="反馈"] < View < View < View < WebView < WebView < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@TextView[clickable=true] - [text="反馈"] < View < View < View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@ImageView[width=height][index=parent.childCount.minus(1)] < RelativeLayout - View[clickable=true] - FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[id="close_btn"][clickable=true] < View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="剩余时间"] < View <n View < View <n View < WebView < WebView < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '二级广告页',
          action: 'back',
          matches: [
            '@Image[id="shop"] < View < [id="shopImg"] <n View <n [id="ldbody"] < WebView < WebView < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '二级广告页-取消',
          action: 'back',
          matches: [
            '@[text="取消"][clickable=true] <n LinearLayout < LinearLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.smartdigimkt.sdk.basead.ui.ATPortraitActivity
    //看视频-com.smartdigimkt.sdk.basead.ui.web.WebLandPageActivity
    //看视频-com.smartdigimkt.dlopt.activity.ApkConfirmDialogActivit
    {
      key: 120,
      name: '看视频-剩余*s-×-smartdigimkt',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.smartdigimkt.sdk.basead.ui.ATPortraitActivity',
        'com.smartdigimkt.sdk.basead.ui.web.WebLandPageActivity',
        'com.smartdigimkt.dlopt.activity.ApkConfirmDialogActivity',
      ],
      rules: [
        {
          key: 0,
          name: '打开并体验下方内容.*秒-免看本次广告',
          matches: [
            '@[text~="打开并体验下方内容.*秒"][vid="sdm_myoffer_inctask_title"] < LinearLayout <n LinearLayout <n RelativeLayout < RelativeLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="免看本次广告"][vid="sdm_myoffer_inctask_cta"][clickable=true] < RelativeLayout <n LinearLayout <n LinearLayout <n RelativeLayout < RelativeLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="已获得奖励"][vid="sdm_myoffer_tv_reward_tips_id"] <n LinearLayout <n LinearLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '任务完成！-点此领取奖励',
          matches: [
            '@[text="任务完成！"][vid="sdm_myoffer_inctask_title"] < LinearLayout <n LinearLayout <n RelativeLayout < RelativeLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="点此领取奖励"][vid="sdm_myoffer_inctask_cta"][clickable=true] < RelativeLayout <n LinearLayout <n LinearLayout <n RelativeLayout < RelativeLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '是否要下载此文件？-取消',
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '放弃下载',
          matches: [
            '@[text="放弃下载"][vid="sdm_confirm_dialog_give_up"][clickable=true] <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '完成APP下载-即可领取奖励',
          matches: [
            'TextView - @ImageView[width=height][clickable=true] - ImageView < LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '×',
          matches: [
            '@ImageView[width=height][index=parent.childCount.minus(1)][clickable=true] < LinearLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="剩余.*s"][vid="sdm_myoffer_tv_reward_tips_id"] <n LinearLayout <n LinearLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.ubix.ssp.open.comm.UBiXVideoActivity
    {
      key: 130,
      name: '看视频-×-点击广告并停留*秒*获取奖励',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        'com.ubix.ssp.open.comm.UBiXVideoActivity',
        'com.ubix.ssp.open.comm.UBiXWebViewActivity',
      ],
      rules: [
        {
          key: 0,
          name: '*拿奖励',
          actionDelay: 2000,
          anyMatches: [
            '[text~=".*广告"] - @TextView[clickable=true] -n [text~="点击广告并停留.*秒.*获取奖励"] - [text~=".*奖励"] < RelativeLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*广告"] - @TextView[clickable=true] -n [text~="点击广告并停留.*秒.*获取奖励"] - [text~=".*奖励"] < RelativeLayout < RelativeLayout <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="立即下载"][clickable=true] <n RelativeLayout < RelativeLayout -n [text~="点击广告并停留.*秒.*获取奖励"] <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '提示-立即下载',
          actionDelay: 5000,
          matches: [
            'TextView - TextView - @TextView[clickable=true] - [text="是否要下载此应用？"] - TextView - [text="提示"] - ImageView[width=height] - ImageView < RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '二级广告页< ×',
          action: 'back',
          actionDelay: 5000,
          matches: [
            'TextView - @ImageView[width=height][clickable=true] - ImageView < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '恭喜获得奖励-关闭|继续看广告',
          matches: [
            '@[text~=".*广告"] -n [text="恭喜获得奖励"] < RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '恭喜获得奖励-×',
          matches: [
            '@ImageView[width=height][clickable=true] - TextView <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text!~="立即下载"][index=parent.childCount.minus(1)][clickable=true] <n RelativeLayout < RelativeLayout -n [text~="点击广告并停留.*秒.*获取奖励"] <n RelativeLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '二级广告页< ×-点击允许打开微信',
          action: 'back',
          matches: [
            '[text="点击允许打开微信"] < WebView < WebView < FrameLayout <n FrameLayout < [id="android:id/content"]',
            'TextView - @ImageView[width=height][clickable=true] - ImageView < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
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
            '@[text="同意"][vid="btn_privacy_dialog_positive"][clickable=true] -n [text="温馨提示"] < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.alipay.mobile.quinox.LauncherActivity', 'null'],
        },
      ],
    },
    {
      key: 401,
      name: '下载并安装-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[vid="fliggy_update_cancel_btn"] <<n * [text="下载并安装"][vid="fliggy_update_ok_tv"]',
          ],
          activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
        },
      ],
    },
    {
      key: 499,
      name: '首页-引导',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[desc="跳过"] <n FrameLayout[clickable=true] - [vid="action_bar_root"]',
          ],
          activityIds: ['.home.HomeActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 500,
      name: '首页广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 20000,
      resetMatch: 'app',
      rules: [
        {
          anyMatches: [
            '@[id$="ms_skipView"] < [id$="ms_skipView_container"]',
            '@[vid="splash_biz_skip_ad"] >n [text="跳过广告"][vid="splash_skip_hint_tv"]',
          ],
          activityIds: [
            '.splash.ui.ImageSplashActivity',
            '.splash.ui.VideoSplashActivity',
            'com.alipay.mobile.quinox.LauncherActivity',
          ],
        },
      ],
    },
    {
      key: 501,
      name: '首页广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 20000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text^="O1CN01TD5wn71Ptmtb9GAxE_"] <<n [vid="poplayer_penetrate_view_id"]',
          ],
          activityIds: ['.home.HomeActivity', '.splash.ui.ImageSplashActivity'],
        },
      ],
    },
    {
      key: 502,
      name: '首页-能量红包',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            'RecyclerView > FrameLayout > LinearLayout > LinearLayout > @FrameLayout[clickable=true] > [text="能量红包"]',
          ],
          activityIds: ['.home.HomeActivity'],
        },
      ],
    },
  ],
});
