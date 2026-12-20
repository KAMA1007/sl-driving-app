import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TrafficSign from '../components/TrafficSign';
import type { TrafficSignId } from '../types/quiz';

const IDS: TrafficSignId[] = [
  'stop', 'give_way', 'no_entry', 'speed_50', 'no_parking', 'no_stopping', 'sharp_left', 'pedestrian_crossing',
  'road_narrow', 'compulsory_left', 'roundabout', 'double_white_line', 'broken_white_line', 'hand_slow_down', 'hand_turn_right',
];

describe('TrafficSign', () => {
  it.each(IDS)('renders %s as an svg with the generic label only', (id) => {
    const { container } = render(<TrafficSign signId={id} label="Traffic sign" />);
    expect(container.querySelector('svg')).not.toBeNull();
    const img = screen.getByRole('img', { name: 'Traffic sign' });
    expect(img.getAttribute('aria-label')).not.toMatch(/stop|give|entry|parking|turn|narrow|round|line|speed/i);
  });
});
