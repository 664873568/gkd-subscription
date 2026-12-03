import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.zhihu.android',
  name: '知乎',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '个人信息保护指引-同意并继续',
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意并继续"][clickable=true][vid="tv_agree_continue"] < RelativeLayout < LinearLayout <n LinearLayout -n [text="个人信息保护指引"][vid="tv_title"]',
          ],
          activityIds: ['.app.ui.activity.MainActivity'],
        },
      ],
    },
  ],
});
