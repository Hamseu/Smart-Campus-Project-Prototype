import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BookingWindowPanel } from './BookingWindowPanel';

function renderPanel(end: number) {
  return renderToStaticMarkup(
    <BookingWindowPanel
      current={480}
      isManualCurrent={false}
      start={540}
      end={end}
      onChangeCurrent={() => {}}
      onChangeStart={() => {}}
      onChangeEnd={() => {}}
      onUseDeviceTime={() => {}}
    />
  );
}

describe('BookingWindowPanel end time', () => {
  it('offers every minute of the day, including before start and 24:00', () => {
    const html = renderPanel(661);
    const endSelect = html.split('<select')[3].split('</select>')[0];
    expect((endSelect.match(/<option /g) ?? [])).toHaveLength(1441);
    expect(endSelect).toContain('value="0"');
    expect(endSelect).toContain('value="661" selected=""');
    expect(endSelect).toContain('value="1440"');
  });

  it('shows separate feedback from 121 minutes, but not at 120', () => {
    expect(renderPanel(660)).not.toContain('Duration exceeds');
    expect(renderPanel(661)).toContain('Duration exceeds the 120-minute maximum (requested 121 minutes).');
  });

  it('explains when the end is at or before the start', () => {
    expect(renderPanel(540)).toContain('End time must be after the start time.');
    expect(renderPanel(539)).toContain('End time must be after the start time.');
  });
});
