import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.zhihu.android',
  name: '知乎',
  groups: [
    //金币中心
    {
      key: 10,
      name: '金币中心-每日签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '今日签到可领*金币',
          actionDelay: 2000,
          matches: [
            '@[desc~="今日签到可领.*金币"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n AlertDialog < View <n View < WebView < WebView < [vid="webview_bg"]',
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            'TextView - @[text~=".*s"] < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="看视频翻倍领取.*"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 1,
          name: '每日签到领金币-领*金币',
          matches: [
            '@[text~="领.*金币 看视频奖励"][clickable=true] <n View <n View < View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 2,
          name: '恭喜你获得奖励-开心收下',
          matches: [
            '@[text="开心收下"][clickable=true] <n View <n View < View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '金币中心-每日赚现金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '看视频领现金',
          actionDelay: 2000,
          anyMatches: [
            '@[text~="看视频领现金.*"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="看视频领现金.*"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 1,
          name: '看视频领*金币',
          matches: [
            '@[text~="看视频领.*金币"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '金币中心-限时下载任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] <n View <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="立即领取"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '立即下载',
          anyMatches: [
            '@[text="立即下载"][clickable=true] < RelativeLayout < RelativeLayout < RelativeLayout <n ViewGroup < ViewGroup < FrameLayout <n FrameLayout < [vid="fragment_container"]',
            '@[text="立即下载"][clickable=true] < RelativeLayout < RelativeLayout < RelativeLayout < FrameLayout <n RelativeLayout < RelativeLayout < RelativeLayout < FrameLayout < FrameLayout < [vid="fragment_container"]',
          ],
          activityIds: ['.app.feed.AdTransparentHostActivity'],
        },
        {
          key: 2,
          name: '立即领取',
          matches: [
            '@[text="立即领取"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    //[id="rewards-section-free-novels"]
    {
      key: 13,
      name: '金币中心-看限免故事赚金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '去阅读',
          actionDelay: 2000,
          matches: [
            '@[text="去阅读"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            'TextView - @[text~=".*s"] < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="看视频翻倍领取.*"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc~="今日签到可领.*金币"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n AlertDialog < View <n View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-立即去畅读-×',
          matches: [
            '@[desc="关闭"][clickable=true] <n View < AlertDialog <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 2,
          name: '看*个广告，今天免费读-去领取',
          matches: [
            '@[text="去领取"][clickable=true] - [text~="看.*个广告，今天免费读"] < View <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < AlertDialog <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 3,
          name: '精选故事',
          matches: [
            '[text="恭喜你，今日免费畅读"] < View +n @Button[clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 4,
          name: '回金币中心领取',
          matches: [
            '@[desc="回金币中心领取"][clickable=true] <n View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 5,
          name: '领取*金币',
          matches: [
            '@[text~="领取.*金币"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '金币中心-看广告最高得5万金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '立即领取',
          actionDelay: 2000,
          matches: [
            '@[text="立即领取"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            'TextView - @[text~=".*s"] < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="看视频翻倍领取.*"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc~="今日签到可领.*金币"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="去阅读|领取.*金币"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n AlertDialog < View <n View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '金币中心-翻卡赚*金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '去翻卡',
          actionDelay: 2000,
          matches: [
            '@[text="去翻卡"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            'TextView - @[text~=".*s"] < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="看视频翻倍领取.*"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc~="今日签到可领.*金币"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="去阅读|领取.*金币"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="立即领取"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n AlertDialog < View <n View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 1,
          name: '恭喜翻到9-翻下一位',
          matches: [
            '[text="9"] - [text="恭喜翻到 "] < View +n @[text="翻下一位"][clickable=true] <n AlertDialog < View <n View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '金币中心-做任务赚金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            'TextView - @[text~=".*s"] < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="看视频翻倍领取.*"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc~="今日签到可领.*金币"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="去阅读|领取.*金币"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="立即领取"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="去翻卡"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n AlertDialog < View <n View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 1,
          name: '浏览APP返回页',
          matches: [
            '@[text="领取金币"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 2,
          name: '领取金币',
          matches: [
            '@[text="领取金币"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '金币中心-金币红包雨',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '开红包雨',
          actionDelay: 2000,
          matches: [
            '@[text="开红包雨"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc~="今日签到可领.*金币"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="去阅读|领取.*金币"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="立即领取"][clickable=true] <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[text="去翻卡"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n AlertDialog < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[text~="去完成|领取金币"][clickable=true] <n View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 1,
          name: '看视频翻倍领取',
          matches: [
            '@[text~="看视频翻倍领取.*"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '金币中心-开宝箱',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '看视频领金币-点击开宝箱',
          actionDelay: 2000,
          matches: [
            '[text="点击开宝箱"] <n View < @View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
          excludeMatches: [
            '@[desc="关闭"][clickable=true] <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] < View <n View < View <n View < WebView < WebView < [vid="webview_bg"]',
            '@[desc="关闭"][clickable=true] <n View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
        {
          key: 1,
          name: '看视频最高再领*金币',
          matches: [
            '@[text~="看视频最高再领.*金币"][clickable=true] <n View < View < View <n View < View < View < View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
    //看视频-com.qq.e.ads.PortraitADActivity
    {
      key: 20,
      name: '看视频-微信-×',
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
      key: 22,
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
          name: '残忍离开|放弃福利',
          anyMatches: [
            '@[text="残忍离开"] <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="放弃福利"] < @FrameLayout <n LinearLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '*秒后点击广告*，即可*得奖*',
          matches: [
            '@[text~="点击广告.*奖励"] < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~=".*秒后点击广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '*体验*秒，即可获得奖励',
          matches: [
            '@[text="点击打开或下载第三方应用"] <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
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
            '@[text^="奖励将于"] < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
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
          matches: [
            '@[text="抓住奖励机会"][clickable=true] <n LinearLayout <n LinearLayout < [id="android:id/content"]',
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
          name: '*已安装完成，是否立即打开？-取消',
          actionDelay: 1000,
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView - * [text$="已安装完成，是否立即打开？"]',
          ],
          activityIds: ['com.qq.e.ads.DialogActivity'],
        },
      ],
    },
    //看视频-.sdk.reward.view.ZHRewardAdActivity
    {
      key: 30,
      name: '看视频-奖励将于打开APP浏览*秒后发放',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.sdk.reward.view.ZHRewardAdActivity'],
      rules: [
        {
          key: 0,
          name: '查看详情',
          matches: [
            '@[text="查看详情"][vid="zh_sdk_btn_cta"] <n LinearLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="您已获得奖励"][vid="zh_sdk_btn_reward_countdown"] < LinearLayout < FrameLayout <n LinearLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '您已获得奖励-×',
          matches: [
            '@[desc="关闭"][vid="zh_sdk_btn_close"][clickable=true] <n LinearLayout < FrameLayout <n LinearLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="奖励将于打开APP浏览.*秒后发放"][vid="zh_sdk_btn_reward_countdown"] < LinearLayout < FrameLayout <n LinearLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-.service.zh_sdk_base.adbase.router.ZhSdkLandingActivity
    {
      key: 40,
      name: '看视频-奖励将于打开APP浏览*秒后发放',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.service.zh_sdk_base.adbase.router.ZhSdkLandingActivity'],
      rules: [
        {
          key: 0,
          name: '立即下载',
          matches: [
            '@[text="立即下载"][vid="zh_download_btn"][clickable=true] <n RelativeLayout < ScrollView < [id="android:id/content"]',
          ],
        },
        {
          key: 0,
          name: '返回',
          actionDelay: 5000,
          matches: [
            '@[desc="返回"][vid="zh_back_btn"][clickable=true] <n RelativeLayout < ScrollView < [id="android:id/content"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '个人信息保护指引-同意并继续',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意并继续"][clickable=true][vid="tv_agree_continue"] < RelativeLayout < LinearLayout <n LinearLayout -n [text="个人信息保护指引"][vid="tv_title"]',
          ],
          activityIds: ['.app.ui.activity.MainActivity'],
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
            '@[text^="跳过"][vid="btn_skip"][clickable=true] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout <n RelativeLayout < FrameLayout < [vid="fragment_container" || id="android:id/content"]',
          ],
          activityIds: [
            '.app.ui.activity.LaunchAdActivity',
            '.app.ui.activity.LauncherActivity',
          ],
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
      activityIds: ['.app.ui.activity.EdgeToEdgeHostActivity'],
      rules: [
        {
          key: 0,
          name: '立即登录-×',
          matches: [
            '@[desc="关闭"][clickable=true] <n AlertDialog < View < View <n View < WebView < WebView < [vid="webview_bg"]',
          ],
        },
      ],
    },
  ],
});
