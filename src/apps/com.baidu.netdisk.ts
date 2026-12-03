import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.baidu.netdisk',
  name: '百度网盘',
  groups: [
    {
      key: 0,
      name: '提现-立即提现-完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          excludeMatches: [
            '[text="立即提现"] + [getChild(0).text="请稍候..."]',
          ],
          matches: ['[text="可提现金额"] + @[text="立即提现"][clickable=true]'],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '@[text="完成"][clickable=true] -n [text="已提交申请"] < View < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '提现-提现至支付宝-20元',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '[getChild(0).text="08点明日开抢"&&getChild(1).text="08:00:00"] -n * > @[text="我的红包(元)"][clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n @[text="¥20"][clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n @[text="¥20"] +n @TextView[clickable=true] + [text="推荐商品"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n * @[text="获取验证码"][clickable=true]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '提现-提现至支付宝-10元',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '[getChild(0).text="08点明日开抢"&&getChild(1).text="08:00:00"] -n * > @[text="我的红包(元)"][clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n @[text="¥10"][clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n @[text="¥10"] +n @TextView[clickable=true] + [text="推荐商品"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n * @[text="获取验证码"][clickable=true]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '提现-提现至支付宝-3元',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '[getChild(0).text="08点明日开抢"&&getChild(1).text="08:00:00"] -n * > @[text="我的红包(元)"][clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n @[text="¥3"][clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n @[text="¥3"] +n @TextView[clickable=true] + [text="推荐商品"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[getChild(1).getChild(1).text="提现"] +n * @[text="获取验证码"][clickable=true]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '兑换商城-兑换-10元现金红包',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 200,
          matches: [
            '[getChild(0).text="08点即将开抢"&&getChild(1).text="00:00:00"] +n * @View[clickable=true] > [text="10元现金红包"] +n [text=" 兑换"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(0).getChild(0).text="2000金币"] + [text="立即兑换"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="10元现金红包"] + @View[clickable=true] > [text="兑换并使用"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[text="确认兑换"] +n View >n @View[clickable=true] > [text="发送验证码"]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '兑换商城-兑换-1元现金红包',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 200,
          matches: [
            '[getChild(0).text="08点即将开抢"&&getChild(1).text="00:00:00"] +n * @View[clickable=true] > [text="1元现金红包"] +n [text=" 兑换"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(0).getChild(0).text="200金币"] + [text="立即兑换"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="1元现金红包"] + @View[clickable=true] > [text="兑换并使用"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[text="确认兑换"] +n View >n @View[clickable=true] > [text="发送验证码"]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '兑换商城-兑换-5元京东卡-999金币',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 200,
          matches: [
            '[getChild(0).text="08点即将开抢"&&getChild(1).text="00:00:00"] +n * @[id="recoItem1721908159"][clickable=true] > [text="8点开抢"] + [text="5元京东卡"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(0).getChild(0).text="999金币"] + [text="立即兑换"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="5元京东卡"] + @View[clickable=true] > [text="兑换并使用"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[text="确认兑换"] +n View >n @View[clickable=true] > [text="发送验证码"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '兑换商城-兑换-5元京东卡-99金币',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 200,
          anyMatches: [
            '[getChild(0).text="08点即将开抢"&&getChild(1).text="00:00:00"] +n * @View[clickable=true] > [text="5元京东卡"] +n [text=" 兑换"]',
            '[getChild(0).text="08点即将开抢"&&getChild(1).text="00:00:00"] +n * @[id="recoItem1785406918"][clickable=true] > [text="会员可兑"] + [text="5元京东卡"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(0).getChild(0).text="99金币"] + [text="立即兑换"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="5元京东卡"] + @View[clickable=true] > [text="兑换并使用"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[text="确认兑换"] +n View >n @View[clickable=true] > [text="发送验证码"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '兑换商城-兑换-5元京东卡-10金币',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 60000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          key: 0,
          actionDelay: 200,
          anyMatches: [
            '[getChild(0).text="18点即将开抢"&&getChild(1).text="00:00:00"] +n * @View[clickable=true] > [text="5元京东卡"] +n [text=" 兑换"]',
            '[getChild(0).text="18点即将开抢"&&getChild(1).text="00:00:00"] +n * @[id="recoItem1721907899"][clickable=true] > [text="18点秒杀"] + [text="5元京东卡"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(0).getChild(0).text="10金币"] + [text="立即兑换"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="5元京东卡"] + @View[clickable=true] > [text="兑换并使用"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '[text="确认兑换"] +n View >n @View[clickable=true] > [text="发送验证码"]',
          ],
        },
      ],
    },
    //看视频-com.baidu.mobads.sdk.api.MobRewardVideoActivity
    {
      key: 19,
      name: '看视频-跳过-去体验*秒可立即领奖bms',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.baidu.mobads.sdk.api.MobRewardVideoActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '[text="跳过"] +n * @RelativeLayout[clickable=true] > [text="我要加速领奖"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="跳过"][clickable=true] - RelativeLayout > RelativeLayout > [text="已领取奖励"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '@ImageView[clickable=true] - RelativeLayout > RelativeLayout > [text="已领取奖励"]',
          ],
        },
      ],
    },
    //看视频-com.byazt.gd.Stub_Standard_Portrait_Activity
    {
      key: 20,
      name: '看视频-跳过',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.byazt.ff.Stub_Standard_Portrait_Activity',
        'com.byazt.ff.Stub_Standard_Activity',
        'com.bytedance.sdk.openadsdk.core.component.reward.activity.TTRewardVideoActivity',
        'com.bytedance.sdk.openadsdk.core.activity.base.TTWebPageActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去体验*秒可立即领奖',
          matches: [
            'TextView < @View -n [text!~="恭喜提前获得奖励"] < View < View <n View < View < View < View <n View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '再逛*秒后可领奖',
          matches: [
            'TextView[text~="可提前.*秒领奖"] <n @View -n [text!~="恭喜获得奖励"] < View < View < View < View <n [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '二级广告页',
          actionDelay: 15000,
          anyMatches: [
            'View - @ImageView[width=height][clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            '[text="反馈"] - TextView - @ImageView[width=height][clickable=true] - ImageView < RelativeLayout < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '弹窗广告-×',
          matches: [
            '@Image < View <n View < View < View < View < View <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          matches: [
            '@[text="我知道了"] <n View < View <n [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '下滑',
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
          actionCd: 3000,
          anyMatches: [
            '@[id="_scrollView"][childCount>1] <n [id="app"] < [id="root"] + [getChild(0).text="需要下滑浏览更多才能领取奖励哦"] <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
            '[text~=".*:.*"] <n View - @View <n [id="app"] < [id="root"] + [text="需要下滑浏览更多才能领取奖励哦"] <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '下滑-立即打开',
          matches: [
            'TextView < @View <n View <n View <n View < [id="_scrollView"][childCount=1] <n [id="app"] < [id="root"] + [getChild(0).text="需要下滑浏览更多才能领取奖励哦"] <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '跳过',
          matches: [
            '@[text$="跳过"] -n [text="奖励已领取"] < View <n View < View <n View < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '返回<',
          anyMatches: [
            '@RelativeLayout[clickable=true] < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            'View - @[text="svg%3e"] < View <n View < [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="再逛.*秒后可领奖"] <n View < [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            '[text~=".*:.*"] <n View - @View <n [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.bytedance.sdk.openadsdk.core.component.reward.activity.TTRewardVideoActivity
    {
      key: 40,
      name: '看视频-下滑-<',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.byazt.dg.Stub_Standard_Portrait_Activity',
        'com.bytedance.sdk.openadsdk.core.component.reward.activity.TTRewardVideoActivity',
      ],
      rules: [
        {
          key: 1,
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
          actionCd: 3000,
          matches: [
            '[text~=".*:.*"] <n View - @View <n [id="app"] < [id="root"] + [text="需要下滑浏览更多才能领取奖励哦"] <n WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="我知道了"] <n View < View <n [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          matches: [
            'View - @[text="svg%3e"] < View <n View < [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~=".*:.*"] <n View - @View <n [id="app"] < [id="root"] < WebView < WebView < FrameLayout < FrameLayout < LinearLayout < FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '看视频-下滑-已发放-*秒',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.byazt.gd.Stub_Standard_Portrait_Activity'],
      rules: [
        {
          key: 0,
          anyMatches: [
            '@[text="icon-close.e3e3211b"] -n [getChild(0).text="限时领取"]', //恭喜获得优惠券
            '@[getChild(0).text="1301a2d542c5e480"] < * + [text="倒计时后将放弃优惠券"]',
            '@[getChild(0).text="7b144c81c2cb181f"] -n [getChild(0).text="限时领取"]', //恭喜获得奖励-恭喜获得*元红包
          ],
        },
        {
          key: 1,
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
          matches: [
            '[text="需要下滑浏览更多才能领取奖励哦"] - [id="root"] > @[id="app"]',
          ],
        },
        {
          key: 2,
          anyMatches: [
            '@[text="svg%3e"] <<n * +n * [text="已发放"]',
            '@RelativeLayout[clickable=true] <<n * + * [text="已发放"]',
            '[id="root"] > [id="app"] >n @[text="svg%3e"] +n [text="搜索"]',
            '[id="root"] > [id="app"] > [id="home-scroll-container"][index=parent.childCount.minus(1)] - View > View > @[text="svg%3e"]',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '看视频-礼包-跳过-*s后可领取奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.byazt.gd.Stub_Standard_Portrait_Activity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="立即体"] <<n * - * [text="跳过"] < * -n * ImageView + [text~="[0-9]+s后可领取奖励"]',
            //'@[text="立即体验"] <<n * - * [text="跳过"] < * -n * ImageView + [text~="[0-9]+s后可领取奖励"]',
          ],
        },
        {
          key: 1,
          anyMatches: [
            'ImageView < @LinearLayout[clickable=true] -n LinearLayout > [text="领取成功"]',
            'TextView[text="跳过"] < @LinearLayout[clickable=true] -n LinearLayout > [text="领取成功"]',
          ],
        },
      ],
    },
    {
      key: 28,
      name: '看视频-跳过-*秒',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          matches: [
            '[text~="试玩[0-9]+秒获得奖励|看[0-9]+秒/安装应用立即领奖"] +n @[text="跳过"]',
          ],
          activityIds: ['com.byazt.ff.Stub_Standard_Portrait_Activity'],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[desc="button_container"] > [text="继续试玩"] + @[text="残忍离开"][clickable=true]',
          ],
          activityIds: ['com.byazt.ff.Stub_Standard_Portrait_Activity'],
        },
      ],
    },
    //看视频-com.byazt.ff.Stub_Standard_Portrait_Activity
    {
      key: 30,
      name: '看视频-广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: ['@Image < [id="694d63"] < [id="ef6da1"]'],
          activityIds: ['com.byazt.ff.Stub_Standard_Portrait_Activity'],
        },
      ],
    },
    //看视频-com.kwad.sdk.api.proxy.app.AdWebViewActivity
    //看视频-com.kwad.sdk.api.proxy.app.FeedDownloadActivity
    //看视频-com.kwad.sdk.api.proxy.app.KsRewardVideoActivity
    //看视频-com.kwad.sdk.api.proxy.app.KSRewardLandScapeVideoActivity
    {
      key: 50,
      name: '看视频-跳过-礼包-kwad',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.kwad.sdk.api.proxy.app.AdWebViewActivity',
        'com.kwad.sdk.api.proxy.app.FeedDownloadActivity',
        'com.kwad.sdk.api.proxy.app.KsRewardVideoActivity',
        'com.kwad.sdk.api.proxy.app.KSRewardLandScapeVideoActivity',
      ],
      rules: [
        {
          key: 0,
          name: '*|*秒后可领取奖励|看*秒可直接拿奖励',
          anyMatches: [
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            'ImageView < @[desc="gift_box"][clickable=true] < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[desc~=".*easy-playable_scene.*_actionBtn"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '点击灯笼领券|点击领取“天选福袋|恭喜获得天选福利',
          anyMatches: [
            '@[desc="sky_lantern_main"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[desc~=".*easy-playable_scene.*_iconView"][clickable=true] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[desc~=".*easy-playable_scene.*_actionBtn"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '立即打开|上滑有惊喜',
          actionDelay: 3000,
          anyMatches: [
            '@ViewGroup[clickable=true] <n [desc="action_button"] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            'TextView < [desc="action_button"] < @[desc^="button"][clickable=true] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '[text="滑"] - [text="上"] < ViewGroup <n ViewGroup - @[desc^="button"][clickable=true] < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text~=".*免看.*广告|点击下载.*|点击跳转.*|.*拿奖励.*|.*再试一次.*"][clickable=true] <n ViewGroup <n ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '再看*秒，即可获得奖励',
          matches: [
            '@[text="留下看看"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '跳过',
          actionDelay: 2000,
          anyMatches: [
            '@[text="跳过"][clickable=true] < ViewGroup < [desc="skip_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] < ViewGroup < [desc="skip_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] < ViewGroup < [desc="skip_button"] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒后可领取奖励|看.*秒可直接拿奖励"] <n ViewGroup[clickable=true] < ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout <n [id="android:id/content"]',
            '@[text~="[0-9]+"] < ViewGroup + [desc="sound_button"] <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text~="[0-9]+"] < ViewGroup + [desc="sound_button"] <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text~="[0-9]+"] < ViewGroup + [desc="sound_button"] <n ViewGroup < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="留下看看"][clickable=true] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            '@[text="残忍离开"][clickable=true] < LinearLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[text="坚持退出"][clickable=true] < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '×-立即获取|免费获取',
          actionDelay: 2000,
          anyMatches: [
            'ImageView < ViewGroup < @ViewGroup[clickable=true] < [desc="close_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            'ImageView < ViewGroup < @ViewGroup[clickable=true] < [desc="close_button"] <n ViewGroup <n ViewGroup < ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
            'ImageView < ViewGroup < @ViewGroup[clickable=true] < [desc="close_button"] <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '二级广告页-< ×',
          matches: [
            'TextView - @ImageView[width=height][id$="close"][clickable=true] - ImageView[id$="back"] < RelativeLayout < LinearLayout < RelativeLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '残忍离开',
          matches: [
            '@[text="残忍离开"][clickable=true] < LinearLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '坚持退出',
          matches: [
            '@[text="坚持退出"][clickable=true] < ViewGroup <n ViewGroup <n ViewGroup < ViewGroup < ViewGroup < ViewGroup < ViewGroup < FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-com.qq.e.ads.PortraitADActivity-微信
    {
      key: 60,
      name: '看视频-×-微信',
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
            'FrameLayout - @ImageView < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]', //恭喜获得奖励
          ],
        },
        {
          key: 1,
          name: '恭喜获得奖励-×',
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
      key: 61,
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
      key: 62,
      name: '看视频-×-qq',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.qq.e.ads.PortraitADActivity',
        'com.qq.e.ads.ADActivity',
        '.advertise.ui.SplashAdActivity',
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
          actionDelay: 1000,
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
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '二级广告页-×打开小程序',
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
          name: '*已安装完成，是否立即打开？-取消',
          actionDelay: 1000,
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView - * [text$="已安装完成，是否立即打开？"]',
          ],
          activityIds: ['com.qq.e.ads.DialogActivity'],
        },
      ],
    },
    //看视频-.platform.business.incentive.advertise.ui.AdvertiseActivity
    {
      key: 100,
      name: '看视频-关闭广告',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: ['@[text="关闭广告"][vid="btn_close"]'],
          activityIds: [
            '.platform.business.incentive.advertise.ui.AdvertiseActivity',
          ],
        },
      ],
    },
    //任务中心-.ui.cloudp2p.RichMediaActivity
    //25.09.28-25.12.26 任务中心 90天/轮
    //每日签到
    {
      key: 200,
      name: '任务中心-每日签到',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 0,
          name: '领签到奖',
          matches: [
            '[text="领签到奖"] <n @View[clickable=true] <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          name: '看视频积分翻倍',
          anyMatches: [
            '@Image[text="new-sign-pop-btn-double"][clickable=false] <n View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '@ImageButton[text="new-sign-pop-btn-double"][clickable=true] <n View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text="点击领取"][clickable=false] < View <n View <n View <n View < View < View <n View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 2,
          name: '今日积分已翻倍',
          anyMatches: [
            '@Image[text="c"][clickable=false] < View +n [text="new-sign-pop-btn-double-suc"] <n View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '@ImageButton[text="c"][clickable=true] < View +n [text="new-sign-pop-btn-double-suc"] <n View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 3,
          name: '点击领取',
          matches: [
            '@[text="点击领取"][clickable=false] < View <n View <n View <n View < View < View <n View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 4,
          name: '恭喜获得-我知道了-×',
          matches: [
            '@TextView[clickable=false] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      key: 201,
      name: '任务中心-开宝箱',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 0,
          matches: [
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '[text="领签到奖"] <n @View[clickable=true] <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '@ImageButton[text="c"][clickable=true] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          actionDelay: 1000,
          matches: [
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@ImageButton[text="c"][clickable=true] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="reward-pop-title"] + @TextView[clickable=true] +n TextView[index=parent.childCount.minus(1)]', //恭喜获得
          ],
        },
      ],
    },
    //积分领好礼
    {
      key: 202,
      name: '积分领好礼-领取',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 0,
          name: '领取',
          matches: [
            '[getChild(1).text="金币兑换 "] +n * @[text="领取"][clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '恭喜获得-知道了-×',
          matches: [
            '[text="reward-pop-title"] + @TextView[clickable=true] +n TextView[index=parent.childCount.minus(1)]',
          ],
        },
        {
          key: 2,
          actionDelay: 2000,
          matches: [
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //做任务赚积分
    //每日打卡领好礼
    {
      key: 203,
      name: '每日打卡领好礼-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 0,
          name: '恭喜解锁-彩蛋打卡玩法-我要开启打卡',
          matches: [
            '@TextView[index=parent.childCount.minus(1)][clickable=true] < View < View < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 203,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] <n View <n View -n [text="每日打卡领好礼"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //成长值任务
    {
      key: 204,
      name: '成长值任务-会员频道',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 5000,
          matches: [
            '@TextView[text=""][clickable=true] <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n TextView < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          name: '会员等级体系新升级-×',
          matches: ['@TextView[clickable=true] -2 [text="会员等级体系新升级"]'],
        },
      ],
    },
    {
      key: 205,
      name: '成长值任务-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 205,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -8 [text~="去看看.*|每日答题|做广告任务"] -n [getChild(0).getChild(0).text="任务中心"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text="是"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
            '@[text~="我知道了|开心收下"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -8 TextView -n [getChild(0).getChild(0).text="任务中心"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [205],
          key: 11,
          name: '领取奖励/任务已完成 点击去领奖',
          anyMatches: [
            'View > View[clickable=true] > TextView + @ImageButton[clickable=true]', //领取奖励-去看看会员福利日-去看看开学季特惠
            'View > View > @ImageButton[clickable=true] + TextView + ImageButton', //任务已完成 点击去领奖-去看看会员福利日
          ],
        },
        {
          key: 12,
          name: '领取',
          actionDelay: 2000,
          matches: [
            '@[text="领取"][clickable=true] -8 TextView -n [getChild(0).getChild(0).text="任务中心"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text~="我知道了|开心收下"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 13,
          name: '点击领取',
          matches: [
            '@[text="点击领取"][clickable=true] < View <n View <n View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text~="领取|去完成"][clickable=true] -8 [text~="去看看.*|每日答题|做广告任务"] -n [getChild(0).getChild(0).text="任务中心"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [13],
          key: 14,
          name: '恭喜获得-我知道了-×',
          matches: [
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 15,
          actionDelay: 5000,
          matches: [
            '[text="任务中心"] < @View[clickable=true] < View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text~="领取|去完成"][clickable=true] -8 [text~="去看看.*|每日答题|做广告任务"] -n [getChild(0).getChild(0).text="任务中心"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
            '@[text="点击领取"][clickable=true] < View <n View <n View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [205],
      key: 206,
      name: '成长值任务-去完成-每日答题',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          preKeys: [205],
          key: 0,
          matches: [
            '@[text="是"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '@[text="开心收下"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //会员福利日
    {
      key: 207,
      name: '会员福利日-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '[id="task-list"] > View > [text="renwu"] +n View >n [getChild(1).text!~="购买SVIP年卡"] > @View[clickable=true] > [text$="quwancbg"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          anyMatches: [
            '@View[clickable=true] > TextView + [text="已完成点击领奖"]',
            '@View[clickable=true] > [getChild(0).text="task-close"] + ImageButton[text="done"][clickable=true]',
          ],
        },
        {
          key: 2,
          excludeMatches: [
            '[id="task-list"] > View > [text="renwu"] +n View >n [getChild(1).text!~="购买SVIP年卡"] > @View[clickable=true] > [text$="quwancbg"]',
          ],
          matches: [
            '[id="task-list"] > View > [text="renwu"] + @View[clickable=true] > Image',
          ],
        },
        {
          preKeys: [2, 4],
          key: 3,
          matches: ['View > @View[clickable=true] > [text="lijichoujiang"]'],
        },
        {
          preKeys: [3],
          key: 4,
          matches: [
            '@View[clickable=true] - View > ImageButton[clickable=true]',
          ],
        },
      ],
    },
    {
      key: 208,
      name: '已安装完成，是否立即打开-取消',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView -n * [id="android:id/message"]',
          ],
          activityIds: ['null'],
        },
      ],
    },
    {
      key: 209,
      name: '任务中心-刷新',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="刷新"][vid="btn_refresh"][clickable=true] <n [vid="empty_layout"] < [vid="empty_view"] - [vid="content_webview"]',
          ],
          activityIds: [
            '.ui.cloudp2p.RichMediaActivity',
            '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
          ],
        },
      ],
    },
    //日常任务
    {
      key: 210,
      name: '日常任务-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 210,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~="观看.*|邀请.*|.*图文.*"] -n [text="日常任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '[text="领签到奖"] <n @View[clickable=true] <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '@ImageButton[text="c"][clickable=true] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="reward-pop-title"] + @TextView[clickable=true] +n TextView[index=parent.childCount.minus(1)]',
            '[getChild(1).text="金币兑换 "] +n * @[text="领取"][clickable=true]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="close"] < @View[clickable=true] < View < View <n WebView < WebView < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [210],
          key: 1,
          name: '领取奖励/任务已完成 点击去领奖',
          anyMatches: [
            'View > View[getChild(0).text="task-close"] + @[text="lingqujiangli"][clickable=true]',
            'View > View[clickable=true] > TextView + @ImageButton[clickable=true]',
            'View > View > @ImageButton[clickable=true] + TextView + ImageButton',
            'View > View > @[text="lingqujiangli"][clickable=true] + TextView + ImageButton',
            'View > [getChild(0).text="task-close"] + @[getChild(0).text="lingqujiangli"][clickable=true]',
            'TextView - @ImageButton[clickable=true] < View <n [id="app"] < WebView < * < [vid="content_webview"]', //去玩游戏赢SVIP
            '[desc="close"] - @[getChild(0).text="wenzihou"][clickable=true] < View < View - [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 2,
          name: '体验一刻相册',
          matches: [
            '[text="福利来袭X-永久无限空间限时抢"][vid="middle_title_text"] -n @[vid="left_button"][clickable=true] < [vid="title_bar_root_view"]',
          ],
        },
        {
          key: 3,
          name: '去登陆网盘pc端',
          matches: [
            '@TextView[clickable=true] - TextView < View -n [getChild(0).text="close"] < View < View <n WebView < WebView < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [300],
      key: 211,
      name: '日常任务-去完成-图文广告',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 211,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text~=".*图文.*"] -n [text="日常任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~="观看.*|邀请.*|.*图文.*"] -n [text="日常任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="reward-pop-title"] + @TextView[clickable=true] +n TextView[index=parent.childCount.minus(1)]',
            '[getChild(1).text="金币兑换 "] +n * @[text="领取"][clickable=true]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="close"] < @View[clickable=true] < View < View <n WebView < WebView < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [300],
          key: 0,
          name: '支付宝点图文/广告',
          matches: [
            '[text^="支付宝点"][vid="middle_title_text"] -n @[vid="left_button"][clickable=true] < [vid="title_bar_root_view"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [210],
      key: 212,
      name: '日常任务-去玩游戏合成3次',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          preKeys: [210],
          key: 0,
          name: '允许授权',
          matches: [
            '@[text="允许授权"][clickable=true] -n TextView < * <n * <n * < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [0, 1, 210],
          key: 1,
          name: '已完成去领奖',
          position: {
            left: 'width * 0.91',
            top: 'height * 0.86',
          },
          actionDelay: 30000,
          matches: [
            '@[id="GameCanvas"] < [id="Cocos2dGameContainer"] < View < View < [id="game"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      key: 213,
      name: '日常任务-观看广告视频',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text~="观看.*"] -n [text="日常任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            'ImageButton[text="c"][clickable=true] < View + Image +n ImageButton[clickable=true]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="reward-pop-title"] + @TextView[clickable=true] +n TextView[index=parent.childCount.minus(1)]', //恭喜获得
            '[getChild(1).text="金币兑换 "] +n * @[text="领取"][clickable=true]',
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~="观看.*|邀请.*|.*图文.*"] -n [text="日常任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n [text="最新AI功能"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView -n [text="功能任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          activityIds: [
            '.ui.cloudp2p.RichMediaActivity',
            '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
          ],
        },
      ],
    },
    //最新AI功能
    {
      key: 220,
      name: '最新AI功能-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
      ],
      rules: [
        {
          key: 220,
          matches: [
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n [text="最新AI功能"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@ImageButton[text="c"][clickable=true] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="reward-pop-title"] + @TextView[clickable=true] +n TextView[index=parent.childCount.minus(1)]', //恭喜获得
            '[getChild(1).text="金币兑换 "] +n * @[text="领取"][clickable=true]',
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~="观看.*|邀请.*|.*图文.*"] -n [text="日常任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 221,
      name: '最新AI功能-体验AI学习服务/体验拍证件照',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          preKeys: [220],
          key: 0,
          name: '领取奖励',
          matches: [
            '[vid="tv_title"] - [vid="gif_lottie_view"] - [vid="iv_close"] < [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
          excludeMatches: [
            '[text="点击查看试卷"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"]',
            '[text^="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
          activityIds: [
            '.scan.paper.learn.LearnWebViewActivity',
            '.scan.ui.webview.ScanIdPhotoWebViewActivity',
          ],
        },
      ],
    },
    {
      scopeKeys: [220, 403, 500],
      key: 222,
      name: '最新AI功能-云一朵文件智能整理',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.MainActivity', '.aigc.ui.activity.AigcChatActivity'],
      rules: [
        {
          preKeys: [220, 403, 500],
          key: 0,
          action: 'clickCenter',
          actionDelay: 3000,
          matches: [
            '@[vid="view_anchor"] -n [text="点击勾选文件"][vid="tv_tip"] - [vid="iv_close"] < ViewGroup < FrameLayout - [vid="fl_main_container"] < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          action: 'clickCenter',
          matches: [
            '@[vid="view_anchor"] - [vid="iv_close"] -n [text="点击智能整理"][vid="tv_tip"] < ViewGroup < FrameLayout - [vid="fl_main_container"] < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [220, 403, 500],
          key: 2,
          action: 'clickCenter',
          matches: [
            '@ImageButton[clickable=true] < LinearLayout < [vid="item_right"] -n [text="Z 侏罗纪：重生"] <n RelativeLayout < RelativeLayout <n RecyclerView < FrameLayout <n [vid="root"] < FrameLayout < FrameLayout <n ViewGroup < ViewGroup < [vid="content"] <n [vid="root"] < FrameLayout < LinearLayout < FrameLayout <n [vid="content_view"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          action: 'clickCenter',
          actionDelay: 3000,
          matches: [
            '[text="智能整理"] <n @RelativeLayout[clickable=true] <n GridView <n FrameLayout < LinearLayout < LinearLayout < FrameLayout <n [vid="root"] < FrameLayout < FrameLayout <n ViewGroup < ViewGroup < [vid="content"] <n [vid="root"] < FrameLayout < LinearLayout < FrameLayout <n [vid="content_view"]',
          ],
        },
        {
          preKeys: [1, 3],
          key: 4,
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 223,
      name: '最新AI功能-体验AI笔记',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.servicepage.video.ui.VideoServiceActivity',
        '.video.VideoPlayerActivity',
      ],
      rules: [
        {
          preKeys: [220],
          key: 0,
          matches: [
            '[vid="recent_pager"] <<n * +n * [text="选视频生成ai笔记"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] -n * @RelativeLayout[clickable=true] > [vid="cover"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[getChild(1).getChild(2).text="选视频生成ai笔记"] - ImageView -n * @LinearLayout[clickable=true] > RelativeLayout > [text="笔记"][vid="view_video_content_child_tab_item_layout_text"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 224,
      name: '最新AI功能-浏览试卷中心',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.scan.paper.learn.LearnWebViewActivity'],
      rules: [
        {
          preKeys: [220],
          key: 0,
          matches: [
            '[text="点击查看试卷"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * [text="搜索试卷"] +n [index=parent.childCount.minus(1)] > @View[index=0][clickable=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '任务已完成      点击领奖',
          matches: [
            '[text="任务已完成      点击领奖"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 225,
      name: '最新AI功能-体验AI拍一拍|去水印|变清晰|消除|去手写',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ocr.OCRTakePhotoActivity',
        '.scan.ai.camera.ui.classifyscenepage.ScanAiCameraClassifySceneActivity',
      ],
      rules: [
        {
          preKeys: [220],
          key: 0,
          matches: [
            '[text="去体验"][vid="btn_ok"] <n [vid="cl_card"] - @[vid="iv_close"][clickable=true] < [vid="cl_ai_photo_studio_guide_root"] < [id="android:id/content"]',
          ],
          activityIds: ['null'],
        },
        {
          preKeys: [0, 220],
          key: 1,
          matches: [
            '[vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * @[vid="take_ai_photo_button"][clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 3,
          actionDelay: 10000,
          matches: [
            '@ImageView[clickable=true] + [desc="自动消除"] + [desc="手动消除"]',
          ],
          excludeMatches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          matches: [
            '@[desc="确认退出"][clickable=true] - [desc="再考虑下"] < * - [desc="提示"]',
          ],
        },
        {
          preKeys: [3, 4],
          key: 5,
          matches: ['@ImageView[clickable=true] +2 [desc="保存"]'],
        },
        {
          preKeys: [4, 5, 6],
          key: 6,
          action: 'back',
          matches: [
            '@ImageView[clickable=true] < LinearLayout < [vid="ocr_title_bar"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 226,
      name: '最新AI功能-体验AI照相馆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.scan.ui.aiphotostudio.AiPhotoStudioWebViewActivity'],
      rules: [
        {
          preKeys: [220],
          key: 0,
          matches: [
            '[text="点击写真模板"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * @View[text=""][clickable=true] > [text="dyr-dt"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 227,
      name: '最新AI功能-去体验错题收集',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ocr.OCRTakePhotoActivity',
        '.kmp.bridge.KmpSharedActivity',
        '.ui.localfile.selectfile.LocalImageSelectActivity',
        'com.baidu.flutter.netdisk.documentscan.OCRRectifyActivity',
        '.scan.paper.learn.LearnWebViewActivity',
      ],
      rules: [
        {
          preKeys: [220],
          key: 0,
          matches: [
            '[text="拍摄错题并录入"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * @[text="相册导入"][vid="question_collect_gallery"]',
          ],
        },
        {
          preKeys: [0, 1, 2],
          key: 1,
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.35',
            },
            duration: 1000,
          },
          actionDelay: 3000,
          matches: [
            '@[vid="image_recycler_view"] <n * [text="确定（0/99）"][vid="btn_confirm"]',
          ],
        },
        {
          preKeys: [0, 1],
          key: 2,
          anyMatches: [
            '[text~="4月25日|2025年12月27日"][vid="text_view_date"] < LinearLayout + @ViewGroup[clickable=true] <n [vid="image_recycler_view"] <n * [text="确定（0/99）"][vid="btn_confirm"]',
            '[text="已选：0/99"][vid="select_count_text"] < [vid="bottom_bar"] - [vid="fragment_container"] >n [vid="grid_item_layout"][index=1] >n @[vid="imageview_checkbox"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          anyMatches: [
            '@[text="确定（1/99）"][vid="btn_confirm"][clickable=true]',
            '@[text="完成"][vid="done_button"] - [text="已选：1/99"][vid="select_count_text"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          matches: [
            '[text="拍摄错题并录入"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * [getChild(0).getChild(0).name$="ImageView"] - [getChild(2).desc="去手写"] > @Switch[clickable=true]',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          matches: [
            '[text="拍摄错题并录入"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * ImageView + View + @ImageView[clickable=true] + ImageView',
          ],
        },
        {
          preKeys: [3],
          key: 6,
          matches: [
            '[text="拍摄错题并录入"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * View + ImageView + @ImageView[clickable=true] + ImageView',
          ],
        },
        {
          preKeys: [5, 6],
          key: 7,
          matches: [
            '[text="拍摄错题并录入"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * [desc="已选择 1 道题目"] +n @[desc="录入错题"][clickable=true]',
          ],
        },
        {
          preKeys: [7],
          key: 8,
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 228,
      name: '最新AI功能-去体验拍题解题',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ocr.OCRTakePhotoActivity',
        'com.baidu.flutter.netdisk.documentscan.OCRRectifyActivity',
      ],
      rules: [
        {
          preKeys: [220],
          key: 0,
          matches: [
            '[text="拍摄题目并解题"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * @[vid="take_photo_button"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[text="拍摄题目并解题"][vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * [desc="每次只框一题，识别更准确"] +2 @ImageView[clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [220],
      key: 229,
      name: '最新AI功能-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          preKeys: [220],
          key: 0,
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[desc="保存"] -n @ImageView[clickable=true] <<n [vid="content_scene"]',
          ],
        },
        {
          preKeys: [0, 220],
          key: 1,
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@ImageView[clickable=true] < LinearLayout < [vid="ocr_title_bar"] < [vid="ocr_title_bar_container"] < [vid="root"]',
          ],
        },
      ],
    },
    //功能任务
    {
      key: 230,
      name: '功能任务-去完成',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ui.cloudp2p.RichMediaActivity',
        '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
        '.bdreader.ui.view.NovelMainActivity',
        'org.geometerplus.android.fbreader.FBReader',
        '.playerlet.ui.ShortPlayServiceActivity',
      ],
      rules: [
        {
          key: 230,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView -n [text="功能任务"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@ImageButton[text="c"][clickable=true] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '[text="reward-pop-title"] + @TextView[clickable=true] +n TextView[index=parent.childCount.minus(1)]', //恭喜获得
            '[getChild(1).text="金币兑换 "] +n * @[text="领取"][clickable=true]',
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n [text="最新AI功能"] < View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < [id="task-system-main"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [230],
          key: 1,
          name: '浏览书城小说30s',
          matches: [
            '[vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
          excludeMatches: [
            '[text~=".*s.*"][vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
        },
        {
          preKeys: [230],
          key: 2,
          name: '去逛逛游戏频道',
          matches: [
            '@TextView[clickable=true] - TextView[clickable=true] < View <n WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@View[clickable=true] - TextView[clickable=true] < View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [230],
          key: 3,
          name: '浏览短剧30s',
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
          excludeMatches: [
            '[text~="浏览.*s短剧"][vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [230, 500],
      key: 231,
      name: '功能任务-去刷一刷首页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.MainActivity'],
      rules: [
        {
          preKeys: [230, 500],
          key: 0,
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
          matches: [
            '[text="浏览15s feed"] <n ViewGroup <n ViewGroup <n FrameLayout - * @[vid="stickyContentView"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
          excludeMatches: [
            '[text~="浏览.*s feed"][vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [230],
      key: 232,
      name: '功能任务-去体验云打印',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          preKeys: [230],
          key: 0,
          matches: [
            '[text="上传照片"] < View < @View[clickable=true] <n [id="top-banner"] < View < View <n [id="main-app"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: [
            '[text="网盘相册"] < @View[clickable=true] < ListView <n View < View < View < View <n [id="main-app"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [1, 2, 3],
          key: 2,
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.35',
            },
            duration: 1000,
          },
          actionDelay: 3000,
          matches: [
            '[text="立即上传"] < View - @View - View < View < View < View < View <n [id="main-app"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [1, 2],
          key: 3,
          matches: [
            '@View[clickable=true] - * [text="2026年06月28日 星期六"] < View < View <n View <n View <n View < View < View < View <n [id="main-app"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          matches: [
            '@[text="立即上传(1/99)"][clickable=true] < View <n View < View < View < View <n [id="main-app"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          actionDelay: 2000,
          matches: [
            '@[text="确定"][clickable=true] <n View <n View < View < View < View <n [id="main-app"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [5],
          key: 6,
          matches: [
            '[text="任务完成领奖"] - TextView < @View[clickable=true] <n [id="main-app"] < [id="app"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '温馨提示-同意',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="dialog_button_confirm"][clickable=true] <n LinearLayout -n LinearLayout > [text="温馨提示"][vid="txt_confirmdialog_title"]',
          ],
          activityIds: ['.ui.Navigate', 'null'],
        },
      ],
    },
    {
      key: 401,
      name: '开启通知-暂不开启',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[vid="dialog_close"] +n [vid="dialog_footer"] > @[text="暂不开启"][vid="dialog_button_cancel"][clickable=true] + [text="去开启"][vid="dialog_button_confirm"]',
          ],
          activityIds: ['.ui.cloudp2p.RichMediaActivity'],
        },
      ],
    },
    {
      key: 402,
      name: '开启备份-暂不开启',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 10000,
      resetMatch: 'activity',
      activityIds: ['.ui.MainActivity', '.ui.NewQuickSettingsActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="暂不开启"][vid="not_open"][clickable=true] - [text="开启安全备份"][vid="btn_text"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="暂不开启"][vid="dialog_button_cancel"][clickable=true] -n [text="是否开启照片自动备份？"][vid="content_info"]',
          ],
        },
      ],
    },
    {
      key: 403,
      name: '百度网盘更新啦-下次再说',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          key: 403,
          matches: [
            '@[text="下次再说"][vid="left_btn"][clickable=true] < [vid="bottom_layout"] -n [text="百度网盘更新啦"][vid="title_tv"]',
          ],
          activityIds: [
            '.ui.MainActivity',
            '.ui.cloudp2p.RichMediaActivity',
            '.aigc.ui.activity.AigcChatActivity',
            '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
          ],
        },
      ],
    },
    {
      key: 404,
      name: '喜欢“百度网盘”吗？-以后再说',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="以后再说"][vid="tv_left_btn"][clickable=true] -n [text="喜欢“百度网盘”吗？"][vid="tv_title"]',
          ],
          activityIds: [
            '.ui.MainActivity',
            '.ui.cloudp2p.RichMediaActivity',
            '.aigc.ui.activity.AigcChatActivity',
            '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
          ],
        },
      ],
    },
    {
      key: 405,
      name: '订阅与共享可以添加到桌面啦-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[vid="add_widget_dialog_close_container"][clickable=true] +n [text="订阅与共享可以添加到桌面啦"][vid="add_widget_dialog_main_title"]',
          ],
          activityIds: [
            '.ui.MainActivity',
            '.ui.cloudp2p.RichMediaActivity',
            '.aigc.ui.activity.AigcChatActivity',
            '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
          ],
        },
      ],
    },
    {
      key: 406,
      name: '开启推送提醒-暂不开启',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="暂不开启"][vid="dialog_button_cancel"][clickable=true] <  [vid="dialog_footer"] -n [text="开启推送提醒"][vid="title"]',
          ],
          activityIds: [
            '.ui.MainActivity',
            '.ui.cloudp2p.RichMediaActivity',
            '.aigc.ui.activity.AigcChatActivity',
            '.operation.ui.offlinepkg.coincenter.CoinCenterActivity',
          ],
        },
      ],
    },
    {
      key: 409,
      name: 'SVIP图标-立即使用',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="立即使用"][vid="use_currently"][clickable=true] -n [text="SVIP图标"] - [text="您已获得专属"][vid="svip_skin_get"]',
          ],
          activityIds: ['.ui.MainActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 500,
      name: '首页广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          key: 500,
          anyMatches: [
            '@[text="跳过"] + [text~="[0-9]+"]',
            '@FrameLayout > View + [text="跳过"]',
            '@[text*="跳过"][clickable=true] <n RelativeLayout < [vid="content"]',
            '@[text*="跳过"][vid="countdown"]',
            '@[text*="跳过"][clickable=true]',
            '[vid="fl_ad_container"] >n @View[clickable=true]',
            '@[vid="ms_skipView"] < [vid="ms_skipView_container"]',
            '@[text*="跳过"][vid="tv_skip"][clickable=true]',
            '@[text*="跳过"] <n FrameLayout < [vid="content"] < FrameLayout < LinearLayout + View',
          ],
          activityIds: [
            '.ui.Navigate',
            '.ui.MainActivity',
            '.advertise.ui.SplashAdActivity',
          ],
        },
      ],
    },
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      resetMatch: 'activity',
      rules: [
        {
          key: 501,
          matches: ['@[vid="iv_close"] + [vid="cl_content"]'],
          activityIds: ['.ui.MainActivity'],
        },
      ],
    },
  ],
});
