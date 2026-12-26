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
    //任务中心-.ui.cloudp2p.RichMediaActivity
    //25.09.28-25.12.26 任务中心 90天/轮
    //每日签到
    {
      key: 10,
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
            '[text="领签到奖"] <n @View[clickable=true] <n View < View < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          name: '看视频积分翻倍',
          matches: [
            '@[name*="Image"][text="new-sign-pop-btn-double"] <n View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text="点击领取"][clickable=false] < View <n View <n View <n View < View < View <n View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 2,
          name: '今日积分已翻倍-×',
          matches: [
            '@[name*="Image"][text="c"] < View +n [text="new-sign-pop-btn-double-suc"] <n View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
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
      key: 11,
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
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '[text="领签到奖"] <n @View[clickable=true] <n View < View < WebView < * < [vid="content_webview"]',
            '@[name*="Image"][text="c"] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          actionDelay: 1000,
          matches: [
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[name*="Image"][text="c"] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //积分领好礼
    {
      key: 12,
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
            '@[text="领取"][clickable=true] < View <n View < View <n View <n View <n View < View < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得-知道了-×',
          matches: [
            'TextView[index=parent.childCount.minus(1)] -n @TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //做任务赚积分
    //每日打卡领好礼
    {
      key: 13,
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
          key: 11,
          name: '恭喜解锁-彩蛋打卡玩法-我要开启打卡',
          matches: [
            '@TextView[index=parent.childCount.minus(1)][clickable=true] < View < View < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 13,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] <n View <n View -n [text="每日打卡领好礼"] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[name*="Image"][text="low-version-close"][clickable=true] < View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '每日打卡领好礼-去补卡',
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
          key: 11,
          name: '去补卡',
          actionDelay: 1000,
          matches: [
            '@[text="去补卡"] -n [text="每日打卡领好礼"] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 14,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -n [name*="Image"][text="low-version-close"] < View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //成长值任务
    {
      key: 15,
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
            '@TextView[text=""][clickable=true] <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n TextView < View <n View < View < WebView < * < [vid="content_webview"]',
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
      key: 16,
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
          key: 16,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -8 [text~="去看看.*|每日答题|做广告任务"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text~="是|我知道了|开心收下"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -8 TextView <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [16],
          key: 11,
          name: '领取奖励/任务已完成 点击去领奖',
          anyMatches: [
            'View > View[clickable=true] > TextView + @[name*="Image"][clickable=true]', //领取奖励-去看看会员福利日-去看看开学季特惠
            'View > View > @[name*="Image"][clickable=true] + TextView + [name*="Image"]', //任务已完成 点击去领奖-去看看会员福利日
          ],
        },
        {
          key: 12,
          name: '领取',
          actionDelay: 2000,
          matches: [
            '@[text="领取"][clickable=true] -8 TextView <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text~="开心收下|我知道了"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 13,
          name: '点击领取',
          matches: [
            '@[text="点击领取"][clickable=true] < View <n View <n View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text~="领取|去完成"][clickable=true] -8 [text~="去看看.*|每日答题|做广告任务"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 14,
          name: '恭喜获得-我知道了-×',
          matches: [
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 15,
          name: '任务中心',
          actionDelay: 5000,
          matches: [
            '[text="任务中心"] < @View[clickable=true] < View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text~="领取|去完成"][clickable=true] -8 [text~="去看看.*|每日答题|做广告任务"] <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
            '@[text="点击领取"][clickable=true] < View <n View <n View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      key: 17,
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
          key: 0,
          name: '是',
          matches: [
            '@[text="是"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          name: '开心收下|我知道了',
          matches: [
            '@[text~="开心收下|我知道了"][clickable=true] -n TextView < View <n View <n [id="task-system-growth"] < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      key: 18,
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
    {
      key: 19,
      name: '任务中心-通用',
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
          actionDelay: 2000,
          matches: [
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < View < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          key: 1,
          name: '展开可领',
          actionDelay: 2000,
          matches: [
            '@[text~="展开可领.*"][clickable=true] <n View <n View < View < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    //日常任务
    {
      key: 20,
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
          key: 20,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~=".*(观看|邀请|图文).*"] -n [text="日常任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '[text="领签到奖"] <n @View[clickable=true] <n View < View < WebView < * < [vid="content_webview"]',
            '@[name*="Image"][text="c"] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] < View <n View < View <n View <n View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < View < WebView < * < [vid="content_webview"]',
            '[text="close"] < @View[clickable=true] < View < View <n WebView < WebView < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [20],
          key: 11,
          name: '领取奖励/任务完成 点击领奖',
          action: 'back',
          anyMatches: [
            'TextView - @[name*="Image"][clickable=true] < View <n [id="app"] < WebView < * < [vid="content_webview"]', //去玩游戏赢SVIP
            '@[name*="Image"][clickable=true] - [getChild(0).text="task-close"] < View < WebView < * < [vid="content_webview"]', //任务完成 点击领奖
            '@[name*="Image"][width=height][clickable=true] - TextView[width=height] < View < View <n WebView < * < [vid="content_webview"]', //领取奖励
            '[text="lingqujiangli"] < @View[clickable=true] - [getChild(0).text="task-close"] < View <n View < WebView < * < [vid="content_webview"]', //领取奖励-去奇妙赏逛逛
            '[name*="Image"] - TextView - @[name*="Image"][clickable=true] < View < View <n View < View < View < View < WebView < * < [vid="content_webview"]', //领取奖励
            '[name*="Image"][desc="close"] - @[getChild(0).text="wenzihou"][clickable=true] < View < View - [id="app"] < WebView < * < [vid="content_webview"]', //砍树3次
          ],
        },
        {
          key: 12,
          name: '体验一刻相册',
          matches: [
            '[text="福利来袭X-永久无限空间限时抢"][vid="middle_title_text"] -n @[vid="left_button"][clickable=true] < [vid="title_bar_root_view"]',
          ],
        },
        {
          key: 13,
          name: '去登陆网盘pc端',
          matches: [
            '@TextView[clickable=true] - TextView < View -n [getChild(0).text="close"] < View < View <n WebView < WebView < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      key: 21,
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
          key: 21,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text~=".*图文.*"] -n [text="日常任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~=".*(观看|邀请|图文).*"] -n [text="日常任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] < View <n View < View <n View <n View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < View < WebView < * < [vid="content_webview"]',
            '[text="close"] < @View[clickable=true] < View < View <n WebView < WebView < [vid="content_webview"]',
          ],
        },
        {
          key: 11,
          name: '小程序浏览图文|点2次图文领奖',
          actionDelay: 3000,
          matches: [
            '[text^="支付宝点"][vid="middle_title_text"] -n @[vid="left_button"][clickable=true] < [vid="title_bar_root_view"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [20],
      key: 22,
      name: '日常任务-去玩游戏合成3次',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          preKeys: [20],
          key: 0,
          name: '允许授权',
          matches: [
            '@[text="允许授权"][clickable=true] -n TextView < * <n * <n * < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [0, 1, 20],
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
      key: 23,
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
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text~="观看.*"] -n [text="日常任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[name*="Image"][text="c"] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] < View <n View < View <n View <n View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~=".*(观看|邀请|图文).*"] -n [text="日常任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n [text="最新AI功能"] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView -n [text="功能任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < View < WebView < * < [vid="content_webview"]',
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
      key: 30,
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
          key: 30,
          matches: [
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n [text="最新AI功能"] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[name*="Image"][text="c"] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] < View <n View < View <n View <n View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="去完成"][clickable=true] -(4,5) [text="+"] - TextView[text!~=".*(观看|邀请|图文).*"] -n [text="日常任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < View < WebView < * < [vid="content_webview"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [30],
      key: 31,
      name: '最新AI功能-体验AI学习服务/体验拍证件照',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          preKeys: [30],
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
      scopeKeys: [30, 403, 500],
      key: 32,
      name: '最新AI功能-云一朵文件智能整理',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.MainActivity', '.aigc.ui.activity.AigcChatActivity'],
      rules: [
        {
          preKeys: [30, 403, 500],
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
          preKeys: [30, 403, 500],
          key: 2,
          action: 'clickCenter',
          matches: [
            '@[name*="Image"][clickable=true] < LinearLayout < [vid="item_right"] -n [text="Z 侏罗纪：重生"] <n RelativeLayout < RelativeLayout <n RecyclerView < FrameLayout <n [vid="root"] < FrameLayout < FrameLayout <n ViewGroup < ViewGroup < [vid="content"] <n [vid="root"] < FrameLayout < LinearLayout < FrameLayout <n [vid="content_view"]',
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
      scopeKeys: [30],
      key: 33,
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
          preKeys: [30],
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
      scopeKeys: [30],
      key: 34,
      name: '最新AI功能-浏览试卷中心',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.scan.paper.learn.LearnWebViewActivity'],
      rules: [
        {
          preKeys: [30],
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
      scopeKeys: [30],
      key: 35,
      name: '最新AI功能-体验AI拍一拍|去水印|变清晰|消除|去手写',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.ocr.OCRTakePhotoActivity',
        'com.baidu.flutter.netdisk.documentscan.OCRRectifyActivity',
        '.scan.ai.camera.ui.classifyscenepage.ScanAiCameraClassifySceneActivity',
      ],
      rules: [
        {
          preKeys: [30],
          key: 0,
          name: '弹窗-×-去体验',
          matches: [
            '[text="去体验"][vid="btn_ok"] <n ViewGroup - [vid="iv_close"][clickable=true] < ViewGroup < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 30],
          key: 1,
          name: '拍照',
          matches: [
            '[vid="tv_title"] <n [vid="layout_content"] <n [vid="layout_drag"] - * @[vid~="take_.*photo_button"][clickable=true]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '任务完成',
          matches: [
            '[text="任务完成"][vid="tv_title"] <n [vid="layout_content"] <n @[vid="layout_drag"][clickable=true]',
          ],
        },
      ],
    },
    {
      scopeKeys: [30],
      key: 36,
      name: '最新AI功能-体验AI照相馆',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.scan.ui.aiphotostudio.AiPhotoStudioWebViewActivity'],
      rules: [
        {
          preKeys: [30],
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
      scopeKeys: [30],
      key: 37,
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
          preKeys: [30],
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
      scopeKeys: [30],
      key: 38,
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
          preKeys: [30],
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
    //功能任务
    {
      key: 40,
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
          key: 40,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView -n [text="功能任务"] < View <n View < View < WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@[name*="Image"][text="c"] < View < View < View < View <n View <n View <n WebView < * < [vid="content_webview"]',
            '[text="+5积分"] - [text="开宝箱"] < View <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '[text~=".*后开启点我减.*分钟"] <n @View[clickable=true] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@TextView[clickable=true] - [text="reward-pop-title"] < View < View < View <n WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] < View <n View < View <n View <n View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="去完成"][clickable=true] -4 [text="+"] - TextView[text!~="去领取AI修图券"] -n [text="最新AI功能"] < View <n View < View < WebView < * < [vid="content_webview"]',
            '@[text="领取"][clickable=true] -4 [text="+"] - TextView <n View <n View < View < WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [40],
          key: 11,
          name: '浏览书城小说30s',
          matches: [
            '[vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
          excludeMatches: [
            '[text~=".*s.*"][vid="tv_title"] <n [vid="layout_content"] <n ViewGroup <n @[vid="layout_drag"][clickable=true]',
          ],
        },
        {
          preKeys: [40],
          key: 12,
          name: '去逛逛游戏频道',
          matches: [
            '@TextView[clickable=true] - TextView[clickable=true] < View <n WebView < * < [vid="content_webview"]',
          ],
          excludeMatches: [
            '@View[clickable=true] - TextView[clickable=true] < View <n WebView < * < [vid="content_webview"]',
          ],
        },
        {
          preKeys: [40],
          key: 13,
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
      scopeKeys: [40, 500],
      key: 41,
      name: '功能任务-去刷一刷首页',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.MainActivity'],
      rules: [
        {
          preKeys: [40, 500],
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
      scopeKeys: [40],
      key: 42,
      name: '功能任务-去体验云打印',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.ui.cloudp2p.RichMediaActivity'],
      rules: [
        {
          preKeys: [40],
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
    //看视频-com.baidu.mobads.sdk.api.MobRewardVideoActivity
    {
      key: 100,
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
    //看视频-com.byazt.*.Stub_Standard_Portrait_Activity
    {
      key: 110,
      name: '看视频-跳过',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.byazt.dg.Stub_Standard_Portrait_Activity',
        'com.byazt.dg.Stub_Standard_Activity',
        'com.byazt.ff.Stub_Standard_Portrait_Activity',
        'com.byazt.ff.Stub_Standard_Activity',
        'com.byazt.gd.Stub_Standard_Portrait_Activity',
        'com.byazt.gd.Stub_Standard_Activity',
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
    //看视频-com.kwad.sdk.api.proxy.app.*
    {
      key: 120,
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
    //看视频-com.qq.e.ads.PortraitADActivity
    {
      key: 130,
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
            'FrameLayout - @ImageView < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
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
      key: 131,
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
      key: 132,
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
          name: '点击广告，即可获得奖励',
          matches: [
            '@[text~="点击广告.*奖励"] < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text~=".*秒后点击广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '*体验*秒，即可获得奖励',
          anyMatches: [
            '@[text="立即打开"] <n FrameLayout <n LinearLayout <n FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="点击打开或下载第三方应用"] <n FrameLayout < FrameLayout <n FrameLayout <n FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="点击广告.*奖励"] < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="恭喜获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="打开第三方应用"] <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '要放弃获得奖励吗?-打开第三方应用',
          matches: [
            '@[text="打开第三方应用"] <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '咨询客服|残忍离开|放弃福利',
          anyMatches: [
            '@[text="咨询客服"] <n LinearLayout < FrameLayout <n LinearLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="残忍离开"] <n FrameLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text="放弃福利"] < FrameLayout <n LinearLayout < FrameLayout < FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '二级广告页-×',
          actionDelay: 5000,
          anyMatches: [
            'View - @ImageView[clickable=true] - TextView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            'View - ProgressBar - @ImageView[clickable=true] - TextView < FrameLayout < LinearLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '恭喜获得奖励-×',
          actionDelay: 1000,
          anyMatches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n * <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            'ImageView[width=height][index=parent.childCount.minus(1)] < @FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text^="奖励将于"] < LinearLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '@[text^="奖励将于"] < LinearLayout < LinearLayout < LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*体验.*秒，即可获得奖励"] < @FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text~=".*广告.*，即可.*得奖.*"] < @FrameLayout < FrameLayout < FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
            '[text="扭动/点击"] <n LinearLayout <n @FrameLayout <n FrameLayout <n FrameLayout <n FrameLayout < RelativeLayout < FrameLayout < FrameLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '半屏弹窗-×',
          matches: [
            'ImageView[width=height][index=parent.childCount.minus(1)] < FrameLayout <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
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
    //看视频-com.sigmob.sdk.base.common.PortraitAdActivity
    {
      key: 140,
      name: '看视频-跳过-×-sigmob',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.sigmob.sdk.base.common.PortraitAdActivity',
        'com.athena.sdk.core.stub.StubActivitySingleTask2_TL_Behind',
      ],
      rules: [
        {
          key: 0,
          name: '(浏览|试玩|再玩)*秒(领取奖励|提前领奖)',
          anyMatches: [
            '[text="aperture"] - TextView < @View[clickable=true] <n View < View < View <n View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="aperture"] - TextView < @View[clickable=true] <n View < View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '点击体验 立刻获取奖励',
          actionDelay: 1000,
          matches: [
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@TextView[index=parent.childCount.minus(1)] <n View <n View <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒领取奖励"] <n View  < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="继续任务"][clickable=true] <n View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s
            '@[id="close_btn"][clickable=true] -n [getChild(1).text="已获得奖励"] < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //浏览|试玩|再玩*秒领取奖励
          ],
        },
        {
          key: 2,
          name: '继续播放视频内容',
          matches: [
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="继续播放视频内容"][clickable=true] - [id="lottie-container"] < View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*秒领取奖励"] <n View  < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text~=".*s后获取奖励"][clickable=true] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="aperture"] - TextView < @View[clickable=true] <n View < View < View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '已获得奖励-跳过',
          anyMatches: [
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[text="跳过"][clickable=true] - [text="已获得奖励"] <n View < View < View < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[text="跳过"][clickable=true] <n [id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励
            '@[id="close_btn"][clickable=true] - [text="已获得奖励"] <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s
            '@[id="close_btn"][clickable=true] -n [getChild(1).text="已获得奖励"] < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //浏览|试玩|再玩*秒领取奖
            '@[text$="跳过"][id="close_btn"][clickable=true] - [text="奖励已下发"] <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //*s后获取奖励励
          ],
        },
        {
          key: 4,
          name: '恭喜获得奖励-×',
          matches: [
            '@[id="close_btn"][clickable=true] <n View <n View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*s后获取奖励"][clickable=true] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text$="跳过"][id="close_btn"] -n @[text="点击领取奖励"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]', //点击体验 立刻获取奖励
          ],
        },
        {
          key: 5,
          name: '恭喜获得奖励-×-反馈',
          matches: [
            '[text="反馈"][id="feed"] - @TextView[clickable=true] < View < View < View < WebView < WebView <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '立即参与-×',
          matches: [
            '@[id="close_btn"][clickable=true] <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 7,
          name: '下载并安装领取奖励-跳过',
          matches: [
            '@[text="跳过"][clickable=true] <n [id="close_btn"] <n View +n * [text="下载并安装领取奖励" || text="立即下载"]',
          ],
          excludeMatches: [
            '@[text="是"][clickable=true] < View - [text="是否放弃领奖？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="关闭广告"][clickable=true] -n [text="要放弃领取奖励吗？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          name: '*放弃领*奖',
          anyMatches: [
            '@[text="是"][clickable=true] < View - [text="是否放弃领奖？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="关闭广告"][clickable=true] -n [text="要放弃领取奖励吗？"] < View <n WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[text="关闭广告"][clickable=true] -n [text="要放弃领取奖励吗？"] < AlertDialog <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 9,
          name: '立即下载-×',
          anyMatches: [
            '@[id="close_btn"][clickable=true] <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[id="close_btn"][clickable=true] <n View <n View <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[id="close_btn"][clickable=true] -n [text~=".*s后获取奖励"] <n View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '@[id="close_btn"][clickable=true] -n [text~=".*s后获取奖励"] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
            '[text="跳过"] -n [text~="[0-9]+"] < @[id="close_btn"][clickable=true] <n View < View < View < View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 10,
          name: '立即下载|立即查看-×',
          matches: [
            '@TextView[clickable=true] - [text="反馈"] <n View < View < WebView < WebView < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 11,
          name: '*s后获取奖励',
          matches: [
            '[text="直达试玩免看视频"] <n @View[clickable=true] < [id="close_btn"] <n View < View < View <n View < WebView < WebView < FrameLayout <n FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //看视频-.platform.business.incentive.advertise.ui.Advertise*
    {
      key: 150,
      name: '看视频-关闭广告',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.platform.business.incentive.advertise.ui.AdvertiseActivity',
        '.platform.business.incentive.advertise.ui.AdvertiseFinishPageActivity',
      ],
      rules: [
        {
          key: 0,
          name: '关闭广告',
          matches: [
            '@[text="关闭广告"][vid="btn_close"][clickable=true] < RelativeLayout <n RelativeLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~=".*s"][vid="video_duration"] <n RelativeLayout < FrameLayout < RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '继续观看',
          matches: [
            '@[text="继续观看"][vid="button_right"][clickable=true] <n LinearLayout <n RelativeLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '×',
          matches: [
            '@[vid="btn_close"][clickable=true] <n RelativeLayout < [id="android:id/content"]',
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
      activityIds: [
        '.ui.MainActivity',
        '.ui.NewQuickSettingsActivity',
        '.ui.RepeatedNewQuickSettingsActivity',
      ],
      rules: [
        {
          key: 0,
          matches: [
            '@[text="暂不开启"][vid="not_open"][clickable=true] - [text="开启安全备份"][vid="btn_text"] <n ViewGroup < FrameLayout < * < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          matches: [
            '@[text="暂不开启"][vid="dialog_button_cancel"][clickable=true] -n [text="是否开启照片自动备份？"][vid="content_info"] <n ViewGroup < [id="android:id/content"]',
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
      resetMatch: 'activity',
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
      resetMatch: 'activity',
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
      name: '开启推送提醒-暂不开启-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[vid="dialog_close"][clickable=true] - [text="开启推送提醒"][vid="title"] < FrameLayout < LinearLayout < [id="android:id/content"]',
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
