export const getBlacklist = async () => {
  const result = await chrome.storage.local.get('blacklist');
  return result.blacklist || { websites: '', apiEndpoints: '', mcps: '', ips: '' };
};

export const setBlacklist = async (blacklist) => {
  await chrome.storage.local.set({ blacklist });
};

export const getWhitelist = async () => {
  const result = await chrome.storage.local.get('whitelist');
  return result.whitelist || { websites: '', apiEndpoints: '', mcps: '', ips: '' };
};

export const setWhitelist = async (whitelist) => {
  await chrome.storage.local.set({ whitelist });
};
