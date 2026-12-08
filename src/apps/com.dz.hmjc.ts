import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.dz.hmjc',
  name: '河马剧场',
  groups: [
    //福利中心
    {
      key: 0,
      name: '福利中心-立即签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text~="立即签到 \\\\+[0-9]{4}金币"] -n ImageButton < View <n WebView < WebView < [vid="flContent"]',
          ],
          excludeMatches: [
            '@[vid="iv_stay_close"][clickable=true] <n ViewGroup < ViewGroup < FrameLayout +n [id="android:id/navigationBarBackground"]',
          ],
          activityIds: ['com.dz.business.main.ui.MainActivity'],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '欢迎使用河马剧场-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[text="欢迎使用河马剧场"][vid="tv_title"] +n [text="不同意"][vid="btn_refuse"] + @[text="同意"][vid="btn_agree"][clickable=true]',
          ],
          activityIds: ['com.dz.business.main.ui.MainActivity'],
        },
      ],
    },
    {
      key: 41,
      name: '是否允许发送通知-拒绝',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="拒绝"][vid="btn_reject"][clickable=true] -n [text="是否允许“河马剧场”发送通知？"][vid="tv_title"]',
          ],
          activityIds: ['com.dz.business.main.ui.MainActivity'],
        },
      ],
    },
    {
      key: 42,
      name: '青少年模式-我知道了',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[text="青少年模式"][vid="tv_title"] +n @[text="我知道了"][vid="tv_determine"][clickable=true]',
          ],
          activityIds: ['com.dz.business.main.ui.MainActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 50,
      name: '首页广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="跳过"] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < ViewGroup < FrameLayout +n [id="android:id/navigationBarBackground"]',
          ],
          activityIds: [
            'com.dz.business.main.ui.MainActivity',
            'com.dz.business.splash.ui.HotSplashActivity',
          ],
        },
      ],
    },
    {
      key: 51,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[vid="iv_stay_close"][clickable=true] <n ViewGroup < ViewGroup < FrameLayout +n [id="android:id/navigationBarBackground"]',
          ],
          activityIds: [
            'com.dz.business.main.ui.MainActivity',
            'com.dz.business.splash.ui.HotSplashActivity',
          ],
        },
      ],
    },
  ],
});
