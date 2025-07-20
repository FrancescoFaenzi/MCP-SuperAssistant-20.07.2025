import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { getBlacklist, setBlacklist, getWhitelist, setWhitelist } from './src/storage';

const Options = () => {
  const [blacklistState, setBlacklistState] = useState({
    websites: '',
    apiEndpoints: '',
    mcps: '',
    ips: '',
  });
  const [whitelistState, setWhitelistState] = useState({
    websites: '',
    apiEndpoints: '',
    mcps: '',
    ips: '',
  });

  useEffect(() => {
    const fetchLists = async () => {
      const storedBlacklist = await getBlacklist();
      const storedWhitelist = await getWhitelist();
      setBlacklistState(storedBlacklist);
      setWhitelistState(storedWhitelist);
    };
    fetchLists();
  }, []);

  const handleSave = async () => {
    await setBlacklist(blacklistState);
    await setWhitelist(whitelistState);
    alert('Settings saved!');
  };

  return (
    <div>
      <h1>MCP SuperAssistant Options</h1>
      <h2>Blacklist</h2>
      <p>Enter a comma-separated list of items to blacklist.</p>
      <label>Websites:</label>
      <textarea
        value={blacklistState.websites}
        onChange={(e) => setBlacklistState({ ...blacklistState, websites: e.target.value })}
      />
      <label>API Endpoints:</label>
      <textarea
        value={blacklistState.apiEndpoints}
        onChange={(e) => setBlacklistState({ ...blacklistState, apiEndpoints: e.target.value })}
      />
      <label>External MCPs:</label>
      <textarea
        value={blacklistState.mcps}
        onChange={(e) => setBlacklistState({ ...blacklistState, mcps: e.target.value })}
      />
      <label>IPs:</label>
      <textarea
        value={blacklistState.ips}
        onChange={(e) => setBlacklistState({ ...blacklistState, ips: e.target.value })}
      />
      <h2>Whitelist</h2>
      <p>Enter a comma-separated list of items to whitelist.</p>
      <label>Websites:</label>
      <textarea
        value={whitelistState.websites}
        onChange={(e) => setWhitelistState({ ...whitelistState, websites: e.target.value })}
      />
      <label>API Endpoints:</label>
      <textarea
        value={whitelistState.apiEndpoints}
        onChange={(e) => setWhitelistState({ ...whitelistState, apiEndpoints: e.target.value })}
      />
      <label>External MCPs:</label>
      <textarea
        value={whitelistState.mcps}
        onChange={(e) => setWhitelistState({ ...whitelistState, mcps: e.target.value })}
      />
      <label>IPs:</label>
      <textarea
        value={whitelistState.ips}
        onChange={(e) => setWhitelistState({ ...whitelistState, ips: e.target.value })}
      />
      <br />
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

ReactDOM.render(<Options />, document.getElementById('app-container'));
