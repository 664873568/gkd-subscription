import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.suning.mobile.epa',
  name: '星图金融',
  groups: [
    //天天领现金
    {
      key: 0,
      name: '天天领现金-×',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            '[text~="点击.*|[0-9]s后.*"] < View - @ImageButton[clickable=true] < View < View <n [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
            '[text~="点击.*|[0-9]s后.*"] < View < View - @ImageButton[clickable=true] < View < View <n [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          activityIds: [
            '.ui.init.SplashActivity',
            'com.suning.webview.H5SystemBaseActivity',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '天天领现金-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.suning.webview.H5SystemBaseActivity'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '[getChild(0).text="去完成"] - [getChild(0).getChild(0).text!~="去中国移动领话费|去星选商城下.*单"] < View < @View[clickable=true] <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          anyMatches: [
            '[getChild(2).text^="快影APP下载"] + [vid="layout_system_webview_frameLayout"] >n @View[clickable=true] > [text="立即下载App"]', //去快影APP赚奖励
            '[getChild(2).text="跳转虎牙"] + [vid="layout_system_webview_frameLayout"] >n [id="root"] > @View[clickable=true]', //去虎牙看游戏直播
            '@TextView[clickable=true] <n View <n View < WebView < WebView < FrameLayout - [vid="layout_header"][getChild(2).text="签到领半价洗车"] < [vid="h5_base_layout"]', //去汽车之家领车币
            '[getChild(2).text="体验丰巢APP比价返现"] + [vid="layout_system_webview_frameLayout"] >n @[id="loadbtn"][clickable=true]', //去丰巢领现金奖励
          ],
        },
        {
          key: 2,
          name: '<',
          actionDelay: 5000,
          matches: [
            '[text~="中国移动.*|今日头条.*|UC.*|百度|快手|飞猪|番茄畅听|同程旅行|YY.*|.*APP.*|.*领.*|淘宝.*|.*苏.*|.*酷.*|闲鱼.*|美团|QQ音乐|微博.*|.*任务.*|.*虎牙|一刻相册.*"][vid="title"] -n @[vid="imageView_backToPreviousPage"][clickable=true] < [vid="layout_header"] < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '[text="天天领现金"] - @ImageButton[clickable=true] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [1],
      key: 2,
      name: '天天领现金-去完成-签到领大额红包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.suning.webview.H5SystemBaseActivity'],
      rules: [
        {
          preKeys: [0],
          key: 11,
          name: '签到领大额红包',
          matches: [
            '[text~="签到领[0-9]+(积分|元红包)"] < @View[clickable=true] <n View <n View < [id="mainViewWrapper"] <n View < View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [11],
          key: 12,
          name: '<',
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[name~=".*ImageButton|.*TextView"][clickable=true] < View < View < View <n View < View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '[text~="签到领[0-9]+(积分|元红包)"] < @View[clickable=true] <n View <n View < [id="mainViewWrapper"] <n View < View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [1],
      key: 3,
      name: '天天领现金-去完成-去逛星选商城频道',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          preKeys: [0],
          name: '星选商城-<',
          actionDelay: 6000,
          matches: [
            '@ImageButton[clickable=true] < View < View < View < [id="home-page"] < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          activityIds: ['com.suning.webview.H5SystemBaseActivity'],
        },
      ],
    },
    {
      key: 4,
      name: '天天/看热点领现金-一键领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          name: '一键领取',
          actionDelay: 5000,
          matches: [
            '[text~="[0-9]+金币"] -n @ImageButton[clickable=true] <n View <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '[getChild(0).text="去完成"] - [getChild(0).getChild(0).text!~="去中国移动领话费|去星选商城下.*单"] < View < @View[clickable=true] <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
            '@[text="去看剧"][clickable=true] <n View <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
            '[text="去完成"] < @View[clickable=true] <n View < View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
            '[text="去完成"] < @View[clickable=true] - [getChild(0).getChild(0).text!~="体验AI搜索"] < View <n View < View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          activityIds: ['com.suning.webview.H5SystemBaseActivity'],
        },
      ],
    },
    {
      key: 5,
      name: '天天领现金-<',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '天天领现金-<',
          actionDelay: 5000,
          matches: [
            '[text="天天领现金"] - @ImageButton[clickable=true] < View < View < View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '[getChild(0).text="去完成"] - [getChild(0).getChild(0).text!~="去中国移动领话费|去星选商城下.*单"] < View < @View[clickable=true] <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
            '[text~="[0-9]+金币"] -n @ImageButton[clickable=true] <n View <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          activityIds: ['com.suning.webview.H5SystemBaseActivity'],
        },
        {
          preKeys: [0],
          key: 1,
          name: '视频',
          matches: [
            '[vid="tab_name"] <n [vid="normal_tab"] < @[vid="tab4"][clickable=true] <n [vid="tab_container"] < [vid="home_tab_layout"] <n [vid="layout_base"]',
          ],
          activityIds: ['.launcher.LauncherActivity'],
        },
        {
          key: 2,
          name: '领现金',
          actionDelay: 5000,
          matches: [
            '[text="领现金"][vid="item_text"] <n LinearLayout < @ViewGroup[clickable=true] <n LinearLayout <n FrameLayout < LinearLayout < [vid="pull_content_layout"]',
          ],
          activityIds: ['.launcher.LauncherActivity'],
        },
      ],
    },
    {
      key: 6,
      name: '立即领取-领金币-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.launcher.LauncherActivity',
        'com.suning.webview.H5SystemBaseActivity',
      ],
      rules: [
        {
          key: 11,
          name: '立即领取',
          anyMatches: [
            '[text="立即领取"] < @View[clickable=true] <n View <n View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '[text="立即领取"] < @View[clickable=true] <n View <n View <n [id="wrapper"] < [id="app"] < View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
          ],
        },
        {
          key: 12,
          name: '领金币',
          actionDelay: 3000,
          anyMatches: [
            'ImageButton[width=height] - @ImageButton[clickable=true] < View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            'ImageButton[width=height] - @ImageButton[clickable=true] < View < View <n [id="wrapper"] < [id="app"] < View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '@ImageButton[clickable=true] <n View < View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '@ImageButton[clickable=true] <n View < View < View <n View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [12],
          key: 13,
          name: '查看我的金币/去领取',
          anyMatches: [
            '[text~="查看我的金币|去领取"] < @View[clickable=true] <n View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '[text~="查看我的金币|去领取"] < @View[clickable=true] <n View < View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '[text~="查看我的金币|去领取"] < @View[clickable=true] <n View < View < View <n View < View <n View <n View < WebView < WebView < FrameLayout <n [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '@[text="去完成"][clickable=true] <n View <n View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '@[text="去完成"][clickable=true] <n View <n View < View <n View < View <n View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [12],
          key: 6,
          name: '去完成',
          anyMatches: [
            '@[text="去完成"][clickable=true] <n View <n View <n View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '@[text="去完成"][clickable=true] <n View <n View < View <n View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '@[text="去完成"][clickable=true] <n View <n View < View <n View < View <n View <n View < WebView < WebView < FrameLayout <n [vid="h5_base_layout"]',
          ],
        },
      ],
    },
    //看热点领金币
    {
      key: 7,
      name: '看热点领金币-看视频-赚金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.suning.webview.H5SystemBaseActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '[text="去完成"] < @View[clickable=true] <n View < View[index<4] <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [0],
          key: 11,
          matches: [
            '[getChild(1).text="视频号" || getChild(2).text="视频号"] + * [getChild(1).text="100金币"] + @ImageButton[clickable=true]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '看热点领金币-看资讯-赚金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.suning.webview.H5SystemBaseActivity'],
      rules: [
        {
          actionDelay: 2000,
          matches: [
            '[text="去完成"] < @View[clickable=true] <n View < View[index<5] <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '[text="去完成"] < @View[clickable=true] <n View < View[index<4] <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [6],
      key: 9,
      name: '看热点领金币-看短剧-赚金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.suning.webview.H5SystemBaseActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[text="去看剧"][clickable=true] <n View <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '[text="去完成"] < @View[clickable=true] <n View < View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [0, 6],
          key: 1,
          actionDelay: 2000,
          matches: [
            '[text$="集全"] < View <n @View[clickable=true] < View <n View <n View <n [id="wrapper"] < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [1, 2],
          key: 2,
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
          matches: [
            'ImageButton[width=height] - ImageButton[clickable=true] < View < View <n @[id="wrapper"] < [id="app"] < View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [0, 6],
          key: 3,
          action: 'back',
          actionDelay: 5000,
          matches: [
            'WebView[vid="system_webview_sdk"][index=0][childCount=0][clickable=true] < FrameLayout < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '[text$="集全"] < View <n @View[clickable=true] < View <n View <n View <n [id="wrapper"] < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
        {
          key: 4,
          action: 'back',
          actionDelay: 10000,
          matches: [
            '@ImageButton[clickable=true] < View <n [id="wrapper"] < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [6],
      key: 10,
      name: '看热点领金币-日常福利-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.suning.webview.H5SystemBaseActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '[text="去完成"] < @View[clickable=true] - [getChild(0).getChild(0).text!~="体验AI搜索"] < View <n View < View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
          excludeMatches: [
            '@[text="去看剧"][clickable=true] <n View <n View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
            '[text="去完成"] < @View[clickable=true] <n View < View <n View < View <n View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]',
          ],
        },
        {
          preKeys: [0, 1, 6],
          key: 1,
          action: 'back',
          actionDelay: 6000,
          anyMatches: [
            '@[name~=".*ImageButton|.*TextView"][clickable=true] < View < View < View <n View < View < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]', //参与签到赢红包
            '@ImageButton[clickable=true] < View < View < [id="wrapper"] < [id="app"] < View < WebView < WebView <n FrameLayout < [vid="h5_base_layout"]', //访问瞳瞳AI
            '@ImageButton[clickable=true] < View < [id="wrapper"] < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]', //去播客听新闻
            '[vid="title"] -n @[vid="imageView_backToPreviousPage"][clickable=true] < [vid="layout_header"] < [vid="h5_base_layout"]', //[text~="猜涨跌|星灿会员|财富|基金"]
            '@ImageButton[clickable=true] < View < View < View < [id="home-page"] < [id="app"] < View < WebView < WebView < FrameLayout < [vid="h5_base_layout"]', //逛星选商城页面
          ],
          excludeMatches: [
            'Image[width=height] < View < @View[clickable=true] <n View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '[text="立即领取"] < @View[clickable=true] <n View <n View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            '[text="立即领取"] < @View[clickable=true] <n View <n View <n [id="wrapper"] < [id="app"] < View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            'ImageButton[width=height] - @ImageButton[clickable=true] < View < View <n View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
            'ImageButton[width=height] - @ImageButton[clickable=true] < View < View <n [id="wrapper"] < [id="app"] < View < WebView < WebView <n FrameLayout <n [vid="h5_base_layout"]',
          ],
        },
      ],
    },
    //金价狂飙 天天攒金
    {
      key: 20,
      name: '金价狂飙 天天攒金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.suning.webview.H5SystemBaseActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '[id="taskList"] > ListView > @View[clickable=true] > [text="做任务"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          actionDelay: 15000,
          matches: [
            'TextView[vid="title"] -n @[vid="imageView_backToPreviousPage"][clickable=true] < [vid="layout_header"]',
          ],
        },
      ],
    },
    //首页功能类
    {
      key: 40,
      name: '隐私政策和用户协议-同意并进入',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意并进入"][vid="tv_statement_accept"][clickable=true] < LinearLayout < LinearLayout - ScrollView > LinearLayout > [text="隐私政策和用户协议"][vid="tv_statement"]',
          ],
          activityIds: ['.ui.init.StatementActivity'],
        },
      ],
    },
    {
      key: 41,
      name: '拓展功能选项-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            'ImageView < @[vid="personal_setting_close"][clickable=true] - [text="拓展功能选项"][vid="personal_setting_head"]',
          ],
          activityIds: ['.ui.init.StatementActivity'],
        },
      ],
    },
    {
      key: 42,
      name: '立即升级-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[vid="txt_dialog_commit"] -n @[vid="txt_dialog_reject"][clickable=true] < LinearLayout <n FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.launcher.LauncherActivity',
            '.ui.init.VersionUpCheckPreActivity',
            'com.suning.webview.H5SystemBaseActivity',
          ],
        },
      ],
    },
    {
      key: 43,
      name: '开启通知-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[text="开启通知"] +n @TextView[index=parent.childCount.minus(1)][clickable=true]',
          ],
          activityIds: [
            '.launcher.LauncherActivity',
            'com.suning.webview.H5SystemBaseActivity',
          ],
        },
      ],
    },
    {
      key: 44,
      name: '获取您的剪切板信息-不允许',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="不允许"][vid="dialog_leftbtn"][clickable=true] < LinearLayout -n [text="星图金融想获取您的剪切板信息，用于打开活动页"][vid="dialog_myhint_content"]',
          ],
          activityIds: ['.launcher.LauncherActivity'],
        },
      ],
    },
    {
      key: 45,
      name: '去应用市场评分-不再提示',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="不再提示"][vid="appstore_score_no_pop_btn"][clickable=true] -n [text="去应用市场评分"][vid="appstore_score_goto_appstore_btn"]',
          ],
          activityIds: ['.launcher.LauncherActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 51,
      name: '首页广告-×',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            '@[vid="get_coupon_close"][clickable=true] - [vid="get_coupon_btn"]',
            '@[vid="bottom_sale_info_close"][clickable=true] +n [vid="bottom_sale_info_btn"]',
            '@[vid="sale_info_close"][clickable=true] < RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.launcher.LauncherActivity',
            'com.suning.webview.H5SystemBaseActivity',
          ],
        },
      ],
    },
  ],
});
