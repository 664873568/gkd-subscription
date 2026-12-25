import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jd.jdhealth',
  name: '京东健康',
  groups: [
    {
      scopeKeys: [10, 20],
      key: 0,
      name: '通用-返回-',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.health.webplugin.web.WebActivity'],
      rules: [
        {
          preKeys: [10, 20],
          key: 0,
          name: '返回-<-',
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@ImageView[id$="ivBack"][width=height][clickable=true] < ViewGroup <n ViewGroup <n ViewGroup < FrameLayout <n ViewGroup < [id="android:id/content"]',
            '@TextView[width=height][clickable=true] < NavigationView < View < View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n ViewGroup < FrameLayout <n ViewGroup < [id="android:id/content"]',
            '@TextView[width=height][clickable=true] < View < View < View < View < View < View <n View < View < View <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n ViewGroup < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [10, 20],
          key: 1,
          name: '返回-<-商品页',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[desc="返回按钮"][clickable=true] <n RelativeLayout <n RelativeLayout < DrawerLayout < RelativeLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.jd.lib.productdetail.ProductDetailActivity'],
        },
      ],
    },
    {
      key: 9,
      name: '京东健康-看病买药',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '点商城有机会领*京豆',
          matches: [
            'ImageView[index=parent.childCount.minus(1)] - ImageView - @ImageView < ViewGroup + ViewGroup[index=parent.childCount.minus(1)] <n ViewGroup < ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.ui.activity.MainActivity'],
        },
        {
          preKeys: [0],
          key: 1,
          name: '恭喜您领取成功-开心收下',
          matches: [
            'ImageView[index=parent.childCount.minus(1)] < ViewGroup - @ViewGroup - [text="京豆"] - TextView - ImageView < ViewGroup < ViewGroup < ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.jd.health.react.JDReactMainActivity'],
        },
      ],
    },
    //26.12.17-27.01.10 减重年终奖
    {
      key: 10,
      name: '减重年终奖-去查看',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.health.webplugin.web.WebActivity'],
      rules: [
        {
          key: 10,
          name: '去查看',
          actionDelay: 2000,
          matches: [
            '@[text="去查看"][clickable=true] <n View <n [id="task-list"] <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n ViewGroup < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          key: 11,
          name: '立即抽奖',
          actionDelay: 2000,
          matches: [
            '@[desc="抽奖"][clickable=true] <n View <n View <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n ViewGroup <  FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="去查看"][clickable=true] <n View <n [id="task-list"] <n View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n ViewGroup < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '减重年终奖-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.health.webplugin.web.WebActivity'],
      rules: [
        {
          key: 10,
          name: '恭喜你获得-去查看-×',
          actionDelay: 2000,
          matches: [
            '@[desc="关闭弹窗"][clickable=true] <n View <n AlertDialog < View <n View < View < View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n ViewGroup < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 20,
      name: '讲ai进行到底-去浏览',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.jd.health.webplugin.web.WebActivity'],
      rules: [
        {
          key: 20,
          name: '去浏览',
          actionDelay: 2000,
          matches: [
            '@[text="去浏览"][clickable=true] <n View <n View <n View <n View <n View < [id="J_babelOptPage"] <n [id="J_babelOpt"] < [id^="bab_aid"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n ViewGroup < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '京东健康隐私政策协议-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="tv_ok"][clickable=true] -n [text="京东健康隐私政策协议"] < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
          activityIds: ['.ui.activity.PrivacyActivity'],
        },
      ],
    },
    {
      key: 41,
      name: '版本提示升级-"取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="取消"][vid="upgrade_cancel"][clickable=true] < LinearLayout -n [text="点击勾选后，当前版本不再提示升级。"][vid="upgrade_reject"] <n LinearLayout <n RelativeLayout < FrameLayout < FrameLayout + LinearLayout > [id="android:id/content"]',
          ],
          activityIds: [
            '.ui.activity.PrivacyActivity',
            'com.jd.health.react.JDReactMainActivity',
          ],
        },
      ],
    },
  ],
});
