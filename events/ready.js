const { Events, ActivityType } = require('discord.js');

module.exports = {
	name: Events.ClientReady,
    once: true,
    execute(client) {
        const activities = [
            { name: 'for /help', type: ActivityType.Watching },
            { name: 'with Node.js', type: ActivityType.Playing },
            { name: 'your commands', type: ActivityType.Listening },
            { name: 'the community', type: ActivityType.Watching },
            { name: 'JavaScript projects', type: ActivityType.Playing }
        ];

        let currentActivity = null;

		// Update activity
        function updateActivity() {
            let activity;
            do {
                activity = activities[Math.floor(Math.random() * activities.length)];
            } while (activity === currentActivity);

            currentActivity = activity;

            client.user.setActivity(activity);
        };

        // Set the first activity
        updateActivity();

        // Change activity every 10 seconds
        setInterval(updateActivity, 10_000);

        console.log(`Our bot / app (${client.user.username}) is now online\n`);
    }
};