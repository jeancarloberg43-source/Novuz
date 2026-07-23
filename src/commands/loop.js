const { SlashCommandBuilder } = require("discord.js");
const { useMainPlayer, QueueRepeatMode } = require("discord-player");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("loop")
        .setDescription("Configura o modo de repetição")
        .addStringOption(option =>
            option
                .setName("modo")
                .setDescription("Escolha o modo do loop")
                .setRequired(true)
                .addChoices(
                    {
                        name: "❌ Desligar",
                        value: "off"
                    },
                    {
                        name: "🔂 Música atual",
                        value: "track"
                    },
                    {
                        name: "🔁 Fila inteira",
                        value: "queue"
                    }
                )
        ),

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


        const modo = interaction.options.getString("modo");


        if (modo === "off") {

            queue.setRepeatMode(
                QueueRepeatMode.OFF
            );

            return interaction.reply(
                "❌ Loop desligado."
            );

        }


        if (modo === "track") {

            queue.setRepeatMode(
                QueueRepeatMode.TRACK
            );

            return interaction.reply(
                "🔂 Repetindo música atual."
            );

        }


        if (modo === "queue") {

            queue.setRepeatMode(
                QueueRepeatMode.QUEUE
            );

            return interaction.reply(
                "🔁 Repetindo a fila inteira."
            );

        }

    }
};