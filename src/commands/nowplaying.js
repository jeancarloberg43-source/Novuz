const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("nowplaying")
        .setDescription("Mostra a música atual do Novuz"),

    async execute(interaction) {

        const player = useMainPlayer();

        const queue = player.nodes.get(interaction.guild.id);

        if (!queue || !queue.currentTrack) {
            return interaction.reply({
                content: "❌ Nenhuma música está tocando.",
                ephemeral: true
            });
        }

        const track = queue.currentTrack;

        const progress = queue.node.createProgressBar({
            length: 15,
            timecodes: true
        });

        const embed = new EmbedBuilder()
            .setColor("#8A2BE2")
            .setAuthor({
                name: "🎧 Novuz • Music Experience",
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTitle("▶️ Tocando agora")
            .setDescription(
                `**${track.title}**\n\n` +
                `\`${progress}\``
            )
            .addFields(
                {
                    name: "👤 Artista",
                    value: track.author || "Desconhecido",
                    inline: true
                },
                {
                    name: "🔊 Volume",
                    value: `${queue.node.volume}%`,
                    inline: true
                },
                {
                    name: "🌐 Servidor",
                    value: interaction.guild.name,
                    inline: true
                }
            )
            .setThumbnail(track.thumbnail)
            .setFooter({
                text: "Novuz • Premium Music Bot"
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed]
        });
    }
};