import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.kuaishou.nebula',
  name: '快手极速版',
  groups: [
    {
      key: 0,
      name: '百度网盘-去快手极速版点赞',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          action: 'back',
          matches: [
            '[text="与奖品擦肩而过"] - @View[clickable=true] < View < View < View <n View < View <n View < WebView < WebView < [vid="webView"]',
          ],
          activityIds: ['com.yxcorp.gifshow.webview.KwaiYodaWebViewActivity'],
        },
        {
          key: 1,
          action: 'back',
          matches: [
            '@[desc="查找"][vid="search_btn"] - [desc="返回"][vid="left_btn"]',
          ],
          activityIds: ['com.yxcorp.gifshow.detail.PhotoDetailActivity'],
        },
        {
          key: 2,
          matches: ['@ImageView[clickable=true] + [text="邀好友得大额红包"]'],
          activityIds: ['com.yxcorp.gifshow.HomeActivity'],
        },
        {
          key: 3,
          matches: ['@ImageView[clickable=true] + [text="恭喜获得免费红包"]'],
          activityIds: ['com.yxcorp.gifshow.HomeActivity'],
        },
        {
          key: 4,
          action: 'back',
          matches: [
            '[text="点击进入直播间"] < LinearLayout <n ViewGroup < FrameLayout < ViewGroup < ViewGroup <n ViewGroup <n FrameLayout < [vid="nasa_groot_view_pager"]',
          ],
          activityIds: ['com.yxcorp.gifshow.HomeActivity'],
        },
        {
          key: 5,
          matches: [
            '@[vid="like_icon"][visibleToUser=true] - [desc^="未点赞"] < [vid="like_button"] <n LinearLayout -n [vid="top_shadow"]',
            '@[vid="like_icon"][visibleToUser=true] - [desc^="未点赞"] < [vid="like_button"] <n LinearLayout <n [vid="slide_v2_content_layout"] <n [vid="root"]',
          ],
          excludeMatches: [
            '[text="点击进入直播间"] < LinearLayout <n ViewGroup < FrameLayout < ViewGroup < ViewGroup <n ViewGroup <n FrameLayout < [vid="nasa_groot_view_pager"]',
          ],
          activityIds: ['com.yxcorp.gifshow.HomeActivity'],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '欢迎使用快手极速版-同意并继续',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意并继续"][vid="positive"][clickable=true] < [vid="button"] -n [text="欢迎使用快手极速版"][vid="title"]',
          ],
          activityIds: [
            'com.yxcorp.gifshow.HomeActivity',
            'com.yxcorp.gifshow.webview.KwaiYodaWebViewActivity',
          ],
        },
      ],
    },
    {
      key: 41,
      name: '打开推送通知-忽略',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '[text="打开推送通知"][vid="title"] +n * >n @[text="忽略"][vid="negative"][clickable=true] +n [text="去打开"][vid="positive"]',
          ],
          activityIds: ['com.yxcorp.gifshow.detail.PhotoDetailActivity'],
        },
      ],
    },
    {
      key: 42,
      name: '版本更新-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '[getChild(1).text="版本更新"&&getChild(3).getChild(0).text="免打扰升级"] + [vid="iv_close"][clickable=true]',
          ],
          activityIds: ['com.yxcorp.gifshow.HomeActivity'],
        },
      ],
    },
  ],
});
