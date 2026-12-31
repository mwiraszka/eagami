import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { CardComponent } from '../card/card.component';
import { CarouselSlideComponent } from './carousel-slide.component';
import { CarouselComponent } from './carousel.component';
import { CAROUSEL_KNOBS } from './carousel.component.knobs';

const walks = [
  { title: 'Coast path', text: 'Five miles of cliffs, and a café halfway.' },
  { title: 'Forest loop', text: 'Shade all the way round, best in autumn.' },
  { title: 'Lake circuit', text: 'Flat, quiet and good for a picnic.' },
  { title: 'Ridge walk', text: 'A steep climb with a long view back.' },
  { title: 'Canal towpath', text: 'Level going, with locks to watch.' },
  { title: 'Orchard round', text: 'Short and easy, and in blossom by May.' },
];

const meta: Meta<CarouselComponent> = {
  title: 'Components/Carousel',
  component: CarouselComponent,
  tags: ['autodocs'],
  render: ({ ariaLabel, ...args }) => ({
    props: { ...args, ariaLabel, walks },
    moduleMetadata: { imports: [CardComponent, CarouselSlideComponent] },
    template: `
      <ea-carousel ${argsToTemplate(args)} [aria-label]="ariaLabel">
        @for (walk of walks; track walk.title) {
          <ea-carousel-slide [label]="walk.title">
            <ea-card variant="outlined">
              <h3>{{ walk.title }}</h3>
              <p>{{ walk.text }}</p>
            </ea-card>
          </ea-carousel-slide>
        }
      </ea-carousel>
    `,
  }),
  argTypes: CAROUSEL_KNOBS.argTypes,
  args: CAROUSEL_KNOBS.args,
};

export default meta;
type Story = StoryObj<CarouselComponent>;

export const Playground: Story = {};

export const Looping: Story = { args: { loop: true, index: 2 } };

export const SeveralWithPeek: Story = { args: { slidesPerView: 3, peek: 48 } };

export const Autoplay: Story = {
  args: { autoplay: true, interval: 4000 },
  parameters: { chromatic: { disableSnapshot: true } },
};

export const RightToLeft: Story = {
  render: () => ({
    props: { walks },
    moduleMetadata: { imports: [CardComponent, CarouselSlideComponent] },
    template: `
      <div dir="rtl">
        <ea-carousel aria-label="Walks" [index]="1">
          @for (walk of walks; track walk.title) {
            <ea-carousel-slide [label]="walk.title">
              <ea-card variant="outlined">{{ walk.title }}</ea-card>
            </ea-carousel-slide>
          }
        </ea-carousel>
      </div>
    `,
  }),
};
