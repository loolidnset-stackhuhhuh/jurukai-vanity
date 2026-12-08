const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check the bot's response time."),

  async execute(interaction, client) {
    const latency = Date.now() - interaction.createdTimestamp;

    const embed = new EmbedBuilder()
      .setColor("#5865F2")
      .setDescription(`🏓 Pong! **${latency}ms**`);

    await interaction.reply({ embeds: [embed] });
  }
};
