const {
    createAudioPlayer
} = require("@discordjs/voice");

const players = new Map();

function getPlayer(guildId) {

    if (!players.has(guildId)) {
        players.set(guildId, createAudioPlayer());
    }

    return players.get(guildId);
}

module.exports = getPlayer;