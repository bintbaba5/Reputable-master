export default ({ config }) => ({
	...config,

	hooks: {
		postPublish: [
			{
				file: "sentry-expo/upload-sourcemaps",
				config: {
					organization: "universal-systems",
					project: "reputable",
					authToken: process.env.SENTRY_AUTH_TOKEN,
				},
			},
		],
	},
});
// console.log(process.env.SENTRY_AUTH_TOKEN);
