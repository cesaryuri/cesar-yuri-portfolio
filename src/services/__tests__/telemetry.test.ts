import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  isTelemetryIgnored,
  resetTelemetryForTests,
  setTelemetryIgnored,
  trackEvent,
} from '../telemetry';

describe('telemetry', () => {
  const captureMock = vi.fn();
  const optOutMock = vi.fn();
  const optInMock = vi.fn();
  const mockClient = {
    capture: captureMock,
    opt_out_capturing: optOutMock,
    opt_in_capturing: optInMock,
  };

  beforeEach(() => {
    window.localStorage.clear();
    captureMock.mockReset();
    optOutMock.mockReset();
    optInMock.mockReset();
    resetTelemetryForTests(null);
  });

  it('does not send events when uninitialized or ignored', () => {
    expect(trackEvent('contact_action', { channel: 'copy_email' })).toBe(false);
    expect(captureMock).not.toHaveBeenCalled();

    resetTelemetryForTests(mockClient);
    setTelemetryIgnored(true);
    expect(isTelemetryIgnored()).toBe(true);
    expect(optOutMock).toHaveBeenCalledTimes(1);
    expect(trackEvent('contact_action', { channel: 'copy_email' })).toBe(false);
    expect(captureMock).not.toHaveBeenCalled();
  });

  it('debounces accidental double-clicks within 900ms while allowing later repeat events', () => {
    resetTelemetryForTests(mockClient);

    expect(trackEvent('project_opened', { code: 'CY-01' }, 1000)).toBe(true);
    expect(trackEvent('project_opened', { code: 'CY-01' }, 1400)).toBe(false);
    expect(trackEvent('project_opened', { code: 'CY-03' }, 1400)).toBe(true);
    expect(trackEvent('project_opened', { code: 'CY-01' }, 2100)).toBe(true);

    expect(captureMock).toHaveBeenCalledTimes(3);
    expect(captureMock).toHaveBeenNthCalledWith(1, 'project_opened', { code: 'CY-01' });
    expect(captureMock).toHaveBeenNthCalledWith(2, 'project_opened', { code: 'CY-03' });
    expect(captureMock).toHaveBeenNthCalledWith(3, 'project_opened', { code: 'CY-01' });
  });
});
