const { Events, ActivityType } = require('discord.js');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
        const activities = [
            () => `${client.guilds.cache.size} servidores`,
            () => `${client.guilds.cache.reduce((total, guild) => total + guild.memberCount, 0)} usuários`,
            () => 'a comunidade',
            () => 'com Node.js',
            () => 'os comandos slash',
            () => 'for /help'
        ];

        let lastActivity = null;

        function updateActivity() {
            let activity;

            do {
                activity = activities[Math.floor(Math.random() * activities.length)]();
            } while (activity === lastActivity);

            lastActivity = activity;

            client.user.setActivity(activity, {
                type: ActivityType.Watching
            });
        };

        updateActivity();

        setInterval(updateActivity, 10_000);

        console.log(`Agatha is online as ${client.user.username}\n`);
    }
};