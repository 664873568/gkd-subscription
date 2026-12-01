import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.suning.mobile.snbank',
  name: '苏商银行',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '用户服务政策提示',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="tv_statement_accept"][clickable=true] <n LinearLayout -n [text="用户服务政策提示"][vid="tv_statement"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['null'],
        },
      ],
    },
    {
      key: 41,
      name: '协议更新提示',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="tv_statement_accept"][clickable=true] <n LinearLayout -n [text="协议更新提示"][vid="tv_statement"] < LinearLayout < [id="android:id/content"]',
          ],
          activityIds: ['.homek.activity.HomeActivityK'],
        },
      ],
    },
  ],
});
