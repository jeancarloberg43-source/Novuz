require("dotenv").config();

const fs = require("fs");
const {
    Client,
    GatewayIntentBits,
    ActivityType,
    Collection
} = require("discord.js");

const { setupPlayer } = require("./music/discordPlayer");
const { useMainPlayer } = require("discord-player");


const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});


client.commands = new Collection();


const commandFiles = fs.readdirSync("./src/commands")
    .filter(file => file.endsWith(".js"));


for (const file of commandFiles) {

    const command = require(`./commands/${file}`);

    client.commands.set(command.data.name, command);

}



client.once("clientReady", async () => {

    await setupPlayer(client);

    console.log(`✅ ${client.user.tag} está online!`);


    client.user.setPresence({

        activities: [
            {
                name: "🎧 Novuz • Music Experience",
                type: ActivityType.Listening
            }
        ],

        status: "online"

    });

});



// COMANDOS SLASH

client.on("interactionCreate", async interaction => {


    // BOTÕES DO PLAYER

    if (interaction.isButton()) {


        const player = useMainPlayer();

        const queue = player.nodes.get(
            interaction.guild.id
        );


        if (!queue) {

            return interaction.reply({
                content: "❌ Nenhuma música tocando.",
                ephemeral: true
            });

        }



        if (interaction.customId === "pause") {


            queue.node.setPaused(
                !queue.node.isPaused()
            );


            return interaction.reply({
                content: "⏸️ Música alterada.",
                ephemeral: true
            });

        }



        if (interaction.customId === "skip") {


            queue.node.skip();


            return interaction.reply({
                content: "⏭️ Música pulada.",
                ephemeral: true
            });

        }



        if (interaction.customId === "stop") {


            queue.delete();


            return interaction.reply({
                content: "⏹️ Player parado.",
                ephemeral: true
            });

        }

    }



    // SLASH COMMANDS

    if (!interaction.isChatInputCommand()) return;


    const command = client.commands.get(
        interaction.commandName
    );


    if (!command) return;


    try {


        await command.execute(interaction);


    } catch (error) {


        console.error(error);


        if (interaction.replied || interaction.deferred) {


            await interaction.editReply(
                "❌ Erro ao executar comando."
            );


        } else {


            await interaction.reply({

                content: "❌ Erro ao executar comando.",

                ephemeral: true

            });


        }

    }


});



client.login(process.env.TOKEN);
