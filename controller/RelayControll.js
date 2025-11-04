const devices ={};

export const getCommand = (req, res) => {
    const { deviceId } = req.params;

    if (!devices[deviceId])
        devices[deviceId] = { lastSeen: Date.now(), command: "idle" };

    devices[deviceId].lastSeen = Date.now();

    // get command
    const command = devices[deviceId].command || "idle";

    // reset to idle after reading
    devices[deviceId].command = "idle";

    // ✅ send plain text instead of JSON
    res.type("text/plain");
    return res.send(command);
    }

export const AcknowledgeCommand = (req, res) => {
    const id = req.params.deviceId;

    if (!devices[id]) {
        return res.status(404).send("Device not found");
    }

    devices[id].lastAck = Date.now();
    devices[id].command = "idle";

    console.log(`✅ ${id} acknowledged capture`);

    // ✅ Send plain text so ESP sees valid 200 OK
    res.type("text/plain");
    res.send("ack_received");
    }

export const EspAlive = (req, res) => {
    const { deviceId } = req.params;
    if (!devices[deviceId]) {
        return res.status(404).send("Device not found");
    }
    devices[deviceId].lastSeen = Date.now();
    res.send("alive");
}


// -------frontEnd Use-------

// This is frontend controller
export const RelayTrigger = (req, res) => {
    const { deviceId } = req.params;

    if (!devices[deviceId]) {
        return res.status(404).send("Device not found");
    }

    // store plain text command
    devices[deviceId].command = 'capture';

    // send plain text, not JSON string
    res.type('text/plain');
    res.send('Capture command queued for ' + deviceId);
}

// This is frontend view
export const RelayStuts = (req, res) => {
    const now = Date.now();
    const status = Object.entries(devices).map(([id, data]) => {
        const formatTime = (timestamp) => {
            if (!timestamp) return null;
            const date = new Date(timestamp);
            return date.toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
                hour12: false,
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });
        };

        return {
            id,
            online: data.lastSeen && now - data.lastSeen < 15000,
            lastSeen: formatTime(data.lastSeen),
            lastAck: formatTime(data.lastAck)
        };
    });

    res.json(status);
};