const { 
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

const { useMainPlayer } = require("discord-player");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("panel")
        .setDescription("Mostra o painel de música do Novuz"),

    async execute(interaction) {

        const player = useMainPlayer();

        const queue = player.nodes.get(interaction.guild.id);

        if (!queue || !queue.currentTrack) {
            return interaction.reply("❌ Não tem música tocando.");
        }

        const track = queue.currentTrack;

        const embed = new EmbedBuilder()
            .setColor("#8A2BE2")
            .setAuthor({
                name: "🎧 Novuz • Music Experience",
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTitle("▶️ Tocando agora")
            .setDescription(
                `**${track.title}**\n\n` +
                "Use os botões abaixo para controlar."
            )
            .setThumbnail(track.thumbnail)
            .setFooter({
                text: "Novuz Premium Player"
            });

        const buttons = new ActionRowBuilder()
            .addComponents(

                new ButtonBuilder()
                    .setCustomId("previous")
                    .setEmoji("⏮️")
                    .setStyle(ButtonStyle.Secondary),

                new ButtonBuilder()
                    .setCustomId("pause")
                    .setEmoji("⏸️")
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId("skip")
                    .setEmoji("⏭️")
                    .setStyle(ButtonStyle.Secondary),

                new ButtonBuilder()
                    .setCustomId("stop")
                    .setEmoji("⏹️")
                    .setStyle(ButtonStyle.Danger)

            );


        await interaction.reply({
            embeds: [embed],
            components: [buttons]
        });
    }
};