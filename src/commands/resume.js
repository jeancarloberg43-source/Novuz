const { SlashCommandBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("resume")
        .setDescription("Continua a música pausada"),

    async execute(interaction) {

        const player = useMainPlayer();

        const queue = player.nodes.get(interaction.guild.id);

        if (!queue || !queue.currentTrack) {
            return interaction.reply("❌ Não tem música tocando.");
        }

        queue.node.resume();

        await interaction.reply("▶️ Música continuada.");
    }
};