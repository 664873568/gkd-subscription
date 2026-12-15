import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.yy.yyvoicetool',
  name: 'YY语音',
  groups: [
    //兑换商城
    {
      key: 0,
      name: '兑换商城-提现-20元',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 0,
          name: '提现',
          matches: [
            '@[text="提现"][clickable=true] -n [text="20元"] < View -n [text="20元"] <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '提现到支付宝',
          matches: [
            '@[text="提现到支付宝"][clickable=true] <n View < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //天天领金币
    {
      key: 9,
      name: '立即签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 0,
          name: '立即签到',
          matches: [
            '@[text="立即签到"][clickable=true] <n View < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得-×',
          matches: [
            '@TextView[clickable=true] - View < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '签到',
          matches: [
            '[text="签到"] <n @View[clickable=true] <n View < View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //每日任务
    {
      key: 10,
      name: '每日任务-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 10,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -n [text!~="收藏任意频道|频道内开麦发言|频道内发言|访问指定频道|赠送红贝壳礼物"] < View <n View <n View <n View <n View <n View < [id="root"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text$="打开"][clickable=true] <n View <n View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="领奖励"][clickable=true] <n View <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [10],
          key: 11,
          name: '浏览App',
          matches: [
            '@[text$="打开"][clickable=true] <n View <n View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [10],
          key: 12,
          name: '访问YY游仓',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[desc="YY游仓"] < View <n View < View < View < View <n [id="fun-root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [10],
          key: 13,
          name: '去搜索热门频道',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[text="取消"] <n View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 14,
          name: '领奖励',
          matches: [
            '@[text="领奖励"][clickable=true] <n View <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="立即签到"][clickable=true] <n View < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text$="打开"][clickable=true] <n View <n View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 15,
          name: '恭喜获得-×',
          matches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '每日任务-去完成-收藏任意频道',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -n [text~="收藏任意频道"] < View < View <n View <n View <n View <n View < [id="root"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="去完成"][clickable=true] -n [text!~="收藏任意频道|频道内发言|频道内开麦发言|访问指定频道|赠送红贝壳礼物"] < View <n View <n View <n View <n View <n View < [id="root"]',
            '@[text="立即签到"][clickable=true] <n View < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[clickable=true] - View < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '[text="签到"] <n @View[clickable=true] <n View < View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="领奖励"][clickable=true] <n View <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '收藏',
          actionDelay: 2000,
          matches: [
            '[text="收藏"] < @View[clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[text^="直播间号"] - @View[clickable=true] - View[clickable=true] - View[clickable=true][childCount=0] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '每日任务-去完成-频道内发言',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -n [text="频道内发言"] < View < View <n View <n View <n View <n View < [id="root"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="去完成"][clickable=true] -n [text!~="频道内发言|频道内开麦发言|访问指定频道|赠送红贝壳礼物"] < View <n View <n View <n View <n View <n View < [id="root"]',
            '@[text$="打开"][clickable=true] <n View <n View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="领奖励"][clickable=true] <n View <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '提示-确定跳转至新频道-确定',
          matches: [
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '提示-确定跳转至新频道-确定⊙',
          position: {
            left: 'width * 0.75',
            top: 'height * 0.88',
          },
          actionDelay: 2000,
          matches: [
            '@View[childCount=1][index=parent.childCount.minus(1)] - TextView - View - View - TextView < View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 3,
          name: '点击聊天框',
          actionDelay: 3000,
          matches: [
            '[text="说点什么吧..."] < @View[clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2, 3],
          key: 4,
          name: '点击表情',
          actionDelay: 2000,
          matches: [
            '@View[clickable=true] - ViewFactoryHolder <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          name: '选择表情',
          actionDelay: 2000,
          matches: [
            '@View[clickable=true] < View < View <n View <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [5],
          key: 6,
          name: '发送表情',
          actionDelay: 2000,
          matches: [
            '[text="发送"] < @View[clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [6],
          key: 7,
          name: '返回',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '[text^="直播间号"] - @View[clickable=true] - View[clickable=true] - View[clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '每日任务-去完成-访问指定频道',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -n [text="访问指定频道"] < View < View <n View <n View <n View <n View < [id="root"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="去完成"][clickable=true] -n [text!~="频道内开麦发言|访问指定频道|赠送红贝壳礼物"] < View <n View <n View <n View <n View <n View < [id="root"]',
            '@[text$="打开"][clickable=true] <n View <n View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="领奖励"][clickable=true] <n View <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '提示-确定跳转至新频道-确定',
          matches: [
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '提示-确定跳转至新频道-确定-加载',
          position: {
            left: 'width * 0.75',
            top: 'height * 0.88',
          },
          actionDelay: 2000,
          matches: [
            '@View[childCount=1][index=parent.childCount.minus(1)] - TextView - View - View - TextView < View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 3,
          name: '返回',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '[text^="直播间号"] - @View[clickable=true] - View[clickable=true] - View[clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '每日任务-去完成-频道内开麦发言',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -n [text~="频道内开麦发言"] < View < View <n View <n View <n View <n View < [id="root"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="去完成"][clickable=true] -n [text!~="频道内开麦发言|赠送红贝壳礼物"] < View <n View <n View <n View <n View <n View < [id="root"]',
            '@[text$="打开"][clickable=true] <n View <n View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text="领奖励"][clickable=true] <n View <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '提示-确定跳转至新频道-确定',
          matches: [
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '提示-确定跳转至新频道-确定-加载',
          position: {
            left: 'width * 0.75',
            top: 'height * 0.88',
          },
          actionDelay: 2000,
          matches: [
            '@View[childCount=1][index=parent.childCount.minus(1)] - TextView - View - View - TextView < View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="确定"][clickable=true] <n View -n [text="提示"] < View < View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 3,
          name: '麦克风按钮',
          actionDelay: 2000,
          matches: [
            '@[desc="麦克风按钮"][clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          name: '返回',
          action: 'back',
          actionDelay: 61000,
          matches: [
            '[text^="直播间号"] - @View[clickable=true] - View[clickable=true] - View[clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 5,
          name: '没有麦克风按钮-返回',
          action: 'back',
          matches: [
            '[text^="直播间号"] - @View[clickable=true] - View[clickable=true] - View[clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[desc="麦克风按钮"][clickable=true] <n View < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '每日任务-去完成-完成应用下载|完成应用浏览|完成页面浏览',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.MainActivity',
        'com.noah.adn.huichuan.view.ui.dialog.HcDownLoadDialog',
        'com.noah.adn.huichuan.webview.BrowserActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] <n LinearLayout < FrameLayout <n FrameLayout < FrameLayout < ViewFactoryHolder <n View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text~="去完成|领奖励"][clickable=true] -n [text!~="赠送红贝壳礼物"] < View < View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '应用详情-取消×',
          actionDelay: 2000,
          matches: [
            '@[text="取消"][vid="noah_adn_dialog_download_cancel"][clickable=true] -n [text="应用详情"][vid="adn_dialog_download_title"] < RelativeLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '二级广告页-< ×',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '@[vid="noah_close_icon"][clickable=true] - [vid="noah_titleView"] - [vid="noah_back_icon"] < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '领奖励',
          matches: [
            '@[text="领奖励"] <n LinearLayout < FrameLayout <n FrameLayout < FrameLayout < ViewFactoryHolder <n View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '每日任务-看视频',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.MainActivity'],
      rules: [
        {
          key: 0,
          name: '看视频',
          actionDelay: 2000,
          matches: [
            '@[text="看视频"][clickable=true] - [text~=".*(?<![0-9])([0-9]|1[0-9]|2[0-4])/25.*"] <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text~="去完成|领奖励"][clickable=true] -n [text!~="赠送红贝壳礼物"] < View < View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@[text~="去完成|领奖励"] <n LinearLayout < FrameLayout <n FrameLayout < FrameLayout < ViewFactoryHolder <n View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '领金币',
          matches: [
            '@[text="领金币"][clickable=true] <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[desc="Image Asset 13"] <n View < View <n View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
            '@View[childCount=1][index=parent.childCount.minus(1)] - TextView - [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '恭喜获得-×',
          matches: [
            '[text~="恭喜获得.*金币"] - @TextView[width=height][clickable=true] < View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 3,
          name: '恭喜获得-××',
          position: {
            left: 'width * 0.5',
            top: 'height * 1.075',
          },
          actionDelay: 1000,
          matches: [
            '@View[childCount=1][index=parent.childCount.minus(1)] - TextView - [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@TextView[width=height][index=parent.childCount.minus(1)] <n View < View <n View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '进频道-立即领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          name: '立即领取',
          anyMatches: [
            '[text="full.1aa72883"] <n @View[clickable=true] <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < View < View < ViewGroup < [id="android:id/content"]',
            '[text="full.1aa72883"] <n @View[clickable=true] <n View <n View <n View <n View <n View < [id="root"] < View < WebView < WebView < ViewGroup < ViewFactoryHolder < View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.MainActivity', 'null'],
        },
      ],
    },
    //看视频-.MainActivity
    {
      key: 18,
      name: '进频道-已获得奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          name: '已获得奖励-关闭',
          matches: [
            '@[text="关闭"][clickable=true] -n [text="已获得奖励"] <n View < View < ComposeView < ViewGroup <n FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.MainActivity'],
        },
      ],
    },
    //看视频-com.mcto.sspsdk.ssp.activity.QyTrueViewActivity
    {
      key: 20,
      name: '看视频-*秒后可领取奖励mcto',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.mcto.sspsdk.ssp.activity.QyTrueViewActivity'],
      rules: [
        {
          matches: [
            '@[text="关闭"][vid="qy_count_down_close"][clickable=true] <n LinearLayout <n ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒后可领取奖励"][vid="qy_count_down_desc"][clickable=true] < LinearLayout <n ViewGroup <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.noah.adn.huichuan.view.rewardvideo.HCRewardVideoActivity
    {
      key: 30,
      name: '看视频-×-noah',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.noah.adn.huichuan.webview.BrowserActivity',
        'com.noah.adn.huichuan.view.ui.dialog.HcDownLoadDialog',
        'com.noah.adn.huichuan.view.rewardvideo.HCRewardVideoActivity',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 3000,
          matches: [
            '@[text="取消"][vid="noah_adn_dialog_download_cancel"][clickable=true] -n [text="应用详情"][vid="adn_dialog_download_title"]',
          ],
        },
        {
          key: 1,
          name: '看视频-.*跳转.*立即获奖',
          matches: [
            '[vid="noah_reward_click_tips_v2_countdown"] < @[vid="noah_reward_click_tips_v2_container"][clickable=true]',
          ],
          excludeMatches: [
            '@[text="奖励已发放"][vid="noah_hc_countdown_view"] < LinearLayout <n FrameLayout < FrameLayout < RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="恭喜获得奖励"][vid="noah_reward_click_tips_v2_countdown"] < LinearLayout <n FrameLayout < FrameLayout < RelativeLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '立即点击领取|领奖|继续体验',
          anyMatches: [
            '[vid="noah_reward_tips_v3_cta_button"] < @FrameLayout[clickable=true] <n LinearLayout <n FrameLayout <n FrameLayout <n LinearLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[vid="noah_dialog_rewardvideo_v3_btn_continue"][clickable=true] <n LinearLayout <n FrameLayout < LinearLayout < RelativeLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="奖励已发放"][vid="noah_hc_countdown_view"] < LinearLayout <n FrameLayout < FrameLayout < RelativeLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '完成两个任务，立即领奖-立即打开',
          matches: [
            '@[text="立即打开"][clickable=true] <n RelativeLayout <n LinearLayout - [text!~="恭喜完成此次任务"] < LinearLayout <n LinearLayout < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[vid="noah_component_30_task_finish"] < LinearLayout < LinearLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '抓住奖励机会',
          matches: [
            '@[text="抓住奖励机会"][vid="noah_dialog_rewardvideo_btn_continue"][clickable=true] <n LinearLayout < FrameLayout < RelativeLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '二级广告页-< ×',
          action: 'back',
          actionDelay: 8000,
          matches: [
            '@[vid="noah_close_icon"][clickable=true] - [vid="noah_titleView"] - [vid="noah_back_icon"] < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '×-奖励已发放|恭喜获得奖励',
          matches: [
            '@[vid="noah_hc_close_button"][clickable=true] <n LinearLayout <n FrameLayout < FrameLayout < RelativeLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="奖励将于.*秒后发放"][vid="noah_hc_countdown_view"] < LinearLayout < FrameLayout < FrameLayout < RelativeLayout <n FrameLayout < [id="android:id/content"]',
            '@[text~="点击或下载后体验.*秒立即领奖"] < LinearLayout <n LinearLayout < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text~=".*跳转.*立即获奖"][vid="noah_reward_tips_v3_subtitle"] < LinearLayout <n FrameLayout <n FrameLayout <n LinearLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '版本更新-稍后再说',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="稍后再说"][clickable=true] - [text="立即更新"] -n [text="版本更新"]',
          ],
          activityIds: ['.MainActivity'],
        },
      ],
    },
    {
      key: 41,
      name: '未成年模式-我知道了',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: ['[text="我知道了"] < @View -n [text="未成年模式"]'],
          activityIds: ['.MainActivity'],
        },
      ],
    },
    {
      key: 42,
      name: '开启消息通知-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '[text="开启消息通知"] +n * @[text="取消"][clickable=true] +n [text="立即启用"]',
          ],
          activityIds: ['.MainActivity'],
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
          matches: ['@View > [text="跳过"] + [text~="[0-9]"]'],
          activityIds: ['.MainActivity'],
        },
      ],
    },
    {
      key: 51,
      name: '首页广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@View - [text$="自动关闭"] <n View < View < View < ViewGroup < [id="android:id/content"]',
          ],
          activityIds: ['.MainActivity', 'null'],
        },
      ],
    },
  ],
});
