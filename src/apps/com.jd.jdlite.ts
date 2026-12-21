import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jd.jdlite',
  name: '京东特价版',
  groups: [
    //26.10.26-26.12.31 好礼来
    //https://pro.m.jd.com/mall/active/3t8QJTcDEcW66xFc1epvoBo16cvh/index.html
    {
      key: 10,
      name: '好礼来-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jingdong.app.mall.WebActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] <n View <n View < View < WebView < WebView < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '返回-<',
          actionDelay: 6000,
          matches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '确认离开',
          matches: [
            '@[text="确认离开"][clickable=true] <n View < View < View <n [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 211,
      name: '东东农场-签到领红包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jingdong.app.mall.WebActivity'],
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
      key: 212,
      name: '签到领水滴',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jingdong.app.mall.WebActivity'],
      rules: [
        {
          key: 0,
          name: '点击签到领水滴',
          matches: [
            '@[text="点击签到领水滴"][clickable=true] <n View <n View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
        {
          key: 1,
          name: '返回-<',
          matches: [
            '[text="签到领水滴"] < RelativeLayout -n @[desc="返回"][clickable=true] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="点击签到领水滴"][clickable=true] <n View <n View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < *',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '京东特价版隐私政策协议-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][clickable=true] -n [text="京东特价版隐私政策协议"] < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 401,
      name: '发现新版本-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout -n [text="发现新版本"] < LinearLayout <n RelativeLayout < FrameLayout < FrameLayout + LinearLayout > [id="android:id/content"]',
          ],
          activityIds: ['com.jingdong.app.mall.MainFrameActivity'],
        },
      ],
    },
  ],
});
