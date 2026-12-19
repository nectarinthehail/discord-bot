const { SlashCommandBuilder } = require("discord.js")
const { getToday, getNow, shiftOut } = require('../dates.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('logout')
        .setDescription('Logs Out for today.')
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('Logs Out specific staff')
                .setRequired(false)
        )
        .addStringOption(option =>
            option
                .setName('shift')
                .setDescription('Select your shift')
                .setRequired(false)
                .addChoices(
                    { name: `Morning Shift: ${shiftOut.morning}`, value: "morning" },
                    { name: `Day Shift: ${shiftOut.day}`, value: "day" },
                    { name: `Afternoon Shift: ${shiftOut.afternoon}`, value: "afternoon" },
                    { name: `Night Shift: ${shiftOut.night}`, value: "night" }
                )
        ),
        

    async execute(interaction) {
        const user = interaction.options.getUser('target') || interaction.user;
        const member = await interaction.guild.members.fetch(user.id).catch(() => null);
        const serverName = member ? member.displayName : user.displayName;

       const shift = interaction.options.getString('shift');

        if (!shift) {
            await interaction.reply(`Logging Out, ${serverName} | ${getToday()} - ${getNow()}`);
        } else {
            await interaction.reply(`Logging Out, ${serverName} | ${getToday()} - ${shiftOut[shift]}`);
        }
        
    }
}