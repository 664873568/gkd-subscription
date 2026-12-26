import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.dianping.v1',
  name: '大众点评',
  groups: [
    //26.01.12起 点金币
    {
      key: 0,
      name: '点金币-每日签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.NovaMainActivity',
        'com.dianping.nova.picasso.DPPicassoBoxActivity',
      ],
      rules: [
        {
          key: 0,
          name: '立即签到',
          action: 'clickCenter',
          matches: [
            'FrameLayout[clickable=true] > FrameLayout[clickable=true] + @FrameLayout[clickable=true] >n [text="立即签到"]',
          ],
        },
        {
          key: 1,
          name: '三餐奖励',
          action: 'clickCenter',
          anyMatches: [
            '@FrameLayout[clickable=true] > [text~="今日.*餐奖励"] - FrameLayout > [text="必得"]',
            '@FrameLayout[clickable=true] > FrameLayout > [text~="今日.*餐奖励"] < FrameLayout - FrameLayout > FrameLayout > [text="必得"]',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '点金币-做任务领奖励',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.NovaMainActivity',
        'com.dianping.nova.picasso.DPPicassoBoxActivity',
      ],
      rules: [
        {
          key: 1,
          name: '必得',
          action: 'clickCenter',
          actionDelay: 2000,
          anyMatches: [
            '@FrameLayout[clickable=true] > [text!~="今日.*餐奖励"] - FrameLayout > [text="必得"]',
            '@FrameLayout[clickable=true] > FrameLayout > [text!~="今日.*餐奖励"] < FrameLayout - FrameLayout > FrameLayout > [text="必得"]',
          ],
          excludeMatches: [
            '@ImageView[width=height][clickable=true] <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
            'FrameLayout[clickable=true] > FrameLayout[clickable=true] + @FrameLayout[clickable=true] >n [text="立即签到"]',
            '@FrameLayout[clickable=true] > [text!~="今日.*餐奖励"] - FrameLayout > [text="可领"]',
            '@FrameLayout[clickable=true] > FrameLayout > [text!~="今日.*餐奖励"] < FrameLayout - FrameLayout > FrameLayout > [text="可领"]',
          ],
        },
        {
          key: 11,
          name: '可领',
          action: 'clickCenter',
          anyMatches: [
            '@FrameLayout[clickable=true] > [text!~="今日.*餐奖励"] - FrameLayout > [text="可领"]',
            '@FrameLayout[clickable=true] > FrameLayout > [text!~="今日.*餐奖励"] < FrameLayout - FrameLayout > FrameLayout > [text="可领"]',
          ],
          excludeMatches: [
            '@ImageView[width=height][clickable=true] <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '点金币-做任务领奖励-去完成',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.NovaMainActivity',
        'com.dianping.nova.picasso.DPPicassoBoxActivity',
      ],
      rules: [
        {
          key: 2,
          name: '去完成',
          action: 'clickCenter',
          actionDelay: 2000,
          matches: [
            '[text="去完成"] < @FrameLayout[clickable=true] <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < ViewGroup <n RecyclerView <n FrameLayout <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
          excludeMatches: [
            '[text="立即领"] <n @FrameLayout[clickable=true] <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < ViewGroup <n RecyclerView <n FrameLayout <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
        },
        {
          key: 11,
          name: '立即领',
          action: 'clickCenter',
          matches: [
            '[text="立即领"] <n @FrameLayout[clickable=true] <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < ViewGroup <n RecyclerView <n FrameLayout <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
        },
        {
          key: 12,
          name: '×',
          actionDelay: 5000,
          matches: [
            '@ImageView[width=height][clickable=true] <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
          excludeMatches: [
            '@[text="浏览页面"] <n FrameLayout < FrameLayout < FrameLayout <n [id="android:id/content"]',
            '[text~="去完成|立即领"] <n @FrameLayout[clickable=true] <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < ViewGroup <n RecyclerView <n FrameLayout <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [1, 2],
      key: 3,
      name: '点金币-做任务领奖励-浏览完成',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        'com.dianping.base.web.ui.NovaTitansActivity',
        'com.dianping.nova.picasso.DPPicassoBoxActivity',
        'com.meituan.android.mrn.container.MRNBaseActivity',
        'com.meituan.android.mrnx.container.MRNXStandardActivity',
      ],
      rules: [
        {
          key: 3,
          name: '浏览完成',
          action: 'back',
          matches: [
            '[text="浏览完成"] <n @FrameLayout[clickable=true] < FrameLayout < FrameLayout < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1, 2],
          key: 11,
          name: '浏览完成-加载',
          action: 'back',
          matches: [
            '@FrameLayout[childCount=1][index=parent.childCount.minus(1)] - [vid="root_view"] < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="浏览页面"] <n @FrameLayout < FrameLayout < FrameLayout <n [id="android:id/content"]',
            '[text="浏览完成"] <n @FrameLayout[clickable=true] < FrameLayout < FrameLayout < FrameLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 39,
      name: '星图金融-去大众点评赢免单',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.NovaMainActivity',
        'com.dianping.nova.picasso.DPPicassoBoxActivity',
      ],
      rules: [
        {
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[desc="back"] < @FrameLayout[clickable=true] <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
          excludeMatches: [
            'FrameLayout[clickable=true] > FrameLayout[clickable=true] + @FrameLayout[clickable=true] >n [text="立即签到"]',
            '@FrameLayout[clickable=true] > [text!~="今日.*餐奖励"] - FrameLayout > [text="必得" || text="可领"]',
            '@FrameLayout[clickable=true] > FrameLayout > [text!~="今日.*餐奖励"] < FrameLayout - FrameLayout > FrameLayout > [text="必得" || text="可领"]',
            '@ImageView[width=height][clickable=true] <n FrameLayout <n FrameLayout <n FrameLayout < [vid="picasso_view"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '新版本抢先体验-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[vid="update_close_icon"][clickable=true] + [text="新版本抢先体验"][vid="update_title"]',
          ],
          activityIds: ['.NovaMainActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 52,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.dianping.nova.picasso.DPPicassoBoxActivity'],
      rules: [
        {
          key: 0,
          name: '半屏弹窗-×-我知道了',
          matches: [
            '@ImageView[width=height] < [desc="home-entry-task-guide-close"] + [text="每日首次从首页进入可得"] +n [desc="home-entry-task-guide-go"] > [text="我知道了"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-×-揭晓等级领好礼',
          matches: [
            '@ImageView[index=parent.childCount.minus(1)] -n [text="点击按钮代表已同意《大众点评隐私政策》"] <n FrameLayout < FrameLayout < [vid="picasso_view"]',
          ],
        },
      ],
    },
  ],
});
