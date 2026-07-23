const { SlashCommandBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("shuffle")
        .setDescription("Mistura a fila de músicas"),

    async execute(interaction) {

        const player = useMainPlayer();

        const queue = player.nodes.get(
            interaction.guild.id
        );


        if (!queue || !queue.currentTrack) {

            return interaction.reply({
                content: "❌ Não tem música tocando.",
                ephemeral: true
            });

        }


        if (queue.tracks.size < 2) {

            return interaction.reply({
                content: "❌ Precisa ter pelo menos 2 músicas na fila.",
                ephemeral: true
            });

        }


        queue.tracks.shuffle();


        await interaction.reply(
            "🔀 Fila misturada com sucesso!"
        );

    }

};