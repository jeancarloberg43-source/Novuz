const {
    createAudioResource,
    AudioPlayerStatus
} = require("@discordjs/voice");

const play = require("play-dl");

const queue = require("./queue");
const getPlayer = require("./player");

async function playMusic(guildId, connection) {

    const serverQueue = queue.get(guildId);

    if (!serverQueue || serverQueue.songs.length === 0) {
        return;
    }

    const song = serverQueue.songs[0];

    const stream = await play.stream(song.url);

    const resource = createAudioResource(stream.stream, {
        inputType: stream.type
    });

    const player = getPlayer(guildId);

    connection.subscribe(player);

    player.play(resource);

    player.removeAllListeners(AudioPlayerStatus.Idle);

    player.once(AudioPlayerStatus.Idle, () => {

        serverQueue.songs.shift();

        if (serverQueue.songs.length > 0) {
            playMusic(guildId, connection);
        }
    });
}

module.exports = playMusic;
