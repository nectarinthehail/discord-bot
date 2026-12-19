const {token} = require("./config.json");
const {Client, Events, GatewayIntentBits, SlashCommandBuilder, User} = require("discord.js");
const {getCommands} = require('./utils.js')

const client = new Client({intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages]});

client.commands = getCommands('./commands');

client.once(Events.ClientReady, c => {
    console.log(`Logged in as ${c.user.tag}`);
})

client.on(Events.InteractionCreate, async interaction => {
    if(!interaction.isChatInputCommand()) return;

    let command = client.commands.get(interaction.commandName);

    try{
        if(interaction.replied) return
        command.execute(interaction);
    } catch(error) {
        console.error(error)
    }
});

client.login(token);