import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.incallui',
  name: '电话',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '陌生来电-忽略',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="忽略"][clickable=true] < LinearLayout -n LinearLayout > LinearLayout > [text="陌生来电"][vid="spam_call_title"]',
          ],
          activityIds: ['.spamcall.SpamCallActivity'],
        },
      ],
    },
  ],
});
