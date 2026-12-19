const { SlashCommandBuilder } = require("discord.js");
const { getToday, getNow, shiftIn } = require('../dates.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('login')
        .setDescription('Logs In for today.')
        // 1. User option (no choices here)
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('Logs In specific staff')
                .setRequired(false)
        )
        // 2. Separate String option for the shift choices
        .addStringOption(option =>
            option
                .setName('shift')
                .setDescription('Select your shift')
                .setRequired(false)
                .addChoices(
                    { name: `Morning Shift: ${shiftIn.morning}`, value: "morning" },
                    { name: `Day Shift: ${shiftIn.day}`, value: "day" },
                    { name: `Afternoon Shift: ${shiftIn.afternoon}`, value: "afternoon" },
                    { name: `Night Shift: ${shiftIn.night}`, value: "night" }
                )
        ),

    async execute(interaction) {
        const user = interaction.options.getUser('target') || interaction.user;
        const member = await interaction.guild.members.fetch(user.id).catch(() => null);
        const serverName = member ? member.displayName : user.displayName;
        
        const shift = interaction.options.getString('shift');

        if (!shift) {
            await interaction.reply(`Logging In, ${serverName} | ${getToday()} - ${getNow()}`);
        } else {
            await interaction.reply(`Logging In, ${serverName} | ${getToday()} - ${shiftIn[shift]}`);
        }
    }
};
