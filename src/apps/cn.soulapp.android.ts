import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cn.soulapp.android',
  name: 'Soul',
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
            '@[text="同意"][vid="tv_agree"][clickable=true] <n LinearLayout -n [text="温馨提示"][vid="tv_tip"] < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.ui.main.TrampolineActivity',
            '.component.startup.main.MainActivity',
          ],
        },
      ],
    },
  ],
});
