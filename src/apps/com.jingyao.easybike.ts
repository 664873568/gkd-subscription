import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jingyao.easybike',
  name: '哈啰',
  groups: [
    {
      key: 0,
      name: '兑换中心-兑换-话费10元充值券',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: [
        'com.chengle.lib.game.web.WebGameActivity',
        'com.alipay.mobile.nebulacore.ui.H5Activity',
      ],
      rules: [
        {
          key: 0,
          name: '话费10元充值券',
          matches: [
            '[text="兑换"] -n [text="话费10元充值券"] <n @View[clickable=true] <n View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '兑换',
          matches: [
            '@[text="兑换"][clickable=true] < View -n [text="话费10元充值券"] <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '奖励金-弹窗广告',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulacore.ui.H5Activity',
        'com.hellobike.bundlelibrary.web.WebActivity',
      ],
      rules: [
        {
          key: 0,
          name: '弹窗-×',
          matches: [
            '@TextView[index=parent.childCount.minus(1)][clickable=true] - ImageButton < View < View <n View <n View <n View < WebView < WebView < [vid="web_layout"]',
          ],
        },
      ],
    },
    //奖励金
    {
      key: 10,
      name: '奖励金-立即签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulacore.ui.H5Activity',
        'com.hellobike.bundlelibrary.web.WebActivity',
        'com.hellobike.atlas.business.portal.PortalActivity',
      ],
      rules: [
        {
          key: 0,
          name: '今日签到',
          matches: [
            '@[text="今日签到"] <n View < View[clickable=true] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '立即签到-×',
          matches: [
            'ViewGroup - @ImageView[width=height][clickable=true] - ViewGroup - ImageView < ViewGroup <n ViewGroup < ViewGroup < LinearLayout[vid="magicBoxSignIn"] < ViewGroup < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="点一下广告最高领.*"][vid="tvSignInClickWithAds"] <n LinearLayout <n LinearLayout < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '签到-点一下广告最高领*',
          matches: [
            '@[text~="点一下广告最高领.*"][vid="tvSignInClickWithAds"] <n LinearLayout <n LinearLayout < FrameLayout <n ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '签到成功-×',
          matches: [
            '@[vid="ivClose"][clickable=true] - RelativeLayout >n [text="签到成功，"][vid="tvAdRewardTip"]',
          ],
        },
        {
          key: 4,
          name: '签到-去领取',
          matches: [
            '@[text="去领取"][clickable=true] <n [id="welfare_sign_module"] <n View <n View <n WebView < WebView < [vid="web_layout"]',
          ],
        },
      ],
    },
    //[id="welfare_surprise_tasks"]
    {
      key: 11,
      name: '奖励金-限时薅羊毛',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
      rules: [
        {
          key: 0,
          name: '去浏览',
          actionDelay: 2000,
          matches: [
            '@[text="去浏览"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text="领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '领任务',
          actionDelay: 2000,
          matches: [
            '[text="领任务"] <n @View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去浏览|领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '领奖励',
          actionDelay: 2000,
          matches: [
            '@[text="领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '奖励金-限时薅羊毛-观看10秒广告领奖励金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulacore.ui.H5Activity',
        'com.qq.e.ads.PortraitADActivity',
        'com.qq.e.ads.ADActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去浏览',
          action: 'clickCenter',
          matches: [
            '@[text="去浏览"][vid="btnTaskAction"] <n FrameLayout <n RelativeLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '立即下载|下载游戏-×',
          actionDelay: 11000,
          matches: [
            '[text*="下载"] <n @FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '二级广告页-×',
          actionDelay: 11000,
          anyMatches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            'View - ProgressBar - @ImageView[clickable=true] - TextView < FrameLayout < LinearLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '*已安装完成，是否立即打开？-取消',
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView - * [text$="已安装完成，是否立即打开？"]',
          ],
          activityIds: ['null'],
        },
      ],
    },
    {
      key: 13,
      name: '奖励金-限时薅羊毛-红包雨',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulacore.ui.H5Activity',
        'com.qq.e.ads.PortraitADActivity',
      ],
      rules: [
        {
          key: 0,
          name: '接红包',
          matches: [
            'Image < @View[clickable=true] < View - [text~="剩余时间.*秒"] < View < View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '继续领',
          actionDelay: 2000,
          matches: [
            '@[text~="继续领x[1-9]"][clickable=true] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '返回-<',
          actionDelay: 2000,
          matches: [
            '[text="预约下场提醒"] <n View - @[text$="back-white"][clickable=true] < View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    //[id="welfare_advertisement_video"]
    {
      key: 14,
      name: '奖励金-看视频赚奖励金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
      rules: [
        {
          key: 0,
          name: '看视频',
          actionDelay: 2000,
          matches: [
            '@[text="看视频"][clickable=true] -n [text="看视频赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    //[id="welfare_task"]
    {
      key: 15,
      name: '奖励金-做任务赚奖励金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
      rules: [
        {
          key: 0,
          name: '去浏览',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去浏览"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text="去浏览"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去领取|领奖励"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去领取|领奖励"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去领取|领奖励"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去领取|领奖励"] <n View <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text="去完成"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text="去完成"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text="去完成"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去浏览|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去浏览|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去浏览|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去浏览|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '领任务',
          actionDelay: 2000,
          anyMatches: [
            '@[text="领任务"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text="领任务"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text="领任务"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text="领任务"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '浏览租车列表页10s',
          action: 'back',
          actionDelay: 11000,
          matches: [
            '@[vid="h5_tv_nav_back_to_home"][clickable=true] < RelativeLayout <n LinearLayout < FrameLayout <n RelativeLayout < RelativeLayout <n RelativeLayout <n FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.mpaas.mriver.integration.MriverActivityBase$SingletonActivity',
          ],
        },
        {
          key: 4,
          name: '浏览微博3篇博文任务',
          actionDelay: 2000,
          matches: [
            '[text="微博客户端"][vid="title"] < [vid="top_center_llt"] - @[vid="left_img"][clickable=true] < [vid="main_rlt"] < [vid="top_bar"] < [vid="rl_bar"]',
          ],
          activityIds: [
            'com.hellobike.bundlelibrary.web.WebActivity',
            'com.hellobike.advertbundle.webview.AdvWebActivity',
          ],
        },
        {
          preKeys: [2],
          key: 5,
          name: '邀好友狂赚奖励金',
          actionDelay: 5000,
          matches: [
            '[text=""] < @[desc="返回"][clickable=true] < RelativeLayout < LinearLayout < FrameLayout < RelativeLayout <n [vid="h5_fragment"]',
          ],
        },
        {
          key: 6,
          name: '花2分钱，得400奖励金',
          actionDelay: 5000,
          matches: [
            '@TextView < View < View <n [id="mf-app"] < WebView < WebView < [vid="web_layout"]',
            '[vid="top_center_llt"] - @[vid="left_img"][clickable=true] < [vid="main_rlt"] < [vid="top_bar"] < [vid="rl_bar"]',
          ],
          activityIds: ['com.hellobike.bundlelibrary.web.WebActivity'],
        },
        {
          key: 7,
          name: '去领取|领奖励',
          actionDelay: 2000,
          anyMatches: [
            '@[text~="去领取|领奖励"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去领取|领奖励"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="去领取|领奖励"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="去领取|领奖励"] <n View <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 11,
          name: '还有*个任务-﹀',
          matches: [
            '[text~="还有.*个任务"] < @View[clickable=true] <n [id="welfare_task"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '奖励金-做任务赚奖励金-每日领取吃饭补贴|每日领取睡觉补贴',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
      rules: [
        {
          key: 0,
          name: '领取*补贴',
          actionDelay: 2000,
          matches: [
            '[text~="领取.*补贴"] <n @View[clickable=true] < View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '恭喜您累积获得-开心收下-×',
          actionDelay: 2000,
          matches: [
            '@Image[clickable=true] - [getChild(0).text="恭喜您累积获得"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '返回-<',
          actionDelay: 2000,
          matches: [
            '[text~=".*点领.*补贴"] < View -n @[text$="back-white"][clickable=true] < View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '奖励金-做任务赚奖励金-点一点 领金币',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.hellobike.bundlelibrary.web.WebActivity'],
      rules: [
        {
          key: 0,
          name: '点一点 领金币',
          actionDelay: 2000,
          anyMatches: [
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text~="点一点.*"] - TextView < @View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text~="点一点.*"] - TextView < @View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text~="点一点.*"] <n @View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text~="点一点.*"] <n @View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="看视频"][clickable=true] -n [text="看视频赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < @View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < @View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '推荐任务-去完成',
          actionDelay: 15000,
          anyMatches: [
            '[text="立即领取"] <n @View[clickable=true] <n View < WebView < WebView < [vid="web_layout"]',
            '[text~=".*奖励金"] - [text!~="支付宝.*|.*闯关.*|轻松.*"] < @View[clickable=true] < View <n View < WebView < WebView < [vid="web_layout"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '二级广告页<',
          actionDelay: 15000,
          matches: [
            '[vid="top_center_llt"] - @[vid="left_img"][clickable=true] < [vid="main_rlt"] < [vid="top_bar"] < [vid="rl_bar"]',
          ],
        },
        {
          key: 3,
          name: '点击广告开始计时',
          actionDelay: 1000,
          action: 'clickCenter',
          matches: [
            '@[text~=".*点击.*"] <n View < View <n View < WebView < WebView < [vid="web_layout"]',
          ],
        },
        {
          key: 4,
          name: '阅读已完成，返回领取奖励',
          matches: [
            '@[text="阅读已完成，返回领取奖励"] <n View < View <n View < WebView < WebView < [vid="web_layout"]',
            'ImageButton - @ImageButton[clickable=true] <n View < WebView < WebView < [vid="web_layout"]',
          ],
          excludeMatches: [
            '@ImageButton[desc="icon-close"][clickable=true] <n View < View < View <n WebView < WebView < [vid="web_layout"]',
          ],
        },
        {
          key: 5,
          name: '打开淘宝',
          actionDelay: 2000,
          matches: [
            '[desc="icon-fingers"] - @TextView[clickable=true] < View <n View <n View < WebView < WebView < [vid="web_layout"]',
          ],
          excludeMatches: [
            '@ImageButton[clickable=true] <n View < View - TextView < View <n View < WebView < WebView < [vid="web_layout"]',
          ],
        },
        {
          key: 6,
          name: '恭喜您获得-开心收下-×',
          matches: [
            '@ImageButton[clickable=true] <n View < View - TextView < View <n View < WebView < WebView < [vid="web_layout"]',
            '@[vid="left_img"][clickable=true] < [vid="main_rlt"] < [vid="top_bar"] < [vid="rl_bar"]',
          ],
        },
        {
          key: 7,
          name: '恭喜您获得-继续领奖-×',
          matches: [
            '@ImageButton[desc="icon-close"][clickable=true] <n View < View < View <n WebView < WebView < [vid="web_layout"]',
          ],
        },
        {
          key: 8,
          name: '待领',
          matches: [
            '[text="待领"] <n @View[clickable=true] <n View <n View < WebView < WebView < [vid="web_layout"]',
          ],
          excludeMatches: [
            '@ImageButton[desc="icon-close"][clickable=true] <n View < View < View <n WebView < WebView < [vid="web_layout"]',
            '[text="立即领取"] <n @View[clickable=true] <n View < WebView < WebView < [vid="web_layout"]',
            '[text~=".*奖励金"] - [text!~="支付宝.*|.*闯关.*|轻松.*"] < @View[clickable=true] < View <n View < WebView < WebView < [vid="web_layout"]',
          ],
        },
        {
          key: 9,
          name: '返回<',
          actionDelay: 5000,
          matches: [
            '[text="推荐任务"][vid="title"] < [vid="top_center_llt"] - @[vid="left_img"][clickable=true] < [vid="main_rlt"] < [vid="top_bar"] < [vid="rl_bar"]',
          ],
          excludeMatches: [
            '@ImageButton[desc="icon-close"][clickable=true] <n View < View < View <n WebView < WebView < [vid="web_layout"]',
            '[text="立即领取"] <n @View[clickable=true] <n View < WebView < WebView < [vid="web_layout"]',
            '[text~=".*奖励金"] - [text!~="支付宝.*|.*闯关.*|轻松.*"] < @View[clickable=true] < View <n View < WebView < WebView < [vid="web_layout"]',
            '[text="待领"] <n @View[clickable=true] <n View <n View < WebView < WebView < [vid="web_layout"]',
          ],
        },
      ],
    },
    //[id="treasure_box_float"]
    {
      key: 18,
      name: '奖励金-开宝箱',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
      rules: [
        {
          key: 0,
          name: '点击领',
          actionDelay: 2000,
          matches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text="今日签到"] <n View < View[clickable=true] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 1,
          name: '看视频领',
          actionMaximum: 1,
          matches: [
            '[text~="选.*奖励金"] < @View[clickable=true] - [text="看视频领"] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 2,
          name: '请选择宝箱奖励|开启下一个宝箱-×',
          actionDelay: 5000,
          anyMatches: [
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 3,
          name: '看视频最高再领10000币',
          actionDelay: 5000,
          matches: [
            '[text="看视频最高再领10000币"] <n @View[clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < @View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < @View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 19,
      name: '奖励金-看广告翻倍',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulacore.ui.H5Activity',
        'com.hellobike.bundlelibrary.web.WebActivity',
        'com.beizi.ad.v2.activity.BeiZiNewRewardVideoActivity',
        'com.qq.e.ads.PortraitADActivity',
      ],
      rules: [
        {
          key: 0,
          name: '点击广告翻倍领',
          action: 'clickCenter',
          anyMatches: [
            '@[text="翻倍领取"] <n LinearLayout <n RelativeLayout < RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '[text="下个视频 "] < @RelativeLayout[clickable=true] <n RelativeLayout < RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '@[text="看广告赚奖励金"] <n RelativeLayout < FrameLayout <n LinearLayout < RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="点击广告翻倍领"] < LinearLayout <n FrameLayout <n FrameLayout <n LinearLayout <n FrameLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '[text="下一个视频"] < @LinearLayout[clickable=true] < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '二级广告页-×',
          matches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '半屏弹窗-×-立即下载',
          actionDelay: 6000,
          matches: [
            '[text="立即下载"] - View < @FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '领奖成功，已到账-×',
          anyMatches: [
            '@[vid="ivClose"][clickable=true] <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '@[vid="rewardV2Close"][clickable=true] <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="去浏览"][vid="btnTaskAction"] <n FrameLayout <n RelativeLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="翻倍领取"] <n LinearLayout <n RelativeLayout < RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '[text="下个视频 "] < @RelativeLayout[clickable=true] <n RelativeLayout < RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '@[text="看广告赚奖励金"] <n RelativeLayout < FrameLayout <n LinearLayout < RelativeLayout < RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="点击广告翻倍领"] < LinearLayout <n FrameLayout <n FrameLayout <n LinearLayout <n FrameLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
            '[text="下一个视频"] < @LinearLayout[clickable=true] < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout <n RelativeLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //游戏中心
    {
      key: 20,
      name: '奖励金-做任务赚奖励金-玩游戏3分钟领奖励金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
      rules: [
        {
          key: 0,
          name: '玩游戏',
          actionDelay: 2000,
          anyMatches: [
            '[text="玩游戏"] <n @View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '[text="玩游戏"] <n @View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'Image < View - Image < @View[clickable=true] < [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            'TextView[index=parent.childCount.minus(1)] - @View < View - View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text$="close_popup"][clickable=true] <n View < View <n [id="treasure_box_float"] <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|领奖励"] <n View[clickable=true] -n [text="限时薅羊毛"] < View < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text="看视频"][clickable=true] -n [text="看视频赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < @View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '[text~="领任务|去浏览|去完成|去领取|领奖励"] -n [text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] - TextView < @View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="领任务|去浏览|去完成|去领取|领奖励"] - [getChild(0).text!~="同程.*|点一点.*|花.*|.*订单|电商.*"] <n View[clickable=true] < View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text="领奖励"] <n View[clickable=true] <n View <n View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text="领奖励"] <n View[clickable=true] <n View <n View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '退出-⊙',
          action: 'back',
          actionDelay: 180000,
          matches: [
            '@[vid="float_close"] < ViewGroup <n LinearLayout < RelativeLayout < [vid="float_change_view"][clickable=true] <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.chengle.lib.game.web.WebGameActivity'],
        },
        {
          preKeys: [1],
          key: 2,
          anyMatches: [
            '@[text="不用了，退出游戏"][vid="stay_exit"][clickable=true] -n [text="尝试下这些游戏吧～"][vid="stay_title"] < LinearLayout < [id="android:id/content"]',
            '@[text="评完啦 ，退出游戏"][vid="rate_sure"][clickable=true] -n [text="快给这款游戏评个分吧～告诉其他骑行侠"][vid="rate_title"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.chengle.lib.game.web.WebGameActivity'],
        },
        {
          preKeys: [2],
          key: 3,
          name: '返回-<',
          matches: [
            'Image < @View[clickable=true] < [id="game-navbar"] < View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 4,
          name: '游戏中心-我知道了-×',
          matches: [
            '[text="TOg5u_close"] - @TextView[clickable=true] - View < View < View <n View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          key: 5,
          name: '领奖励',
          anyMatches: [
            '@[text="领奖励"] <n View[clickable=true] <n View <n View < View -n [text="做任务赚奖励金"] < View <n View <n View <n WebView < WebView < [vid="web_layout"]',
            '@[text="领奖励"] <n View[clickable=true] <n View <n View < View -n [text="做任务赚奖励金"] < View <n View <n View < View <n WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '游戏中心-热门推荐/新游速递',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '开玩',
          actionDelay: 2000,
          anyMatches: [
            '[text="开玩"] <n View <n @View[index=1][clickable=true] - [getChild(1).getChild(0).text="再玩2个热门推荐各60秒"] < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '[text="开玩"] <n View <n @View[index=2][clickable=true] -2 [getChild(1).getChild(0).text="再玩1个热门推荐60秒"] < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@View[index=0][clickable=true] < ListView < View - [getChild(1).getChild(0).text="再玩2个新游速递各60秒"] < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@View[index=1][clickable=true] <n ListView < View - [getChild(1).getChild(0).text="再玩1个新游速递60秒"] < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            'View - @TextView[clickable=true] - TextView < View < View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
        {
          preKeys: [0],
          key: 1,
          name: '退出-⊙',
          action: 'back',
          actionDelay: 60000,
          matches: [
            '@[vid="float_close"] < ViewGroup <n LinearLayout < RelativeLayout < [vid="float_change_view"][clickable=true] <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.chengle.lib.game.web.WebGameActivity'],
        },
        {
          preKeys: [1],
          key: 2,
          anyMatches: [
            '@[text="不用了，退出游戏"][vid="stay_exit"][clickable=true] -n [text="尝试下这些游戏吧～"][vid="stay_title"] < LinearLayout < [id="android:id/content"]',
            '@[text="评完啦 ，退出游戏"][vid="rate_sure"][clickable=true] -n [text="快给这款游戏评个分吧～告诉其他骑行侠"][vid="rate_title"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.chengle.lib.game.web.WebGameActivity'],
        },
      ],
    },
    {
      key: 22,
      name: '游戏中心-大家都在玩',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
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
            duration: 100,
          },
          actionCd: 200,
          actionDelay: 2000,
          actionMaximum: 3,
          matches: [
            'TextView < @View < View - [id="game-navbar"] < View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text~="再玩.*个(热门推荐|新游速递).*60秒"] < View <n View < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '@[text~="任务已完成，获得.*金币，明天再来吧"] - [text="大家都在玩"] < View < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
        {
          key: 1,
          name: '开玩',
          anyMatches: [
            '[text="开玩"] <n View <n @View[index=1][clickable=true] - [getChild(1).getChild(0).text="再玩2个大家都在玩各60秒"] < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
            '[text="开玩"] <n View <n @View[index=2][clickable=true] - [getChild(1).getChild(0).text="再玩1个大家都在玩60秒"] < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
        {
          preKeys: [1],
          key: 2,
          name: '退出-⊙',
          action: 'back',
          actionDelay: 60000,
          matches: [
            '@[vid="float_close"] < ViewGroup <n LinearLayout < RelativeLayout < [vid="float_change_view"][clickable=true] <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.chengle.lib.game.web.WebGameActivity'],
        },
        {
          preKeys: [2],
          key: 3,
          anyMatches: [
            '@[text="不用了，退出游戏"][vid="stay_exit"][clickable=true] -n [text="尝试下这些游戏吧～"][vid="stay_title"] < LinearLayout < [id="android:id/content"]',
            '@[text="评完啦 ，退出游戏"][vid="rate_sure"][clickable=true] -n [text="快给这款游戏评个分吧～告诉其他骑行侠"][vid="rate_title"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.chengle.lib.game.web.WebGameActivity'],
        },
      ],
    },
    {
      key: 23,
      name: '游戏中心-签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[text="一键领取"][clickable=true] < View <n View <n View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
          excludeMatches: [
            '@[text~="再玩.*个(热门推荐|新游速递|大家都在玩).*60秒"] < View <n View < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          actionDelay: 1000,
          matches: [
            '[text="签到"] <n @View[clickable=true] <n View <n View < View <n View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          actionDelay: 1000,
          matches: [
            '@[text="好的"] <n View[clickable=true] < View < View <n View < View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          actionDelay: 5000,
          matches: [
            'View - @TextView[clickable=true] - TextView < View < View < View <n View <n View < View < WebView < WebView <n FrameLayout < [vid="h5_pc_container"]',
          ],
        },
      ],
    },
    //看视频-com.alipay.mobile.nebulacore.ui.H5Activity
    //看视频-com.hellobike.homepage.dialog.welfare.flow.RewardProxyActivity
    {
      key: 30,
      name: '看视频-×hellobike',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.alipay.mobile.nebulacore.ui.H5Activity',
        'com.hellobike.homepage.dialog.welfare.flow.RewardProxyActivity',
      ],
      rules: [
        {
          key: 0,
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.beizi.ad.v2.activity.BeiZiLandingPageActivity
    //看视频-com.beizi.ad.v2.activity.BeiZiNewRewardVideoActivity
    {
      key: 40,
      name: '看视频-关闭',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.beizi.ad.v2.activity.BeiZiLandingPageActivity',
        'com.beizi.ad.v2.activity.BeiZiNewRewardVideoActivity',
      ],
      rules: [
        {
          key: 0,
          name: '观看*秒广告领取奖励/*秒后可领取奖励',
          actionDelay: 1000,
          actionMaximum: 1,
          matches: [
            '@[text~="提前领奖|继续领奖"] <n LinearLayout <n LinearLayout < LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '二级广告页-<',
          actionDelay: 6000,
          matches: [
            '@ImageView[vid="lp_close_iv"][width=height][clickable=true] < LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '残忍离开',
          actionDelay: 5000,
          matches: [
            '@[text="残忍离开"][clickable=true] <n LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '关闭广告',
          actionDelay: 2000,
          matches: [
            '@[text="关闭广告"][clickable=true] <n LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '关闭',
          actionDelay: 2000,
          anyMatches: [
            '@[text="已经获得奖励 ｜ 关闭"][clickable=true] <n RelativeLayout < [id="android:id/content"]',
            '@TextView[text~="(立即领取 ｜ 关闭广告)|(已经获得奖励 ｜ 关闭)"][clickable=true] < LinearLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="观看.*秒广告领取奖励"][clickable=true] < LinearLayout <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
            '@[text="关闭广告"][clickable=true] <n LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.qq.e.ads.PortraitADActivity
    {
      key: 50,
      name: '看视频-微信-×',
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
          name: '拿奖励',
          matches: [
            '@[text~=".*微信.*(看|玩).*"][index=parent.childCount.minus(1)] <n FrameLayout <n LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'FrameLayout - @ImageView < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得奖励-×',
          actionDelay: 2000,
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'FrameLayout - @[text~=".*拿奖励"] - TextView < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 51,
      name: '看视频-微信-阅读小说 可获得奖励',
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
          name: '或向下滑动继续试读',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 1000,
          },
          actionCd: 1000,
          matches: [
            '[text="或向下滑动继续试读"] <n LinearLayout <n FrameLayout < @RecyclerView <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="继续体验.*秒得奖励"] < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '继续体验*秒得奖励',
          matches: [
            '@[text="继续体验.*秒得奖励"] < LinearLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '恭喜已经获得奖励！-×',
          actionDelay: 2000,
          matches: [
            '@[text="恭喜已经获得奖励！"] < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="可获得奖励"] - [text="阅读小说"] < @LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 52,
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
          name: '奖励将于*秒后发放',
          anyMatches: [
            '[text~=".*更快拿奖"] < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*提前拿奖"] <n LinearLayout < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '残忍离开|放弃福利',
          anyMatches: [
            '@[text="残忍离开"] <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="放弃福利"] < @FrameLayout <n LinearLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '*秒后点击广告*，即可*得奖*',
          matches: [
            '@[text~="点击广告.*奖励"] < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*秒后点击广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '*体验*秒，即可获得奖励',
          matches: [
            '@[text="点击打开或下载第三方应用"] <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '二级广告页-×',
          actionDelay: 5000,
          anyMatches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            'View - ProgressBar - @ImageView[clickable=true] - TextView < FrameLayout < LinearLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '恭喜获得奖励-×',
          actionDelay: 2000,
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text^="奖励将于"] < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*体验.*秒，即可获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*点击广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~="立即安装|立即体验|去微信看看"] <n @FrameLayout <n * <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '滑动/点击了解更多|扭动/点击*|点击下载或打开第三方应用-×',
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~=".*更快拿奖"] < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*提前拿奖"] <n LinearLayout < @FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~="立即安装|立即体验|去微信看看"] <n @FrameLayout <n * <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '立即安装|立即体验|去微信看看|扭动/点击*-×',
          actionDelay: 2000,
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '二级广告页-×-打开小程序',
          matches: [
            'View - @ImageView[clickable=true] - TextView[text="打开小程序"] < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 9,
          name: '确认要离开吗？-抓住奖励机会',
          matches: [
            '@[text="抓住奖励机会"][clickable=true] <n LinearLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 10,
          name: '浏览页面*秒后即可获得奖励',
          actionDelay: 2000,
          matches: [
            '@[text="恭喜获得奖励！"] < LinearLayout <n LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            '@ImageView[width=height][index=parent.childCount.minus(1)][clickable=true] <n LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="秒后即可获得奖励"] - [text~="[0-9]+"] - [text="浏览页面"] < @LinearLayout <n LinearLayout < RelativeLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 11,
          name: '半屏广告',
          matches: [
            '@ImageView[width=height][index=parent.childCount.minus(1)] < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.sigmob.sdk.base.common.PortraitAdActivity
    {
      key: 60,
      name: '看视频-广告-sigmob',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          name: '二级广告页-×-快应用',
          actionDelay: 5000,
          matches: [
            'TextView - ImageView[width=height][clickable=true] < RelativeLayout < [id="android:id/action_bar"]',
          ],
          activityIds: ['com.sigmob.sdk.base.common.PortraitAdActivity'],
        },
      ],
    },
    //看视频-com.windmill.sdk.widget.InterstitialView_401200*
    {
      key: 70,
      name: '看视频-广告-关闭',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[text="关闭"][vid="tobid_interstitial_skip_text"] < @[vid="tobid_interstitial_skip_ll"][clickable=true]',
          ],
          activityIds: ['com.windmill.sdk.widget.InterstitialView_401200'],
        },
      ],
    },
    //首页功能类
    {
      key: 400,
      name: '协议与规则-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="agree"][clickable=true] -n [text="协议与规则"] < ViewGroup <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 401,
      name: '哈啰协议更新提醒-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][clickable=true] <n LinearLayout < FrameLayout -n FrameLayout > [text="哈啰协议更新提醒"]',
          ],
          activityIds: ['com.hellobike.atlas.business.portal.PortalActivity'],
        },
      ],
    },
    {
      key: 402,
      name: '哈啰还不知道您在哪里-暂不开启',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="暂不开启"][vid="sign_out_tv"][clickable=true] -n [text="哈啰还不知道您在哪里"][vid="title_tv"] < ViewGroup < LinearLayout < LinearLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 403,
      name: '请授权以下权限-稍后再说',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="稍后再说"][clickable=true] < LinearLayout < ScrollView -n LinearLayout > LinearLayout > [text="请授权以下权限"][vid="alertTitle"]',
          ],
        },
      ],
    },
    {
      key: 404,
      name: '开启消息通知-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < FrameLayout -n FrameLayout > [text="开启消息通知"]',
          ],
        },
      ],
    },
    {
      key: 405,
      name: '新版本抢先体验-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '[text="新版本抢先体验"] < LinearLayout < FrameLayout -  @ImageView[width=height][clickable=true] <n RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 498,
      name: '广告-奖励金-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            'View[clickable=true] > View > Image[text~="[0-9a-z]{32}"] + @TextView[clickable=true]',
          ],
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    {
      key: 499,
      name: '广告-游戏中心-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[text="游戏中心"] >n [text="1331192856345702400"] + @[text="NeuBVlqVn9Ix3bCeUqHdW"]',
          ],
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    //首页广告类
    {
      key: 500,
      name: '首页广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          anyMatches: [
            '[vid="view_bottom_logo"] >n @[text="跳过"]',
            '@[text~="跳过 [0-9]"][vid="tv_skip"][clickable=true] < [vid="on_skip_view"]',
          ],
          activityIds: ['com.hellobike.atlas.business.portal.PortalActivity'],
        },
      ],
    },
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[vid="actionDialogClose"][clickable=true] <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.hellobike.atlas.business.portal.PortalActivity'],
        },
      ],
    },
    {
      key: 502,
      name: '弹窗提醒-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          name: '扫一扫搬到这里啦~-×',
          matches: [
            '[vid="homeTabScanGuideImg"] - @[vid="homeTabScanGuideCloseBtn"][clickable=true] < ViewGroup <n FrameLayout < FrameLayout < LinearLayout < LinearLayout <n FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.hellobike.atlas.business.portal.PortalActivity'],
        },
      ],
    },
  ],
});
