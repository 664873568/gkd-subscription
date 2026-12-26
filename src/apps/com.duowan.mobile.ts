import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.duowan.mobile',
  name: 'YY',
  groups: [
    {
      key: 0,
      name: '提现-50元',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['com.yy.mobile.ui.common.JsSupportWebAcitivity'],
      rules: [
        {
          key: 0,
          actionDelay: 100,
          matches: [
            '[text="条件达成"] - [text="连续签到20天"] - [text="50元"] < @View[clickable=true] <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
          excludeMatches: [
            '@[text="确认提现"][clickable=true] <n View < View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
            '[text="提交成功"] - @TextView < View < View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
            '[text="提现到微信"] < @View[clickable=true] -n [text="提现确认"] <n View < View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
            '@[text="打开"][vid="btn_ok"][clickable=true] <n LinearLayout -n LinearLayout > [text="提示"][vid="message"] + [vid="message_content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '确认提现',
          matches: [
            '@[text="确认提现"][clickable=true] <n View < View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '提交成功',
          matches: [
            '[text="提交成功"] - @TextView < View < View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          preKeys: [0],
          key: 3,
          name: '提现确认',
          matches: [
            '[text="提现到微信"] < @View[clickable=true] -n [text="提现确认"] <n View < View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '提示-打开',
          matches: [
            '@[text="打开"][vid="btn_ok"][clickable=true] <n LinearLayout -n LinearLayout > [text="提示"][vid="message"] + [vid="message_content"]',
          ],
        },
      ],
    },
    //做任务·看直播·赚金币
    {
      key: 10,
      name: '天天签到赢金币-登录领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.yy.mobile.ui.common.JsSupportWebAcitivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="登录后大量金币天天领"] < View[clickable=true] < View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="登录领取"][clickable=true] <n View <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '@[text="同意并登录"][clickable=true] -n [text="温馨提示"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '天天签到赢金币-立即签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.yy.mobile.ui.common.JsSupportWebAcitivity'],
      rules: [
        {
          key: 0,
          matches: [
            'TextView - @[text="立即签到"] <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@TextView - [text="关注主播赚金币"] <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
      ],
    },
    //做任务
    {
      key: 12,
      name: '做任务-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.yy.mobile.ui.common.JsSupportWebAcitivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] < View -n [text!~="关注1位主播|直播间1次发言|充值1次|看广告视频领金币|送出0.1元礼物"] < View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
          excludeMatches: [
            '@TextView - [text~="立即签到|关注主播赚金币|马上完成"] <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
            '@[text="领奖励"] < View <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(1).text="温馨提示"] +n View > [text="取消任务"] + @[text="确认"][clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          matches: [
            '@[text="打开"][vid="btn_ok"][clickable=true] <n LinearLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 3,
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[desc="YY游仓"] < View <n View < View < View < View < [id="fun-root"] < View < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          key: 4,
          matches: [
            '@[text="领奖励"] < View <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
          excludeMatches: [
            '@TextView - [text~="立即签到|关注主播赚金币|马上完成"] <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
        {
          key: 5,
          matches: [
            '@TextView - [text="马上完成"] <n View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '做任务-去完成-看广告视频领金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          actionDelay: 1000,
          matches: [
            '@[text="去完成"] < View -n [text="看广告视频领金币"] < View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
          excludeMatches: [
            '@[text="去完成"] < View -n [text!~="关注1位主播|直播间1次发言|充值1次|看广告视频领金币|送出0.1元礼物"] < View <n View <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
          activityIds: ['com.yy.mobile.ui.common.JsSupportWebAcitivity'],
        },
      ],
    },
    {
      key: 14,
      name: '看直播·赚金币',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@TextView[clickable=true] - [text="知道了"] -n [text="恭喜获得"] <n View <n View <n View < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
          activityIds: ['.basemedia.watchlive.activity.LiveTemplateActivity'],
        },
      ],
    },
    {
      key: 18,
      name: '直播间-频道-确定',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          actionDelay: 1000,
          matches: [
            '@[text="确定"][vid="btn_ok"][clickable=true] <n LinearLayout -n * [text*="频道"][vid="message"] < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['.basemedia.watchlive.activity.LiveTemplateActivity'],
        },
      ],
    },
    {
      key: 19,
      name: '直播间-弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          actionDelay: 1000,
          anyMatches: [
            '@[id$="activity_entrance_close"][clickable=true] - [id$="popupImgBgLayout"] < ViewGroup < [id="android:id/content"]',
            '@[id$="scene_gift_pager_close"][clickable=true] - [id$="scene_gift_viewpager"] < RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="close.e2d3031e"][clickable=true] <n [id="emp-root"] < WebView < WebView < ViewGroup < RecyclerView < ViewGroup < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] - View < View - View < [id="root"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] -n [text="开通珍爱解锁更多"] <n [id="app"] < WebView < WebView < FrameLayout <n ViewGroup - [vid="status_layout"]',
          ],
          activityIds: ['.basemedia.watchlive.activity.LiveTemplateActivity'],
        },
      ],
    },
    //看视频-com.baidu.mobads.sdk.api.MobRewardVideoActivity
    {
      key: 20,
      name: '看视频-反馈-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@ImageView[clickable=true] - [text="反馈"] <n RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.baidu.mobads.sdk.api.MobRewardVideoActivity'],
        },
      ],
    },
    //看视频-com.qq.e.ads.PortraitADActivity
    {
      key: 30,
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
            'FrameLayout - @ImageView < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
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
      key: 31,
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
          matches: [
            '[text="可获得奖励"] - [text="阅读小说"] < * <n * + RecyclerView >n @[text*="继续"]',
          ],
        },
        {
          key: 1,
          matches: [
            '[text="可获得奖励"] - [text="阅读小说"] <n * <n * <n * @[text="继续体验15秒得奖励"]',
          ],
        },
        {
          key: 2,
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n * [text="恭喜已经获得奖励！"]',
          ],
        },
      ],
    },
    {
      key: 32,
      name: '看视频-恭喜获得奖励',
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
          name: '*秒后点击广告*，即可获得奖励',
          matches: [
            '@[text~="点击广告.*拿奖励"] < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~=".*秒后点击广告.*，即可获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '二级广告页-×',
          actionDelay: 5000,
          anyMatches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            'View - ProgressBar - @ImageView[clickable=true] - TextView < FrameLayout < LinearLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '恭喜获得奖励-×',
          actionDelay: 1000,
          anyMatches: [
            'ImageView[width=height][width>40][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text^="奖励将于"] < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*点击广告，即可获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~="立即安装|立即体验|去微信看看"] <n @FrameLayout <n * <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '滑动/点击了解更多|扭动/点击去玩小游戏体验精彩|点击下载或打开第三方应用-×',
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
          key: 6,
          name: '立即安装|立即体验|去微信看看|扭动/点击下载或打开微信进入游戏-×',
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
          name: '浏览页面*秒后即可获得奖励',
          matches: [
            '@ImageView[clickable=true] - [getChild(0).text="恭喜获得奖励！"] - ImageView < LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //导流结果弹窗
    {
      key: 398,
      name: '导流结果弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@TextView[clickable=true] - * [text="继续参与活动"] < [text="导流结果弹窗"]',
          ],
          activityIds: [
            'com.yy.mobile.ui.splash.SplashActivity',
            'com.yy.mobile.ui.common.JsSupportWebAcitivity',
          ],
        },
      ],
    },
    {
      key: 399,
      name: '导流结果弹窗-收下并送出',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            'TextView[clickable=true] - * > @[text="收下并送出"][clickable=true] + [desc="任务完成后即可领取奖励"]',
          ],
          activityIds: ['.basemedia.watchlive.activity.LiveTemplateActivity'],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '打开通知权限-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[vid="iv_close"][clickable=true] - * > [text="打开通知权限"] +n [text="去开启"]',
          ],
          activityIds: ['.basemedia.watchlive.activity.LiveTemplateActivity'],
        },
      ],
    },
    {
      key: 401,
      name: '发现新版本-立即下载-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[vid="btn_cancel"][clickable=true] +n [vid="button_container"] > [text="立即下载"][vid="btn_ok"]',
          ],
          activityIds: [
            'com.yy.mobile.ui.common.JsSupportWebAcitivity',
            'com.yy.mobile.plugin.homepage.ui.home.HomeActivity',
          ],
        },
      ],
    },
    {
      key: 402,
      name: '剪切板-不允许',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="不允许"][vid="btn_cancel"][clickable=true] < LinearLayout -n LinearLayout > [text="“YY”想访问您的剪切板"][vid="message"]',
          ],
          activityIds: [
            'com.qq.e.ads.PortraitADActivity',
            'com.yy.mobile.ui.common.JsSupportWebAcitivity',
            'com.yy.mobile.plugin.homepage.ui.home.HomeActivity',
          ],
        },
      ],
    },
    {
      key: 403,
      name: '未成年模式-知道了',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="知道了"][vid="ok_btn"][clickable=true] - LinearLayout > [text="未成年模式"][vid="title"] < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.yy.mobile.ui.common.JsSupportWebAcitivity',
            'com.yy.mobile.plugin.homepage.ui.home.HomeActivity',
          ],
        },
      ],
    },
    {
      key: 404,
      name: '温馨提醒-禁止',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="禁止"][vid="btn_cancel"][clickable=true] < LinearLayout -n LinearLayout > [text="温馨提醒"][vid="message"]',
          ],
          activityIds: [
            'com.yy.mobile.ui.common.JsSupportWebAcitivity',
            'com.yy.mobile.plugin.homepage.ui.home.HomeActivity',
          ],
        },
      ],
    },
    {
      key: 405,
      name: '好评-以后再说',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="以后再说"][clickable=true] <n LinearLayout < FrameLayout < ViewGroup <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.yy.mobile.ui.common.JsSupportWebAcitivity',
            'com.yy.mobile.plugin.homepage.ui.home.HomeActivity',
          ],
        },
      ],
    },
    {
      key: 409,
      name: '开启悬浮小窗功能-暂不开启',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.yy.mobile.ui.common.JsSupportWebAcitivity',
        'com.yy.mobile.plugin.homepage.ui.home.HomeActivity',
        '.basemedia.watchlive.activity.LiveTemplateActivity',
      ],
      rules: [
        {
          key: 0,
          anyMatches: [
            '@[text="暂不开启"][clickable=true] <n ViewGroup < [id="android:id/content"]',
            '@[text="暂不开启"][vid="btn_cancel"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="关闭"][vid="btn_cancel"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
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
            '[text~="[0-9]"][vid="tvCounter"] - [text="跳过"] < @[vid="llCounter"][clickable=true]',
          ],
          activityIds: ['com.yy.mobile.ui.splash.SplashActivity'],
        },
      ],
    },
  ],
});
