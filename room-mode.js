(function () {
  async function connectRoomMode({ config, search, client } = {}) {
    if (config === false || config?.enabled === false) return "off";
    const requestedRoom = new URLSearchParams(search).get("room");
    const roomId = requestedRoom ?? config?.roomId;
    if (requestedRoom === null && config !== true && config?.enabled !== true) return "off";
    if (typeof roomId !== "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(roomId)) return "invalid";
    if (typeof client?.joinRoom !== "function") return "unavailable";
    try {
      await client.joinRoom({ roomId });
      return "joined";
    } catch {
      return "unavailable";
    }
  }

  if (typeof module === "object" && module.exports) module.exports = { connectRoomMode };
  else window.AssumptionsRoomMode = { connectRoomMode };
})();
