import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.eg.android.AlipayGphone',
  name: '支付宝',
  groups: [
    {
      key: 0,
      name: '通用-返回',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '浏览*秒-任务完成',
          action: 'back',
          matches: [
            '@[text^="任务完成"][clickable=true] <n View < View < WebView < WebView <n [desc*="180020010001278654"] < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '任务完成-返回会场',
          action: 'back',
          matches: [
            '[text="返回会场"] - [text="任务完成"] < View <n @View[clickable=true] < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="得奖励"] - [text~="浏览.*秒"] < View <n @View[clickable=true] < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '抽奖机会-已发放',
          action: 'back',
          matches: [
            '[text="已发放"] - [text="抽奖机会"] < View <n @View[clickable=true] < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '返回',
          action: 'back',
          matches: [
            '[desc="任务"] <n @View < View < WebView < WebView <n [desc*="180020570000048741"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '半屏弹窗-×-去切换',
          position: {
            left: 'width * 0.868',
            top: 'height * 0.455',
          },
          matches: [
            '@TextView - TextView - [text^="kjibrtc1"] < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [
        10, 30, 40, 50, 60, 61, 62, 71, 80, 100, 121, 140, 200, 220, 402, 403,
        404, 405, 406,
      ],
      key: 1,
      name: '通用-返回-其他',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
        'com.alipay.android.living.activity.LivingDetailActivity',
        'com.alipay.android.phone.businesscommon.globalsearch.ui.MainSearchActivity',
      ],
      rules: [
        {
          preKeys: [
            0, 10, 30, 40, 50, 60, 61, 62, 71, 80, 100, 121, 140, 200, 220, 402,
            403, 404, 405, 406,
          ],
          key: 0,
          name: '返回-<',
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="返回"][clickable=true] < RelativeLayout < RelativeLayout < RelativeLayout < FrameLayout < RelativeLayout < FrameLayout <n RelativeLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="返回"] -n [text="获得"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~="菜鸟|现金活动会场|冲鸭攒话费|好家缴费金|蚂蚁投资者教育基地|芝麻粒.*"] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout - @[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '[id="exchangeTab"] < View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[id="exchangeTab"] < View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~="每日24点.*(任务|更新).*"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~="每日24点.*(任务|更新).*"] <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [1, 71, 200],
          key: 1,
          name: '支付有礼-<',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@View[index=parent.childCount.minus(1)] < ViewGroup -n FrameLayout < ViewGroup < LinearLayout[clickable=true] < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.android.phone.xriver.bundlex.CSGAPushActivity',
          ],
        },
        {
          preKeys: [200],
          key: 2,
          name: '对话 智能体-←',
          action: 'back',
          actionDelay: 6000,
          matches: [
            'TextView - [text="智能体"] - [text="对话"] - @TextView[clickable=true] < View < View <n View < View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [200],
          key: 3,
          name: '玩游戏',
          action: 'back',
          actionDelay: 6000,
          matches: [
            '@[text="original"] < View < View < View < [id="pageIndexContainer"] < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [
        10, 18, 20, 30, 40, 50, 60, 61, 62, 71, 80, 90, 120, 140, 220, 402, 403,
        404, 405, 406,
      ],
      key: 2,
      name: '通用-返回-scopeKeys',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
        'com.alipay.android.living.activity.LivingDetailActivity',
        'com.alipay.android.phone.xriver.bundlex.CSGAPushActivity',
        'com.alipay.android.phone.businesscommon.globalsearch.ui.MainSearchActivity',
      ],
      rules: [
        {
          preKeys: [20, 71, 402, 403, 404, 405, 406],
          key: 0,
          name: '半屏广告-×',
          anyMatches: [
            '@ImageView[id$="tiny_half_close"][clickable=true] <n LinearLayout < FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < [id="android:id/content"]',
            'View - View - @TextView[width=height][clickable=true] - TextView < View < View < View - View < View < WebView < WebView <n [desc*="180020010001260977"] < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 20, 402, 403, 404, 405, 406],
          key: 1,
          name: '浏览*秒得工分-任务完成 返回领奖>',
          action: 'back',
          matches: [
            'TextView < View + TextView <n @View < View < View < WebView < WebView + FrameLayout <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="得工分"] - [text~="浏览.*秒"] < View <n @View < View < View < WebView < WebView + FrameLayout <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 2, 120, 402, 403, 404, 405, 406],
          key: 2,
          name: '*秒 浏览得能量-已完成 立即返回>',
          action: 'back',
          actionDelay: 11000,
          matches: [
            'TextView < View + TextView <n @View < View < View < WebView < WebView + FrameLayout <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 3, 140, 402, 403, 404, 405, 406],
          key: 3,
          name: '浏览*秒得抽奖次数-任务完成 返回领奖>',
          action: 'back',
          actionDelay: 31000,
          matches: [
            'TextView < View + TextView <n @View < View < View < WebView < WebView + FrameLayout <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 4, 62, 402, 403, 404, 405, 406],
          key: 4,
          name: '玩游戏*秒 得芝麻粒|任务已完成 返回领奖励',
          action: 'back',
          actionDelay: 31000,
          matches: [
            'TextView < View + TextView <n @View < View < View < WebView < WebView + FrameLayout <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 5, 50, 60, 61, 402, 403, 404, 405, 406],
          key: 5,
          name: '浏览*s后 完成|已浏览完成 返回>',
          action: 'back',
          matches: [
            '[text="返回>"] - [text="已浏览完成"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="完成"] - [text~="浏览.*s后"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 6, 40, 402, 403, 404, 405, 406],
          key: 6,
          name: '任务完成 返回领奖>',
          action: 'back',
          matches: [
            '[text="返回领奖>"] - [text="任务完成"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 7, 18, 402, 403, 404, 405, 406],
          key: 7,
          name: '奖励已发放 立即去抽奖',
          action: 'back',
          matches: [
            '[text="立即去抽奖"] - [text="奖励已发放"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 8, 71, 402, 403, 404, 405, 406],
          key: 8,
          name: '奖励 已发放',
          action: 'back',
          matches: [
            '[text="已发放"] - [text="奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 9, 220, 402, 403, 404, 405, 406],
          key: 9,
          name: '浏览*秒 得肥料|肥料奖励 已发放',
          action: 'back',
          matches: [
            '[text="已发放"] - [text="肥料奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="得肥料"] - [text~="浏览.*秒"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 10, 80, 402, 403, 404, 405, 406],
          key: 10,
          name: '浏览*秒得奖励-任务完成 返回领奖>',
          action: 'back',
          matches: [
            '@TextView < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 11, 90, 402, 403, 404, 405, 406],
          key: 11,
          name: '滑动浏览*秒-返回领积分',
          action: 'back',
          matches: [
            '@TextView < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 12, 30, 402, 403, 404, 405, 406],
          key: 12,
          name: '逛一逛*秒得奖励-任务已完成',
          action: 'back',
          matches: [
            '[text="任务已完成"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //23.07.01-25.06.30 蚂蚁投资者教育基地
    {
      key: 10,
      name: '蚂蚁投资者教育基地-完成浏览',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 10,
          name: '去完成',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.95',
          },
          actionDelay: 2000,
          matches: [
            '[text="去完成"] <n View < View < @View <n View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [10],
          key: 11,
          action: 'back',
          actionDelay: 6000,
          matches: [
            'ImageView[id$="back_btn"] < LinearLayout < @FrameLayout[clickable=true] < LinearLayout <n FrameLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.android.living.activity.LivingDetailActivity',
          ],
        },
        {
          key: 12,
          name: '出发寻宝',
          matches: [
            '@[text="出发寻宝"] <n View < View < View < View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@Image[index=parent.childCount.minus(1)] - View < View < View < View <n View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image < View < View < View <n View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 13,
          name: '立即打开',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.6',
          },
          actionDelay: 1000,
          matches: [
            '[text="立即打开"] <n View < View < View < @View <n View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 14,
          name: '任务完成-收下并继续探险',
          actionDelay: 1000,
          matches: [
            '@[text="收下并继续探险"] <n View < View < View < View <n View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 15,
          name: '恭喜你-收下了',
          matches: [
            '@[text="收下了"] <n View < View < View < View <n View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '蚂蚁投资者教育基地-完成答题',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
      ],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] <n View < View < View < View <n View < View < View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '单选题',
          actionMaximum: 1,
          matches: [
            '@TextView[index=parent.childCount.minus(1)] -n [text="单选题"] < View <n View <n View < View <n View < WebView < WebView <n FrameLayout < [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_trans_progress_rl"]',
          ],
        },
        {
          key: 2,
          name: '多选题',
          actionMaximum: 1,
          matches: [
            'TextView < @View -n [text="多选题"] < View <n View <n View < View <n View < WebView < WebView <n FrameLayout < [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_trans_progress_rl"]',
          ],
        },
        {
          key: 3,
          name: '提交答案',
          actionMaximum: 1,
          matches: [
            '@[text="提交答案"] -n [text="多选题"] < View <n View <n View < View <n View < WebView < WebView <n FrameLayout < [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_trans_progress_rl"]',
          ],
        },
        {
          key: 4,
          name: '再试一次',
          matches: [
            '@[text="再试一次"][clickable=true] <n View <n View < View < View < View <n View < WebView < WebView <n FrameLayout < [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_trans_progress_rl"]',
          ],
        },
        {
          key: 5,
          name: '获得以下奖励',
          matches: [
            '[text="获得以下奖励"] <n View -n @TextView < View < View < View < View <n View < WebView < WebView <n FrameLayout < [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_trans_progress_rl"]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '蚂蚁投资者教育基地-看互动剧场|浏览图文|看视频答题得奖学金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 18,
          actionDelay: 2000,
          matches: [
            '[text~="(看互动剧场|浏览图文|看视频答题)得奖学金"] <n @View <n View < View < View <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 19,
      name: '游戏中心-立即签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '立即签到',
          matches: [
            '@[text="立即签到"][clickable=true] <n View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '获取奖励',
          matches: [
            '@[text="获取奖励"][clickable=true] <n View <n View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //25.01.05-26.12.31 赚工分 兑红包
    {
      key: 20,
      name: '赚工分-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '恭喜！签到成功-×',
          anyMatches: [
            'Image[width=height][index=parent.childCount.minus(1)] < @View <n View < View +n [getChild(0).text="original"] <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'Image[width=height][index=parent.childCount.minus(1)] < @View <n View < View +n [getChild(0).text="original"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 20,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] -4 TextView[text!~="填写.*|推.*"] -n [getChild(0).text="original"] <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] -4 TextView[text!~="填写.*|推.*"] -n [getChild(0).text="original"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'Image[width=height][index=parent.childCount.minus(1)] < @View <n View < View +n [getChild(0).text="original"] <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'Image[width=height][index=parent.childCount.minus(1)] < @View <n View < View +n [getChild(0).text="original"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '立即开启消息权限-去开启',
          matches: [
            '@[text="去开启"] - [text="担心错过重要通知？立即开启消息权限"] <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //25.06.10开始 每日现金任务
    //26.11.20-27.12.31 现金任务
    {
      key: 30,
      name: '现金任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 30,
          name: '去完成',
          action: 'clickNode',
          actionDelay: 2000,
          anyMatches: [
            'TextView - @[text~="0..*元"] <n View <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'View - @[text~="0..*元"] < View < View <n View <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] -(2,3) [text~=".*得现金奖励"] - [text!~=".*视频.*"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] -4 [text!~=".*(加入|玩|关|视频).*"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="领奖"] <n View <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去领取"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [30],
          key: 11,
          name: '天猫-下载打开APP',
          anyMatches: [
            '@[text="下载打开APP"][clickable=true] <n View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="前往菜鸟APP"] < @View[clickable=true] <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '浏览APP返回页-<',
          action: 'back',
          actionDelay: 3000,
          anyMatches: [
            '[text~="正在跳转"] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout - @[desc="返回"][clickable=true]',
            '[text="前往菜鸟APP"] < @View[clickable=true] <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="下载打开APP"][clickable=true] <n View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@ImageButton[clickable=true] - ImageButton < View < View < View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 13,
          name: '领奖',
          matches: [
            '@[text="领奖"] <n View <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 14,
          name: '去领取',
          action: 'clickNode',
          matches: [
            '@[text="去领取"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 15,
          name: '领取奖励',
          matches: [
            '@[text="领取奖励"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="去完成"] -(2,3) [text~=".*得现金奖励"] - [text!~=".*视频.*"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] -4 [text!~=".*(加入|玩|关|视频).*"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去领取"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 31,
      name: '现金任务-签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          name: '签到',
          matches: [
            '@[text="签到"] <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //25.12.29-26.12.31 发财树成长计划
    {
      key: 40,
      name: '发财树-做任务攒金叶子-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
      ],
      rules: [
        {
          key: 0,
          name: '领福利',
          actionDelay: 5000,
          matches: [
            '[text="领福利"] <n @View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-×',
          anyMatches: [
            '@TextView[index=parent.childCount.minus(1)] -n [text~="完成任务可获得.*金叶"] <n View < View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]', //获得更多金叶子
            '@TextView[index=parent.childCount.minus(1)] -n [getChild(1).text="财运红包"] < View < View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]', //发财树升级啦
            '@TextView[index=parent.childCount.minus(1)] -n [getChild(0).text="消费红包10元"] <n View < View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]', //发财树奖励
          ],
        },
        {
          key: 2,
          name: '<攒金叶子',
          actionDelay: 5000,
          matches: [
            '@TextView[clickable=true] < View -n [getChild(0).id="lottie"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View - @TextView[width=height][clickable=true] < View < View - TextView < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="+50"] <n @View <n View -n [getChild(0).id="lottie"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[clickable=true] - [text="50"] <n View < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[clickable=true] - [text="50"] <n View <n View < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 40,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '[text="+50"] <n @View <n View -n [getChild(0).id="lottie"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[clickable=true] - [text="50"] <n View < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[clickable=true] - [text="50"] <n View <n View < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@TextView[index=parent.childCount.minus(1)] <n View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [40],
          key: 11,
          name: '完成任务得奖励-立即体验',
          matches: [
            '[text="任务" || desc="任务"] < @View[clickable=true] < View < WebView < WebView <n [desc*="180020570000048741"] < FrameLayout <n * Image < View < @View[clickable=true] <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '升级',
          actionDelay: 3000,
          anyMatches: [
            'TextView - TextView < @View - TextView < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~="[0-9]{3,}"] -n [text="升级"] <n Image < View < View <n @View <n View -n [getChild(0).id=" <n"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@TextView[index=parent.childCount.minus(1)] <n View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'View - @TextView[width=height][clickable=true] < View < View - TextView < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="+50"] <n @View <n View -n [getChild(0).id="lottie"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[clickable=true] - [text="50"] <n View < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[clickable=true] - [text="50"] <n View <n View < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 41,
      name: '理财-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '恭喜！获得红包-×',
          matches: [
            '@View < ViewGroup - ViewGroup - View < ViewGroup < ViewGroup < LinearLayout < FrameLayout < FrameLayout - [vid="alipaylogin_layout"] < [id="android:id/content"]',
          ],
          activityIds: ['.AlipayLogin'],
        },
      ],
    },
    //26.04.16-26.12.31 芝麻粒
    //zhima-accumulation-daily-task
    {
      key: 50,
      name: '芝麻粒-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 50,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '[text="去完成"] - [text~="[2-9][0-9]"] -n [text!~="去租赁下单"] < @View <n View <n View < [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="去完成"] - [text~="[2-9][0-9]"] -n [text!~="去租赁下单"] < @View <n View <n View < View < [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'TextView <n View < View - Image < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"][clickable=true] <n View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[name*="Image"][index=parent.childCount.minus(1)] < View < View <n View -n [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '一键收取',
          matches: [
            '@[text="一键收取"] <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text="去完成"] - [text~="[2-9][0-9]"] -n [text!~="去租赁下单"] < @View <n View <n View < [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="去完成"] - [text~="[2-9][0-9]"] -n [text!~="去租赁下单"] < @View <n View <n View < View < [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View < View - Image < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@View[childCount=1] -n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"][clickable=true] <n View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[name*="Image"][index=parent.childCount.minus(1)] < View < View <n View -n [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '芝麻粒炼金',
          actionDelay: 5000,
          anyMatches: [
            '[text="芝麻粒炼金"] <n @View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="芝麻粒炼金"] <n @View < View <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text="去完成"] - [text~="[2-9][0-9]"] -n [text!~="去租赁下单"] < @View <n View <n View < [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="去完成"] - [text~="[2-9][0-9]"] -n [text!~="去租赁下单"] < @View <n View <n View < View < [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View < View - Image < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"][clickable=true] <n View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[name*="Image"][index=parent.childCount.minus(1)] < View < View <n View -n [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="一键收取"] <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 51,
      name: '芝麻粒-每日签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '签到成功-×',
          anyMatches: [
            '@TextView[index=parent.childCount.minus(1)] <n View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '签到成功-×-加载',
          matches: [
            '@[text="芝麻粒"][clickable=true] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@View[childCount=1] -n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@TextView[index=parent.childCount.minus(1)] <n View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 52,
      name: '芝麻粒-开宝箱',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '开宝箱',
          action: 'clickCenter',
          matches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] < View < View <n View -n [id="zmlDailyTaskContainer"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@View[childCount=1] -n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"][clickable=true] <n View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] <n View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得宝箱奖励-×',
          position: {
            left: 'width * 0.9',
            top: 'height * 0.044',
          },
          matches: [
            '[text~="再得.*芝麻粒"] < View <n @View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '送你芝麻粒-立即前往-×',
          matches: [
            '@[text="芝麻粒"][clickable=true] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="关闭"][clickable=true] <n View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //26.09.30-26.10.31 芝麻粒炼金
    {
      scopeKeys: [1],
      key: 60,
      name: '芝麻粒炼金-炼金',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '炼金',
          action: 'clickNode',
          anyMatches: [
            '[text~=".*[1-9][0-9]*.*"] - [text~="每次消耗.*粒"] - @View < View <n View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~=".*[1-9][0-9]*.*"] - [text~="每次消耗.*粒"] - @View < View <n View < View <n View < View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@TextView - [text="original"] < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[index=parent.childCount.minus(1)] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[index=parent.childCount.minus(1)] < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]', //加速-炼金进度×*倍
            '@[name*="Image"][index=parent.childCount.minus(1)] < View < View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View <n View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View <n View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 60,
          name: '去完成任务|做任务领取|欢迎回来|次日礼包|去逛商品橱窗',
          action: 'clickNode',
          anyMatches: [
            '@[text="去完成任务"] < View + TextView <n View <n View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成任务"] < View + TextView <n View <n View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="做任务领取"] < View < View + TextView <n View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="做任务领取"] < View < View + TextView <n View < View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View -n [text="欢迎回来"] - TextView < View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View -n [text="欢迎回来"] - TextView < View < View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View[index=parent.childCount.minus(1)] -n TextView < View - [text="次日礼包"] < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View[index=parent.childCount.minus(1)] -n TextView < View - [text="次日礼包"] < View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去逛商品橱窗"] < View < View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去逛商品橱窗"] < View < View < View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '体力不支-做任务领能量瓶|恭喜获得-立即使用',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.7',
          },
          actionDelay: 1000,
          anyMatches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] < View < View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[name*="Image"][index=parent.childCount.minus(1)] < View < View < View < View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '免费炼金机会-去使用',
          anyMatches: [
            'TextView - @TextView < View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView - @TextView < View < View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [2],
          key: 13,
          name: '恭喜你获得1张暴击卡-去使用',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.7',
          },
          actionDelay: 1000,
          matches: [
            '[text="芝麻粒炼金"] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout - @[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@Image[index=parent.childCount.minus(1)] <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 14,
          name: '开启新一轮炼金',
          matches: [
            '[text="开启新一轮炼金"] < @View -n TextView[clickable=true] < View < View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 61,
      name: '芝麻粒炼金-支金豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 61,
          name: '支金豆',
          anyMatches: [
            '[text="100"] <n View < @View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="100"] <n View < @View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text~=".*[1-9][0-9]*.*"] - [text~="每次消耗.*粒"] - @View < View <n View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~=".*[1-9][0-9]*.*"] - [text~="每次消耗.*粒"] - @View < View <n View < View <n View < View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 62,
      name: '芝麻粒炼金-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '芝麻粒',
          actionDelay: 2000,
          anyMatches: [
            '[text="粒"] - [text="10"] < View < @View <n View <n View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="粒"] - [text="10"] < View < @View <n View <n View < View <n View < View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@TextView - [text="original"] < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="100"] <n View < @View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="100"] <n View < @View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View <n View < View <n View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView <n View <n View < View <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~=".*[1-9][0-9]*.*"] - [text~="每次消耗.*粒"] - @View < View <n View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~=".*[1-9][0-9]*.*"] - [text~="每次消耗.*粒"] - @View < View <n View < View <n View < View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '7天连续签到',
          matches: [
            '[text="今天"] - @View < View <n View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 62,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] -n [text="炼金次数"] <n View < View < View <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] -n [text~="\\\\+[2-9][0-9]"] <n View <n View <n View <n View -n [getChild(0).text="original"] < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text="今天"] - @View < View <n View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '一键收取',
          matches: [
            '@[text="一键收取"] <n View < View <n View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="去完成"] -n [text~="\\\\+[2-9][0-9]"] <n View <n View <n View <n View -n [getChild(0).text="original"] < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //26.07.14-26.12.31 支付宝·芝麻信用·京豆夺宝
    {
      key: 70,
      name: '支金豆-签到领豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '立即签到',
          matches: [
            '@[text="立即签到"] < View <n View <n View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '签到领豆-RICH',
          position: {
            left: 'width * 0',
            top: 'height * 0.25',
          },
          matches: [
            '@TextView[index=parent.childCount.minus(1)] < View - [getChild(0).getChild(0).id="J_tiny_canvas"] < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@Image[id*="js_tiny_video"] < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="立即签到"] < View <n View <n View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [getChild(0).text="去完成"] <n View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View < View < @View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[width=height][index=parent.childCount.minus(1)] <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '领支金豆|签到领豆',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.9',
          },
          actionDelay: 2000,
          anyMatches: [
            '@TextView < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image < View < View < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image < View < View < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@Image[id*="js_tiny_video"] < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="立即签到"] < View <n View <n View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [getChild(0).text="去完成"] <n View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View < View < @View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[width=height][index=parent.childCount.minus(1)] <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[index=parent.childCount.minus(1)] < View - [getChild(0).getChild(0).id="J_tiny_canvas"] < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //做任务领支金豆
    {
      key: 71,
      name: '支金豆-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 71,
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] < View -n [text~=".*秒"] <n View <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc~="去完成"] < View - [getChild(0).text~=".*秒"] <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] < View -n [text~=".*秒"] < View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] < View < View -n [text~=".*秒"] < View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="领取" || desc="领取"] < View <n View <n View + [text="更多任务，敬请期待"] <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去攒豆" || desc="去攒豆"] < View <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="去完成|去领取|去访问|去抽签|去添加"] < View -2 [text="奖励图标"] -n [text!~=".*(玩|完成|个|订单|提升|消耗|合成|消除|级|次|只|组|关|充值|开|笔|元|兑换).*"] <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc~="去完成|去领取|去访问|去抽签|去添加"] < View - [getChild(0).text!~=".*(玩|完成|个|订单|提升|消耗|合成|消除|级|次|只|组|关|充值|开|笔|元|兑换).*"] <n View <n View +n [text="更多任务，敬请期待"] <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@Image[id*="js_tiny_video"] < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc="立即前往"] -n [desc="关闭"] < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="立即前往"] -n [text="关闭"] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [getChild(0).text="去完成"] -n [text!~="浏览精选.*秒"] < View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [getChild(0).getChild(0).text="去完成"] -n [text!~="浏览精选.*秒"] < View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '营销活动-去完成-×',
          actionDelay: 1000,
          anyMatches: [
            '@TextView - [getChild(0).text="去完成"] -n [text!~="浏览精选.*秒"] < View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [getChild(0).getChild(0).text="去完成"] -n [text!~="浏览精选.*秒"] < View < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '开心收下|直接收下|收下好运-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.925',
          },
          actionDelay: 1000,
          anyMatches: [
            '@Image[id*="js_tiny_video"] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 72,
      name: '支金豆-去访问-逛一逛金豆乐园',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '获得每日金蛋奖励|恭喜获得游戏奖励-立即砸蛋',
          actionDelay: 1000,
          matches: [
            '@[text="立即砸蛋"] <n View <n View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '点击砸蛋',
          actionDelay: 2000,
          matches: [
            '@[text~=".*点击砸蛋"] <n View < View < View < View < View <n View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="立即砸蛋"] <n View <n View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭" || desc="关闭"][clickable=true] <n [name$="Dialog"] < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '砸蛋奖励-×',
          actionDelay: 1000,
          matches: [
            '@[text="关闭" || desc="关闭"][clickable=true] <n [name$="Dialog"] < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '恭喜获得砸蛋奖励-去玩游戏-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.815',
          },
          actionDelay: 1000,
          matches: [
            'TextView[index=parent.childCount.minus(1)] < View < @View < View - [getChild(0).getChild(0).id="game-panel"] <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 4,
          name: '金豆乐园-×',
          actionDelay: 5000,
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="立即砸蛋"] <n View <n View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭" || desc="关闭"][clickable=true] <n [name$="Dialog"] < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] < View < @View < View - [getChild(0).getChild(0).id="game-panel"] <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~=".*点击砸蛋"] <n View < View < View < View < View <n View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [71],
      key: 73,
      name: '支金豆-去访问-把金豆夺宝添加到支付宝首页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          preKeys: [71],
          key: 0,
          name: '编辑首页服务-完成',
          matches: [
            '@[text="完成"][clickable=true] <n LinearLayout - FrameLayout > LinearLayout > [text="编辑首页服务"]',
          ],
          activityIds: [
            'com.alipay.android.phone.home.market.AddToHomeActivity',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '首页-金豆夺宝',
          matches: [
            '[text="金豆夺宝"] <n RelativeLayout <n @RelativeLayout <n GridView < FrameLayout < FrameLayout < [id="com.alipay.android.phone.openplatform.app:id/home_grid_container"]',
          ],
          activityIds: ['.AlipayLogin'],
        },
      ],
    },
    {
      key: 74,
      name: '支金豆-去访问-从支付宝首页访问金豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '立即前往',
          anyMatches: [
            '@[desc="立即前往"] -n [desc="关闭"] < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="立即前往"] -n [text="关闭"] < View < View < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '首页常用-金豆夺宝',
          matches: [
            '[text="金豆夺宝"] <n @RelativeLayout <n RecyclerView <n RelativeLayout < FrameLayout < RelativeLayout <n RecyclerView <n [id="com.alipay.android.phone.openplatform.app:id/alipay_home_container"]',
          ],
          activityIds: ['.AlipayLogin'],
        },
      ],
    },
    {
      key: 75,
      name: '支金豆-去完成-肥料',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 74,
          actionDelay: 2000,
          matches: [
            '@[text="去完成" || desc~="去完成"] < View - [text!~=".*(做|任务|回收|点外卖).*"] <n View -n [text="每日奖励"] < View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[desc~="去完成"] < View - [getChild(0).text~=".*秒"] <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="去完成|去领取|去访问|去抽签|去添加"] < View -2 [text="奖励图标"] -n [text!~=".*(玩|完成|个|订单|提升|消耗|合成|消除|级|次|只|组|关|充值|开|笔|元|兑换).*"] <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc~="去完成|去领取|去访问|去抽签|去添加"] < View - [getChild(0).text!~=".*(玩|完成|个|订单|提升|消耗|合成|消除|级|次|只|组|关|充值|开|笔|元|兑换).*"] <n View <n View +n [text="更多任务，敬请期待"] <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="去攒豆|领取" || desc~="去攒豆|领取"] < View <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          matches: [
            '@[text="领取" || desc~="领取"] < View <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 76,
      name: '支金豆-芝麻粒换豆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '攒金豆-×',
          position: {
            left: 'width * 0.938',
            top: 'height * 0.158',
          },
          actionDelay: 5000,
          anyMatches: [
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View < View < @View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text~="去完成|去领取|去访问|去抽签|去添加"] < View -2 [text="奖励图标"] -n [text!~=".*(玩|完成|个|订单|提升|消耗|合成|消除|级|次|只|组|关|充值|开|笔|元|兑换).*"] <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc~="去完成|去领取|去访问|去抽签|去添加"] < View - [getChild(0).text!~=".*(玩|完成|个|订单|提升|消耗|合成|消除|级|次|只|组|关|充值|开|笔|元|兑换).*"] <n View <n View +n [text="更多任务，敬请期待"] <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="去攒豆|领取" || desc~="去攒豆|领取"] < View <n View <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '芝麻粒换豆',
          position: {
            left: 'width * 0.1',
            top: 'height * 0.9',
          },
          actionDelay: 1000,
          anyMatches: [
            '@TextView < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image < View < View < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image < View < View < View + [getChild(0).getChild(0).id="exchangeTab"] <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@Image[width=height][index=parent.childCount.minus(1)] <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView <n View + [getChild(childCount.minus(1)).text="更多任务，敬请期待"] <n View < View < View < @View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '立即兑换-最大',
          position: {
            left: 'width * 0.85',
            top: 'height * 0.8',
          },
          actionDelay: 1000,
          matches: [
            '[text~="当前剩余可兑换额度.*"] - @[text="最大"] <n View <n View < View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '立即兑换',
          matches: [
            '@[text="立即兑换"] - [text="已达当日剩余可兑换上限"] <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 4,
          name: '恭喜兑换成功-开心收下',
          matches: [
            '@[text="开心收下"] <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 5,
          name: '哇哦！恭喜你-去兑奖励-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.84',
          },
          actionDelay: 1000,
          anyMatches: [
            '@Image[id*="js_tiny_video"] < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"] < View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 77,
      name: '支金豆-兑换好礼-支付红包10元',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '立即兑',
          matches: [
            '@[text="立即兑"] -n [text="支付红包10元-新人专享"] < View <n View <n View <n View < View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '立即兑换',
          matches: [
            '@[text="立即兑换"] < View -n [text="支付红包10元"] <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="关闭"] <n View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '确认兑换此奖励吗？-确认',
          matches: [
            '@[text="确认"] <n View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '兑换成功-去使用',
          matches: [
            '@[text="去使用"] -n [text="兑换成功"] < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //26.06.01-27.06.30 好家缴费金
    {
      key: 80,
      name: '好家缴费金-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
      ],
      rules: [
        {
          key: 0,
          name: '今日签到',
          matches: [
            '[text="今日签到"] < @View[clickable=true] <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 80,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] -2 [getChild(0).text~=".*(逛|搜|看看|开启).*"] - Image <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="今日签到"] < @View[clickable=true] <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="领奖励"][clickable=true] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '领奖励',
          matches: [
            '@[text="领奖励"][clickable=true] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 81,
      name: '生活缴费-弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          name: '弹窗广告-×-去看看',
          matches: [
            '@ImageView[desc="关闭"][width=height][clickable=true] < LinearLayout <n [desc="全屏广告"] <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //26.08.20-26.12.31 支付宝会员-签到领积分
    {
      key: 90,
      name: '签到领积分-赚积分-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 90,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text*="去完成"][clickable=true] < View < View <n View <n View <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //26.11.13-26.12.17 支付宝·金豆夺宝-装扮抽抽乐-蚂蚁庄园
    {
      key: 100,
      name: '装扮抽抽乐-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 100,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '[text*="任务列表"] -n @[text="去完成"] - [text!~=".*(完成|夺宝|击败|招募|捐赠).*"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text*="任务列表"] -n @[text="领取"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"] <n View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '确认兑换',
          matches: [
            '@[text="确认兑换"] <n View <n View < View < View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '领取',
          matches: [
            '[text*="任务列表"] -n @[text="领取"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //26.12.01-26.12.31 支付有礼-每日抢大奖
    {
      key: 110,
      name: '每日抢大奖-抢好礼',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.android.phone.xriver.bundlex.CSGAPushActivity'],
      rules: [
        {
          key: 0,
          name: '抢好礼',
          actionDelay: 3000,
          anyMatches: [
            '@View - ViewGroup < ViewGroup -n View < ViewGroup - View < ViewGroup <n ViewGroup - RecyclerView < FrameLayout <n ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup - RecyclerView < FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
            '@View - ViewGroup < ViewGroup -n View < ViewGroup - View < ViewGroup <n ViewGroup - RecyclerView < FrameLayout <n ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup - RecyclerView < FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextureView < FrameLayout < FrameLayout < FrameLayout < ViewGroup < ViewGroup <n ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
            '@View[index=parent.childCount.minus(1)] < ViewGroup[index=2] - ViewGroup - View < ViewGroup - ViewGroup - View < ViewGroup - FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得(惊喜|红包)福利-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.97',
          },
          actionDelay: 1000,
          matches: [
            '@TextureView < FrameLayout < FrameLayout < FrameLayout < ViewGroup < ViewGroup <n ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
            'View < ViewGroup[index=parent.childCount.minus(1)] - @View < ViewGroup - View - ViewGroup < ViewGroup - FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@View[index=parent.childCount.minus(1)] < ViewGroup[index=2] - ViewGroup - View < ViewGroup - ViewGroup - View < ViewGroup - FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '恭喜获得惊喜福利-×-去看看',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.97',
          },
          actionDelay: 1000,
          matches: [
            'View < ViewGroup[index=parent.childCount.minus(1)] -n @View < ViewGroup - View - ViewGroup < ViewGroup - FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@View[index=parent.childCount.minus(1)] < ViewGroup[index=2] - ViewGroup - View < ViewGroup - ViewGroup - View < ViewGroup - FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '恭喜获得团购爆品-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.5',
          },
          actionDelay: 1000,
          matches: [
            '@View[index=parent.childCount.minus(1)] < ViewGroup[index=2] - ViewGroup - View < ViewGroup - ViewGroup - View < ViewGroup - FrameLayout < ViewGroup < LinearLayout < LinearLayout < FrameLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //26.12.07-26.12.31 叠叠乐赢红包
    {
      key: 120,
      name: '叠叠乐赢红包-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 120,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"][clickable=true] -2 TextView[text!~="水电账单缴费指南|限时夺宝攻略|手机充值优惠攻略"] <n View -n Image < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"][clickable=true] -2 TextView[text!~="水电账单缴费指南|限时夺宝攻略|手机充值优惠攻略"] <n View <n View -n Image < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '抽红包',
          matches: [
            '@[text="抽红包"] <n View <n View < View - Image < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -2 TextView[text!~="水电账单缴费指南|限时夺宝攻略|手机充值优惠攻略"] <n View -n Image < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"][clickable=true] -2 TextView[text!~="水电账单缴费指南|限时夺宝攻略|手机充值优惠攻略"] <n View <n View -n Image < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '恭喜获得-开心收下-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.6',
          },
          actionDelay: 1000,
          matches: [
            '@Image[index=parent.childCount.minus(1)][clickable=true] - [getChild(0).name*="Image"] < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [120],
      key: 121,
      name: '叠叠乐赢红包-去完成-办事日历使用攻略',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          preKeys: [120],
          key: 121,
          name: '确认（已选3项）',
          actionDelay: 5000,
          matches: [
            '@[text="确认（已选3项）"] <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //26.12.14-26.12.27 暖冬疯狂碰友节
    {
      key: 130,
      name: '暖冬疯狂碰友节-抽美食',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '抽美食',
          actionDelay: 2000,
          anyMatches: [
            '@Button[text="抽美食"][clickable=true] <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Button[text="抽美食"][clickable=true] <n View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text="领碰金币"] - @[text="签到"][clickable=true] <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"][clickable=true] <n View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"][clickable=true] <n [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="关闭"][clickable=true] <n [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~=".*浏览.*可得食材"] <n View < View < NavigationView <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-×',
          anyMatches: [
            '@[text="关闭"][clickable=true] <n View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]', //恭喜获得今日食材
            '@[text="关闭"][clickable=true] <n [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]', //恭喜抽中(红包|惊喜)福利|恭喜获得大牌爆品
            '@[text="关闭"][clickable=true] <n [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="下滑浏览页面"][clickable=true] <n View < [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="下滑浏览页面"][clickable=true] <n View < [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '下滑浏览页面',
          anyMatches: [
            '@[text="下滑浏览页面"][clickable=true] <n View < [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="下滑浏览页面"][clickable=true] <n View < [name$="Dialog"] < View < View < View < [name$="Dialog"] < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '隐藏图鉴浏览任务',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          actionCd: 5000,
          matches: [
            '[text~=".*浏览.*可得食材"] <n View < View < NavigationView <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 4,
          name: '合成美食',
          matches: [
            '@[text="合成美食"][clickable=true] < View < View <n View <n View < View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="抽美食"][clickable=true] <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="抽美食"][clickable=true] <n View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="抽好礼得金币"][clickable=true] <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 131,
      name: '暖冬疯狂碰友节-领碰金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          name: '签到',
          matches: [
            '[text="领碰金币"] - @[text="签到"][clickable=true] <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //26.12.25-27.01.27 芭芭农场-阿肥寻宝记
    {
      key: 140,
      name: '阿肥寻宝记-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 140,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"][clickable=true] < View - [getChild(0).text!~=".*(攒|玩游戏).*"] <n View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"][clickable=true] < View - [getChild(0).text!~=".*(攒|玩游戏).*"] <n View < View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text~="签到|领取"] < View <n View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '签到|领取',
          matches: [
            '@[text~="签到|领取"] < View <n View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 141,
      name: '阿肥寻宝记-立即抽奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '立即抽奖',
          matches: [
            '[text="次机会"] - [text~="[1-9][0-9]*"] - [text="还有"] <n @View < View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text~="签到|领取"] < View <n View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"][clickable=true] < View - [getChild(0).text!~=".*(攒|玩游戏).*"] <n View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"][clickable=true] < View - [getChild(0).text!~=".*(攒|玩游戏).*"] <n View < View <n View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '恭喜抽中-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.94',
          },
          actionDelay: 1000,
          anyMatches: [
            '@Image[id*="js_tiny_video"][index=parent.childCount.minus(1)] < View < View < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@Image[id*="js_tiny_video"][index=parent.childCount.minus(1)] < View < View < View < View < View < View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //冲鸭攒话费
    {
      key: 200,
      name: '冲鸭攒话费-任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 200,
          name: '去完成',
          action: 'clickNode',
          actionDelay: 3000,
          anyMatches: [
            '@[text~="去完成|去看看"] -n [text!~=".*(查看|话费|完成|订|卡|成功|下单|办理|添加|点击).*"] - View < View <n View < [id="task"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="去完成|去看看"] -n [text!~=".*(查看|话费|完成|订|卡|成功|下单|办理|添加|点击).*"] - View < View <n View < [id="task"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="今日签到"] < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'View[index=parent.childCount.minus(1)] -n [id="coin2"] < @View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="立即领取"] <n View - TextView - @TextView < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView < @View -n TextView - Image < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text~="滑动浏览.*s，赚.*充值金"] < View <n View < View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '获得-返回',
          action: 'back',
          matches: [
            '@[text="返回"] -n [text="获得"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 12,
          name: '换一换',
          action: 'clickNode',
          actionDelay: 1000,
          actionMaximum: 4,
          matches: [
            '@[text="换一换"] <n View < [id="task"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text~="去完成|去看看"] -n [text!~=".*(查看|话费|完成|订|卡|成功|下单|办理|添加|点击).*"] - View < View <n View < [id="task"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="去完成|去看看"] -n [text!~=".*(查看|话费|完成|订|卡|成功|下单|办理|添加|点击).*"] - View < View <n View < [id="task"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 201,
      name: '冲鸭攒话费-每日签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '今日签到',
          action: 'clickNode',
          matches: [
            '@[text="今日签到"] < View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text="立即领取"] <n View - TextView - @TextView < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '半屏弹窗-×',
          action: 'clickNode',
          matches: [
            '[text="立即领取"] <n View - TextView - @TextView < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '弹窗-×-恭喜获得',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.675',
          },
          actionDelay: 1000,
          matches: [
            'View[index=parent.childCount.minus(1)] -n [id="coin2"] < @View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 202,
      name: '冲鸭攒话费-任务20s',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          action: 'clickNode',
          actionDelay: 3000,
          matches: [
            '@[text~="去完成|去看看"] -n [text~="点击.*个店铺领奖励|去点击商品领.*个红包"] - View < View <n View < [id="task"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text~="去完成|去看看"] -n [text!~=".*(查看|话费|完成|订|卡|成功|下单|办理|添加|点击).*"] - View < View <n View < [id="task"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="去完成|去看看"] -n [text!~=".*(查看|话费|完成|订|卡|成功|下单|办理|添加|点击).*"] - View < View <n View < [id="task"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '浏览或查看商品*秒得奖励',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          actionCd: 2000,
          matches: [
            '[text~="滑一滑.*秒得奖励"] < View <n View < View < View < [text="通用任务悬浮球"] < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '返回-<',
          action: 'back',
          anyMatches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 3,
          name: '返回-<21s',
          action: 'back',
          actionDelay: 21000,
          anyMatches: [
            '@[id="p-2021003183669766-title-icon"] <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]', //闪购品牌日
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 203,
      name: '冲鸭攒话费-滑动浏览20s，赚3充值金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '上滑',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          actionCd: 5000,
          matches: [
            '[text~="滑动浏览.*s，赚.*充值金"] < View <n View < View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '下滑',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            duration: 200,
          },
          matches: [
            '[text="已完成浏览任务"] <n View < View <n View < View < View <n @View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //薅羊毛 赚话费
    {
      key: 210,
      name: '薅羊毛 赚话费',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '立翻*倍 领*g',
          actionDelay: 2000,
          matches: [
            '@[text~="立翻.*倍 领.*g"][clickable=true] < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '待领',
          actionDelay: 2000,
          matches: [
            'TextView[width=height] < @View[clickable=true] <n View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="立即领取"] <n View < View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '立即领取',
          actionDelay: 2000,
          matches: [
            '@[text="立即领取"] <n View < View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '签到奖励',
          actionDelay: 2000,
          matches: [
            '[text="签到奖励"] <n View < @[id="feedBubble"][clickable=true] < View <n View < [id="recyclerview"] < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="立翻.*倍 领.*g"][clickable=true] < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'TextView[width=height] < @View[clickable=true] <n View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="立即领取"] <n View < View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 4,
          name: '产粮机',
          actionDelay: 2000,
          matches: [
            '[text="装满啦"] <n @View[clickable=true] < View <n View < [id="recyclerview"] < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text~="立翻.*倍 领.*g"][clickable=true] < View <n View < View <n View < View <n WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="签到奖励"] <n View < @[id="feedBubble"][clickable=true] < View <n View < [id="recyclerview"] < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //芭芭农场
    {
      key: 220,
      name: '芭芭农场-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 220,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[desc="去完成"][clickable=true] < View - [getChild(0).getChild(0).text!~=".*(玩|个|关|充值|合种|次|件).*"] < View <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[desc="领取"][clickable=true] <n View <n View <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '领取',
          matches: [
            '@[text="领取" || desc="领取"][clickable=true] <n View <n View <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 221,
      name: '芭芭农场-弹窗',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 1,
          name: '做任务集肥料-×',
          actionDelay: 5000,
          matches: [
            '@[text="关闭做任务集肥料弹窗" || desc="关闭做任务集肥料弹窗"][clickable=true] <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="关闭"][clickable=true] <n View < View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc="去完成"][clickable=true] < View - [getChild(0).getChild(0).text!~=".*(玩|个|关|充值|合种|次|件).*"] < View <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="领取" || desc="领取"][clickable=true] <n View <n View <n View <n View < View < View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 295,
      name: '广告-浏览*秒得奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          name: '关闭领取奖励-关闭',
          action: 'back',
          actionDelay: 12000,
          matches: [
            '@View < [desc="点击任意区域可查看详情"] - View < ViewGroup <n ViewGroup >n [id="com.alipay.mobile.beevideo:id/fl_play_plugins_container"]',
          ],
        },
      ],
    },
    {
      key: 296,
      name: '广告-浏览广告*秒后可领奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          name: '已获得奖励-关闭',
          action: 'back',
          actionDelay: 12000,
          matches: [
            '@View < ViewGroup - ViewGroup - View < ViewGroup <n ViewGroup >n [id="com.alipay.mobile.beevideo:id/iv_center_play_btn"]',
          ],
        },
      ],
    },
    {
      key: 297,
      name: '广告-滑动浏览得抽奖机会',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '滑动浏览得抽奖机会',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          actionCd: 3000,
          matches: [
            '[text="滑动浏览得抽奖机会"] < View <n View < @View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '已完成 可领奖励-关闭',
          matches: [
            '@[text="已完成 可领奖励"] <n View <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 298,
      name: '广告-查看商品或滑动*秒后可领奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '查看商品或滑动*秒后可领奖励',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          actionCd: 3000,
          matches: [
            '[text~="查看商品或滑动.*秒后可领奖励"] <n View < @View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '任务已完成，恭喜获得*！-关闭',
          matches: [
            '@[text="关闭"][clickable=true] - [text~="任务已完成，恭喜获得.*！"] <n View < View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
      ],
    },
    //百度地图-去支付宝小程序浏览领奖
    {
      key: 299,
      name: '广告-浏览或查看商品*秒得奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '做完任务领奖励-去完成',
          matches: [
            '@[text="点击【去完成】按钮，看一条视频"] <n View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="去完成"] < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '浏览或查看商品*秒得奖励',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 500,
          },
          actionCd: 2000,
          actionMaximum: 8,
          matches: [
            'View[height<0] < ViewGroup - View < ViewGroup - View - ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup -n @[id$="splash_container"] < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '已获得奖励-关闭',
          position: {
            left: 'width * 0.9',
            top: 'height * 0.08',
          },
          actionDelay: 28000,
          matches: [
            'View[height<0] < ViewGroup - View < ViewGroup - View - ViewGroup < ViewGroup <n ViewGroup < ViewGroup < @ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '恭喜完成任务-⊙',
          matches: [
            '@[text="点击【去完成】按钮，看一条视频"] <n View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="已完成"] < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < [id="com.alipay.multiplatform.phone.xriver_integration:id/frameLayout_rightButton1"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '首页-返回',
          action: 'back',
          matches: [
            'ImageView < [desc="首页"] < FrameLayout < TabWidget <n FrameLayout <n TabHost < FrameLayout < FrameLayout < @[vid="launcher_holder"]',
          ],
          activityIds: ['.AlipayLogin'],
        },
      ],
    },
    //百度地图-去支付宝浏览图文领奖
    //百度网盘-小程序点图文领奖-去小程序点图文-小程序浏览图文-点2次图文领奖
    {
      key: 300,
      name: '图文广告',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
      ],
      rules: [
        {
          key: 0,
          name: '点击下方广告，并浏览*秒',
          action: 'clickCenter',
          actionDelay: 2000,
          anyMatches: [
            'ViewGroup < ViewGroup < @LinearLayout[clickable=true] < RelativeLayout < FrameLayout[index=1] <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            'ViewGroup < ViewGroup < @LinearLayout[clickable=true] < RelativeLayout < FrameLayout[index=0] <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            'View <n @View < View < View < WebView < WebView <n [desc*="180020570000060569"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000041693"] < FrameLayout <n [id="android:id/content"]',
            '@[name$="View"] < View -n [id="peiqi-root"] < WebView < WebView <n [desc*="180020570000129808"] < FrameLayout <n [id="android:id/content"]',
            '[text~="逛一逛.*秒得奖励"] < View <n @View < View < View < WebView < WebView <n [desc*="180020570000030870"] < FrameLayout <n [id="android:id/content"]',
            '@[text~="浏览.*秒"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="返回"] -n [text="获得"] <n View <n View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="恭喜完成任务"] < View < View < View < View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '半屏广告',
          actionDelay: 15000,
          matches: [
            '@[id$="tiny_half_close"] <n LinearLayout < FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '二级广告页',
          actionDelay: 15000,
          anyMatches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="返回"][clickable=true] < RelativeLayout < RelativeLayout < RelativeLayout < FrameLayout < RelativeLayout < FrameLayout <n RelativeLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 3,
          name: '二级广告页-15s',
          actionDelay: 15000,
          matches: [
            '@[desc="返回"][clickable=true] < LinearLayout < RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.mobile.wallet.promo.ui.page.AppDetailsActivity',
          ],
        },
        {
          key: 4,
          name: '恭喜完成任务-⊙',
          matches: [
            '@[text="恭喜完成任务"] < View < View < View < View < View <n View <n View < View <n WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          name: '首页-返回',
          action: 'back',
          matches: [
            'ImageView < [desc="首页"] < FrameLayout < TabWidget <n FrameLayout <n TabHost < FrameLayout < FrameLayout < @[vid="launcher_holder"]',
          ],
          activityIds: ['.AlipayLogin'],
        },
      ],
    },
    //百度地图-去支付宝点商品赚现金
    {
      key: 301,
      name: '小程序-广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          action: 'clickNode',
          actionDelay: 2000,
          matches: [
            '@[text~="游客用户.*"] <n View < WebView < WebView < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@LinearLayout[clickable=true] < RelativeLayout < FrameLayout < FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '二级广告页',
          actionDelay: 5000,
          anyMatches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //其他App活动
    {
      key: 310,
      name: '飞猪旅行-找10次抽奖券/寻找10枚许愿星',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.AlipayLogin',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
      ],
      rules: [
        {
          key: 0,
          name: '点我领奖励',
          action: 'clickNode',
          anyMatches: [
            '@[text="点我领奖励"] < View[clickable=true] <n View <n View <n [id="feeds-area"] <n [id="feeds"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="点我领奖励"] < View < View[clickable=true] <n View <n [id="feeds"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '[text~="下滑寻找可获得更多.*"] < View <n @[id="feeds"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '滑动浏览商品，寻找*',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.45',
            },
            duration: 200,
          },
          actionDelay: 3000,
          matches: [
            '[text~="滑动浏览商品，寻找.*"] < View <n @[id="feeds"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 2,
          name: '广告二级页',
          action: 'back',
          actionDelay: 2000,
          anyMatches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~="滑动浏览商品，寻找.*"] < View <n @[id="feeds"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '下滑寻找可获得更多*-返回',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[text~="下滑寻找可获得更多.*"] < View <n @[id="feeds"] < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [2, 3, 4],
          key: 4,
          name: '首页-返回',
          action: 'back',
          matches: [
            'ImageView < [desc="首页"] < FrameLayout < TabWidget <n FrameLayout <n TabHost < FrameLayout < FrameLayout < @[vid="launcher_holder"]',
          ],
        },
      ],
    },
    {
      key: 311,
      name: '飞猪旅行-玩乐游记',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.AlipayLogin',
        'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
      ],
      rules: [
        {
          key: 0,
          name: '浏览得奖励-现金现身',
          matches: [
            '@[text="现金现身"] < View[clickable=true] <n View < View < View < View <n View <n View < View < View < View <n View <n View <n View < View <n View < View < [text="浏览得奖励"] < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '浏览得奖励-得奖励',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.45',
            },
            duration: 200,
          },
          actionDelay: 3000,
          matches: [
            '@[text="得奖励"] <n View - [id="goodsRewards"][clickable=true] <n View < View <n View < View < [text="浏览得奖励"] < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 3],
          key: 2,
          name: '广告二级页',
          action: 'back',
          actionDelay: 2000,
          anyMatches: [
            '@[desc="返回"][clickable=true] < [id$="h5_tf_nav_ly"]',
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="得奖励"] <n View - @[id="goodsRewards"][clickable=true] <n View < View <n View < View < [text="浏览得奖励"] < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '[text="去完成"] <n @View[clickable=true] < View < View < View < View <n View < View < View < [id*="daily-checkin"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '浏览得奖励-完成',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[text="完成"] <n View - @[id="goodsRewards"][clickable=true] <n View < View <n View < View < [text="浏览得奖励"] < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [2, 3, 4],
          key: 4,
          name: '首页-返回',
          action: 'back',
          matches: [
            'ImageView < [desc="首页"] < FrameLayout < TabWidget <n FrameLayout <n TabHost < FrameLayout < FrameLayout < @[vid="launcher_holder"]',
          ],
          activityIds: ['.AlipayLogin'],
        },
      ],
    },
    {
      key: 312,
      name: '飞猪旅行-点一键收下得奖励|支付宝-天天领出行券包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '一键收下',
          anyMatches: [
            '@[text="一键收下"] <n [id="index_wrapper"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="一键收下"] <n [id="index_wrapper"] < View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '返回-<',
          action: 'back',
          actionDelay: 10000,
          anyMatches: [
            '@[desc="返回"][clickable=true] < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
            '@[desc="返回"][clickable=true] < RelativeLayout < RelativeLayout < RelativeLayout < FrameLayout < RelativeLayout < FrameLayout <n RelativeLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 313,
      name: '飞猪旅行-去支付宝领福利',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulax.xriver.activity.XRiverActivity'],
      rules: [
        {
          key: 0,
          name: '去浏览',
          actionDelay: 2000,
          matches: [
            '@[text~="去浏览|去领取|继续去浏览|确定"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-×',
          actionDelay: 1000,
          anyMatches: [
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="任务已完成"][clickable=true] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '一键领取优惠',
          actionDelay: 2000,
          anyMatches: [
            '@TextView - [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="任务已完成"][clickable=true] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="正在跳转详情页..."] -n [text="恭喜你, 获得优惠"] <n View < View <n View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '领取',
          actionDelay: 2000,
          anyMatches: [
            '@TextView < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="领取"] <n View < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="领取"] <n View < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="任务已完成"][clickable=true] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="正在跳转详情页..."] -n [text="恭喜你, 获得优惠"] <n View < View <n View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView - [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 4,
          name: '去购买',
          actionDelay: 2000,
          matches: [
            '[text="更多精选商品推荐"] - @TextView <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="任务已完成"][clickable=true] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[text="正在跳转详情页..."] -n [text="恭喜你, 获得优惠"] <n View < View <n View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout <n FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@[id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < WebView <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
        },
        {
          key: 5,
          name: '关闭-⊙',
          matches: [
            '@[text="任务已完成"][clickable=true] < FrameLayout < LinearLayout < LinearLayout < LinearLayout < RelativeLayout < RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n RelativeLayout < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout <n LinearLayout <n RelativeLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [5, 6],
          key: 6,
          name: '首页-返回',
          action: 'back',
          matches: [
            'ImageView < @[desc="首页"] < FrameLayout < TabWidget <n FrameLayout <n TabHost < FrameLayout < FrameLayout < [vid="launcher_holder"]',
          ],
          activityIds: ['.AlipayLogin'],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '隐私保护提示-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          key: 400,
          matches: [
            '@[text="同意"][clickable=true] <n LinearLayout -n [text="隐私保护提示"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.AlipayLogin',
            'com.alipay.mobile.permission.PrivacyBackgroundActivity',
          ],
        },
      ],
    },
    {
      key: 401,
      name: '开启重要消息通知-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[id$="cancel_btn"][clickable=true] + [getChild(0).text="去开启"] <n RelativeLayout < FrameLayout < LinearLayout < ScrollView < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.android.phone.msgboxapp.ui.activity.MBoxPortraitTabPageActivity',
          ],
        },
      ],
    },
    {
      key: 402,
      name: '编辑首页服务-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          key: 402,
          actionDelay: 3000,
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout - FrameLayout > LinearLayout > [text="编辑首页服务"]',
          ],
          activityIds: [
            'com.alipay.android.phone.home.market.AddToHomeActivity',
          ],
        },
      ],
    },
    {
      key: 403,
      name: '添加*到首页-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          key: 403,
          actionDelay: 3000,
          matches: [
            '@ImageView[clickable=true] - [text~="添加.*到首页"] < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < ScrollView < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.android.phone.home.market.AddToHomeActivity',
          ],
        },
      ],
    },
    {
      key: 404,
      name: '获取你*的*-拒绝',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          key: 404,
          actionDelay: 3000,
          anyMatches: [
            '@[text="拒绝"][clickable=true] < LinearLayout <n LinearLayout < ScrollView < FrameLayout < [id="android:id/content"]',
            '@[text="拒绝"][clickable=true] <n View < View < View < WebView < WebView <n FrameLayout < [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_trans_progress_rl"]',
          ],
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
          ],
        },
      ],
    },
    {
      key: 405,
      name: '开启*-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            '[text="开启定位"] - @[text="取消"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
            '[text="开启地理位置权限"] - @[desc="取消"][clickable=true] <n RelativeLayout < ScrollView < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          ],
        },
      ],
    },
    {
      key: 406,
      name: '更新提示-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout - LinearLayout > LinearLayout > [text="更新提示"]',
          ],
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          ],
        },
      ],
    },
    {
      key: 407,
      name: '存储卡空间不足-忽略',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="忽略"][clickable=true] < LinearLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 408,
      name: '选择通知接收范围-暂时不用',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="暂时不用"][clickable=true] < LinearLayout -n [text="选择通知接收范围"] <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.mobile.rome.pushservice.integration.PushOpenGuideActivity',
          ],
        },
      ],
    },
    {
      key: 409,
      name: '发送以下消息-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout -n [text="发送以下消息"] <n LinearLayout < FrameLayout < LinearLayout < ScrollView < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.android.phone.mbox.biz.legacy.sbs.v2.MBoxSubscribeHostActivity',
          ],
        },
      ],
    },
    {
      key: 410,
      name: '抱歉，您暂时不能参加该活动-我知道了',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="我知道了"][clickable=true] < LinearLayout - LinearLayout > LinearLayout > [text="抱歉，您暂时不能参加该活动"] < LinearLayout < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          ],
        },
      ],
    },
    //首页广告类
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            '@Image[width=height][index=parent.childCount.minus(1)] < View - [text="去收钱"] <n View <n View <n View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] - View[clickable=true] < View < View < View <n View < View < WebView < WebView <n FrameLayout <n [id="com.alipay.multiplatform.phone.xriver_integration:id/h5_pc_container"]',
          ],
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          ],
        },
      ],
    },
  ],
});
