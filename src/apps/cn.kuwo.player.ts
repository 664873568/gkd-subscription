import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cn.kuwo.player',
  name: '酷我音乐',
  groups: [
    //金币提现
    //每天0:00,09:00,13:00,17:00,20:00刷新提现额度；金币有效期为金币获得后的60个自然日，记得尽快兑换喔～
    {
      key: 0,
      name: '金币提现-8.8元',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 200,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 0,
          name: '刷新',
          matches: [
            '@TextView -4 [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '[text="需要88000金币"] <n @View -5 [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="提现次数用光"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 1,
          name: '选择档位',
          matches: [
            '[text="需要88000金币"] <n @View -5 [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[text="提现次数用光"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 2,
          name: '确认提现',
          actionMaximum: 1,
          matches: [
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 3,
          name: '绑定手机-<',
          action: 'back',
          matches: [
            '[text=""][vid="title_left_iconfont"] < @[desc="返回"][vid="title_left_panel"][clickable=true] + [vid="title_panel"] > LinearLayout > [text="绑定手机"][vid="main_title"]',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '金币提现-2元',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 200,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 0,
          name: '刷新',
          matches: [
            '@TextView -4 [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '[text="需要20000金币"] <n @View -(5,6) [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="提现次数用光"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 1,
          name: '选择档位',
          matches: [
            '[text="需要20000金币"] <n @View -(5,6) [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[text="提现次数用光"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 2,
          name: '确认提现',
          actionMaximum: 1,
          matches: [
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 3,
          name: '绑定手机-<',
          action: 'back',
          matches: [
            '[text=""][vid="title_left_iconfont"] < @[desc="返回"][vid="title_left_panel"][clickable=true] + [vid="title_panel"] > LinearLayout > [text="绑定手机"][vid="main_title"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '金币提现-1元',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 200,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 0,
          name: '刷新',
          matches: [
            '@TextView -4 [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '[text="需要10000金币"] <n @View -(5,6,7) [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="提现次数用光"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 1,
          name: '选择档位',
          matches: [
            '[text="需要10000金币"] <n @View -(5,6,7) [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[text="提现次数用光"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 2,
          name: '确认提现',
          actionMaximum: 1,
          matches: [
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] - View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="关闭"] <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 3,
          name: '绑定手机-<',
          action: 'back',
          matches: [
            '[text=""][vid="title_left_iconfont"] < @[desc="返回"][vid="title_left_panel"][clickable=true] + [vid="title_panel"] > LinearLayout > [text="绑定手机"][vid="main_title"]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '赚金币-赚钱',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 0,
          actionMaximum: 1,
          matches: [
            '@[text~="领取|听小说|去收藏"] <n [id="dailyTask"] <n View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '[text="赚钱"][vid="tab_title"] <n ViewGroup < @[desc="赚钱"][clickable=true] <n LinearLayout < FrameLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          actionMaximum: 1,
          matches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '[text="赚钱"][vid="tab_title"] <n ViewGroup < @[desc="赚钱"][clickable=true] <n LinearLayout < FrameLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //赚钱
    {
      key: 10,
      name: '赚金币-大额金币任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 10,
          name: '去下载',
          actionDelay: 2000,
          matches: [
            '@[text="去下载"] <n View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="开宝箱得金币"] <n View < View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="去试玩"] <n View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="去打开"] -n [text~="打开.*"] < View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 11,
          name: '去试玩',
          actionDelay: 2000,
          matches: [
            '@[text="去试玩"] <n View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="开宝箱得金币"] <n View < View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="去打开"] -n [text~="打开.*"] < View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 12,
          name: '去打开',
          actionDelay: 2000,
          matches: [
            '@[text="去打开"] -n [text~="打开.*"] < View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="开宝箱得金币"] <n View < View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '赚金币-领取金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 0,
          name: '试玩*秒，领取金币',
          matches: [
            '[name*="Image"] -n @[text~="试玩.*秒，领取金币|额外领取.*金币"] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 1,
          name: '恭喜你获得奖励-×',
          actionDelay: 2000,
          matches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] -n [text="恭喜你获得奖励"] < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '赚金币-惊喜任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 12,
          name: '去领取',
          actionDelay: 2000,
          matches: [
            '[text="去领取"] <n @[id="surpriseAdNew_surprise"] - [text="惊喜任务"] <n View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="开宝箱得金币"] <n View < View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text~="去下载|去试玩"] <n View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="去打开"] -n [text~="打开.*"] < View -n [text="大额金币任务"] < View < View < View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '赚金币-日常任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          key: 13,
          name: '看视频拆红包|每日听小说|收藏一首歌曲',
          actionDelay: 2000,
          matches: [
            '@[text~="领取|听小说|去收藏"] <n [id="dailyTask"] <n View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="开宝箱得金币"] <n View < View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '[text="去领取"] <n @[id="surpriseAdNew_surprise"] - [text="惊喜任务"] <n View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
        {
          key: 11,
          name: '你可能喜欢这些歌-❤',
          matches: [
            '@TextView[index=parent.childCount.minus(1)] <n View - [text="你可能喜欢这些歌"] < View <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '赚金币-开宝箱得金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          name: '开宝箱得金币',
          actionDelay: 2000,
          matches: [
            '@[text="开宝箱得金币"] <n View < View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          activityIds: ['.activities.MainActivity'],
        },
      ],
    },
    {
      key: 16,
      name: '赚金币-看广告详情5秒共领*金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 16,
          name: '看广告详情|重新浏览',
          matches: [
            '[text~="看广告详情|重新浏览"] <n @View <n View < View <n View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          activityIds: ['.activities.MainActivity'],
        },
        {
          key: 11,
          name: '二级广告页-×',
          actionDelay: 11000,
          anyMatches: [
            'ImageView - View - TextView - @ImageView[width=height][clickable=true] - View < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView - View - ImageView - @ImageView[clickable=true] < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.qq.e.tg.ADActivity'],
        },
        {
          key: 12,
          name: '二级广告页-×-立即下载',
          action: 'back',
          actionDelay: 11000,
          matches: [
            'ImageView - ImageView[clickable=false] < FrameLayout < RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.qq.e.tg.PortraitADActivity'],
        },
      ],
    },
    {
      key: 19,
      name: '赚金币-超级会员做任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.activities.MainActivity'],
      rules: [
        {
          name: '躺赚存钱罐',
          actionDelay: 2000,
          matches: [
            '[text="100"] <n View < @View -2 [text="躺赚存钱罐"] <n View <n View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
          excludeMatches: [
            '@[text="确认提现"] -n [text="金币提现"] <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[name*="Image"][index=parent.childCount.minus(1)] <n View <n View < WebView < WebView < [vid="pull_to_fresh"]',
            '@[text="开宝箱得金币"] <n View < View <n View < [id="root"] < View < WebView < WebView < [vid="pull_to_fresh"]',
          ],
        },
      ],
    },
    //看视频
    {
      scopeKeys: [10],
      key: 20,
      name: '看视频-立即下载|安装',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.qq.e.tg.ADActivity', 'com.qq.e.tg.PortraitADActivity'],
      rules: [
        {
          preKeys: [10],
          key: 0,
          name: '下载|安装',
          actionDelay: 2000,
          anyMatches: [
            '@[text~=".*下载.*|安装.*"] < View <n [id="root"] <n WebView < WebView <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] < View < View < View <n [id="root"] <n WebView < WebView <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] < View < View < View <n View < [id="root"] <n WebView < WebView <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] < View <n [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] < View < View < View <n [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] < View <n View < View <n View < [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] < View <n View < View < View <n View < [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] <n View < View < View < View <n View <n View < View < [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text~=".*下载.*|安装.*"] < View < View < View < View < View < View <n View <n View < View < [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '返回',
          action: 'back',
          actionDelay: 5000,
          anyMatches: [
            '@[text*="打开"] < View <n [id="root"] <n WebView < WebView <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text*="打开"] < View < View < View <n [id="root"] <n WebView < WebView <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text*="打开"] < View < View < View <n View < [id="root"] <n WebView < WebView <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text*="打开"] < View <n [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text*="打开"] < View < View < View <n [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text*="打开"] < View <n View < View <n View < [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text*="打开"] <n View < View < View < View <n View <n View < View < [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
            '@[text*="打开"] < View < View < View < View < View < View <n View <n View < View < [id="root"] <n WebView < WebView < RelativeLayout <n RelativeLayout < ScrollView < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [13, 16],
      key: 21,
      name: '看视频-点击后，*看*秒可获得奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.tencentmusic.ad.tmead.core.activity.TMECoreActivity'],
      rules: [
        {
          preKeys: [13, 16],
          key: 0,
          name: '查看详情',
          matches: [
            'View < ViewGroup <n @ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
        },
        {
          preKeys: [13, 16],
          key: 1,
          name: '*去看*秒可获得奖励',
          actionDelay: 1000,
          matches: [
            'View < @ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
          excludeMatches: [
            'View < @ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
        },
        {
          preKeys: [13, 16],
          key: 2,
          name: '去微信看看',
          actionDelay: 1000,
          matches: [
            'View < @ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
          excludeMatches: [
            'View < @ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
            'ViewGroup[index=parent.childCount.minus(1)] -(1,2) @ViewGroup[childCount=1] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
        },
        {
          key: 3,
          name: '点击*浏览',
          actionDelay: 1000,
          matches: [
            'ViewGroup[index=parent.childCount.minus(1)] -(1,2) @ViewGroup[childCount=1] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
        },
        {
          key: 4,
          name: '恭喜已获得奖励-×',
          actionDelay: 3000,
          matches: [
            'ViewGroup < ViewGroup - ViewGroup < @ViewGroup[desc="点击退出关闭视频"] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [13, 16],
      key: 22,
      name: '看视频-点击广告*秒可获得奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.activities.MainActivity',
        'com.tencentmusic.ad.tmead.core.activity.TMECoreActivity',
        'com.qq.e.tg.ADActivity',
      ],
      rules: [
        {
          preKeys: [13, 16],
          key: 0,
          name: '点击后浏览*秒可获得奖励哦-点击浏览*秒',
          matches: [
            'View < @ViewGroup < ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
          excludeMatches: [
            'ViewGroup[index=parent.childCount.minus(1)] - @ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n [vid="tme_ad_container"]',
          ],
        },
        {
          key: 1,
          name: '点击商品打开京东再得*金币',
          anyMatches: [
            '@View[clickable=true] < View <n View < View <n View < [id="app"] < WebView < WebView <n LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '@View[clickable=true] < View <n View < View <n View < [id="app"] < View < WebView < WebView <n LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="恭喜已获得.*金币"] <n LinearLayout < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '立即打开/打开京东APP',
          anyMatches: [
            '@[text="立即打开"][clickable=true] <n View < View < View < View < View < View < View < WebView < WebView <n LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '[text="打开京东APP"] <n View < @[id="imk2FixedBottomBtn"][clickable=true] <n View <n View < WebView < WebView <n LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="恭喜已获得.*金币"] <n LinearLayout < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '返回-< ×',
          actionDelay: 6000,
          matches: [
            '@[text~="恭喜已获得.*金币"] <n LinearLayout < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView - View - TextView - @ImageView[clickable=true] - View < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="点击商品打开京东再得.*金币"] <n LinearLayout < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 23,
      name: '看视频-5秒后点广告，可获得奖励|跳过',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.activities.MainActivity',
        'com.tencentmusic.ad.tmead.core.activity.TMECoreActivity',
        'com.qq.e.tg.ADActivity',
      ],
      rules: [
        {
          key: 0,
          name: '点击广告，可获得奖励',
          actionDelay: 2000,
          matches: [
            '[text="点击白色区域"] < @View[clickable=true] <n View < [id="root"] <n WebView < WebView < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒后点广告，可获得奖励"][clickable=true] <n View < View <n View < [id="root"] <n WebView < WebView < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '已获得奖励-跳过',
          actionDelay: 15000,
          matches: [
            '@[text="|跳过"][clickable=true] - [text="已获得奖励"] <n View < View <n View < [id="root"] <n WebView < WebView < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 24,
      name: '看视频-已观看广告|视频*秒，可获得奖励｜退出',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.tencentmusic.ad.tmead.core.activity.TMECoreActivity'],
      rules: [
        {
          key: 1,
          name: '已观看广告|视频*秒，可获得奖励｜退出',
          matches: [
            '@[text~="已观看.*秒，可获得奖励｜退出"][vid="tme_ad_tv_top_tips"] <n LinearLayout <n ViewGroup <n ViewGroup < [id="android:id/content"]',
            '@[desc="关闭广告"][vid="tme_ad_endcard_skip_button"][clickable=true] <n ViewGroup <n ViewGroup < [id="android:id/content"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '立即更新-我再想想',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '[desc="立即更新"][vid="right_pic"] - @[desc="我再想想"][vid="left_pic"][clickable=true] < LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['.activities.MainActivity'],
        },
      ],
    },
    {
      key: 41,
      name: '马上订阅-以后再说',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[text="马上订阅"][vid="btn_ok"] - @[text="以后再说"][vid="btn_cancel"][clickable=true] < LinearLayout <n LinearLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.activities.MainActivity'],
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
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          anyMatches: [
            '@[desc="跳过"][vid="btnSkip"]',
            '[text="跳过"][vid="qq_skip_button"] < FrameLayout < @LinearLayout[clickable=true]',
            '[text="跳过"][vid="smallLogo_tvSkip"] < @[vid="smallLogo_rlSkip"][clickable=true]',
          ],
          activityIds: ['.activities.EntryActivity'],
        },
      ],
    },
    {
      key: 51,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            '@TextView[index=parent.childCount.minus(1)] < View < View <n View < WebView < WebView < [vid="webView"]',
            '@ImageView[vid="iv_business_personal_dia_close"][clickable=true] <n LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['.activities.MainActivity'],
        },
      ],
    },
  ],
});
