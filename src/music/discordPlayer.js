const ffmpeg = require("ffmpeg-static");

process.env.FFMPEG_PATH = ffmpeg;

const { Player } = require("discord-player");
const { DefaultExtractors } = require("@discord-player/extractor");

let player;

async function setupPlayer(client) {

    player = new Player(client, {
        skipFFmpeg: false
    });


    await player.extractors.loadMulti(DefaultExtractors);


    player.events.on("playerStart", async (queue, track) => {

        console.log("🎵 Tocando:", track.title);


        const channel = queue.metadata?.channel;


        if (!channel) return;


        try {

    await channel.send({

        content:
`🎧 **Novuz • Music Experience**

▶️ **Agora tocando:**
**${track.title}**

👤 ${track.author || "Desconhecido"}

━━━━━━━━━━━━━━`

    });

} catch (error) {

    console.log("❌ Não consegui enviar anúncio:", error);

}

    });



    player.events.on("playerError", (queue, error) => {

        console.log("❌ Erro player:", error);

    });


    player.events.on("error", (queue, error) => {

        console.log("❌ Erro:", error);

    });


    return player;

}


function getPlayer() {

    return player;

}


module.exports = {
    setupPlayer,
    getPlayer
};