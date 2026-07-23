const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ping")
        .setDescription("Mostra a latência do Novuz"),

    async execute(interaction) {
        await interaction.reply(
            `🏓 Pong! Latência: ${Date.now() - interaction.createdTimestamp}ms`
        );
    }
};