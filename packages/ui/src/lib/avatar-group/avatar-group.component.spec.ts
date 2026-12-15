import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  AvatarComponent,
  type AvatarShape,
  type AvatarSize,
} from '../avatar/avatar.component';
import { AvatarGroupComponent } from './avatar-group.component';

@Component({
  imports: [AvatarGroupComponent, AvatarComponent],
  template: `
    <ea-avatar-group
      [aria-label]="label()"
      [aria-labelledby]="labelledby()"
      [size]="size()"
      [shape]="shape()"
      [max]="max()">
      <ea-avatar initials="AK" />
      <a href="/b"><ea-avatar initials="BL" /></a>
      <ea-avatar initials="CM" />
      <ea-avatar initials="DN" />
      <ea-avatar initials="EO" />
    </ea-avatar-group>
  `,
})
class HostComponent {
  label = signal<string | undefined>('Team members');
  labelledby = signal<string | undefined>(undefined);
  size = signal<AvatarSize>('md');
  shape = signal<AvatarShape>('circle');
  max = signal<number | undefined>(undefined);
}

describe('AvatarGroupComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function root(): HTMLElement {
    return fixture.nativeElement;
  }

  function group(): HTMLElement {
    return root().querySelector<HTMLElement>('[role="group"]')!;
  }

  function shownInitials(): string[] {
    return Array.from(root().querySelectorAll<HTMLElement>('ea-avatar'))
      .filter(avatar => avatar.style.display !== 'none')
      .map(avatar => avatar.textContent?.trim() ?? '');
  }

  function avatarBoxes(): HTMLElement[] {
    return Array.from(root().querySelectorAll<HTMLElement>('.ea-avatar'));
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows every avatar when no max is set', () => {
    expect(shownInitials()).toEqual(['AK', 'BL', 'CM', 'DN', 'EO']);
  });

  it('names the group', () => {
    expect(group().getAttribute('aria-label')).toBe('Team members');
  });

  it('prefers aria-labelledby over aria-label', () => {
    host.labelledby.set('team-heading');

    fixture.detectChanges();

    expect(group().getAttribute('aria-labelledby')).toBe('team-heading');
    expect(group().hasAttribute('aria-label')).toBe(false);
  });

  it('caps the avatars at max and adds a "+N" avatar for the rest', () => {
    host.max.set(3);

    fixture.detectChanges();

    expect(shownInitials()).toEqual(['AK', 'BL', 'CM', '+2']);
  });

  it('names the "+N" avatar with the hidden count', () => {
    host.max.set(3);

    fixture.detectChanges();

    const more = avatarBoxes().at(-1);

    expect(more?.getAttribute('role')).toBe('img');
    expect(more?.getAttribute('aria-label')).toBe('2 more');
  });

  it('always shows at least one avatar beside the "+N" avatar', () => {
    host.max.set(0);

    fixture.detectChanges();

    expect(shownInitials()).toEqual(['AK', '+4']);
  });

  it('adds no "+N" avatar when max covers every avatar', () => {
    host.max.set(5);

    fixture.detectChanges();

    expect(shownInitials()).toEqual(['AK', 'BL', 'CM', 'DN', 'EO']);
  });

  it('passes its size and shape down to every avatar', () => {
    host.max.set(2);
    host.size.set('lg');
    host.shape.set('square');

    fixture.detectChanges();

    for (const box of avatarBoxes()) {
      expect(box.classList).toContain('ea-avatar--lg');
      expect(box.classList).toContain('ea-avatar--square');
    }
  });

  it('rings every avatar and overlaps all but the first', () => {
    host.max.set(2);

    fixture.detectChanges();

    const boxes = avatarBoxes().filter(
      box => box.closest<HTMLElement>('ea-avatar')?.style.display !== 'none',
    );

    expect(boxes.every(box => box.classList.contains('ea-avatar--grouped'))).toBe(true);
    expect(boxes.map(box => box.classList.contains('ea-avatar--overlapped'))).toEqual([
      false,
      true,
      true,
    ]);
  });

  it('leaves an avatar outside a group untouched', () => {
    const standalone = TestBed.createComponent(AvatarComponent);
    standalone.componentRef.setInput('initials', 'ZZ');
    standalone.detectChanges();

    const box: HTMLElement = standalone.nativeElement.querySelector('.ea-avatar');

    expect(box.classList).not.toContain('ea-avatar--grouped');
    expect(box.classList).not.toContain('ea-avatar--overlapped');
  });
});
