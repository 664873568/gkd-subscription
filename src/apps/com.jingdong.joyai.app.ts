import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jingdong.joyai.app',
  name: '京东AI购',
  groups: [
    {
      key: 0,
      name: '赚京豆-去提问',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '去提问',
          action: 'clickNode',
          actionDelay: 2000,
          matches: [
            '@[text="去提问"] <n View < View < View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.jingdong.app.mall.WebActivity'],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '发送',
          anyMatches: [
            '@[desc="发送"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < FrameLayout < RecyclerView < ViewPager <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView < @[desc="ja_input_send_btn"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < RelativeLayout <n RecyclerView < ViewPager < RelativeLayout < ViewGroup <n ViewGroup < FrameLayout <n ViewGroup < FrameLayout < ViewGroup <n ViewGroup < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jingdong.joyai.aimodule.MainActivity',
            'com.jingdong.app.mall.taronativeImpl.layer.TnPopLayerActivity',
          ],
        },
        {
          key: 2,
          name: '赚京豆',
          actionDelay: 6000,
          anyMatches: [
            '@[text="赚京豆"] <n [desc="赚京豆"][clickable=true] < ViewGroup < FrameLayout <n RecyclerView < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < FrameLayout < RecyclerView < ViewPager <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="赚京豆"] <n ViewGroup < ViewGroup < ViewGroup <n RecyclerView <n LinearLayout < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < RelativeLayout <n RecyclerView < ViewPager < RelativeLayout < ViewGroup <n ViewGroup < FrameLayout <n ViewGroup < FrameLayout < ViewGroup <n ViewGroup < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jingdong.joyai.aimodule.MainActivity',
            'com.jingdong.app.mall.taronativeImpl.layer.TnPopLayerActivity',
            'com.jingdong.app.mall.bundle.aigclib.poplayer.JDAiChatActivity',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '赚京豆-去体验',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.jingdong.app.mall.WebActivity',
        'com.jd.lib.ttt.page.TTTMultiPageActivity',
        'com.jd.lib.babel.view.activity.BabelActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去体验',
          action: 'clickNode',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去体验"] -3 [text!~="去试试金牌导购"] - View < View < View <n View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="去体验"] -3 [text!~="去试试金牌导购"] - View < View < View < View < View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="去提问|去领取|好的"] <n View < View <n View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text~="去提问|去领取|好的"] <n View < View < View < View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '频道页6s<',
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[text=""][clickable=true] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < LinearLayout < ViewGroup < [id="android:id/content"]',
            '@[text=""][clickable=true] < LinearLayout < ViewGroup <n ViewGroup < FrameLayout < LinearLayout <n ViewGroup < FrameLayout < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 2],
          key: 2,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[desc="返回"][clickable=true] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < * <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="返回"][clickable=true] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '[text="签到领现金"] < RelativeLayout -n @[desc="返回"][clickable=true] < RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < LinearLayout <n RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="挑好物逛京东特价版"] < RelativeLayout -n @[desc="返回"][clickable=true] <n RelativeLayout <n RelativeLayout < RelativeLayout < RelativeLayout < * <n RelativeLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '去领取',
          action: 'clickNode',
          matches: [
            '@[text="去领取"] <n View < View <n View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '领取成功-好的-×',
          anyMatches: [
            '@TextView[index=parent.childCount.minus(1)] - [text="好的"] <n View < View < View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
            '@TextView[index=parent.childCount.minus(1)] - [text="好的"] <n View < View < View < View <n View < View < [id="J_babelOptPage"] < [id="J_babelOpt"] < [id^="bab_aid"] < WebView < * < FrameLayout < RelativeLayout < FrameLayout < LinearLayout <n RelativeLayout < RelativeLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '残忍离开',
          matches: [
            '@[text="残忍离开"] < [desc="残忍离开"] < ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jingdong.app.mall.bundle.aigclib.poplayer.JDAiChatActivity',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '欢迎使用京东AI购-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][clickable=true] <n LinearLayout -n [text="欢迎使用京东AI购"] < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.jingdong.app.mall.main.PrivacyActivity',
            'com.jingdong.app.mall.main.JoyAiPrivacyActivity',
          ],
        },
      ],
    },
    //首页广告类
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
            '@[desc="关闭"] < FrameLayout[clickable=true] <n ViewGroup < FrameLayout < FrameLayout < FrameLayout < FrameLayout - LinearLayout > [id="android:id/content"]',
          ],
          activityIds: ['com.jingdong.joyai.aimodule.MainActivity'],
        },
      ],
    },
  ],
});
