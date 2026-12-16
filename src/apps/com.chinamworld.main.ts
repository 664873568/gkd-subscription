import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chinamworld.main',
  name: '中国建设银行',
  groups: [
    //任务中心
    {
      key: 9,
      name: '稍后再来',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
      ],
      rules: [
        {
          matches: [
            '[text="稍后再来"] <n View < @View[clickable=true] < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '任务中心-签到有礼',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
      ],
      rules: [
        {
          key: 0,
          name: '立即签到',
          matches: [
            '@[desc="立即签到 按钮"][clickable=true] <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          key: 1,
          name: '签到成功-立即使用-×',
          matches: [
            '@[name*="Image"][desc="关闭 按钮"][width=height] <n View < View < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          key: 2,
          name: '待领',
          matches: [
            'TextView[index=parent.childCount.minus(1)] < @View[clickable=true] -n [desc="签到有礼楼层"] < View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
          excludeMatches: [
            '@[name*="Image"][desc="关闭 按钮"][width=height] <n View < View < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[name*="Image"][desc="关闭 按钮"][width=height] < View < View < View <n View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)][clickable=true] <n View < View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          key: 3,
          name: '恭喜获得连签奖励-立即使用-×',
          matches: [
            '@[name*="Image"][desc="关闭 按钮"][width=height] < View < View < View <n View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [30],
      key: 11,
      name: '任务中心-签到有礼-补签',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
        'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
      ],
      rules: [
        {
          key: 0,
          name: '补签',
          matches: [
            '@View[index=parent.childCount.minus(1)][clickable=true] -n [desc="签到有礼楼层"] < View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
          excludeMatches: [
            '@[name*="Image"][desc="关闭 按钮"][width=height] <n View < View < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[name*="Image"][desc="关闭 按钮"][width=height] < View < View < View <n View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)][clickable=true] <n View < View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          key: 1,
          name: '去看看',
          actionDelay: 2000,
          matches: [
            '@[text="去看看"][clickable=true] -n [text="您还没有补签卡"] < View < View <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          preKeys: [1, 30],
          key: 2,
          actionDelay: 5000,
          anyMatches: [
            '@[desc="返回"][vid="web_back"][clickable=true] < [vid="web_title_container"]',
            '@[desc="返回"][clickable=true] < View < View < [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '任务中心-日常任务-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
        'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
        'com.finogeeks.lib.applet.main.FinAppHomeActivity$MainHome',
      ],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] < View < View -(4-n) TextView[text~="开通.*|参与.*|体验.*|查看.*|了解.*"] -n [desc="精选任务楼层"] < [id="Normaltask"] <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
          excludeMatches: [
            '@[desc="立即签到 按钮"][clickable=true] -n [desc="签到有礼楼层"] <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            'TextView[index=parent.childCount.minus(1)] -n [desc="签到有礼楼层"] <n [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '[name*="Image"][width=height][index=parent.childCount.minus(1)] < @View[clickable=true] <n View < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[desc="关闭 按钮"][clickable=true] <n View < View < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          key: 1,
          matches: [
            '[desc="关闭 按钮"] - @[text="去完成"][clickable=true] <n View < View < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          key: 2,
          name: '位置信息-拒绝',
          matches: [
            '@[text="拒绝"][vid="view_permission_reject"][clickable=true] < LinearLayout -n * [text="位置信息"][vid="item_permission_name"]',
          ],
        },
        {
          key: 3,
          name: '获取您的个人信息-拒绝',
          matches: [
            '@[text="拒绝"][clickable=true] < View -n [text="获取您的个人信息"] <n View < View <n View < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 3],
          key: 4,
          actionDelay: 5000,
          anyMatches: [
            '@[desc~="返回|关闭"][clickable=true] <n LinearLayout < LinearLayout < [vid="page_running_vg_rootFrame"]',
            '@[desc~="返回.*|关闭"][clickable=true] <n View < [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[desc~="返回|关闭"][clickable=true] < View < View < View < [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[desc~="返回|关闭"][vid="web_back"][clickable=true] < RelativeLayout < FrameLayout <n RelativeLayout < ViewGroup < [id="android:id/content"]',
            '@[desc~="返回|关闭"][vid="web_back"][clickable=true] <n LinearLayout <n RelativeLayout < FrameLayout <n RelativeLayout < ViewGroup < [id="android:id/content"]',
            '[vid="iv_close"] < @[vid="fl_close"][clickable=true] <n RelativeLayout < FrameLayout < FrameLayout <n RelativeLayout < [id="android:id/content"]',
            '@TextView[width=height][clickable=true] < View < View - [id="pageHeader"] < [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '@[name*="Image"][clickable=true] < View < [id="app"] < View < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '[name*="Image"][index=parent.childCount.minus(1)] < @View[clickable=true] < View < View < View < [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
            '[name*="Image"][index=parent.childCount.minus(1)] < @View[clickable=true] < View < View < View < View < [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '任务中心-弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[name*="Image"][width=height][index=parent.childCount.minus(1)] < @View[clickable=true] <n View < View < [id="scroll"] <n [id="app"] < WebView < WebView < [vid="page_running_vg_webViewFrame"]',
          ],
          activityIds: [
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          ],
        },
      ],
    },
    //热门活动
    {
      key: 20,
      name: '热门活动-签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.ccb.framework.ui.widget.webview.CcbWebViewActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="立即签到"] -n [name*="Image"] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@TextView - [getChild(0).text~="已连续签到.*天"] -n [name*="Image"] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          matches: [
            '[text^="浏览"] < View < @View -n [name*="Image"] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          actionDelay: 5000,
          matches: [
            '@[desc~="关闭|返回"][vid="web_back"][clickable=true] < [vid="web_title_container"]',
          ],
        },
        {
          preKeys: [0, 3],
          key: 4,
          matches: [
            '@[text^="已完成 浏览"] -n [name*="Image"] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          matches: [
            '@[text="立即领取"] <n View <n AlertDialog -n [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          preKeys: [5],
          key: 6,
          matches: [
            '@TextView - [text="已领奖"] -n [name*="Image"] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '热门活动-弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.ccb.framework.ui.widget.webview.CcbWebViewActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@TextView - [text="公告"] < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[name*="Image"][index=parent.childCount.minus(1)] - View < View <n View <n View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          key: 2,
          matches: [
            '@TextView[index=parent.childCount.minus(1)] - View < View < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '热门活动-抽奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.ccb.framework.ui.widget.webview.CcbWebViewActivity'],
      rules: [
        {
          preKeys: [1],
          key: 0,
          matches: [
            '[text~="还有[1-9][0-9]*次机会"] - [desc="骰子按钮"] < @View <n View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
          excludeMatches: [
            '@TextView[index=parent.childCount.minus(1)] -n [name*="Image"] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < [vid="web_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[id="app"] >n [getChild(0).text="查看奖励"] + @TextView[clickable=true]',
          ],
        },
      ],
    },
    //26.12.31 低碳生活
    {
      key: 30,
      name: '低碳生活-一键收取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 30,
          actionDelay: 2000,
          matches: [
            '@[text="oneKey"][clickable=true] <n [id="app"] < WebView < WebView < [vid="web_container"]',
          ],
          excludeMatches: [
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n View <n View <n [id="app"] < WebView < WebView < [vid="web_container"]',
          ],
          activityIds: [
            'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
          ],
        },
      ],
    },
    {
      key: 31,
      name: '低碳生活-弹窗-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)][clickable=true] <n View <n View <n [id="app"] < WebView < WebView < [vid="web_container"]',
          ],
          activityIds: [
            'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
          ],
        },
      ],
    },
    //首页广告类
    {
      key: 50,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: ['@[desc="关闭"][vid="close"][clickable=true]'],
          activityIds: ['com.ccb.start.view.startdialog.StartDialogActivity'],
        },
      ],
    },
  ],
});
