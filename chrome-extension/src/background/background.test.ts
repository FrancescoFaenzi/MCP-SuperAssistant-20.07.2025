import { JSDOM } from 'jsdom';

jest.mock('webextension-polyfill', () => {
  return {
    __esModule: true,
    default: {},
  };
});

const dom = new JSDOM();
global.document = dom.window.document;
global.window = dom.window;

const chrome = {
  storage: {
    local: {
      get: jest.fn(),
      set: jest.fn(),
    },
  },
  webRequest: {
    onBeforeRequest: {
      addListener: jest.fn(),
    },
  },
};

global.chrome = chrome;

import './index';

describe('background script', () => {
  beforeEach(() => {
    chrome.storage.local.get.mockReset();
    chrome.webRequest.onBeforeRequest.addListener.mockReset();
  });

  it('should block blacklisted urls', () => {
    const callback = chrome.webRequest.onBeforeRequest.addListener.mock.calls[0][0];
    chrome.storage.local.get.mockImplementation((keys, callback) => {
      callback({
        blacklist: {
          websites: 'google.com',
          apiEndpoints: '',
          mcps: '',
          ips: '',
        },
        whitelist: {
          websites: '',
          apiEndpoints: '',
          mcps: '',
          ips: '',
        },
      });
    });

    const result = callback({ url: 'https://www.google.com' });
    expect(result).toEqual({ cancel: true });
  });

  it('should not block whitelisted urls', () => {
    const callback = chrome.webRequest.onBeforeRequest.addListener.mock.calls[0][0];
    chrome.storage.local.get.mockImplementation((keys, callback) => {
      callback({
        blacklist: {
          websites: '',
          apiEndpoints: '',
          mcps: '',
          ips: '',
        },
        whitelist: {
          websites: 'google.com',
          apiEndpoints: '',
          mcps: '',
          ips: '',
        },
      });
    });

    const result = callback({ url: 'https://www.google.com' });
    expect(result).toEqual({ cancel: false });
  });

  it('should block non-whitelisted urls when whitelist is populated', () => {
    const callback = chrome.webRequest.onBeforeRequest.addListener.mock.calls[0][0];
    chrome.storage.local.get.mockImplementation((keys, callback) => {
      callback({
        blacklist: {
          websites: '',
          apiEndpoints: '',
          mcps: '',
          ips: '',
        },
        whitelist: {
          websites: 'google.com',
          apiEndpoints: '',
          mcps: '',
          ips: '',
        },
      });
    });

    const result = callback({ url: 'https://www.facebook.com' });
    expect(result).toEqual({ cancel: true });
  });
});
