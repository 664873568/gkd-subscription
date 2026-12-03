import { defineGkdGlobalGroups } from '@gkd-kit/define';

export default defineGkdGlobalGroups([
    //看视频-com.baidu.mobads.sdk.api.MobRewardVideoActivity
    {
      key: 10,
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
]);
