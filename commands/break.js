const { SlashCommandBuilder } = require("discord.js");
const { getNow } = require("../dates.js");

const activeBreaks = new Map();

module.exports = {
    data: new SlashCommandBuilder()
        .setName("break")
        .setDescription("Go on a break or finish your break")
        .addUserOption((option) =>
            option
                .setName("target")
                .setDescription("Optional user to toggle break status for")
                .setRequired(false)
        ),

    async execute(interaction) {
        const user = interaction.options.getUser('target') || interaction.user;
        const member = await interaction.guild.members.fetch(user.id).catch(() => null);
        const serverName = member ? member.displayName : user.displayName;

        const now = getNow();
        const isOnBreak = activeBreaks.has(user.id);

        if (isOnBreak) {
            activeBreaks.delete(user.id);
            await interaction.reply(`Break Out, ${serverName} - ${now}`);
        } else {
            activeBreaks.set(user.id, now);
            await interaction.reply(`Break In, ${serverName} - ${now}`);
        }
    },
};
