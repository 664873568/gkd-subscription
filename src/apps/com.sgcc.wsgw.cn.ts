import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.sgcc.wsgw.cn',
  name: '网上国网',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '温馨提示-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="splash_policy_agree_tv"][clickable=true] <n LinearLayout -n [text="温馨提示"][vid="app_splashActivity_wenxi_tips"]',
          ],
          activityIds: ['.SplashActivity'],
        },
      ],
    },
    {
      key: 41,
      name: '开启定位权限-关闭',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text=" 关闭"] < ViewGroup -n ViewGroup > [text^="开启定位权限"]',
          ],
          activityIds: ['com.sgcc.wsgw.rnbundle.activity.HomeReactActivity'],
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
          matches: [
            '[text^="跳过"] < ViewGroup < ViewGroup < [vid="rn_frame"]',
          ],
          activityIds: ['com.sgcc.wsgw.rnbundle.activity.HomeReactActivity'],
        },
      ],
    },
    {
      key: 51,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@ImageView < [desc="关闭"] < ViewGroup <n ViewGroup +n [text="今日不再出现"]',
          ],
          activityIds: [
            'com.sgcc.wsgw.rnbundle.activity.HomeReactActivity',
            'com.htjc.pay.lite.moudle.singleaccountelepay.SingleAccountElePayIndexActivity',
          ],
        },
      ],
    },
  ],
});
