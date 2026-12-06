import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jd.jxj',
  name: '京粉',
  groups: [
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
            '@[text$="跳过"][vid="btn_skip"][clickable=true] - [vid="iv_launch_ad"]',
          ],
          activityIds: ['.modules.main.SlidingTabActivity'],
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
            '@ImageView[vid="popup_close_imgid"][clickable=true] <<n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['.modules.main.SlidingTabActivity'],
        },
      ],
    },
  ],
});
