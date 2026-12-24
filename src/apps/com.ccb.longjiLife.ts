import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ccb.longjiLife',
  name: '建行生活',
  groups: [
    //26.12.02-26.12.31 点亮城市
    {
      key: 0,
      name: '点亮城市-去完成',
      forcedTime: 600000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.ccb.cloudmerchant.view.WebViewActivity'],
      rules: [
        {
          key: 0,
          name: '领体力',
          actionDelay: 2000,
          matches: [
            '@ImageButton[text="get.9543d188"][clickable=true] <n View < [id="app"] < View < WebView < WebView < [vid="ll_web_layout"]',
          ],
          excludeMatches: [
            '@ImageButton[clickable=true] <n View < View <n [id="app"] < View < WebView < WebView < [vid="ll_web_layout"]',
            '@ImageButton[clickable=true] - View < View - TextView < View <n View < WebView < WebView < [vid="ll_web_layout"]',
            '@ImageButton[text="close.5ac1f7d1"][clickable=true] < AlertDialog <n [id="app"] < View < WebView < WebView < [vid="ll_web_layout"]',
            '[text~="可点亮.*"] - [id="lottie"] < View < @View[clickable=true] <n View < [id="app"] < View < WebView < WebView < [vid="ll_web_layout"]',
            'ImageButton - [text*="点亮"][clickable=true] <n View < View < View <n View < View < WebView < WebView < [vid="ll_web_layout"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '去完成',
          matches: [
            '@ImageButton[clickable=true] - [text~="[0-9]{1,2}"] <n View < View <n AlertDialog <n [id="app"] < View < WebView < WebView < [vid="ll_web_layout"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '返回-<',
          actionDelay: 11000,
          anyMatches: [
            '@[vid="web_ib_back"][clickable=true] < [vid="web_title"] + [vid="ll_web_layout"]',
            'Image < @View[clickable=true] < View < View < [id="app"] < WebView < WebView < [vid="ll_web_layout"]',
            'TextView[text=""] < @View[clickable=true] < View < [id="app"] < WebView < WebView < [vid="ll_web_layout"]',
          ],
        },
        {
          key: 3,
          name: '返回-< 中国建设银行',
          actionDelay: 5000,
          matches: [
            '[text="中国建设银行"][vid="web_tv_title"] -n @[vid="web_ib_back"][clickable=true] < [vid="web_title"] + [vid="ll_web_layout"]',
          ],
        },
        {
          key: 4,
          name: '可点亮*',
          matches: [
            '[text~="可点亮.*"] - [id="lottie"] < View < @View[clickable=true] <n View < [id="app"] < View < WebView < WebView < [vid="ll_web_layout"]',
          ],
        },
        {
          key: 5,
          name: '*点亮*',
          matches: [
            'ImageButton - [text*="点亮"][clickable=true] <n View < View < View <n View < View < WebView < WebView < [vid="ll_web_layout"]',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '点亮城市-弹窗-×',
      forcedTime: 600000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: ['com.ccb.cloudmerchant.view.WebViewActivity'],
      rules: [
        {
          anyMatches: [
            '@ImageButton[clickable=true] <n View < View <n [id="app"] < View < WebView < WebView < [vid="ll_web_layout"]',
            '@ImageButton[clickable=true] - View < View - TextView < View <n View < WebView < WebView < [vid="ll_web_layout"]',
          ],
        },
      ],
    },
    //首页广告类
    {
      key: 50,
      name: '首页广告-跳过',
      forcedTime: 600000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text^="跳过"][vid="btn_pass"][clickable=true] <n RelativeLayout < FrameLayout <n [id="android:id/content"]',
          ],
          activityIds: ['null'],
        },
      ],
    },
    {
      key: 51,
      name: '弹窗广告-×',
      forcedTime: 600000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@ImageButton[clickable=true] - ImageButton < View <n View < [id="app"] < WebView < WebView < [vid="ll_web_layout"]',
          ],
          activityIds: ['.MainActivity'],
        },
      ],
    },
  ],
});
