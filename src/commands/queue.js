const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("queue")
        .setDescription("Mostra a fila de músicas"),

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


        const tracks = queue.tracks.toArray();


        let lista = "";


        if (tracks.length === 0) {

            lista = "Nenhuma música na fila.";

        } else {


            lista = tracks
                .slice(0, 10)
                .map((track, index) =>
                    `**${index + 1}.** ${track.title}`
                )
                .join("\n");

        }



        const embed = new EmbedBuilder()

            .setColor("#8A2BE2")

            .setAuthor({

                name: "🎧 Novuz • Music Experience",

                iconURL: interaction.client.user.displayAvatarURL()

            })

            .setTitle("📜 Fila de músicas")

            .setDescription(

                `▶️ **Tocando agora:**\n${queue.currentTrack.title}\n\n` +

                `🎶 **Próximas músicas:**\n${lista}`

            )

            .setFooter({

                text: "Novuz Premium Player"

            })

            .setTimestamp();



        await interaction.reply({

            embeds: [embed]

        });

    }

};