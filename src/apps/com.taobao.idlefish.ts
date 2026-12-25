import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.taobao.idlefish',
  name: '闲鱼',
  groups: [
    {
      key: 10,
      name: '搜索有福利-<',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          actionDelay: 5000,
          matches: [
            'Image[width=height] < @[id="btnback"][clickable=true] - [text="搜索有福利"] <n View < [text="淘宝精选"] < * <n [desc="WVUCWebView"] < [vid="webview_layout"]',
          ],
          activityIds: ['.webview.WebHybridActivity'],
        },
      ],
    },
    //看视频-.ads.ylh.YlhPortraitADActivity
    {
      key: 20,
      name: '看视频-×-ylh',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ads.ylh.YlhPortraitADActivity'],
      rules: [
        {
          key: 0,
          name: '×-浏览页面*秒后即可获得奖励',
          actionDelay: 5000,
          matches: [
            '@ImageView[width=height][index=parent.childCount.minus(1)] <n LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="放弃奖励离开"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
            '@[text="放弃奖励离开"] <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '×-奖励将于*秒后发放',
          actionDelay: 5000,
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="放弃奖励离开"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
            '@[text="放弃奖励离开"] <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '放弃奖励离开',
          anyMatches: [
            '@[text="放弃奖励离开"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
            '@[text="放弃奖励离开"] <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '×-提前拿奖励',
          actionDelay: 5000,
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="立即退出"] <n LinearLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '立即退出',
          matches: [
            '@[text="立即退出"] <n LinearLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '×-点击广告，即可获得奖励',
          actionDelay: 5000,
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="关闭广告"][clickable=true] <n FrameLayout <n FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '关闭广告',
          matches: [
            '@[text="关闭广告"][clickable=true] <n FrameLayout <n FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.baidu.mobads.sdk.api.MobRewardVideoActivity
    {
      key: 30,
      name: '看视频-跳过-baidu',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.baidu.mobads.sdk.api.MobRewardVideoActivity'],
      rules: [
        {
          key: 0,
          name: '跳过-去体验*秒可直接拿奖励',
          actionDelay: 5000,
          matches: [
            '@[text="跳过"][clickable=true] < RelativeLayout < RelativeLayout <n RelativeLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '残忍离开',
          matches: [
            '@[text="残忍离开"][clickable=true] <n RelativeLayout < RelativeLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.beizi.ad.v2.activity.BZDpActivity
    //看视频-com.beizi.ad.v2.activity.BeiZiNewRewardVideoActivity
    //看视频-com.beizi.ad.internal.activity.BeiZiDownloadDialogActivity
    {
      key: 40,
      name: '看视频-关闭广告-beizi',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.beizi.ad.v2.activity.BZDpActivity',
        'com.beizi.ad.v2.activity.BeiZiNewRewardVideoActivity',
        'com.beizi.ad.internal.activity.BeiZiDownloadDialogActivity',
      ],
      rules: [
        {
          key: 0,
          name: '(观看*秒广告领取奖励|立即领取) ｜ 关闭广告',
          actionDelay: 5000,
          matches: [
            '@[text~="(观看.*秒广告领取奖励|立即领取) ｜ 关闭广告"][vid="beizi_reward_video_ad_get_rewards_close_tv"][clickable=true] < LinearLayout <n RelativeLayout <n RelativeLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="残忍离开|关闭广告"][vid="beizi_reward_video_cancel_privilege_dialog_tv"][clickable=true] <n LinearLayout <n RelativeLayout <n [id="android:id/content"]',
            '@[text="放弃奖励"][vid="beizi_reward_video_quit_dialog_close_ad_tv"][clickable=true] <n LinearLayout < RelativeLayout <n RelativeLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '残忍离开|关闭广告|放弃奖励',
          anyMatches: [
            '@[text~="残忍离开|关闭广告"][vid="beizi_reward_video_cancel_privilege_dialog_tv"][clickable=true] <n LinearLayout <n RelativeLayout <n [id="android:id/content"]',
            '@[text="放弃奖励"][vid="beizi_reward_video_quit_dialog_close_ad_tv"][clickable=true] <n LinearLayout < RelativeLayout <n RelativeLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '半屏弹窗-×',
          matches: [
            '@ImageView[id$="beizi_download_dialog_close_iv"][width=height][clickable=true] <n RelativeLayout <n LinearLayout < FrameLayout <n [id="android:id/content"]', //[vid="beizi_download_dialog_close_iv"]
          ],
        },
        {
          key: 3,
          name: '二级广告页-<',
          matches: [
            '@ImageView[id$="dp_close_iv"][width=height][clickable=true] < LinearLayout < RelativeLayout <n [id="android:id/content"]', //[vid="dp_close_iv"]
          ],
        },
        {
          key: 4,
          name: '已经获得奖励 ｜ 关闭',
          matches: [
            '@[text="已经获得奖励 ｜ 关闭"][vid="beizi_reward_video_ad_end_car_close_tv"][clickable=true] <n RelativeLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.kwad.sdk.api.proxy.app.KsRewardVideoActivity
    {
      key: 50,
      name: '看视频-跳过-kwad',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.kwad.sdk.api.proxy.app.KsRewardVideoActivity'],
      rules: [
        {
          key: 0,
          name: '跳过-免费获取-*s',
          actionDelay: 5000,
          matches: [
            '@[text="跳过"][clickable=true] <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '残忍离开',
          matches: [
            '@[text="残忍离开"][clickable=true] <n LinearLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '跳过-看*秒可直接拿奖励/*秒后可领取奖励',
          actionDelay: 5000,
          matches: [
            '@[text="跳过"][clickable=true] < ViewGroup < [desc="skip_button"] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="坚持退出"][clickable=true] < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text="残忍离开"][clickable=true] < ViewGroup < [desc="skip_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '坚持退出',
          matches: [
            '@[text="坚持退出"][clickable=true] < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '礼包-残忍离开',
          matches: [
            '@[text="残忍离开"][clickable=true] < ViewGroup < [desc="skip_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.qq.e.ads.PortraitADActivity
    {
      key: 60,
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
          name: '玩*秒小游戏-提前拿奖励',
          actionDelay: 5000,
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '立即退出',
          matches: [
            '@[text="立即退出"] <n LinearLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.shu.priory.internal.reward.RewardPortraitADActivity
    {
      key: 70,
      name: '*秒后即可领取奖励-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          actionDelay: 5000,
          matches: [
            '@[vid="ifly_skip_close"][clickable=true] <n LinearLayout <n RelativeLayout < FrameLayout < LinearLayout <n [id="android:id/content"]',
          ],
          activityIds: [
            'com.shu.priory.internal.reward.RewardPortraitADActivity',
          ],
        },
      ],
    },
    //看视频-com.taobao.fleamarket.rewardad.RewardAdActivity
    {
      key: 80,
      name: '点击广告，即可解锁奖励-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          actionDelay: 5000,
          matches: [
            '@[desc="关闭广告"][vid="reward_ad_close_icon"][clickable=true] <n LinearLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          activityIds: ['com.taobao.fleamarket.rewardad.RewardAdActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[vid="home_swipe_refresh"] < [vid="homepage_root_layout"] < [vid="id_content"] < [vid="main_frame_container"]',
          ],
          activityIds: ['.webview.WebHybridActivity'],
        },
      ],
    },
  ],
});
