import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import Content from '../HomeContent.vue';

describe('Content', () => {
  it('renders properly', () => {
    const wrapper = mount(Content);
    expect(wrapper.find('.dx-datagrid').exists()).toBe(true);
  });

  it('renders the DevExtreme widget', () => {
    const wrapper = mount(Content);
    expect(wrapper.find('.dx-widget').exists()).toBe(true);
  });
});
