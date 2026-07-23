const { SlashCommandBuilder } = require("discord.js");
const { useMainPlayer } = require("discord-player");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("volume")
        .setDescription("Altera o volume da música")
        .addIntegerOption(option =>
            option
                .setName("valor")
                .setDescription("Volume de 1 até 100")
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100)
        ),

    async execute(interaction) {

        const player = useMainPlayer();

        const queue = player.nodes.get(interaction.guild.id);

        if (!queue || !queue.currentTrack) {
            return interaction.reply("❌ Não tem música tocando.");
        }

        const volume = interaction.options.getInteger("valor");

        queue.node.setVolume(volume);

        await interaction.reply(
            `🔊 Volume alterado para **${volume}%**`
        );
    }
};