import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AvatarComponent } from '../avatar/avatar.component';
import { AvatarGroupComponent } from './avatar-group.component';

@Component({
  imports: [AvatarGroupComponent, AvatarComponent],
  template: `
    <ea-avatar-group
      aria-label="Team members"
      [max]="max">
      <ea-avatar initials="AK" />
      <ea-avatar initials="BL" />
      <ea-avatar initials="CM" />
      <ea-avatar initials="DN" />
    </ea-avatar-group>
  `,
})
class HostComponent {
  max: number | undefined = undefined;
}

describe('AvatarGroupComponent a11y', () => {
  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('has no detectable violations with every avatar shown', async () => {
    const el = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a "+N" avatar', async () => {
    const el = await render(host => (host.max = 2));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});
