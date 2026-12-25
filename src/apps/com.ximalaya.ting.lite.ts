import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ximalaya.ting.lite',
  name: '喜马拉雅极速版',
  groups: [
    {
      key: 0,
      name: '一刻相册-去喜马拉雅免费版领红包',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="福利"][vid="tab_welfare"][clickable=true] <n RadioGroup <n RelativeLayout <n RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: ['com.ximalaya.ting.android.host.activity.MainActivity'],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '个人信息保护提示-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="host_btn_agree"][clickable=true] -n [text="个人信息保护提示"][vid="host_tv_title"] < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['null'],
        },
      ],
    },
  ],
});
