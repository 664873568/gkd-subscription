import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jd.jdhealth',
  name: '京东健康',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '京东健康隐私政策协议-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="tv_ok"][clickable=true] -n [text="京东健康隐私政策协议"] < LinearLayout < ViewGroup < [id="android:id/content"]',
          ],
          activityIds: ['.ui.activity.PrivacyActivity'],
        },
      ],
    },
  ],
});
