# Room mode integration point

Room mode is off by default. The local `decision-engine` checkout is a static decision ledger; its scripts implement local storage, UI and analytics, and it does not expose a room client. No live service, dependency, shared decision data, or network transport is added here.

When a supported client exists, load it on the host page before `app.js` and provide an adapter:

```js
window.ASSUMPTIONS_CONFIG = {
  roomMode: { enabled: true, roomId: "classroom-code" },
  roomClient: {
    joinRoom({ roomId }) {
      // Return the future client’s join promise. Reject on failure.
      return futureRoomClient.joinRoom({ roomId });
    }
  }
};
```

The `?room=classroom-code` query parameter can request a room and overrides the configured room ID; setting `roomMode: false` or `{ enabled: false }` disables it even when a query parameter is present. IDs are 1–64 ASCII letters, digits, hyphens or underscores. Without a valid ID and a supplied adapter, the essay calls no transport and remains fully usable. A joined or unavailable status is reported in the closing controls only on opt-in.

Only a room ID crosses this adapter contract. It does not send first pictures, stored progress, names, or decision-engine data. A future integration would need Greg’s approval for any shared state or hosting; no monthly cost is introduced by this adapter.
