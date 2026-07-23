const { SlashCommandBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("pause")
        .setDescription("Pausa a música atual"),

    async execute(interaction) {

        const player = useMainPlayer();

        const queue = player.nodes.get(interaction.guild.id);

        if (!queue || !queue.currentTrack) {
            return interaction.reply("❌ Não tem música tocando.");
        }

        queue.node.pause();

        await interaction.reply("⏸️ Música pausada.");
    }
};