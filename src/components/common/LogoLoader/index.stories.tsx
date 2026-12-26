import type { Meta, StoryObj } from '@storybook/react';

import { LogoLoader } from '.';

const meta = {
    title: 'common/LogoLoader',
    component: LogoLoader,
    tags: ['autodocs'],
    args: { size: 120, state: 'loading', label: 'Загрузка' },
} satisfies Meta<typeof LogoLoader>;

export default meta;

type TStory = StoryObj<typeof LogoLoader>;

/** Поменяйте `state` в панели Controls — точки соберутся в логотип */
export const Loading: TStory = {};

export const Logo: TStory = { args: { state: 'logo' } };

export const Success: TStory = { args: { state: 'success' } };
