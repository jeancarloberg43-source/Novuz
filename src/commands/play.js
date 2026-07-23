const { SlashCommandBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("play")
        .setDescription("Toca uma musica")
        .addStringOption(option =>
            option
                .setName("musica")
                .setDescription("Nome ou link da musica")
                .setRequired(true)
        ),

    async execute(interaction) {

        const voiceChannel = interaction.member.voice.channel;

        if (!voiceChannel) {
            return interaction.reply("❌ Entre em um canal de voz primeiro.");
        }

        const query = interaction.options.getString("musica");

        await interaction.deferReply();

        const player = useMainPlayer();

        const queue = await player.play(voiceChannel, query, {
            nodeOptions: {
                metadata: {
                    channel: interaction.channel
                },
                leaveOnEnd: false,
                leaveOnEmpty: false,
            }
        });

        console.log("🎵 Tocando:", query);

        await interaction.editReply(
            `🎶 **Novuz Player**\n▶️ Tocando: **${query}**`
        );
    }
};