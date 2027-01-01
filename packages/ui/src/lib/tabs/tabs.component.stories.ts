import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { expect, userEvent, within } from 'storybook/test';

import { BellIconComponent } from '../icons/bell.component';
import { ShieldIconComponent } from '../icons/shield.component';
import { UserIconComponent } from '../icons/user.component';
import { TabComponent } from './tab.component';
import { TabsComponent } from './tabs.component';
import { TABS_KNOBS } from './tabs.component.knobs';

const meta: Meta<TabsComponent> = {
  title: 'Components/Tabs',
  component: TabsComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [TabComponent] })],
  argTypes: TABS_KNOBS.argTypes,
  args: {
    ...TABS_KNOBS.args,
    activeTab: 'account',
  },
};

export default meta;
type Story = StoryObj<TabsComponent>;

export const Playground: Story = {
  render: args => ({
    props: args,
    template: `
      <ea-tabs variant="${args['variant']}" size="${args['size']}" orientation="${args['orientation']}" activeTab="${args['activeTab']}">
        <ea-tab value="account" label="Account">Account settings content</ea-tab>
        <ea-tab value="security" label="Security">Security settings content</ea-tab>
        <ea-tab value="notifications" label="Notifications">Notification preferences content</ea-tab>
      </ea-tabs>
    `,
  }),
};

export const Vertical: Story = {
  ...Playground,
  args: { orientation: 'vertical' },
};

export const IconsAndCounts: Story = {
  render: args => ({
    props: {
      accountIcon: UserIconComponent,
      securityIcon: ShieldIconComponent,
      notificationsIcon: BellIconComponent,
    },
    template: `
      <ea-tabs variant="${args['variant']}" size="${args['size']}" orientation="${args['orientation']}" activeTab="${args['activeTab']}">
        <ea-tab value="account" label="Account" [icon]="accountIcon">Account settings content</ea-tab>
        <ea-tab value="security" label="Security" [icon]="securityIcon" [count]="1250">Security settings content</ea-tab>
        <ea-tab value="notifications" label="Notifications" [icon]="notificationsIcon" count="99+">Notification preferences content</ea-tab>
      </ea-tabs>
    `,
  }),
};

const MANY_TABS = `
  <ea-tab value="account" label="Account">Account settings content</ea-tab>
  <ea-tab value="security" label="Security">Security settings content</ea-tab>
  <ea-tab value="notifications" label="Notifications">Notification preferences content</ea-tab>
  <ea-tab value="language" label="Language">Language settings content</ea-tab>
  <ea-tab value="appearance" label="Appearance">Appearance settings content</ea-tab>
  <ea-tab value="connections" label="Connections">Connected apps content</ea-tab>
  <ea-tab value="downloads" label="Downloads">Download settings content</ea-tab>
`;

export const Overflowing: Story = {
  args: { activeTab: 'notifications' },
  render: args => ({
    props: args,
    template: `
      <div class="story-stack">
        <div class="story-narrow">
          <ea-tabs variant="${args['variant']}" size="${args['size']}" activeTab="${args['activeTab']}">
            ${MANY_TABS}
          </ea-tabs>
        </div>
        <div class="story-narrow" dir="rtl">
          <ea-tabs variant="${args['variant']}" size="${args['size']}" activeTab="${args['activeTab']}">
            ${MANY_TABS}
          </ea-tabs>
        </div>
        <div class="story-narrow">
          <ea-tabs class="sb-short-tabs" orientation="vertical" variant="${args['variant']}" size="${args['size']}" activeTab="${args['activeTab']}">
            ${MANY_TABS}
          </ea-tabs>
        </div>
      </div>

      <style>
        .sb-short-tabs {
          height: 12rem;
        }
      </style>
    `,
  }),
};

export const InteractionTest: Story = {
  ...Playground,
  tags: ['!autodocs'],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const account = canvas.getByRole('tab', { name: 'Account' });
    const security = canvas.getByRole('tab', { name: 'Security' });
    await expect(account).toHaveAttribute('aria-selected', 'true');

    await userEvent.click(security);

    await expect(security).toHaveAttribute('aria-selected', 'true');
    await expect(account).toHaveAttribute('aria-selected', 'false');

    await userEvent.keyboard('{ArrowRight}');
    const notifications = canvas.getByRole('tab', { name: 'Notifications' });
    await expect(notifications).toHaveAttribute('aria-selected', 'true');
    await expect(notifications).toHaveFocus();
  },
};
