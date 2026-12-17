import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jd.waimai',
  name: '京东外卖',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '京东外卖隐私政策协议-同意并继续',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意并继续"][clickable=true] -n [text="京东外卖隐私政策协议"] < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.jingdong.app.mall.open.InterfaceActivity'],
        },
      ],
    },
  ],
});
