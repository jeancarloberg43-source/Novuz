const { SlashCommandBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("stop")
        .setDescription("Para a música e sai da call"),

    async execute(interaction) {

        const player = useMainPlayer();

        const queue = player.nodes.get(interaction.guild.id);

        if (!queue) {
            return interaction.reply("❌ Não tem música tocando.");
        }

        queue.delete();

        await interaction.reply("⏹️ Música parada. Saindo da call.");
    }
};